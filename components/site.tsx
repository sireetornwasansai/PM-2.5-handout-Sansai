"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpen, ChevronRight, House } from "lucide-react";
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

function Spark({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 32" className={`pointer-events-none absolute h-8 w-6 stroke-amber-400 ${className}`} strokeWidth="4" strokeLinecap="round" aria-hidden>
      <path d="M4 8 11 3M7 17l13-3M5 26l10 4" />
    </svg>
  );
}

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
      <main className="flex min-h-dvh flex-col items-center gap-4 relative isolate overflow-hidden bg-[#e3f7f8] px-4 pt-6 pb-20">
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-1/2 bg-[url(/bg.jpg)] bg-[length:100%_auto] bg-top bg-no-repeat sm:bg-cover [mask-image:linear-gradient(to_bottom,black_65%,transparent)]" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-[url(/bg.jpg)] bg-[length:100%_auto] bg-bottom bg-no-repeat sm:bg-cover [mask-image:linear-gradient(to_top,black_65%,transparent)]" />
        <header className="text-center [text-shadow:0_0_10px_#fff,0_0_4px_#fff]">
          <h1 className="font-display text-teal-900">
            <AnimatedText text={"คู่มือ\u00a0อสม."} className="text-2xl font-semibold" staggerDelay={0.06} />
            <span className="relative mx-auto block w-fit px-8">
              <Spark className="top-2 left-0 -scale-x-100" />
              <AnimatedText text="รู้ทันฝุ่น" className="text-5xl leading-snug font-semibold text-teal-700 sm:text-6xl" delay={0.35} staggerDelay={0.07} />
              <Spark className="top-2 right-0" />
            </span>
            <AnimatedText
              text={"PM\u00a02.5"}
              animationType="words"
              className="mx-auto w-fit rounded-full bg-teal-800 px-8 text-3xl leading-normal font-semibold text-white shadow-md [text-shadow:none]"
              delay={0.8}
            />
          </h1>
          <p className="mt-2 flex items-center justify-center gap-3 font-display font-medium text-teal-900 before:h-0.5 before:w-12 before:bg-teal-700/60 after:h-0.5 after:w-12 after:bg-teal-700/60">
            {"เขตสุขภาพที่\u00a01"}
          </p>
        </header>
        <StatsCards stats={stats} />
        <BookPageCurl book={book} openSignal={openSignal} onOpenChange={handleOpenChange} />
        <div className="relative w-full max-w-xs px-6">
          <Spark className="top-1/2 left-0 -translate-y-1/2 -scale-x-100" />
          <button
            onClick={() => setOpenSignal((v) => v + 1)}
            className="flex w-full items-center justify-center gap-3 rounded-full border-2 border-white bg-gradient-to-b from-teal-600 to-teal-900 py-3.5 font-display text-xl font-medium text-white shadow-lg shadow-teal-900/30 transition active:scale-95"
          >
            <BookOpen className="size-6" aria-hidden /> เปิดอ่านคู่มือ
            <ChevronRight className="size-5" aria-hidden />
          </button>
          <Spark className="top-1/2 right-0 -translate-y-1/2" />
        </div>
        <ShareButton />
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
    </main>
  );
}
