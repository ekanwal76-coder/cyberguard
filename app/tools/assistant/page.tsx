"use client";
import { useState } from "react";
import Tool from "@/components/tool";

const faqs = [
  { q: "How can I create a strong password?", qUrdu: "ایک مضبوط پاسورڈ کیسے بنائیں؟", a: "Use a password manager and a unique long password or unrelated-word passphrase for every account.", aUrdu: "ہر اکاؤنٹ کے لیے پاس ورڈ مینیجر اور منفرد، لمبا پاسورڈ یا غیر متعلقہ لفظوں والا فقرہ استعمال کریں۔" },
  { q: "What should I do with a suspicious link?", qUrdu: "مشکوک لنک کے ساتھ کیا کریں؟", a: "Do not open or reply to it. Verify through a known channel before taking action.", aUrdu: "لنک نہ کھولیں اور نہ جواب دیں۔ جانا پہچانا اور محفوظ طریقہ استعمال کر کے تصدیق کریں۔" },
  { q: "Does HTTPS mean a site is safe?", qUrdu: "کیا HTTPS کا مطلب محفوظ سائٹ ہے؟", a: "HTTPS encrypts the connection, but it does not prove the owner or content is trustworthy.", aUrdu: "HTTPS کنکشن کو خفیہ کرتا ہے، مگر یہ مالک یا مواد کی بھروسے مندی ثابت نہیں کرتا۔" },
];

export default function Page() {
  const [urdu, setUrdu] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<number | null>(null);
  const matches = faqs.map((item, index) => ({ item, index })).filter(({ item }) => {
    const haystack = `${item.q} ${item.qUrdu} ${item.a} ${item.aUrdu}`.toLowerCase();
    return !query.trim() || query.toLowerCase().split(/\s+/).some((word) => haystack.includes(word));
  });
  return (
    <Tool title="Security FAQ assistant" intro="A non-generative, lesson-based assistant. It runs in the browser and does not send messages to an AI provider.">
      <div className="flex flex-wrap gap-2"><button className="btn" aria-pressed={!urdu} onClick={() => setUrdu(false)}>English</button><button className="btn" aria-pressed={urdu} onClick={() => setUrdu(true)}>Urdu</button></div>
      <label htmlFor="faq-query" className="mt-4 block">Search a question</label><input id="faq-query" value={query} onChange={(e) => { setQuery(e.target.value); setSelected(null); }} className="mt-1 min-h-11 w-full rounded-lg border border-line bg-card px-3" />
      <div className="mt-4 grid gap-2">{matches.map(({ item, index }) => <button type="button" key={item.q} className="btn w-full justify-start" onClick={() => setSelected(index)}>{urdu ? item.qUrdu : item.q}</button>)}</div>
      {matches.length === 0 && <p role="status" className="mt-4">No matching local lesson found. Try password, link, or HTTPS.</p>}
      {selected !== null && faqs[selected] && <article className="mt-5 rounded-xl border border-line bg-card p-5" aria-live="polite"><h3 className="font-head text-xl font-semibold">{urdu ? faqs[selected].qUrdu : faqs[selected].q}</h3><p className="mt-2 text-muted">{urdu ? faqs[selected].aUrdu : faqs[selected].a}</p></article>}
    </Tool>
  );
}
