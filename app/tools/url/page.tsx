"use client";
import { useState } from "react";
import Tool from "@/components/tool";
import { inspectUrl } from "@/lib/url";

export default function Page() {
  const [v, setV] = useState("");
  const r = v.trim() ? inspectUrl(v) : null;
  return (
    <Tool title="URL security checker" intro="Reads the structure of a link without visiting it. It cannot detect malware or check a site's reputation. HTTPS encrypts the connection but does not prove a site is trustworthy.">
      <label htmlFor="u">Web address</label>
      <input id="u" value={v} maxLength={2000} onChange={(e) => setV(e.target.value)} placeholder="http://bank.example@192.0.2.1/login" className="mt-1 min-h-11 w-full rounded-lg border border-line bg-card px-3 font-mono" />
      <div aria-live="polite" className="mt-4">
        {v.trim() && !r && <p>Enter a valid http or https address.</p>}
        {r && <>
          <p className="break-all">Actual host: <b>{r.host}</b></p>
          <ul className="list-disc pl-5">{r.notes.map((n) => <li key={n}>{n}</li>)}</ul>
          {!r.notes.length && <p>None of these basic patterns found. This does not mean the link is safe.</p>}
        </>}
      </div>
    </Tool>
  );
}
