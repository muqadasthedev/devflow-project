import { Link } from "react-router-dom";
import { FolderKanban, SquareCheck as CheckSquare, Bug, ShieldCheck, Rocket, ArrowRight, TriangleAlert as AlertTriangle, CalendarClock, FlaskConical, Activity } from "lucide-react";
import {
  Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { useData } from "@/store/DataContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { StatCard } from "@/components/ui/StatCard";
import { Badge, projectStatusTone, priorityTone, labelize, testStatusTone } from "@/components/ui/Badge";
import { Avatar, AvatarStack } from "@/components/ui/Avatar";
import { ProgressBar } from "@/components/ui/primitives";
import { formatDate, dueLabel, percent } from "@/lib/utils";
import { TASK_STATUSES, statusColorMap } from "@/components/ui/statMeta";
import type { TaskStatus, User } from "@/types";

const STATUS_COLORS: Record<TaskStatus, string> = {
  todo: "#94a3b8",
  "in-progress": "#f59e0b",
  "in-review": "#8b5cf6",
  done: "#10b981",
};

export default function DashboardPage() {
  const { projects, tasks, defects, testCases, users, settings, currentUserId } = useData();
  const me = users.find((u) => u.id === currentUserId);

  const activeProjects = projects.filter((p) => p.status === "active").length;
  const completedTasks = tasks.filter((t) => t.status === "done").length;
  const openDefects = defects.filter((d) => d.status === "open" || d.status === "in-progress").length;

  const executed = testCases.filter((tc) => tc.status !== "not-run");
  const passed = testCases.filter((tc) => tc.status === "passed").length;
  const passRate = percent(passed, executed.length);

  const projectProgress = projects.map((p) => {
    const pt = tasks.filter((t) => t.projectId === p.id);
    const done = pt.filter((t) => t.status === "done").length;
    return {
      name: p.key,
      progress: percent(done, pt.length),
      tasks: pt.length,
    };
  });

  const taskDist = TASK_STATUSES.map((s) => ({
    name: labelize(s),
    value: tasks.filter((t) => t.status === s).length,
    key: s,
  })).filter((d) => d.value > 0);

  const weekDays = 7;
  const weekly = Array.from({ length: weekDays }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (weekDays - 1 - i));
    const iso = d.toISOString().slice(0, 10);
    const created = tasks.filter((t) => t.createdAt === iso).length;
    const done = tasks.filter((t) => t.status === "done" && t.dueDate === iso).length;
    return {
      day: d.toLocaleDateString("en-US", { weekday: "short" }),
      Created: created,
      Completed: done,
    };
  });

  const qaResult = ["passed", "failed", "blocked", "not-run"].map((s) => ({
    name: labelize(s),
    value: testCases.filter((tc) => tc.status === s).length,
  })).filter((d) => d.value > 0);

  const recentProjects = [...projects]
    .sort((a, b) => b.startDate.localeCompare(a.startDate))
    .slice(0, 4);

  const upcomingDeadlines = [...tasks]
    .filter((t) => t.status !== "done")
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 5);

  const recentTests = [...testCases]
    .filter((tc) => tc.lastExecutedAt)
    .sort((a, b) => (b.lastExecutedAt ?? "").localeCompare(a.lastExecutedAt ?? ""))
    .slice(0, 5);

  const workload = users
    .filter((u) => u.role !== "viewer")
    .map((u) => {
      const open = tasks.filter((t) => t.assigneeId === u.id && t.status !== "done").length;
      return { user: u, open };
    })
    .sort((a, b) => b.open - a.open)
    .slice(0, 6);

  const myTasks = tasks.filter((t) => t.assigneeId === currentUserId && t.status !== "done").length;

  return (
    <div className="space-y-6">
      <div className="bg-hero-gradient relative overflow-hidden rounded-2xl p-6 shadow-xl shadow-indigo-500/20 sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-fuchsia-400/20 blur-3xl" />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-200">DevFlow Workspace</p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Welcome back, {me?.name.split(" ")[0]}
            </h1>
            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-indigo-100/90">
              You have <span className="font-semibold text-white">{myTasks} open task{myTasks === 1 ? "" : "s"}</span> and{" "}
              <span className="font-semibold text-white">{openDefects} active defect{openDefects === 1 ? "" : "s"}</span> across{" "}
              {projects.length} project{projects.length === 1 ? "" : "s"}.
            </p>
          </div>
          <Link
            to="/tasks"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-indigo-700 shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
          >
            <Rocket className="h-4 w-4" /> Open board
          </Link>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-6">
        <StatCard label="Total Projects" value={projects.length} icon={<FolderKanban className="h-5 w-5" />} tone="blue" delta="+1" />
        <StatCard label="Active Projects" value={activeProjects} icon={<Activity className="h-5 w-5" />} tone="green" />
        <StatCard label="Total Tasks" value={tasks.length} icon={<CheckSquare className="h-5 w-5" />} tone="amber" delta="+4" />
        <StatCard label="Completed Tasks" value={completedTasks} icon={<CheckSquare className="h-5 w-5" />} tone="green" delta="+6" />
        <StatCard label="Open Defects" value={openDefects} icon={<Bug className="h-5 w-5" />} tone="red" delta="-2" invertDelta />
        <StatCard label="QA Pass Rate" value={`${passRate}%`} icon={<ShieldCheck className="h-5 w-5" />} tone="blue" delta="+3" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Project progress</CardTitle>
            <CardDescription>Share of tasks completed per project</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={projectProgress} barSize={36}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" tickLine={false} axisLine={false} fontSize={11} tick={{ fill: "#64748b" }} />
                  <YAxis unit="%" tickLine={false} axisLine={false} fontSize={11} tick={{ fill: "#64748b" }} domain={[0, 100]} />
                  <Tooltip formatter={(v) => [`${v}%`, "Progress"]} cursor={{ fill: "#f1f5f9" }} contentStyle={{ borderRadius: 8, fontSize: 12, border: "1px solid #e2e8f0" }} />
                  <Bar dataKey="progress" radius={[4, 4, 0, 0]}>
                    {projectProgress.map((entry, i) => (
                      <Cell key={i} fill={entry.progress >= 80 ? "#10b981" : entry.progress >= 40 ? "#2563eb" : "#f59e0b"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Task distribution</CardTitle>
            <CardDescription>By status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={taskDist} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={2}>
                    {taskDist.map((d) => (
                      <Cell key={d.key} fill={STATUS_COLORS[d.key]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12, border: "1px solid #e2e8f0" }} />
                  <Legend iconSize={8} formatter={(v) => <span className="text-xs text-slate-600">{v}</span>} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Weekly task completion</CardTitle>
            <CardDescription>Created vs completed over the last 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weekly} barSize={14}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={11} tick={{ fill: "#64748b" }} />
                  <YAxis allowDecimals={false} tickLine={false} axisLine={false} fontSize={11} tick={{ fill: "#64748b" }} />
                  <Tooltip cursor={{ fill: "#f1f5f9" }} contentStyle={{ borderRadius: 8, fontSize: 12, border: "1px solid #e2e8f0" }} />
                  <Legend iconSize={8} formatter={(v) => <span className="text-xs text-slate-600">{v}</span>} />
                  <Bar dataKey="Created" fill="#93c5fd" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="Completed" fill="#10b981" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>QA test execution results</CardTitle>
            <CardDescription>Current status of all test cases</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={qaResult} layout="vertical" barSize={18}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                  <XAxis type="number" allowDecimals={false} tickLine={false} axisLine={false} fontSize={11} tick={{ fill: "#64748b" }} />
                  <YAxis type="category" dataKey="name" tickLine={false} axisLine={false} fontSize={11} tick={{ fill: "#64748b" }} width={70} />
                  <Tooltip cursor={{ fill: "#f1f5f9" }} contentStyle={{ borderRadius: 8, fontSize: 12, border: "1px solid #e2e8f0" }} />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {qaResult.map((d) => (
                      <Cell key={d.name} fill={statusColorMap[d.name.toLowerCase()] ?? "#94a3b8"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom sections */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Recent projects</CardTitle>
              <CardDescription>Latest workspaces</CardDescription>
            </div>
            <Link to="/projects" className="flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700">
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentProjects.map((p) => {
              const pt = tasks.filter((t) => t.projectId === p.id);
              const done = pt.filter((t) => t.status === "done").length;
              const members = p.memberIds.map((id) => users.find((u) => u.id === id)).filter(Boolean) as User[];
              return (
                <Link key={p.id} to={`/projects/${p.id}`} className="block rounded-lg border border-slate-100 p-3 transition-colors hover:border-blue-200 hover:bg-blue-50/30">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-medium text-slate-900">{p.name}</p>
                    <Badge tone={projectStatusTone[p.status]}>{labelize(p.status)}</Badge>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <ProgressBar value={percent(done, pt.length)} className="w-28" />
                    <span className="text-[11px] text-slate-500">{percent(done, pt.length)}%</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <AvatarStack members={members} />
                    <span className="text-[11px] text-slate-400">Due {formatDate(p.deadline)}</span>
                  </div>
                </Link>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming deadlines</CardTitle>
            <CardDescription>Open tasks due soonest</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {upcomingDeadlines.map((t) => {
              const overdue = t.dueDate < new Date().toISOString().slice(0, 10);
              return (
                <div key={t.id} className="flex items-center gap-3 rounded-lg border border-slate-100 p-2.5">
                  <span className={`rounded-md p-1.5 ${overdue ? "bg-red-50 text-red-600" : "bg-slate-100 text-slate-500"}`}>
                    {overdue ? <AlertTriangle className="h-3.5 w-3.5" /> : <CalendarClock className="h-3.5 w-3.5" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium text-slate-900">{t.title}</p>
                    <p className="text-[11px] text-slate-500">{dueLabel(t.dueDate)}</p>
                  </div>
                  <Badge tone={priorityTone[t.priority]}>{labelize(t.priority)}</Badge>
                </div>
              );
            })}
            {upcomingDeadlines.length === 0 && <p className="py-4 text-center text-xs text-slate-400">No open tasks</p>}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recently executed tests</CardTitle>
            <CardDescription>Latest QA activity</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {recentTests.map((tc) => (
              <Link key={tc.id} to="/test-cases" className="flex items-center gap-3 rounded-lg border border-slate-100 p-2.5 hover:border-blue-200">
                <span className="rounded-md bg-slate-100 p-1.5 text-slate-500">
                  <FlaskConical className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium text-slate-900">{tc.title}</p>
                  <p className="text-[11px] text-slate-500">{tc.id} · {formatDate(tc.lastExecutedAt)}</p>
                </div>
                <Badge tone={testStatusTone[tc.status]}>{labelize(tc.status)}</Badge>
              </Link>
            ))}
            <Link to="/test-runs" className="flex items-center justify-center gap-1 pt-1 text-xs font-medium text-blue-600 hover:text-blue-700">
              View all test runs <ArrowRight className="h-3 w-3" />
            </Link>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Team workload</CardTitle>
          <CardDescription>Open tasks per member right now</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {workload.map(({ user, open }) => {
              const max = Math.max(...workload.map((w) => w.open), 1);
              return (
                <div key={user.id} className="flex items-center gap-3 rounded-lg border border-slate-100 p-3">
                  <Avatar name={user.name} color={user.avatarColor} size="md" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium text-slate-900">{user.name}</p>
                    <p className="text-[11px] text-slate-500">{labelize(user.role)}</p>
                    <ProgressBar value={percent(open, max)} className="mt-1.5" />
                  </div>
                  <span className="text-sm font-semibold text-slate-900">{open}</span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <p className="pb-2 text-center text-[11px] text-slate-400">
        {settings.workspace.name} · data stored locally in your browser
      </p>
    </div>
  );
}
