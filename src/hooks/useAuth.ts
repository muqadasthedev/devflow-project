import { useEffect, useState } from "react";
import { supabase, type Profile, type AppRole } from "@/lib/supabase";

export interface AuthState {
  ready: boolean;
  signedIn: boolean;
  profile: Profile | null;
  role: AppRole | null;
  signIn: (email: string, password: string) => Promise<string | null>;
  signUp: (email: string, password: string, fullName: string, role: AppRole) => Promise<string | null>;
  signOut: () => Promise<void>;
}

async function fetchProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("id, email, full_name, role")
    .eq("id", userId)
    .maybeSingle();
  if (error || !data) return null;
  return data as Profile;
}

export function useAuth(): AuthState {
  const [ready, setReady] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data }) => {
      if (data.session?.user) setProfile(await fetchProfile(data.session.user.id));
      setReady(true);
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      (async () => {
        if (session?.user) setProfile(await fetchProfile(session.user.id));
        else setProfile(null);
      })();
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string): Promise<string | null> => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return error.message;
    const { data } = await supabase.auth.getSession();
    if (data.session?.user) setProfile(await fetchProfile(data.session.user.id));
    return null;
  };

  const signUp = async (
    email: string,
    password: string,
    fullName: string,
    role: AppRole,
  ): Promise<string | null> => {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) return error.message;
    if (!data.user) return "Sign-up succeeded but no account was returned. Try signing in.";
    const { error: insertError } = await supabase.from("profiles").insert({
      id: data.user.id,
      email,
      full_name: fullName,
      role,
    });
    if (insertError) return insertError.message;
    setProfile({
      id: data.user.id,
      email,
      full_name: fullName,
      role,
    });
    return null;
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setProfile(null);
  };

  return {
    ready,
    signedIn: !!profile,
    profile,
    role: profile?.role ?? null,
    signIn,
    signUp,
    signOut,
  };
}
