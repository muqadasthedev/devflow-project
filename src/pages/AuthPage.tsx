import { useState } from "react";
import { Zap, ShieldCheck, Code2, FolderKanban, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import type { AppRole } from "@/lib/supabase";

const ROLE_OPTIONS: { value: AppRole; label: string; description: string; icon: React.ReactNode }[] = [
  {
    value: "qa_engineer",
    label: "QA Engineer",
    description: "Test cases, runs and defect reporting",
    icon: <ShieldCheck className="h-4 w-4" />,
  },
  {
    value: "developer",
    label: "Developer",
    description: "Tasks, fixes and builds",
    icon: <Code2 className="h-4 w-4" />,
  },
  {
    value: "project_manager",
    label: "Project Manager",
    description: "Plans, milestones and the team",
    icon: <FolderKanban className="h-4 w-4" />,
  },
];

export default function AuthPage() {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState<AppRole>("qa_engineer");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    const err = mode === "signin" ? await signIn(email.trim(), password) : await signUp(email.trim(), password, fullName.trim(), role);
    setBusy(false);
    if (err) setError(err);
  };

  return (
    <div className="bg-page-gradient flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-center gap-2.5">
          <span className="bg-brand-gradient flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-lg shadow-indigo-500/40">
            <Zap className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <p className="text-lg font-bold tracking-tight text-slate-900">DevFlow</p>
            <p className="text-[11px] text-slate-500">Projects &amp; QA</p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white/85 p-6 shadow-2xl shadow-indigo-900/10 backdrop-blur-md sm:p-8">
          <div className="mb-6 grid grid-cols-2 rounded-lg bg-slate-100 p-1">
            {(["signin", "signup"] as const).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setError(null); }}
                className={`rounded-md py-2 text-xs font-semibold transition-all ${
                  mode === m ? "bg-brand-gradient text-white shadow-md shadow-indigo-500/30" : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {m === "signin" ? "Sign in" : "Create account"}
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="space-y-4">
            {mode === "signup" && (
              <label className="block">
                <span className="mb-1 block text-xs font-medium text-slate-700">Full name</span>
                <input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  placeholder="Alex Kim"
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                />
              </label>
            )}
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-slate-700">Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@devflow.io"
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-slate-700">Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                placeholder="At least 6 characters"
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
            </label>

            {mode === "signup" && (
              <div>
                <span className="mb-1.5 block text-xs font-medium text-slate-700">I am a…</span>
                <div className="grid grid-cols-1 gap-2">
                  {ROLE_OPTIONS.map((r) => (
                    <button
                      type="button"
                      key={r.value}
                      onClick={() => setRole(r.value)}
                      className={`flex items-center gap-3 rounded-lg border p-3 text-left transition-all ${
                        role === r.value
                          ? "border-indigo-400 bg-brand-gradient-soft ring-1 ring-indigo-300"
                          : "border-slate-200 hover:border-indigo-200 hover:bg-slate-50"
                      }`}
                    >
                      <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${role === r.value ? "bg-brand-gradient text-white" : "bg-slate-100 text-slate-500"}`}>
                        {r.icon}
                      </span>
                      <span>
                        <span className="block text-xs font-semibold text-slate-900">{r.label}</span>
                        <span className="block text-[11px] text-slate-500">{r.description}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {error && (
              <p className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="bg-brand-gradient inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition-all hover:brightness-110 disabled:opacity-60"
            >
              {busy && <Loader2 className="h-4 w-4 animate-spin" />}
              {mode === "signin" ? "Sign in" : "Create account"}
            </button>
          </form>
        </div>
        <p className="mt-4 text-center text-[11px] text-slate-400">
          Each role sees a workspace tailored to it. You can be invited to projects later.
        </p>
      </div>
    </div>
  );
}
