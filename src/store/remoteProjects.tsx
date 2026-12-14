import { useCallback, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { fetchWorkspace, projectsApi } from "@/lib/projectsApi";
import { fetchTasks, tasksApi } from "@/lib/tasksApi";
import { fetchTestCases } from "@/lib/testCasesApi";
import type { Project, Task, TestCase, User } from "@/types";
export function useRemoteProjects() {
  const myId = useAuth().profile!.id;
  const [projects, setProjects] = useState<Project[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [testCases, setTestCases] = useState<TestCase[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    try {
        const [workspace, taskList, caseList] = await Promise.all([
        fetchWorkspace(myId),
        fetchTasks(),
        fetchTestCases(),
      ]);
      setTestCases(caseList);
      setTasks(taskList);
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
        await reload(); // undo any change already shown on screen
        return false;
      }
    },
    [reload],
  );

  // Show the change at once (for drag and drop), then save it.
  const updateTask = (id: string, patch: Partial<Task>) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    setTasks((list) => list.map((t) => (t.id === id ? { ...t, ...patch, projectId: t.projectId } : t)));
    run(() => tasksApi.update(task, patch));
  };

  return {
    myId, projects, users, tasks, testCases, loading, error,
    clearError: () => setError(null),
    run, updateTask, api: projectsApi,
  };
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