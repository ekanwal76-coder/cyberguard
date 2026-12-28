import Link from "next/link";
const tools = [["password", "Password analyzer"], ["generator", "Password generator"], ["phishing", "Phishing lab"], ["checklist", "Security checklist"], ["url", "URL security checker"], ["hash", "Hash generator"]];
export default function Page() {
  return (
    <div className="wrap max-w-2xl py-12">
      <h2>Security tools</h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">{tools.map(([p, t]) => <li key={p}><Link className="btn w-full bg-card" href={`/tools/${p}`}>{t}</Link></li>)}</ul>
    </div>
  );
}
