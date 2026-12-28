"use client";
import Tool from "@/components/tool";

export default function Page() {
  return (
    <Tool title="TLS certificate checker" intro="Educational example only. Certificate presence is not a guarantee that a website is trustworthy.">
      <article className="rounded-xl border border-line bg-card p-5">
        <div className="flex items-center justify-between gap-3"><h3 className="text-xl font-semibold">Example certificate</h3><span className="rounded-full bg-emerald-500/15 px-3 py-1 text-sm font-semibold text-emerald-500">Valid example</span></div>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2">
          <div><dt className="text-sm text-muted">Hostname</dt><dd className="break-all font-mono">shop.example.test</dd></div>
          <div><dt className="text-sm text-muted">Issuer</dt><dd>Example Education CA</dd></div>
          <div><dt className="text-sm text-muted">Valid from</dt><dd>2026-01-01</dd></div>
          <div><dt className="text-sm text-muted">Valid until</dt><dd>2026-12-31</dd></div>
        </dl>
      </article>
      <ul className="mt-5 list-disc space-y-2 pl-5 text-muted">
        <li>A valid certificate confirms an encrypted channel and an issuer chain according to that trust store.</li>
        <li>Hostname matching shows whether the certificate name is intended for the visited host.</li>
        <li>Expiration and trust status must also be checked; neither makes a malicious domain trustworthy.</li>
        <li>Never enter sensitive data based on a lock icon alone.</li>
      </ul>
    </Tool>
  );
}
