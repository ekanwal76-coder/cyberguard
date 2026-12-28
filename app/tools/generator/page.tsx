"use client";
import { useState } from "react";
import Tool from "@/components/tool";
import { generate, sets, type SetName } from "@/lib/generator";

export default function Page() {
  const [length, setLength] = useState(20);
  const [names, setNames] = useState(Object.keys(sets) as SetName[]);
  const [pw, setPw] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  function makePassword() {
    try {
      setPw(generate(length, names));
      setMsg("");
    } catch (error) {
      setMsg(error instanceof Error ? error.message : "Could not generate a password in this browser.");
    }
  }
  async function copyPassword() {
    setBusy(true);
    try {
      await navigator.clipboard.writeText(pw);
      setMsg("Password copied to clipboard.");
    } catch {
      setMsg("Copy is unavailable. Select and copy the password instead.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <Tool title="Password generator" intro="Creates random passwords in your browser with the Web Crypto API. Nothing is saved. Store the result in a password manager.">
      <label className="block">Length: {length}<input type="range" min={12} max={64} value={length} onChange={(e) => setLength(+e.target.value)} className="block h-11 w-full" /></label>
      {(Object.keys(sets) as SetName[]).map((n) => (
        <label key={n} className="flex min-h-11 items-center gap-3 capitalize"><input type="checkbox" checked={names.includes(n)} onChange={(e) => setNames(e.target.checked ? [...names, n] : names.filter((x) => x !== n))} />{n}</label>
      ))}
      <button className="btn btn-main mt-3" disabled={!names.length || busy} onClick={makePassword}>Generate password</button>
      {!names.length && <p role="alert">Choose at least one character type.</p>}
      {pw && <>
        <output className="my-4 block break-all rounded-lg border border-line bg-card p-4 font-mono">{pw}</output>
        <button className="btn" disabled={busy} onClick={copyPassword}>{busy ? "Copying…" : "Copy password"}</button>
      </>}
      {msg && <p role="status" aria-live="polite" className="mt-3">{msg}</p>}
    </Tool>
  );
}
