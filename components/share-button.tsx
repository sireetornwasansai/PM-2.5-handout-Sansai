"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

const URL_ = "https://pm25healthregion1.vercel.app";

export default function ShareButton() {
  const [message, setMessage] = useState("");

  const share = async () => {
    setMessage("");
    try {
      if (navigator.share) {
        await navigator.share({ title: "คู่มือ อสม. รู้ทันฝุ่น PM\u00a02.5", url: URL_ });
        return;
      }
    } catch (error) {
      if ((error as Error).name === "AbortError") return; // the reader closed the share sheet
    }
    try {
      await navigator.clipboard.writeText(URL_);
      setMessage("คัดลอกลิงก์แล้ว นำไปวางในแชตได้เลย");
    } catch {
      setMessage(`คัดลอกลิงก์นี้เพื่อส่งต่อ: ${URL_}`);
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        onClick={share}
        className="flex items-center gap-2 rounded-full border-2 border-teal-700 bg-white px-10 py-2.5 font-display text-lg font-medium shadow-md text-teal-800 hover:bg-teal-50"
      >
        {message.startsWith("คัดลอกลิงก์แล้ว") ? <Check className="size-5" aria-hidden /> : <Share2 className="size-5" aria-hidden />}
        แชร์คู่มือ
      </button>
      <p role="status" className="break-all text-center text-sm text-muted-foreground">{message}</p>
    </div>
  );
}
