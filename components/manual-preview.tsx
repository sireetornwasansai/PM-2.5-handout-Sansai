"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Download, X } from "lucide-react";

const pages = [1, 2, 3, 4, 5, 6];
const name = (p: number) => (p === 1 ? "ปกคู่มือ" : `หน้า ${p - 1}`);

export default function ManualPreview() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [page, setPage] = useState(1);
  const show = (p: number) => {
    setPage(p);
    dialog.current?.showModal();
  };
  const button = "flex items-center gap-1 rounded-full bg-teal-700 px-4 py-2 font-semibold text-white disabled:opacity-40";

  return (
    <>
      <p>แตะที่หน้าเอกสารเพื่อดูแบบขยาย</p>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {pages.map((p) => (
          <li key={p}>
            <button onClick={() => show(p)} className="w-full text-center text-sm">
              <img src={`/pages/p-${p}.jpg`} alt={`พรีวิว${name(p)}`} loading="lazy" className="w-full rounded-lg shadow ring-1 ring-teal-900/15" />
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
          if (e.key === "ArrowLeft") setPage((v) => Math.max(1, v - 1));
          if (e.key === "ArrowRight") setPage((v) => Math.min(pages.length, v + 1));
        }}
        className="m-auto max-h-[95dvh] w-[min(95vw,640px)] rounded-2xl bg-white p-3 backdrop:bg-black/80"
      >
        <div className="mb-2 flex items-center justify-between gap-2">
          <button className={button} disabled={page === 1} onClick={() => setPage(page - 1)}>
            <ChevronLeft className="size-5" aria-hidden /> ก่อนหน้า
          </button>
          <span className="font-semibold">{name(page)}</span>
          <button className={button} disabled={page === pages.length} onClick={() => setPage(page + 1)}>
            ถัดไป <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
        <img src={`/pages/p-${page}.jpg`} alt={name(page)} className="w-full" />
        <button className={`${button} mx-auto mt-3`} onClick={() => dialog.current?.close()}>
          <X className="size-5" aria-hidden /> ปิด
        </button>
      </dialog>
    </>
  );
}
