import Link from "next/link";
import Analyzer from "@/components/analyzer";
import AwarenessScore from "@/components/awareness-score";

import { learningTracks } from "@/lib/lessons";

const tools = [
  ["/tools/password", "Password analyzer", "Check a made-up password and get private, practical feedback."],
  ["/tools/generator", "Password generator", "Create a strong random password with adjustable options."],
  ["/tools/hash", "Hash generator", "Generate SHA-2 hashes locally in your browser."],
  ["/tools/phishing", "Phishing lab", "Practice spotting warning signs in fictional messages."],
  ["/tools/checklist", "Security checklist", "Track everyday account, device, and privacy habits."],
  ["/tools/url", "URL security checker", "Inspect a link's structure without visiting it."],
  ["/tools/headers", "HTTP headers analyzer", "Evaluate pasted defensive response headers."],
  ["/tools/tls", "TLS certificate checker", "Learn from a clearly labeled educational certificate example."],
  ["/tools/coding", "Secure coding playground", "Compare insecure and safer coding patterns."],
] as const;
const faq = [
  ["Is CyberShield free?", "Yes. It is a free practice project."],
  ["Is my password sent anywhere?", "No. The analyzer runs in your browser and does not save or send what you type."],
  ["Can I create an account?", "Not yet. Accounts, lessons and progress tracking are still being built."],
];

export default function Home() {
  return (
    <div className="wrap">
      <section className="grid min-w-0 items-center gap-10 py-16 lg:grid-cols-2">
        <div className="min-w-0">
          <h1>Your Digital Safety Starts Here.</h1>
          <p className="mt-5 max-w-prose text-muted">Learn cybersecurity, recognize online threats, and build safer digital habits through interactive tools and personalized learning.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="btn btn-main" href="/tools/password">Try the password analyzer</Link>
            <a className="btn" href="#features">Explore features</a>
          </div>
        </div>
        <Analyzer />
      </section>
      <section id="features" className="border-t border-line py-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><h2>Security tools</h2><p className="mt-2 text-muted">Private, browser-based practice tools.</p></div>
          <Link className="btn" href="/tools">View all tools</Link>
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map(([href, title, description]) => (
            <li key={href}>
              <Link href={href} className="block h-full rounded-xl border border-line bg-card p-5 transition-colors hover:border-accent focus-visible:outline">
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-muted">{description}</p>
                <span className="mt-4 inline-block font-semibold text-accent">Open tool <span aria-hidden="true">→</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section id="tracks" className="border-t border-line py-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><h2>Learning tracks</h2><p className="mt-2 text-muted">Original educational lessons and knowledge checks. These are not published courses or certifications.</p></div>
          <Link className="btn" href="/learning">Open Learning Academy</Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {learningTracks.map((track) => (
            <article key={track.name} className="rounded-xl border border-line bg-card p-5">
              <h3 className="text-xl font-semibold">{track.name}</h3>
              <ol className="mt-3 space-y-2">
                {track.lessons.map((lesson) => (
                  <li key={lesson.title} className="border-t border-line pt-2">
                    <details>
                      <summary className="cursor-pointer font-semibold">{lesson.title}</summary>
                      <p className="mt-2 text-sm text-muted">{lesson.content}</p>
                      <p className="mt-2 text-sm"><b>Try this:</b> {lesson.activity}</p>
                    </details>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </section>
      <AwarenessScore />
      <section className="border-t border-line py-14">
        <h2>Questions</h2>
        {faq.map(([q, a]) => (
          <details key={q} className="border-b border-line py-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="pt-2 text-muted">{a}</p></details>
        ))}
      </section>
    </div>
  );
}
