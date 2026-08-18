"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { formatPrice } from "@/lib/format";

const COLORS = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
  "var(--color-chart-5)",
  "var(--color-accent)",
  "var(--color-muted-foreground)",
  "var(--color-border)",
];

export function CategoryDonut({ data }: { data: { name: string; value: number }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-[180px_1fr] sm:items-center">
      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={50} outerRadius={78} paddingAngle={2}>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="var(--color-card)" strokeWidth={2} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: "var(--color-popover)",
              border: "1px solid var(--color-border)",
              borderRadius: 10,
              fontSize: 13,
            }}
            formatter={(value, name) => [formatPrice(Number(value)), String(name)]}
          />
        </PieChart>
      </ResponsiveContainer>
      <ul className="space-y-2">
        {data.map((entry, i) => (
          <li key={entry.name} className="flex items-center justify-between gap-2 text-sm">
            <span className="flex items-center gap-2 text-foreground">
              <span
                className="size-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: COLORS[i % COLORS.length] }}
              />
              {entry.name}
            </span>
            <span className="font-medium text-muted-foreground tabular-nums">
              {formatPrice(entry.value)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
