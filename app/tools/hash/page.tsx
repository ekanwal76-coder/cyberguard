"use client";
import { useState } from "react";
import Tool from "@/components/tool";

export default function Page() {
  const [text, setText] = useState("");
  const [algo, setAlgo] = useState("SHA-256");
  const [out, setOut] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  async function run() {
    setBusy(true);
    setMsg("");
    setOut("");
    try {
      const buf = await crypto.subtle.digest(algo, new TextEncoder().encode(text));
      setOut([...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join(""));
    } catch {
      setMsg("Hashing failed. Use a modern browser on HTTPS or localhost.");
    } finally {
      setBusy(false);
    }
  }
  async function copyHash() {
    try {
      await navigator.clipboard.writeText(out);
      setMsg("Hash copied to clipboard.");
    } catch {
      setMsg("Copy is unavailable. Select and copy the hash instead.");
    }
  }
  return (
    <Tool title="Hash generator" intro="Hashing is one-way; encryption can be reversed with a key. Plain SHA hashes are too fast for storing passwords. Do not enter secrets. Input is not saved.">
      <label htmlFor="hash-input">Text to hash</label>
      <textarea id="hash-input" rows={4} maxLength={10000} value={text} onChange={(e) => { setText(e.target.value); setOut(""); setMsg(""); }} className="mt-1 w-full rounded-lg border border-line bg-card p-3" />
      <div className="mt-3 flex gap-3">
        <select aria-label="Algorithm" value={algo} onChange={(e) => { setAlgo(e.target.value); setOut(""); }} className="rounded-lg border border-line bg-card px-3">{["SHA-256", "SHA-384", "SHA-512"].map((a) => <option key={a}>{a}</option>)}</select>
        <button className="btn btn-main" disabled={!text || busy} onClick={run}>{busy ? "Generating…" : "Generate hash"}</button>
      </div>
      {busy && <p role="status" className="mt-4">Generating hash…</p>}
      {out && <div className="mt-4 rounded-lg border border-line bg-card p-4">
        <output className="block break-all font-mono">{out}</output>
        <button type="button" className="btn mt-3" onClick={copyHash}>Copy hash</button>
      </div>}
      {msg && <p role="status" aria-live="polite" className="mt-3">{msg}</p>}
      {!text && <p className="mt-3 text-sm text-muted">Enter text to create a SHA-2 digest.</p>}
    </Tool>
  );
}
