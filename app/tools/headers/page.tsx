"use client";
import { useState } from "react";
import Tool from "@/components/tool";

const sample = `Strict-Transport-Security: max-age=31536000; includeSubDomains
Content-Security-Policy: default-src 'self'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), camera=()`;

export default function Page() {
  const [input, setInput] = useState(sample);
  const [ran, setRan] = useState(true);
  const headers = new Map(input.split("\n").map((line) => line.split(/:\s*/, 2)).filter((parts) => parts.length === 2).map(([name, value]) => [name.trim().toLowerCase(), value.trim()]));
  const checks = [
    ["strict-transport-security", "HSTS", "Helps browsers keep future requests on HTTPS."],
    ["content-security-policy", "Content Security Policy", "Adds a browser-enforced allowlist for page resources."],
    ["x-content-type-options", "MIME sniffing protection", "Prevents browsers from guessing a different resource type."],
    ["referrer-policy", "Referrer policy", "Limits which page details are sent to other sites."],
    ["permissions-policy", "Permissions policy", "Restricts powerful browser features to authorized contexts."],
  ] as const;
  return (
    <Tool title="HTTP security headers analyzer" intro="Paste response headers manually. This local education tool does not fetch the supplied site.">
      <label htmlFor="headers">Header text</label>
      <textarea id="headers" rows={9} value={input} onChange={(e) => { setInput(e.target.value); setRan(false); }} className="mt-1 w-full rounded-lg border border-line bg-card p-3 font-mono text-sm" />
      <button className="btn btn-main mt-3" onClick={() => setRan(true)}>Analyze pasted headers</button>
      {ran && <div className="mt-5 grid gap-3">
        {checks.map(([name, title, why]) => {
          const present = headers.has(name);
          return <article key={name} className="rounded-lg border border-line bg-card p-4"><p><b>{title}: </b>{present ? "Present" : "Missing"}</p><p className="mt-1 text-sm text-muted">{why}</p>{present && <p className="mt-1 break-all font-mono text-xs">{headers.get(name)}</p>}</article>;
        })}
      </div>}
    </Tool>
  );
}
