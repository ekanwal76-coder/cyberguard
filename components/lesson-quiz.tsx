"use client";
import { useState } from "react";
import { useSaved } from "@/lib/useSaved";

export default function LessonQuiz({ lessonId, title }: { lessonId: string; title: string }) {
  const [completed, saveCompleted, completionError] = useSaved("cs-lesson-complete");
  const [quizScores, saveQuizScores, quizError] = useSaved("cs-quiz-scores");
  const [picked, setPicked] = useState<number | null>(null);
  const options = [
    "Use a separate trusted channel or follow an established process.",
    "Reply quickly and use only the message as evidence.",
    "Ignore safeguards because the request appears urgent.",
  ];
  const answer = 0;
  function finish(correct: boolean) {
    if (!completed?.includes(lessonId)) saveCompleted([...(completed ?? []), lessonId]);
    if (correct && !quizScores?.includes(lessonId)) saveQuizScores([...(quizScores ?? []), lessonId]);
  }
  return (
    <section className="mt-8 rounded-xl border border-line bg-card p-5">
      <h3 className="text-xl font-semibold">Knowledge check: {title}</h3>
      <p className="mt-3">Which response is safest when a trusted-looking message asks for an unusual action?</p>
      {options.map((option, index) => (
        <button type="button" key={option} aria-pressed={picked === index} className="btn mt-2 block w-full justify-start text-left" onClick={() => { setPicked(index); finish(index === answer); }}>{option}</button>
      ))}
      {picked !== null && <p role="status" className="mt-4">{picked === answer ? "Correct. " : "Review: "}{options[answer]} Verify unusual requests outside the original channel.</p>}
      {(completionError || quizError) && <p role="status" className="mt-3 text-muted">{completionError ?? quizError}</p>}
    </section>
  );
}
