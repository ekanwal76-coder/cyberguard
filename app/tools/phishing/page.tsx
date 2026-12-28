"use client";
import { useState } from "react";
import Tool from "@/components/tool";
import { useSaved } from "@/lib/useSaved";

const cases = [
  { id: "bank", sender: "alerts@examp1e-bank.test", subject: "Urgent account notice", body: "Your account closes in 1 hour. Verify now.", question: "Which warning sign deserves the most attention?", options: ["A lookalike sender and false urgency", "It mentions an account", "It is short"], answer: 0, why: "The digit 1 replaces a letter in the sender, and the deadline pressures you to act without checking." },
  { id: "parcel", sender: "delivery@parcel.test", subject: "Delivery fee required", body: "Pay a small fee to release your parcel.", link: "http://parcel.test.pay-now.example", question: "What should you notice about the link?", options: ["It is about a parcel", "The link's actual domain does not match the sender", "The fee is small"], answer: 1, why: "Read a hostname from the right: this link belongs to pay-now.example, not parcel.test. Do not visit suspicious links to investigate them." },
  { id: "boss", sender: "director.office@freemail.test", subject: "Need a quick favor", body: "I am in a meeting. Buy gift cards and send me the codes. Keep it private.", question: "What is the strongest warning sign?", options: ["The mention of a meeting", "The polite tone", "Secrecy and a request for gift card codes"], answer: 2, why: "Secrecy and unusual payment requests are strong warning signs. Verify through a contact method you already know." },
];

export default function Page() {
  const [done, save, error] = useSaved("cs-phishing");
  const [picked, setPicked] = useState<Record<string, number>>({});
  return (
    <Tool title="Phishing lab" intro="Fictional emails. Pick the strongest warning sign. Your solved challenges are saved in this browser.">
      <p aria-live="polite" className="font-semibold">Quiz score: {done ? done.length : "…"} / {cases.length}</p>
      {error && <p role="status" className="mt-2 text-muted">{error}</p>}
      {done && cases.map((c) => (
        <fieldset key={c.id} className="mt-4 rounded-xl border border-line bg-card p-4">
          <legend className="px-1 font-semibold">{done.includes(c.id) ? "Challenge complete" : "Challenge"}</legend>
          <p><b>From:</b> {c.sender}</p>
          <p><b>Subject:</b> {c.subject}</p>
          <p className="mt-2">{c.body}</p>
          {c.link && <p className="mt-2 break-all font-mono text-sm"><b>Link shown in message (not clickable):</b> {c.link}</p>}
          <p className="mt-4 font-semibold">{c.question}</p>
          {c.options.map((option, index) => <button type="button" key={option} className="btn mt-2 w-full justify-start py-2 text-left" aria-pressed={picked[c.id] === index} onClick={() => { setPicked({ ...picked, [c.id]: index }); if (index === c.answer && !done.includes(c.id)) save([...done, c.id]); }}>{option}</button>)}
          {c.id in picked && <p role="status" className="mt-3">{picked[c.id] === c.answer ? "Correct. " : "Review the warning sign. "}Answer: {c.options[c.answer]}. {c.why}</p>}
        </fieldset>
      ))}
    </Tool>
  );
}
