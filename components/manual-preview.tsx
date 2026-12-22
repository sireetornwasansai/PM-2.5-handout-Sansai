"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Download, X, ZoomIn, ZoomOut } from "lucide-react";

const pages = [1, 2, 3, 4, 5, 6];
const name = (p: number) => (p === 1 ? "ปกคู่มือ" : `หน้า ${p - 1}`);

export default function ManualPreview() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const viewport = useRef<HTMLDivElement>(null);
  const go = (p: number) => {
    setPage(Math.min(pages.length, Math.max(1, p)));
    setZoom(1);
    viewport.current?.scrollTo(0, 0);
  };
  const scale = (z: number) => setZoom(Math.min(4, Math.max(1, z)));
  const show = (p: number) => {
    go(p);
    dialog.current?.showModal();
  };
  const button = "flex items-center gap-1 rounded-full bg-teal-700 px-4 py-2 font-semibold text-white disabled:opacity-40";

  return (
    <>
      <p>แตะที่หน้าเอกสารเพื่อเปิดดู แล้วกดปุ่มขยาย หรือแตะสองครั้งที่หน้า</p>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {pages.map((p) => (
          <li key={p}>
            <button onClick={() => show(p)} className="w-full text-center text-sm">
              <img src={`/pages/p-${p}.jpg`} alt={`ตัวอย่าง${name(p)}`} loading="lazy" className="w-full rounded-lg shadow ring-1 ring-teal-900/15" />
              <span className="mt-1 block">{name(p)}</span>
            </button>
          </li>
        ))}
      </ul>
      <a href="/manual.pdf" download className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-6 py-3 font-semibold text-white">
        <Download className="size-5" aria-hidden /> ดาวน์โหลด PDF
      </a>

      <dialog
        ref={dialog}
        aria-label={name(page)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(page - 1);
          if (e.key === "ArrowRight") go(page + 1);
          if (e.key === "+" || e.key === "=") scale(zoom + 0.5);
          if (e.key === "-") scale(zoom - 0.5);
        }}
        className="m-auto max-h-[95dvh] w-[min(95vw,640px)] rounded-2xl bg-white p-3 backdrop:bg-black/80"
      >
        <div className="mb-2 flex items-center justify-between gap-2">
          <button className={button} disabled={page === 1} onClick={() => go(page - 1)}>
            <ChevronLeft className="size-5" aria-hidden /> ก่อนหน้า
          </button>
          <span className="font-semibold">{name(page)}</span>
          <button className={button} disabled={page === pages.length} onClick={() => go(page + 1)}>
            ถัดไป <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
        <div className="mb-2 flex items-center justify-center gap-3">
          <button className={button} disabled={zoom <= 1} onClick={() => scale(zoom - 0.5)}>
            <ZoomOut className="size-5" aria-hidden /> ย่อ
          </button>
          <span className="w-14 text-center font-semibold tabular-nums" aria-live="polite">{zoom * 100}%</span>
          <button className={button} disabled={zoom >= 4} onClick={() => scale(zoom + 0.5)}>
            <ZoomIn className="size-5" aria-hidden /> ขยาย
          </button>
        </div>
        {/* Scroll or drag to move around a zoomed page */}
        <div ref={viewport} className="max-h-[62dvh] overflow-auto rounded-lg ring-1 ring-teal-900/15">
          <img
            src={`/pages/large/p-${page}.jpg`}
            alt={name(page)}
            onDoubleClick={() => scale(zoom > 1 ? 1 : 2)}
            style={{ width: `${zoom * 100}%` }}
            className="max-w-none cursor-zoom-in"
          />
        </div>
        <button className={`${button} mx-auto mt-3`} onClick={() => dialog.current?.close()}>
          <X className="size-5" aria-hidden /> ปิด
        </button>
      </dialog>
    </>
  );
}
