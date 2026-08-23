/*
# Add equipment catalog and contact messages tables for Agro Tech

1. Overview
   This migration adds two tables that support the new public pages:
   - `equipment`: a catalog of farm equipment/tools shown on the Equipment Tools page.
     Seeded with 6 items across 6 categories. Admins can manage it; everyone can read it.
   - `contact_messages`: submissions from the Contact Us form. Anyone (including anonymous
     visitors) can submit a message; only admins can read or update them.

2. New Tables
   - `equipment`
     - `id` (uuid, primary key)
     - `name` (text, not null) — equipment name.
     - `category` (text, not null) — e.g. Tractors, Harvesters, Irrigation, Sprayers, Seeders, Testing.
     - `description` (text, not null) — short description.
     - `rental_price_per_day` (numeric, nullable) — optional rental cost per day in USD.
     - `available` (boolean, not null, default true) — whether it is currently available.
     - `created_at` (timestamptz, default now()).
   - `contact_messages`
     - `id` (uuid, primary key)
     - `name` (text, not null) — submitter name.
     - `email` (text, not null) — submitter email.
     - `subject` (text, not null) — message subject.
     - `message` (text, not null) — message body.
     - `status` (text, not null, default 'new') — new / read / resolved.
     - `created_at` (timestamptz, default now()).

3. Security — RLS
   - `equipment`: SELECT is public (anon + authenticated) so the catalog page works for
     anonymous visitors. INSERT/UPDATE/DELETE are restricted to authenticated users whose
     profile role is 'admin' (verified via a subquery against profiles).
   - `contact_messages`: INSERT is public (anon + authenticated) so any visitor can submit
     the contact form. SELECT and UPDATE are admin-only so only admins can read and triage
     messages.

4. Seed data
   - 6 equipment rows spanning Tractors, Harvesters, Irrigation, Sprayers, Seeders, Testing.
*/

CREATE TABLE IF NOT EXISTS equipment (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  description text NOT NULL,
  rental_price_per_day numeric(10,2),
  available boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE equipment ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_equipment" ON equipment;
CREATE POLICY "public_read_equipment"
  ON equipment FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_equipment" ON equipment;
CREATE POLICY "admin_insert_equipment"
  ON equipment FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

DROP POLICY IF EXISTS "admin_update_equipment" ON equipment;
CREATE POLICY "admin_update_equipment"
  ON equipment FOR UPDATE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  ) WITH CHECK (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

DROP POLICY IF EXISTS "admin_delete_equipment" ON equipment;
CREATE POLICY "admin_delete_equipment"
  ON equipment FOR DELETE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anyone_submit_message" ON contact_messages;
CREATE POLICY "anyone_submit_message"
  ON contact_messages FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_read_messages" ON contact_messages;
CREATE POLICY "admin_read_messages"
  ON contact_messages FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

DROP POLICY IF EXISTS "admin_update_messages" ON contact_messages;
CREATE POLICY "admin_update_messages"
  ON contact_messages FOR UPDATE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  ) WITH CHECK (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

INSERT INTO equipment (name, category, description, rental_price_per_day, available) VALUES
  ('Heavy-Duty Tractor X90', 'Tractors', 'A 90 HP diesel tractor ideal for ploughing, tilling, and hauling across large fields. Comes with a hydraulic lift and three-point hitch.', 85.00, true),
  ('Combine Harvester Gold series', 'Harvesters', 'Self-propelled combine harvester for wheat, rice, and maize. Threshes and cleans grain in a single pass with minimal grain loss.', 150.00, true),
  ('Drip Irrigation Kit Pro', 'Irrigation', 'A complete drip irrigation system with pressure-compensating emitters, filters, and mainline tubing. Saves up to 60% water versus flood irrigation.', 25.00, true),
  ('Boom Sprayer 600L', 'Sprayers', 'A tractor-mounted 600 litre boom sprayer with adjustable nozzles for uniform pesticide and foliar nutrient application across wide beds.', 45.00, true),
  ('Precision Seed Drill 12-Row', 'Seeders', 'A 12-row pneumatic seed drill that delivers accurate seed spacing and depth control to improve germination and stand uniformity.', 40.00, true),
  ('Digital Soil Testing Kit', 'Testing', 'A portable digital soil analyser that measures pH, nitrogen, phosphorus, and potassium in minutes so you can fine-tune fertiliser plans.', 15.00, true)
ON CONFLICT DO NOTHING;
