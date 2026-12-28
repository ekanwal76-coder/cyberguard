import Link from "next/link";
import Analyzer from "@/components/analyzer";

export default function Page() {
  return (
    <div className="wrap max-w-xl py-12">
      <Link href="/tools" className="mb-5 inline-flex min-h-11 items-center font-semibold text-accent hover:underline">← All security tools</Link>
      <h2 className="mb-3">Password analyzer</h2>
      <p className="mb-6 text-muted">This is a rough estimate, not a guarantee. Use a unique password for each account, a password manager and multi-factor authentication.</p>
      <Analyzer />
    </div>
  );
}
