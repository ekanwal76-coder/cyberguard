import BackButton from "@/components/back-button";

export default function Tool({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <div className="wrap max-w-2xl py-12">
      <BackButton fallback="/tools" />
      <h2>{title}</h2>
      <p className="mt-2 mb-6 text-muted">{intro}</p>
      {children}
    </div>
  );
}
