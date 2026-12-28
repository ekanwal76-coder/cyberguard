"use client";
import { useState } from "react";
import Tool from "@/components/tool";

const examples = [
  {
    title: "Database query",
    insecure: "db.query(`SELECT * FROM users WHERE name = '${name}'`)",
    secure: "db.query('SELECT * FROM users WHERE name = ?', [name])",
    question: "What is the main secure improvement?",
    options: ["A longer variable name", "Parameterized database input", "Client-side validation only"],
    answer: 1,
    explanation: "Parameterization keeps untrusted input separate from SQL syntax and helps reduce injection risk.",
  },
  {
    title: "Authorization",
    insecure: "if (requestBody.isAdmin) grantAdminAccess();",
    secure: "requirePermission(session.user, 'admin:manage')",
    question: "Why is the safer pattern better?",
    options: ["It runs in the browser", "It trusts server-side session and policy", "It makes passwords shorter"],
    answer: 1,
    explanation: "Authorization must use trusted server-side identity and policy, not a client-controlled field.",
  },
];

export default function Page() {
  const [picked, setPicked] = useState<Record<number, number>>({});
  return (
    <Tool title="Secure coding playground" intro="Compare patterns and answer local knowledge checks. Code is never executed.">
      {examples.map((example, index) => (
        <article key={example.title} className="mt-5 rounded-xl border border-line bg-card p-5">
          <h3 className="text-xl font-semibold">{example.title}</h3>
          <p className="mt-3 text-sm font-semibold text-red-500">Insecure pattern</p><pre className="mt-1 overflow-x-auto rounded-lg bg-bg p-3 text-sm"><code>{example.insecure}</code></pre>
          <p className="mt-3 text-sm font-semibold text-emerald-500">Safer pattern</p><pre className="mt-1 overflow-x-auto rounded-lg bg-bg p-3 text-sm"><code>{example.secure}</code></pre>
          <fieldset className="mt-4"><legend className="font-semibold">{example.question}</legend>{example.options.map((option, optionIndex) => <button type="button" key={option} aria-pressed={picked[index] === optionIndex} className="btn mt-2 mr-2" onClick={() => setPicked({ ...picked, [index]: optionIndex })}>{option}</button>)}</fieldset>
          {index in picked && <p role="status" className="mt-3">{picked[index] === example.answer ? "Correct. " : "Review the pattern. "} {example.explanation}</p>}
        </article>
      ))}
    </Tool>
  );
}
