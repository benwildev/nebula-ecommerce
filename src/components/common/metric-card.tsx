import type { LucideIcon } from "lucide-react";
import { AnimatedCounter } from "@/components/common/animated-counter";
import { cn } from "@/lib/utils";

export function MetricCard({
  label,
  value,
  prefix,
  suffix,
  decimals,
  icon: Icon,
  trend,
  className,
}: {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  icon?: LucideIcon;
  trend?: { value: number; positive: boolean };
  className?: string;
}) {
  return (
    <div className={cn("rounded-2xl border border-border bg-card p-5", className)}>
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
        {Icon && <Icon className="size-4 text-muted-foreground" strokeWidth={1.5} />}
      </div>
      <p className="mt-2 font-heading text-2xl font-semibold text-foreground">
        <AnimatedCounter value={value} prefix={prefix} suffix={suffix} decimals={decimals} />
      </p>
      {trend && (
        <p className={cn("mt-1.5 text-xs font-medium", trend.positive ? "text-success" : "text-destructive")}>
          {trend.positive ? "+" : ""}
          {trend.value}% vs last month
        </p>
      )}
    </div>
  );
}
