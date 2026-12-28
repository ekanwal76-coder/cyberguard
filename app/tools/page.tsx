import Link from "next/link";
import BackButton from "@/components/back-button";
const tools = [
  ["password", "Password analyzer"],
  ["generator", "Password generator"],
  ["phishing", "Phishing lab"],
  ["checklist", "Security checklist"],
  ["url", "URL security checker"],
  ["hash", "Hash generator"],
  ["headers", "HTTP security headers"],
  ["tls", "TLS certificate checker"],
  ["coding", "Secure coding playground"],
  ["assistant", "Security FAQ assistant"],
];
export default function Page() {
  return (
    <div className="wrap max-w-2xl py-12">
      <BackButton fallback="/" />
      <h2>Security tools</h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">{tools.map(([p, t]) => <li key={p}><Link className="btn w-full bg-card" href={`/tools/${p}`}>{t}</Link></li>)}</ul>
    </div>
  );
}
