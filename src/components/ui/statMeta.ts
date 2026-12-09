export const statusColorMap: Record<string, string> = {
  todo: "#94a3b8",
  "in-progress": "#f59e0b",
  "in-review": "#8b5cf6",
  done: "#10b981",
  passed: "#10b981",
  failed: "#ef4444",
  blocked: "#f59e0b",
  "not-run": "#cbd5e1",
  open: "#ef4444",
  resolved: "#10b981",
  closed: "#64748b",
  critical: "#dc2626",
  high: "#ea580c",
  medium: "#2563eb",
  low: "#94a3b8",
  functional: "#2563eb",
  integration: "#8b5cf6",
  regression: "#f59e0b",
  ui: "#10b981",
  performance: "#ef4444",
  security: "#475569",
};

export const TASK_STATUSES = ["todo", "in-progress", "in-review", "done"] as const;
export const TEST_STATUSES = ["passed", "failed", "blocked", "not-run"] as const;
export const PRIORITIES = ["low", "medium", "high", "critical"] as const;
export const SEVERITIES = ["critical", "high", "medium", "low"] as const;
export const DEFECT_STATUSES = ["open", "in-progress", "resolved", "closed"] as const;
export const TEST_TYPES = ["functional", "integration", "regression", "ui", "performance", "security"] as const;
export const ROLES = ["admin", "project-manager", "developer", "qa-engineer", "viewer"] as const;
