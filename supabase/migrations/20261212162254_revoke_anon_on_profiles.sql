/*
# Revoke anon grants on profiles

1. Modified tables
- `profiles`: removes the default blanket SELECT/INSERT/UPDATE/DELETE grants from the `anon` role.
2. Security
- The app only reads/writes profiles for signed-in users, so `anon` needs no privileges.
- The authenticated role keeps its SELECT/INSERT/UPDATE grants, and RLS policies still scope every row to its owner.
3. Notes
- This tightens least-privilege; it does not change what the app can do.
*/

REVOKE ALL ON profiles FROM anon;
