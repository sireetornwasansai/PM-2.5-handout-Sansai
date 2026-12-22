import { BookOpen, Users } from "lucide-react";
import type { Stats } from "@/lib/stats";

const n = (v?: number) => (v === undefined ? "–" : v.toLocaleString("th-TH"));

export default function StatsCards({ stats }: { stats: Stats | null }) {
  const cards = [
    { label: "ยอดเข้าชม", value: stats?.visits, unit: "ครั้ง", Icon: Users, style: "bg-teal-700" },
    { label: "ยอดเปิดอ่าน", value: stats?.reads, unit: "ครั้ง", Icon: BookOpen, style: "bg-amber-700" },
  ];
  return (
    <div className="mx-auto w-full max-w-sm">
      <div className="grid grid-cols-2 gap-3">
        {cards.map(({ label, value, unit, Icon, style }) => (
          <div key={label} className={`rounded-2xl p-3 text-center text-white shadow ${style}`}>
            <p className="flex items-center justify-center gap-1.5 font-semibold">
              <Icon className="size-5" aria-hidden /> {label}
            </p>
            <p className="text-4xl font-bold tabular-nums">{n(value)}</p>
            <p className="text-sm">{unit}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-center text-sm text-muted-foreground">ผู้เข้าชม {n(stats?.visitors)} คน</p>
    </div>
  );
}
