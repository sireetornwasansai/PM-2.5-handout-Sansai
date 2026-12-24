import type { ReactNode } from "react";
import { Phone } from "lucide-react";
import ShareButton from "@/components/share-button";
import ManualPreview from "@/components/manual-preview";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl bg-card p-5 shadow-sm ring-1 ring-teal-900/10 md:p-8">
      <h2 className="mb-4 border-l-4 border-teal-700 pl-3 text-xl font-bold text-teal-800 md:text-2xl">{title}</h2>
      <div className="space-y-3 leading-relaxed">{children}</div>
    </section>
  );
}

function Danger({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-lg border-l-4 border-red-600 bg-red-50 p-4">
      <h3 className="mb-2 font-bold text-red-700">{title}</h3>
      <ul className="list-disc space-y-1 pl-5">{items.map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  );
}

const levels = [
  ["สีฟ้า", "0 – 15.0", "คุณภาพอากาศดีมาก", "ฝุ่นน้อยมาก ทำกิจกรรมกลางแจ้งได้ตามปกติ", "bg-sky-100 text-sky-800"],
  ["สีเขียว", "15.1 – 25.0", "คุณภาพอากาศดี", "ทำกิจกรรมกลางแจ้งได้ตามปกติ กลุ่มเสี่ยงสังเกตอาการหากออกกำลังกายนาน", "bg-green-100 text-green-800"],
  ["สีเหลือง", "25.1 – 37.5", "ปานกลาง", "ประชาชนทั่วไปทำกิจกรรมได้ตามปกติ ส่วนกลุ่มเสี่ยงควรลดเวลาทำกิจกรรมกลางแจ้งและสังเกตอาการผิดปกติ", "bg-yellow-100 text-yellow-800"],
  ["สีส้ม", "37.6 – 75.0", "เริ่มมีผลกระทบต่อสุขภาพ", "ทุกคนควรลดเวลาทำกิจกรรมกลางแจ้ง สวมหน้ากากป้องกันฝุ่นเมื่อออกนอกบ้าน ส่วนกลุ่มเสี่ยงควรงดกิจกรรมกลางแจ้งและเฝ้าระวังอาการใกล้ชิด", "bg-orange-100 text-orange-800"],
  ["สีแดง", "75.1 ขึ้นไป", "มีผลกระทบต่อสุขภาพ", "งดกิจกรรมกลางแจ้งทุกคน สวมหน้ากากป้องกันฝุ่นตลอดเวลาเมื่ออยู่นอกอาคาร หากมีอาการผิดปกติให้รีบพบแพทย์หรือปรึกษาเจ้าหน้าที่สาธารณสุขทันที", "bg-red-100 text-red-800"],
];

const tips = [
  ["😷", "สวมหน้ากากที่ได้มาตรฐาน"],
  ["🏠", "ปิดหน้าต่าง ลดฝุ่นเข้าบ้าน"],
  ["🌀", "ใช้เครื่องฟอกอากาศเมื่อเป็นไปได้"],
  ["🚫", "หลีกเลี่ยงกิจกรรมกลางแจ้งเมื่อฝุ่นสูง"],
  ["🥛", "ดื่มน้ำสะอาด ดูแลสุขภาพ"],
];

const riskGroups = [
  ["เด็กเล็ก", "ระบบทางเดินหายใจและภูมิคุ้มกันยังพัฒนาไม่เต็มที่ สังเกตอาการซึม งอแงผิดปกติ หายใจเร็ว หรือไอถี่"],
  ["ผู้สูงอายุ", "มักมีโรคประจำตัวและภูมิต้านทานลดลง หมั่นสังเกตอาการอ่อนเพลีย ไอ หรืออาการของโรคเดิมที่กำเริบ"],
  ["หญิงตั้งครรภ์", "ลดการสัมผัสฝุ่นและดูแลสุขภาพให้แข็งแรง หากมีอาการผิดปกติหรือหายใจลำบากควรรีบปรึกษาแพทย์"],
  ["ผู้มีโรคประจำตัว", "โดยเฉพาะโรคหอบหืด โรคปอดอุดกั้นเรื้อรัง/ถุงลมโป่งพอง โรคหัวใจและหลอดเลือด และโรคภูมิแพ้"],
  ["ผู้ทำงานกลางแจ้ง", "เช่น เกษตรกร คนงานก่อสร้าง ผู้ขับขี่รถรับจ้าง สวมหน้ากากที่ได้มาตรฐาน พักในร่มเป็นระยะ และสังเกตอาการตนเอง"],
];

export default function ManualContent() {
  return (
    <article className="mx-auto w-full max-w-3xl space-y-6 text-base md:text-lg">
      <p>
        คู่มือฉบับนี้จัดทำขึ้นเพื่อให้ อสม. ในพื้นที่ 8 จังหวัดเขตสุขภาพที่ 1 (เชียงใหม่ เชียงราย ลำปาง ลำพูน แพร่ น่าน พะเยา และแม่ฮ่องสอน)
        ใช้เป็นแนวทางในการให้คำแนะนำ ปฐมพยาบาลเบื้องต้นแก่ผู้ได้รับผลกระทบจากฝุ่น PM 2.5 และสังเกตสัญญาณอันตรายเพื่อส่งต่อ รพ.⁠สต.
        หรือโรงพยาบาลในพื้นที่ได้อย่างทันท่วงที
      </p>

      <Section title="1. อ่านค่าฝุ่นให้เป็น เตือนคนในบ้านได้ทัน (5 สีเตือนภัย)">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/pm25-levels-header.jpg" alt="ระดับสีฝุ่น PM 2.5 และแนวทางปฏิบัติตัว" className="w-full rounded-lg" />
        <p className="text-sm text-muted-foreground">ค่า PM 2.5 เฉลี่ย 24 ชั่วโมง หน่วยเป็นไมโครกรัมต่อลูกบาศก์เมตร (มคก./ลบ.ม.)</p>
        <ul className="space-y-2">
          {levels.map(([color, range, meaning, advice, style]) => (
            <li key={color} className={`rounded-lg p-4 ${style}`}>
              <p className="flex flex-wrap items-baseline justify-between gap-x-3 font-bold">
                <span>{color}: {meaning}</span>
                <span className="text-2xl tabular-nums">{range}</span>
              </p>
              <p className="text-foreground">{advice}</p>
            </li>
          ))}
        </ul>
        <h3 className="font-bold text-teal-800">คำแนะนำเพิ่มเติมเพื่อสุขภาพที่ดี</h3>
        <ul className="grid grid-cols-2 gap-2 text-center sm:grid-cols-5">
          {tips.map(([icon, text]) => (
            <li key={text} className="rounded-lg bg-sky-50 p-3 text-base last:col-span-2 sm:last:col-span-1">
              <span className="block text-3xl" aria-hidden>{icon}</span>
              {text}
            </li>
          ))}
        </ul>
        <div className="flex flex-col items-center gap-2 rounded-lg bg-sky-50 p-4 text-center">
          <p className="font-bold">ตรวจค่าฝุ่นแบบเรียลไทม์ที่ Air4Thai</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/qr-air4thai.png" alt="คิวอาร์โค้ดเปิดเว็บ Air4Thai" className="w-40 rounded-lg" />
          <a href="http://air4thai.pcd.go.th" target="_blank" rel="noreferrer" className="rounded-full bg-teal-700 px-6 py-3 font-semibold text-white">
            เปิด air4thai.pcd.go.th
          </a>
        </div>
        <p className="text-sm text-muted-foreground">
          ติดตามสถานการณ์ค่าฝุ่นและคำแนะนำเพิ่มเติมได้ทางระบบรายงานด้านการแพทย์และสาธารณสุข (เช่น{" "}
          <a className="underline" href="https://pm25.moph.go.th" target="_blank" rel="noreferrer">pm25.moph.go.th</a>) หรือสายด่วนกรมอนามัย โทร. 1478
        </p>
      </Section>

      <Section title="2. ดูแลผู้มีอาการทางตา (ตาอักเสบ / เคืองตา / ตาแดง)">
        <p><strong>อาการที่พบบ่อย:</strong> แสบตา เคืองตา ตาแดง น้ำตาไหล หรือรู้สึกราวกับมีเศษฝุ่นเข้าตา</p>
        <ol className="list-decimal space-y-1 pl-5">
          <li><strong>ห้ามขยี้ตาเด็ดขาด</strong> เพราะจะทำให้กระจกตาถลอกหรืออักเสบมากขึ้น</li>
          <li>ล้างตาหรือหยอดด้วยน้ำสะอาด น้ำเกลือปราศจากเชื้อ (Normal Saline) หรือน้ำตาเทียมตามคำแนะนำของบุคลากรทางการแพทย์</li>
          <li>หลีกเลี่ยงการใส่เลนส์สัมผัส (คอนแท็กต์เลนส์)ชั่วคราว และลดการอยู่ในที่โล่งแจ้งหรือมีลมฝุ่น</li>
          <li>พักสายตา และประคบเย็นเบา ๆ หากรู้สึกเคืองตา</li>
        </ol>
        <Danger title="สัญญาณอันตรายทางตา (ต้องรีบส่งต่อ รพ.⁠สต. / โรงพยาบาล)" items={[
          "ตามัวลง หรือการมองเห็นเปลี่ยนแปลง",
          "ปวดตาอย่างรุนแรง สู้แสงไม่ได้",
          "มีขี้ตาข้นสีเขียวหรือเหลืองมาก หรือเปลือกตาบวมแดงมาก",
          "ดูแลเบื้องต้นแล้วอาการไม่ดีขึ้นภายใน 24 ชั่วโมง",
        ]} />
      </Section>

      <Section title="3. รับมือเมื่อมีอาการเลือดกำเดาไหล">
        <p>เยื่อบุโพรงจมูกที่แห้งหรืออักเสบจากการสัมผัสฝุ่นและอากาศแห้ง ทำให้เส้นเลือดฝอยแตกง่าย</p>
        <ol className="list-decimal space-y-1 pl-5">
          <li><strong>ให้นั่งตัวตรง และก้มหน้าลงเล็กน้อย</strong> (<em>ห้ามเงยหน้าเด็ดขาด</em> เพื่อป้องกันไม่ให้เลือดไหลลงคอหรือสำลัก)</li>
          <li>บ้วนเลือดหรือน้ำลายในปากออกเบา ๆ ห้ามกลืนเลือดลงท้องเพราะอาจทำให้คลื่นไส้อาเจียน</li>
          <li>ใช้หัวแม่มือและนิ้วชี้ <strong>บีบปีกจมูกส่วนที่นิ่มไว้แน่น ๆ นานต่อเนื่อง 5–10 นาที</strong> และหายใจทางปากแทน</li>
          <li>สามารถประคบเย็นบริเวณสันจมูกหรือหน้าผากร่วมด้วย</li>
          <li>หลังเลือดหยุด ควรงดสั่งน้ำมูกแรง ๆ แคะจมูก หรือก้มยกของหนักชั่วคราว</li>
        </ol>
        <Danger title="สัญญาณอันตราย (ต้องรีบส่งต่อ รพ.⁠สต. / โรงพยาบาล)" items={[
          "บีบจมูกนานเกิน 15–20 นาทีแล้วเลือดยังไม่หยุด",
          "เลือดไหลออกมามากผิดปกติ หรือไหลทั้งสองข้างอย่างรวดเร็ว",
          "มีอาการหน้ามืด วิงเวียน ใจสั่น หรือจะเป็นลม",
          "ผู้ป่วยมีประวัติใช้ยาละลายลิ่มเลือด หรือมีโรคเลือดออกง่าย",
        ]} />
      </Section>

      <Section title="4. อาการทางเดินหายใจและผิวหนัง">
        <h3 className="font-bold">อาการไอ แน่นหน้าอก และหายใจหอบเหนื่อย</h3>
        <ul className="list-disc space-y-1 pl-5">
          <li>พาเข้าห้องที่ปิดมิดชิดหรืออากาศสะอาด เลี่ยงควันธูป ควันบุหรี่ และอากาศเย็นจัด</li>
          <li>ให้นั่งตัวตรง โน้มตัวไปข้างหน้าเล็กน้อย คลายเสื้อผ้าที่รัดแน่น และจิบน้ำอุ่นบ่อย ๆ</li>
          <li><strong>กรณีมีโรคประจำตัว (หอบหืด / ถุงลมโป่งพอง):</strong> ให้รีบใช้ยาพ่นขยายหลอดลมฉุกเฉินประจำตัวตามแผนการรักษาของแพทย์ทันที</li>
        </ul>
        <h3 className="font-bold">อาการผื่นคัน ผื่นแดง ผิวหนังอักเสบ</h3>
        <ul className="list-disc space-y-1 pl-5">
          <li>รีบอาบน้ำชำระล้างฝุ่นและเปลี่ยนเสื้อผ้าทันทีหลังกลับเข้าบ้าน ใช้สบู่อ่อนโยนไม่มีน้ำหอม เลี่ยงน้ำอุ่นจัด</li>
          <li>ซับตัวให้แห้งเบา ๆ ทาครีมบำรุงเพิ่มความชุ่มชื้น และใช้ผ้าชุบน้ำเย็นประคบแทนการเกา</li>
        </ul>
      </Section>

      <Section title="5. ล้างจมูกให้ถูกวิธี ชะล้างฝุ่น PM 2.5 (5 ขั้นตอน)">
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong>เตรียมอุปกรณ์ให้พร้อม:</strong> ล้างมือให้สะอาด ใช้ <strong>น้ำเกลือปราศจากเชื้อ (0.9% Normal Saline)</strong> เท่านั้น (ห้ามใช้น้ำเปล่า) ดูดใส่กระบอกฉีดยา (เด็ก 5–10 มล. / ผู้ใหญ่ 10–20 มล.)</li>
          <li><strong>ก้มหน้าเหนืออ่างล้างหน้า:</strong> ยืนหรือนั่งก้มหน้าลงเล็กน้อย แล้วเอียงศีรษะให้รูจมูกข้างที่จะล้างอยู่ด้านบน</li>
          <li><strong>กลั้นหายใจ แล้วดันน้ำเกลือเบา ๆ:</strong> วางปลายกระบอกฉีดยาแนบรูจมูก กลั้นหายใจและอ้าปากค้างไว้ ค่อย ๆ ดันน้ำเกลือเข้าอย่างนุ่มนวล ให้น้ำไหลออกอีกข้างหรือทางปาก</li>
          <li><strong>สั่งน้ำมูกออกเบา ๆ:</strong> สั่งน้ำเกลือและน้ำมูกที่ค้างอยู่ออกเบา ๆ (ห้ามอุดจมูกข้างหนึ่งแล้วสั่งแรง ๆ เพราะจะทำให้หูอื้อ)</li>
          <li><strong>ทำซ้ำอีกข้างและล้างอุปกรณ์:</strong> ล้างรูจมูกอีกข้างจนน้ำเกลือใส หายใจโล่งขึ้น แล้วล้างกระบอกฉีดยาด้วยน้ำสะอาด ผึ่งให้แห้ง</li>
        </ol>
        <p className="rounded-lg border-l-4 border-teal-700 bg-teal-50 p-4">
          <strong>ข้อควรจำในการล้างจมูก:</strong> ล้างแค่วันละ 1–2 ครั้ง | <strong>ห้ามใช้น้ำเปล่าล้างจมูก</strong> | หากปวดหูหรือเลือดกำเดาไหลไม่หยุด ให้หยุดทำทันที
        </p>
      </Section>

      <Section title="6. 5 กลุ่มเสี่ยง ลงพื้นที่เยี่ยมบ้านต้องเช็กใครบ้าง">
        <dl className="space-y-3">
          {riskGroups.map(([group, advice], i) => (
            <div key={group} className="rounded-lg bg-muted p-4">
              <dt className="font-bold">{i + 1}. {group}</dt>
              <dd>{advice}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="7. ป้องกันฝุ่นเข้าตัว และจัด “ห้องปลอดฝุ่น” ในบ้าน">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>การสวมหน้ากาก:</strong> เลือกหน้ากากที่กรองฝุ่นขนาดเล็กได้เหมาะสม (เช่น N95 หรือหน้ากากอนามัยที่มีแผ่นกรองได้มาตรฐาน) สวมคลุมทั้งจมูกและปาก แนบสนิทกับใบหน้า ไม่มีช่องว่างด้านข้าง</li>
          <li><strong>ปิดบ้านให้มิดชิด:</strong> ปิดประตูและหน้าต่างในช่วงที่ค่าฝุ่นสูง งดจุดธูป เทียน หรือปิ้งย่างในที่อับ</li>
          <li><strong>ทำความสะอาดถูกวิธี: เช็ดถูด้วยผ้าชุบน้ำหมาด ๆ</strong> แทนการกวาดแห้งหรือใช้ไม้ขนไก่ที่ทำให้ฝุ่นฟุ้งกระจาย</li>
          <li><strong>ลดฝุ่นในห้อง:</strong> หากมีเครื่องฟอกอากาศหรือพัดลมกรองฝุ่นแบบทำเอง (DIY) ให้เปิดใช้งานในห้องที่ปิดมิดชิดและหมั่นตรวจสอบแผ่นกรอง</li>
        </ul>
      </Section>

      <Section title="8. เช็กลิสต์อาการฉุกเฉิน — ส่งต่อให้ทันเวลา">
        <p>รีบประสานส่งต่อ รพ.⁠สต. หรือโรงพยาบาลในพื้นที่ทันที หากพบอาการข้อใดข้อหนึ่งต่อไปนี้:</p>
        <ul className="space-y-2">
          {[
            "หายใจลำบาก หอบเหนื่อย พูดได้ทีละคำ หรือหายใจมีเสียงหวีดรุนแรง",
            "แน่นหน้าอก เจ็บหน้าอก ใจสั่น หรือมีอาการหน้ามืด เป็นลม หมดสติ",
            "ริมฝีปากหรือปลายนิ้วเริ่มเขียวคล้ำ หรือผื่นลมพิษลุกลามร่วมกับหน้าบวม ปากบวม",
            "เลือดกำเดาไหลไม่หยุดเกิน 15–20 นาที หรือไหลมากผิดปกติ",
            "ตาแดงรุนแรง ปวดตา ตามัวลง หรือมีขี้ตาข้นผิดปกติ",
            "ผู้ป่วยโรคประจำตัวมีอาการกำเริบและอาการไม่ดีขึ้นหลังใช้ยาพ่นเบื้องต้น",
          ].map((t) => (
            <li key={t}>
              <label className="flex items-start gap-3 rounded-lg bg-red-50 p-3">
                <input type="checkbox" className="mt-1.5 size-4 shrink-0 accent-red-600" />
                <span>{t}</span>
              </label>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="9. ช่องทางติดต่อด่วนและประสานงาน">
        {[
          ["1669", "เจ็บป่วยฉุกเฉิน (ฟรี ตลอด 24\u00a0ชั่วโมง)", "bg-red-600 hover:bg-red-700"],
          ["1478", "สายด่วนกรมอนามัย (คำแนะนำด้านฝุ่น PM\u00a02.5)", "bg-teal-700 hover:bg-teal-800"],
        ].map(([number, label, color]) => (
          <a key={number} href={`tel:${number}`} className="flex items-center justify-between gap-4 rounded-lg bg-muted p-4">
            <span>{label}</span>
            <span className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 font-bold text-white ${color}`}>
              <Phone className="size-5" aria-hidden /> โทร {number}
            </span>
          </a>
        ))}
        <p className="rounded-lg bg-muted p-4">หน่วยบริการประจำพื้นที่: รพ.⁠สต. / โรงพยาบาลในพื้นที่ (8 จังหวัดเขตสุขภาพที่ 1)</p>
        <p className="text-center text-muted-foreground">ขอบคุณพลัง อสม. ที่ร่วมดูแลสุขภาพคนในชุมชนให้ปลอดภัยจากฝุ่น PM 2.5 อย่างต่อเนื่อง</p>
      </Section>

      <Section title="ดูคู่มือฉบับต้นฉบับ">
        <ManualPreview />
      </Section>

      <Section title="คิวอาร์โค้ด สำหรับแชร์คู่มือ">
        <div className="grid gap-6 text-center sm:grid-cols-2">
          {[
            ["/qr.png", "ทางเลือกที่ 1"],
            ["/qr-alt.png", "ทางเลือกที่ 2"],
          ].map(([src, label]) => (
            <figure key={src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={`คิวอาร์โค้ด เข้าถึงคู่มือ ${label}`} className="mx-auto w-56" />
              <figcaption className="mt-2 font-semibold">{label}</figcaption>
            </figure>
          ))}
        </div>
        <div className="text-center">
          <a href="/qr-card.png" download="QR_PM25.png" className="inline-block rounded-full bg-teal-700 px-6 py-3 font-semibold text-white">
            บันทึกแผ่น คิวอาร์โค้ด
          </a>
        </div>
        <ShareButton />
      </Section>
    </article>
  );
}
