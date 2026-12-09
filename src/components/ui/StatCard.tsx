import { cn } from "@/lib/utils";
import { statusColorMap } from "./statMeta";

export function StatCard({
  label,
  value,
  icon,
  delta,
  tone = "blue",
  invertDelta = false,
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  delta?: string;
  tone?: "blue" | "green" | "amber" | "red" | "slate";
  invertDelta?: boolean;
}) {
  const numericDelta = delta ? parseFloat(delta.replace(/[^0-9.-]/g, "")) : null;
  let deltaClass = "text-slate-500";
  if (numericDelta !== null && !isNaN(numericDelta)) {
    const good = invertDelta ? numericDelta < 0 : numericDelta > 0;
    deltaClass = numericDelta === 0 ? "text-slate-500" : good ? "text-emerald-600" : "text-red-600";
  }
  const iconBg: Record<string, string> = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
    red: "bg-red-50 text-red-600",
    slate: "bg-slate-100 text-slate-600",
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">{label}</p>
          <p className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900">{value}</p>
          {delta && (
            <p className={cn("mt-1 text-[11px] font-medium", deltaClass)}>{delta} vs last week</p>
          )}
        </div>
        <span className={cn("rounded-lg p-2", iconBg[tone])}>{icon}</span>
      </div>
    </div>
  );
}
