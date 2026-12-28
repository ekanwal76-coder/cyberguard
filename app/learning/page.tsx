import Link from "next/link";
import BackButton from "@/components/back-button";
import { learningTracks } from "@/lib/lessons";

function slug(value: string) { return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

export default function Page() {
  return (
    <div className="wrap py-12">
      <BackButton fallback="/" />
      <h2>Learning Academy</h2>
      <p className="mt-2 max-w-prose text-muted">Original beginner, developer, and advanced lessons with local progress tracking.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {learningTracks.map((track) => (
          <article key={track.name} className="rounded-xl border border-line bg-card p-5">
            <h3 className="text-xl font-semibold">{track.name}</h3>
            <ol className="mt-4 space-y-2">
              {track.lessons.map((lesson) => <li key={lesson.title}><Link className="block rounded-lg border border-line px-3 py-3 hover:border-accent" href={`/learning/${slug(track.name)}/${slug(lesson.title)}`}>{lesson.title}</Link></li>)}
            </ol>
          </article>
        ))}
      </div>
    </div>
  );
}
