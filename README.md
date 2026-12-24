# คู่มือ อสม. รู้ทันฝุ่น PM 2.5 — เขตสุขภาพที่ 1

Next.js (App Router) + TypeScript + Tailwind CSS v4 + โครงสร้าง shadcn · สถิติเก็บใน Supabase · deploy บน Vercel

## รันในเครื่อง
    npm install
    npm run dev

## โครงสร้าง
| ที่อยู่ | หน้าที่ |
|---|---|
| `components/ui/` | scroll-expansion-hero, book-page-curl |
| `components/site.tsx` | หน้าเปิด (ปกคู่มือ) → หน้าอ่าน และตัวเลขสถิติ |
| `components/manual-content.tsx` | เนื้อหาคู่มือ (แก้ข้อความที่นี่) |
| `app/globals.css` | สไตล์และตัวแปรสี |
| `public/` | PDF และภาพหน้าคู่มือ |

`components/ui` คือที่อยู่ที่ shadcn CLI ใช้วางคอมโพเนนต์ (กำหนดใน `components.json`)
ถ้าใช้ที่อื่น import `@/components/ui/...` จะหาไฟล์ไม่เจอ

ตั้งโปรเจกต์ใหม่แบบเดียวกัน: `npx create-next-app@latest --typescript --tailwind` แล้ว `npx shadcn@latest init`

## สถิติ (Supabase)
ตาราง `page_events` เปิด RLS ไม่ให้อ่านหรือเขียนตรง ใช้ฟังก์ชัน `track_event` และ `get_stats` เท่านั้น
เครื่องเดิมนับได้วันละ 1 ครั้ง (ตามเวลาไทย) · "ผู้เข้าชม" นับตามเบราว์เซอร์ ไม่เก็บข้อมูลส่วนบุคคล
ตัวเลขนี้ใช้ดูแนวโน้ม ผู้ที่ตั้งใจปั่นยอดยังทำได้

ค่าแวดล้อม (ไม่บังคับ): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

## ภาพประกอบ
ภาพพื้นหลังจาก Unsplash (Chiang Mai)
