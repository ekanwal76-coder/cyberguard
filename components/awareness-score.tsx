"use client";
import { useSaved } from "@/lib/useSaved";

export default function AwarenessScore() {
  const [lessons] = useSaved("cs-lesson-complete");
  const [quizzes] = useSaved("cs-quiz-scores");
  const [checklist] = useSaved("cs-checklist");
  const lessonScore = Math.min(40, (lessons?.length ?? 0) * 3);
  const quizScore = Math.min(35, (quizzes?.length ?? 0) * 7);
  const checklistScore = Math.min(25, Math.round(((checklist?.length ?? 0) / 8) * 25));
  const score = lessonScore + quizScore + checklistScore;
  return (
    <section className="border-t border-line py-14" aria-label="Security awareness score">
      <h2>Security awareness score</h2>
      <div className="mt-5 grid gap-4 rounded-xl border border-line bg-card p-5 sm:grid-cols-[auto_1fr] sm:items-center">
        <div className="text-5xl font-head font-bold text-accent">{lessons ? score : "…"}</div>
        <div><p className="font-semibold">Browser progress, not a security certification</p><p className="mt-1 text-sm text-muted">Up to 40 points for lessons, 35 for quiz performance, and 25 for checklist completion. This estimate does not assess real-world account security.</p></div>
      </div>
    </section>
  );
}
