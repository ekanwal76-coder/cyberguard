import { notFound } from "next/navigation";
import BackButton from "@/components/back-button";
import LessonQuiz from "@/components/lesson-quiz";
import { learningTracks } from "@/lib/lessons";

function slug(value: string) { return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

export function generateStaticParams() {
  return learningTracks.flatMap((track) => track.lessons.map((lesson) => ({ track: slug(track.name), lesson: slug(lesson.title) })));
}

export default async function Page({ params }: { params: Promise<{ track: string; lesson: string }> }) {
  const { track: trackSlug, lesson: lessonSlug } = await params;
  const track = learningTracks.find((item) => slug(item.name) === trackSlug);
  const lesson = track?.lessons.find((item) => slug(item.title) === lessonSlug);
  if (!track || !lesson) notFound();
  const lessonId = `${trackSlug}/${lessonSlug}`;
  return (
    <article className="wrap max-w-3xl py-12">
      <BackButton fallback="/learning" />
      <p className="text-sm font-semibold text-accent">{track.name} track</p>
      <h2 className="mt-2">{lesson.title}</h2>
      <p className="mt-5 text-muted">{lesson.content}</p>
      <div className="mt-6 rounded-xl border border-line bg-card p-5"><h3 className="font-head text-xl font-semibold">Try this</h3><p className="mt-2 text-muted">{lesson.activity}</p></div>
      <LessonQuiz lessonId={lessonId} title={lesson.title} />
    </article>
  );
}
