import { useCallback, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { fetchWorkspace, projectsApi } from "@/lib/projectsApi";
import type { Project, User } from "@/types";

export function useRemoteProjects() {
  const myId = useAuth().profile!.id;
  const [projects, setProjects] = useState<Project[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    try {
      const workspace = await fetchWorkspace(myId);
      setProjects(workspace.projects);
      setUsers(workspace.users);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [myId]);

  useEffect(() => {
    reload();
  }, [reload]);

  // Run an API call, then fetch fresh data. Shows an error message if it fails.
  const run = useCallback(
    async (action: () => Promise<unknown>) => {
      setError(null);
      try {
        await action();
        await reload();
        return true;
      } catch (e) {
        setError((e as Error).message);
        return false;
      }
    },
    [reload],
  );

  return { myId, projects, users, loading, error, clearError: () => setError(null), run, api: projectsApi };
}

export function ProjectsStatus({
  loading,
  error,
  onClose,
  children,
}: {
  loading: boolean;
  error: string | null;
  onClose: () => void;
  children: React.ReactNode;
}) {
  if (loading) {
    return (
      <div className="bg-page-gradient flex min-h-screen items-center justify-center">
        <Loader2 className="h-5 w-5 animate-spin text-teal-400" />
      </div>
    );
  }

  return (
    <>
      {children}
      {error && (
        <div role="alert" className="fixed bottom-4 right-4 z-[100] flex max-w-sm items-start gap-3 rounded-lg bg-red-600 px-4 py-3 text-sm text-white shadow-lg">
          <span>{error}</span>
          <button onClick={onClose} aria-label="Close">✕</button>
        </div>
      )}
    </>
  );
}