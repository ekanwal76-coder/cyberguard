"use client";
import Tool from "@/components/tool";
import { useSaved } from "@/lib/useSaved";

type ChecklistTask = readonly [id: string, title: string, tip: string];
const groups: { title: string; tasks: ChecklistTask[] }[] = [
  { title: "Account security", tasks: [["mfa", "Turn on multi-factor authentication", "Start with email and banking."], ["recovery", "Check account recovery options", "Keep recovery codes somewhere safe."]] },
  { title: "Password safety", tasks: [["passwords", "Use a unique password per account", "A password manager helps."]] },
  { title: "Device security", tasks: [["updates", "Install software updates", "Enable automatic updates."], ["lock", "Set a screen lock", "Use a PIN, password, or biometric unlock."]] },
  { title: "Browser security", tasks: [["browser", "Remove browser extensions you do not use", "Keep the browser and remaining extensions updated."]] },
  { title: "Online privacy", tasks: [["privacy", "Review privacy settings", "Limit what strangers can see."], ["permissions", "Review app permissions", "Revoke access that is no longer needed."]] },
];
const tasks = groups.flatMap((group) => group.tasks);

export default function Page() {
  const [done, save, error] = useSaved("cs-checklist");
  const percent = done ? Math.round((done.length / tasks.length) * 100) : 0;
  return (
    <Tool title="Security checklist" intro="Saved in this browser. Completing it builds good habits but does not prove you are secure.">
      {!done ? <p>Loading progress…</p> : <>
        <p className="mb-2" aria-live="polite">{done.length} of {tasks.length} tasks complete ({percent}%)</p>
        <progress className="w-full" max={tasks.length} value={done.length} aria-label={`Checklist progress: ${percent}% complete`} />
        {error && <p role="status" className="mt-2 text-muted">{error}</p>}
        {groups.map((group) => (
          <fieldset key={group.title} className="mt-6">
            <legend className="mb-2 font-head text-xl font-semibold">{group.title}</legend>
            {group.tasks.map(([id, title, tip]) => (
              <label key={id} className="flex gap-3 border-b border-line py-4"><input type="checkbox" checked={done.includes(id)} onChange={(e) => save(e.target.checked ? [...done, id] : done.filter((item) => item !== id))} /><span><b>{title}</b><span className="block text-muted">{tip}</span></span></label>
            ))}
          </fieldset>
        ))}
      </>}
    </Tool>
  );
}
