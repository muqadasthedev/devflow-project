import { NavLink, useLocation } from "react-router-dom";
import { LayoutDashboard, FolderKanban, SquareCheck as CheckSquare, Users, ShieldCheck, FlaskConical, CirclePlay as PlayCircle, Bug, ChartBar as BarChart3, Bell, Settings, Zap, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { useData } from "@/store/DataContext";

const navMain = [
  { to: "/", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/projects", label: "Projects", icon: FolderKanban },
  { to: "/tasks", label: "My Tasks", icon: CheckSquare },
  { to: "/team", label: "Team", icon: Users },
];

const navQA = [
  { to: "/qa", label: "QA Overview", icon: ShieldCheck, end: true },
  { to: "/test-cases", label: "Test Cases", icon: FlaskConical },
  { to: "/test-runs", label: "Test Runs", icon: PlayCircle },
  { to: "/defects", label: "Defects", icon: Bug },
];

const navBottom = [
  { to: "/reports", label: "Reports", icon: BarChart3 },
  { to: "/notifications", label: "Notifications", icon: Bell },
  { to: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const { notifications } = useData();
  const location = useLocation();
  const unread = notifications.filter((n) => !n.read).length;

  const linkClass = (isActive: boolean) =>
    cn(
      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200",
      collapsed && "justify-center px-2",
      isActive
        ? "bg-gradient-to-r from-indigo-500/25 to-sky-500/10 text-white shadow-sm ring-1 ring-indigo-400/30"
        : "text-slate-400 hover:bg-white/5 hover:text-white",
    );

  const qaActive = ["/qa", "/test-cases", "/test-runs", "/defects"].some((p) =>
    location.pathname.startsWith(p),
  );

  return (
    <aside
      className={cn(
        "flex h-full flex-col bg-sidebar-gradient text-slate-300 transition-all duration-200",
        collapsed ? "w-16" : "w-60",
      )}
    >
      <div className={cn("flex h-14 items-center gap-2.5 border-b border-white/5 px-4", collapsed && "justify-center px-2")}>
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-gradient text-white shadow-md shadow-indigo-500/40">
          <Zap className="h-4 w-4" />
        </span>
        {!collapsed && (
          <div className="leading-tight">
            <p className="text-sm font-semibold text-white">DevFlow</p>
            <p className="text-[10px] text-slate-500">Projects &amp; QA</p>
          </div>
        )}
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
        <div className="space-y-0.5">
          {navMain.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => linkClass(isActive)} title={item.label}>
              <item.icon className="h-4 w-4 shrink-0" />
              {!collapsed && item.label}
            </NavLink>
          ))}
        </div>

        <div className="space-y-0.5">
          {!collapsed && (
            <p className={cn("px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider", qaActive ? "text-indigo-300" : "text-slate-500")}>
              Quality Assurance
            </p>
          )}
          {navQA.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => linkClass(isActive)} title={item.label}>
              <item.icon className="h-4 w-4 shrink-0" />
              {!collapsed && item.label}
            </NavLink>
          ))}
        </div>

        <div className="space-y-0.5">
          {navBottom.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => linkClass(isActive)}
              title={item.label}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {!collapsed && item.label}
              {item.to === "/notifications" && unread > 0 && (
                <span className={cn("ml-auto flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-gradient-to-r from-rose-500 to-red-500 px-1 text-[10px] font-semibold text-white shadow-sm", collapsed && "absolute")}>
                  {unread}
                </span>
              )}
            </NavLink>
          ))}
        </div>
      </nav>

      <div className="border-t border-white/5 p-3">
        <button
          onClick={onToggle}
          className={cn(
            "flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-slate-400 hover:bg-white/5 hover:text-slate-200",
            collapsed && "justify-center px-2",
          )}
        >
          {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          {!collapsed && "Collapse"}
        </button>
      </div>
    </aside>
  );
}
