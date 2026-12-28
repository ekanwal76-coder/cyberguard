import Link from "next/link";

export default function Tool({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <div className="wrap max-w-2xl py-12">
      <Link href="/tools" className="mb-5 inline-flex min-h-11 items-center font-semibold text-accent hover:underline">← All security tools</Link>
      <h2>{title}</h2>
      <p className="mt-2 mb-6 text-muted">{intro}</p>
      {children}
    </div>
  );
}
