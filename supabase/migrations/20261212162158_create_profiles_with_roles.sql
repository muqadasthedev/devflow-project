/*
# Create profiles table with roles

1. New Tables
- `profiles`
  - `id` (uuid, primary key) — matches the signed-in user's id in Supabase auth
  - `email` (text, not null) — the account's email
  - `full_name` (text) — display name
  - `role` (text, not null, default 'developer') — one of: 'qa_engineer', 'developer', 'project_manager'
  - `created_at` (timestamp)

2. Security
- Enable RLS on `profiles`.
- Grant SELECT, INSERT, UPDATE to `authenticated` only (the app requires sign-in).
- Each user can read and update their own profile row; users cannot see other profiles.
- No DELETE policy: profiles are not deletable from the app.

3. Notes
- The role is stored on the profile row and read by the app after sign-in to decide what the user sees.
- Users pick their role when creating an account; role changes on existing accounts are done in Supabase directly.
*/

CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  full_name text,
  role text NOT NULL DEFAULT 'developer' CHECK (role IN ('qa_engineer', 'developer', 'project_manager')),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE ON profiles TO authenticated;

DROP POLICY IF EXISTS "Users can read own profile" ON profiles;
CREATE POLICY "Users can read own profile"
ON profiles FOR SELECT
TO authenticated
USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;
CREATE POLICY "Users can insert own profile"
ON profiles FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
CREATE POLICY "Users can update own profile"
ON profiles FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);
