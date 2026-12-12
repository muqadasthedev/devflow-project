import { useState } from "react";
import { Routes, Route, useLocation, Link } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { cn } from "@/lib/utils";
import { Menu, X, ChevronRight, Chrome as Home } from "lucide-react";

import DashboardPage from "@/pages/DashboardPage";
import ProjectsPage from "@/pages/ProjectsPage";
import ProjectDetailPage from "@/pages/ProjectDetailPage";
import TasksPage from "@/pages/TasksPage";
import TeamPage from "@/pages/TeamPage";
import QAOverviewPage from "@/pages/QAOverviewPage";
import TestCasesPage from "@/pages/TestCasesPage";
import TestRunsPage from "@/pages/TestRunsPage";
import TestRunDetailPage from "@/pages/TestRunDetailPage";
import DefectsPage from "@/pages/DefectsPage";
import ReportsPage from "@/pages/ReportsPage";
import NotificationsPage from "@/pages/NotificationsPage";
import SettingsPage from "@/pages/SettingsPage";

const pageMeta: Record<string, { title: string; crumb?: { label: string; to: string } }> = {
  "/": { title: "Overview" },
  "/projects": { title: "Projects" },
  "/tasks": { title: "My Tasks" },
  "/team": { title: "Team" },
  "/qa": { title: "Quality Assurance" },
  "/test-cases": { title: "Test Cases" },
  "/test-runs": { title: "Test Runs" },
  "/defects": { title: "Defects" },
  "/reports": { title: "Reports" },
  "/notifications": { title: "Notifications" },
  "/settings": { title: "Settings" },
};

function Breadcrumbs({ pathname }: { pathname: string }) {
  const meta = pageMeta[pathname];
  const isProjectDetail = pathname.startsWith("/projects/");
  const isTestRunDetail = pathname.startsWith("/test-runs/");
  if (!meta && !isProjectDetail && !isTestRunDetail) return null;

  return (
    <nav className="flex items-center gap-1 text-xs text-slate-500">
      <Link to="/" className="flex items-center gap-1 hover:text-blue-600">
        <Home className="h-3 w-3" /> DevFlow
      </Link>
      {isProjectDetail && (
        <>
          <ChevronRight className="h-3 w-3 text-slate-300" />
          <Link to="/projects" className="hover:text-blue-600">Projects</Link>
          <ChevronRight className="h-3 w-3 text-slate-300" />
          <span className="font-medium text-slate-700">Project details</span>
        </>
      )}
      {isTestRunDetail && (
        <>
          <ChevronRight className="h-3 w-3 text-slate-300" />
          <Link to="/test-runs" className="hover:text-blue-600">Test Runs</Link>
          <ChevronRight className="h-3 w-3 text-slate-300" />
          <span className="font-medium text-slate-700">Run details</span>
        </>
      )}
      {!isProjectDetail && !isTestRunDetail && meta && pathname !== "/" && (
        <>
          <ChevronRight className="h-3 w-3 text-slate-300" />
          <span className="font-medium text-slate-700">{meta.title}</span>
        </>
      )}
    </nav>
  );
}

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const meta = pageMeta[location.pathname];
  const title =
    meta?.title ??
    (location.pathname.startsWith("/projects/") ? "Project details" : "Test run details");

  return (
    <div className="bg-page-gradient flex h-screen overflow-hidden">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-slate-900/50 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar: fixed on mobile, static on desktop */}
      <div className={cn("fixed inset-y-0 left-0 z-50 lg:static lg:z-auto", mobileOpen ? "flex" : "hidden lg:flex")}>
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile top row with menu button */}
        <div className="flex items-center gap-2 border-b border-slate-200 bg-white px-3 py-2 lg:hidden">
          <button onClick={() => setMobileOpen(true)} className="rounded-md p-2 text-slate-600 hover:bg-slate-100" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
          <span className="text-sm font-semibold text-slate-900">DevFlow</span>
        </div>

        <Topbar title={title} onNavigate={() => setMobileOpen(false)} />
        <div className="hidden px-6 pt-3 lg:block">
          <Breadcrumbs pathname={location.pathname} />
        </div>

        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:id" element={<ProjectDetailPage />} />
            <Route path="/tasks" element={<TasksPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/qa" element={<QAOverviewPage />} />
            <Route path="/test-cases" element={<TestCasesPage />} />
            <Route path="/test-runs" element={<TestRunsPage />} />
            <Route path="/test-runs/:id" element={<TestRunDetailPage />} />
            <Route path="/defects" element={<DefectsPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={
              <div className="flex flex-col items-center justify-center gap-2 py-24 text-center">
                <X className="h-8 w-8 text-slate-300" />
                <p className="text-sm font-semibold text-slate-900">Page not found</p>
                <Link to="/" className="text-sm text-blue-600 hover:underline">Back to overview</Link>
              </div>
            } />
          </Routes>
        </main>
      </div>
    </div>
  );
}
