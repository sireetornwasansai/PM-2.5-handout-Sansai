import type { Metadata } from "next";
import { Mitr, Sarabun } from "next/font/google";
import "./globals.css";

const thai = Sarabun({ subsets: ["thai", "latin"], weight: ["400", "600", "700"], variable: "--font-thai" });

const display = Mitr({ subsets: ["thai", "latin"], weight: ["400", "500", "600"], variable: "--font-mitr" });

export const metadata: Metadata = {
  title: "คู่มือ อสม. รู้ทันฝุ่น PM 2.5 | เขตสุขภาพที่ 1",
  description: "การดูแลผู้มีอาการเบื้องต้น และการเฝ้าระวังคนในชุมชน 8 จังหวัดภาคเหนือตอนบน",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={`${thai.variable} ${display.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
