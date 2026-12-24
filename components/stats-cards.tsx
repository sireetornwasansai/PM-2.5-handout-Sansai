import { BookOpen, Users } from "lucide-react";
import type { Stats } from "@/lib/stats";

const n = (v?: number) => (v === undefined ? "–" : v.toLocaleString("th-TH"));

export default function StatsCards({ stats }: { stats: Stats | null }) {
  const cards = [
    { label: "ยอดเข้าชม", value: stats?.visits, unit: "ครั้ง", Icon: Users, style: "bg-gradient-to-b from-teal-600 to-teal-800" },
    { label: "ยอดเปิดอ่าน", value: stats?.reads, unit: "ครั้ง", Icon: BookOpen, style: "bg-gradient-to-b from-orange-600 to-orange-700" },
  ];
  return (
    <div className="mx-auto w-full max-w-sm text-center">
      <div className="grid grid-cols-2 gap-3">
        {cards.map(({ label, value, unit, Icon, style }) => (
          <p key={label} className={`flex items-center justify-center gap-3 rounded-full border-2 border-white py-1.5 font-display text-white shadow-md ${style}`}>
            <Icon className="size-8 shrink-0" aria-hidden />
            <span className="text-left text-sm leading-tight">
              {label}
              <span className="block">
                <strong className="text-2xl font-semibold tabular-nums">{n(value)}</strong> {unit}
              </span>
            </span>
          </p>
        ))}
      </div>
    </div>
  );
}
