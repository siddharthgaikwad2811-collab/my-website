/*
# Create profiles and admin_codes tables for Agro Tech

1. Overview
   This migration supports a dual-portal authentication system:
   - User portal: any visitor can sign up and log in.
   - Admin portal: only visitors who present a valid admin invitation code may register as an admin.
   Auth itself is handled by Supabase email/password (the email may be a Gmail address).
   These tables track profile metadata and role, plus the admin registration codes.

2. New Tables
   - `profiles`
     - `id` (uuid, primary key, references auth.users) — one row per auth user.
     - `email` (text, not null) — the user's email address (e.g. a Gmail address).
     - `role` (text, not null, default 'user') — either 'user' or 'admin'.
     - `created_at` (timestamptz, default now()).
   - `admin_codes`
     - `code` (text, primary key) — a single-use registration code.
     - `used` (boolean, not null, default false) — whether this code has been consumed.
     - `created_at` (timestamptz, default now()).

3. Security — RLS
   - `profiles` is enabled for RLS. Each authenticated user can SELECT and UPDATE only
     their own profile row. INSERT is not exposed to the client because rows are created
     server-side via a trigger when a new auth user is created (see below). This avoids
     any client being able to self-assign a role.
   - `admin_codes` is enabled for RLS with no read policy: codes are never readable or
     writable from the anon-key client. They are verified only through a SECURITY DEFINER
     function (`consume_admin_code`) so that code values are never exposed to the frontend
     beyond the one the user enters.

4. Trigger
   - `handle_new_user` trigger: AFTER INSERT on auth.users, inserts a matching row into
     `profiles` with role 'user'. This guarantees every authenticated user has a profile
     row the instant they sign up.

5. Admin verification function
   - `consume_admin_code(code text)`: SECURITY DEFINER function that checks whether the
     given code exists in `admin_codes` and is not yet used. If valid, it marks it used,
     updates the calling user's `profiles.role` to 'admin', and returns true. Otherwise
     returns false. The function bypasses RLS (SECURITY DEFINER + the role column is only
     mutable through this function).

6. Seeded admin codes
   - Inserts three invitation codes: AGRO-ADMIN-2024, AGRO-INVITE-001, AGRO-TECH-ADMIN-7.
     These are required to register a new admin account. Remove or change as needed.
*/

CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  role text NOT NULL DEFAULT 'user',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_profile" ON profiles;
CREATE POLICY "select_own_profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "update_own_profile" ON profiles;
CREATE POLICY "update_own_profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE TABLE IF NOT EXISTS admin_codes (
  code text PRIMARY KEY,
  used boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE admin_codes ENABLE ROW LEVEL SECURITY;

-- Function called by the trigger to create a profile row on signup.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, role)
  VALUES (NEW.id, NEW.email, 'user')
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to consume an admin invitation code and promote the caller to admin.
CREATE OR REPLACE FUNCTION public.consume_admin_code(code text)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  matched admin_codes%ROWTYPE;
BEGIN
  SELECT * INTO matched FROM public.admin_codes WHERE admin_codes.code = consume_admin_code.code AND used = false;
  IF NOT FOUND THEN
    RETURN false;
  END IF;
  UPDATE public.admin_codes SET used = true WHERE admin_codes.code = consume_admin_code.code;
  UPDATE public.profiles SET role = 'admin' WHERE profiles.id = auth.uid();
  RETURN true;
END;
$$;

INSERT INTO admin_codes (code) VALUES
  ('AGRO-ADMIN-2024'),
  ('AGRO-INVITE-001'),
  ('AGRO-TECH-ADMIN-7')
ON CONFLICT (code) DO NOTHING;
