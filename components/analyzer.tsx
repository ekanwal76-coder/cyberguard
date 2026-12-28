"use client";
import { useState } from "react";
import { analyze } from "@/lib/password";

export default function Analyzer() {
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const r = analyze(pw);
  return (
    <div className="min-w-0 rounded-2xl border border-line bg-card p-6">
      <label htmlFor="pw" className="font-semibold">Test a made-up password</label>
      <div className="mt-2 flex gap-2">
        <input id="pw" type={show ? "text" : "password"} autoComplete="off" spellCheck={false} value={pw} onChange={(e) => setPw(e.target.value)} className="min-h-11 min-w-0 flex-1 rounded-lg border border-line bg-bg px-3 font-mono" />
        <button type="button" className="btn" aria-pressed={show} onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
      </div>
      <div className="mt-4 flex gap-1" role="img" aria-label={pw ? `Estimated password strength: ${r.label}` : "Password strength indicator"}>
        {[0, 1, 2, 3, 4].map((i) => <span key={i} className={`h-2 flex-1 rounded-full ${pw && i <= r.score ? (r.score < 2 ? "bg-amber-500" : "bg-emerald-500") : "bg-line"}`} />)}
      </div>
      <p className="mt-2" aria-live="polite">{pw ? r.label : "Nothing you type leaves this page."}</p>
      {pw && (r.tips.length ? <ul className="mt-2 list-disc pl-5 text-sm text-muted">{r.tips.map((t) => <li key={t}>{t}</li>)}</ul> : <p className="mt-2 text-sm text-muted">Good length so far. Keep it unique and use a password manager.</p>)}
    </div>
  );
}
