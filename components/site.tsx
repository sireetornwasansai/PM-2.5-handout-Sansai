"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpen, House, Phone } from "lucide-react";
import BookPageCurl from "@/components/ui/book-page-curl";
import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";
import StatsCards from "@/components/stats-cards";
import AnimatedText from "@/components/ui/animated-text";
import ShareButton from "@/components/share-button";
import ManualContent from "@/components/manual-content";
import { trackEvent, type Stats } from "@/lib/stats";

const BACKGROUND = "https://images.unsplash.com/photo-1511784515511-89bd28c3ca8f?w=1920&q=80&auto=format&fit=crop";
const MEDIA = "https://images.unsplash.com/photo-1547710272-bcf8cc66bf67?w=1600&q=80&auto=format&fit=crop";

const book = {
  title: "คู่มือ อสม. รู้ทันฝุ่น PM 2.5",
  tagline: "เขตสุขภาพที่ 1",
  credit: "8 จังหวัดภาคเหนือตอน⁠บน",
  genre: "คู่มือพกพา",
  gradient: "from-teal-600 to-emerald-400",
  excerpt: "การดูแลผู้มีอาการเบื้องต้น และการเฝ้าระวังคนในชุมชน",
  coverImage: "/pages/p-1.jpg",
};

export default function Site() {
  const [reading, setReading] = useState(false);
  const [openSignal, setOpenSignal] = useState(0);
  const [stats, setStats] = useState<Stats | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    trackEvent("visit").then((s) => s && setStats(s));
    return () => clearTimeout(timer.current);
  }, []);

  const handleOpenChange = (open: boolean) => {
    clearTimeout(timer.current);
    if (!open) return;
    timer.current = setTimeout(() => {
      window.scrollTo(0, 0);
      setReading(true);
      trackEvent("read").then((s) => s && setStats(s));
    }, 1100);
  };

  const goHome = () => {
    clearTimeout(timer.current);
    setOpenSignal(0); // otherwise the cover would reopen by itself
    setReading(false);
    window.scrollTo(0, 0);
  };

  if (!reading) {
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-4 py-8">
        <header className="text-center">
          <h1 className="text-teal-900">
            <AnimatedText text={"คู่มือ\u00a0อสม."} className="text-2xl font-bold" staggerDelay={0.06} />
            <AnimatedText text="รู้ทันฝุ่น" className="mt-1 text-5xl leading-tight font-bold text-teal-700 sm:text-6xl" delay={0.35} staggerDelay={0.07} />
            <AnimatedText
              text={"PM\u00a02.5"}
              animationType="words"
              className="mx-auto mt-1 w-fit rounded-full bg-teal-700 px-6 py-1 text-3xl font-bold text-white shadow-md sm:text-4xl"
              delay={0.8}
            />
          </h1>
          <p className="mt-2 text-sm font-semibold text-muted-foreground">
            {"เขตสุขภาพที่\u00a01 · 8\u00a0จังหวัดภาคเหนือตอน\u2060บน"}
          </p>
        </header>
        <StatsCards stats={stats} />
        <BookPageCurl book={book} openSignal={openSignal} onOpenChange={handleOpenChange} />
        <button
          onClick={() => setOpenSignal((v) => v + 1)}
          className="flex items-center gap-2 rounded-full bg-teal-700 px-8 py-3 text-lg font-semibold text-white shadow hover:bg-teal-800"
        >
          <BookOpen className="size-5" aria-hidden /> เปิดอ่านคู่มือ
        </button>
        <ShareButton />
        <a href="tel:1669" className="flex items-center gap-2 font-semibold text-red-700">
          <Phone className="size-4" aria-hidden /> เจ็บป่วยฉุกเฉิน โทร 1669
        </a>
      </main>
    );
  }

  return (
    <main>
      <ScrollExpandMedia
        mediaType="image"
        mediaSrc={MEDIA}
        bgImageSrc={BACKGROUND}
        title="คู่มือ อสม. รู้ทันฝุ่น"
        date="PM 2.5 · เขตสุขภาพที่ 1"
        scrollToExpand="เลื่อนลงเพื่ออ่าน ↓"
      >
        <div className="mb-6">
          <StatsCards stats={stats} />
        </div>
        <ManualContent />
        <footer className="mt-10 border-t border-teal-900/10 pt-6">
          <StatsCards stats={stats} />
          <button
            onClick={goHome}
            className="mx-auto mt-6 flex items-center gap-2 rounded-full bg-teal-700 px-8 py-3 text-lg font-semibold text-white"
          >
            <House className="size-5" aria-hidden /> กลับหน้าแรก
          </button>
        </footer>
      </ScrollExpandMedia>
      <button
        onClick={goHome}
        className="fixed top-3 left-3 z-50 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 font-semibold text-teal-900 shadow-lg ring-1 ring-teal-900/15"
      >
        <House className="size-5" aria-hidden /> กลับหน้าแรก
      </button>
      <a
        href="tel:1669"
        className="fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-full bg-red-600 px-4 py-3 font-semibold text-white shadow-lg"
      >
        <Phone className="size-5" aria-hidden /> 1669
      </a>
    </main>
  );
}
