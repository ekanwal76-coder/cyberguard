import Analyzer from "@/components/analyzer";
import BackButton from "@/components/back-button";

export default function Page() {
  return (
    <div className="wrap max-w-xl py-12">
      <BackButton fallback="/tools" />
      <h2 className="mb-3">Password analyzer</h2>
      <p className="mb-6 text-muted">This is a rough estimate, not a guarantee. Use a unique password for each account, a password manager and multi-factor authentication.</p>
      <Analyzer />
    </div>
  );
}
