import { BookOpen, Users } from "lucide-react";
import type { Stats } from "@/lib/stats";

const n = (v?: number) => (v === undefined ? "–" : v.toLocaleString("th-TH"));

export default function StatsCards({ stats }: { stats: Stats | null }) {
  const cards = [
    { label: "ยอดเข้าชม", value: stats?.visits, unit: "ครั้ง", Icon: Users, style: "bg-teal-700" },
    { label: "ยอดเปิดอ่าน", value: stats?.reads, unit: "ครั้ง", Icon: BookOpen, style: "bg-amber-700" },
  ];
  return (
    <div className="mx-auto w-full max-w-sm text-center">
      <div className="flex justify-center gap-2">
        {cards.map(({ label, value, unit, Icon, style }) => (
          <p key={label} className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-sm text-white shadow-sm ${style}`}>
            <Icon className="size-4" aria-hidden />
            {label}
            <strong className="text-base tabular-nums">{n(value)}</strong>
            {unit}
          </p>
        ))}
      </div>
      <p className="mt-1 text-xs text-muted-foreground">ผู้เข้าชม {n(stats?.visitors)} คน</p>
    </div>
  );
}
