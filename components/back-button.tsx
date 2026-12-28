"use client";

import { ArrowLeft } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

const HISTORY_KEY = "cybershield-in-app-history";

function readHistory(): string[] {
  try {
    const value = JSON.parse(sessionStorage.getItem(HISTORY_KEY) ?? "[]");
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string" && item.startsWith("/")) : [];
  } catch {
    return [];
  }
}

export default function BackButton({ fallback = "/tools" }: { fallback?: string }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const history = readHistory();
    if (history.at(-1) !== pathname) {
      history.push(pathname);
      sessionStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(-20)));
    }
  }, [pathname]);

  function goBack() {
    const history = readHistory();
    if (history.at(-1) === pathname) history.pop();
    const previous = history.at(-1);
    sessionStorage.setItem(HISTORY_KEY, JSON.stringify(history));

    if (previous && previous !== pathname) {
      router.push(previous);
      return;
    }
    router.push(fallback);
  }

  return (
    <button type="button" onClick={goBack} className="back-button" aria-label="Go back to the previous page">
      <ArrowLeft size={18} aria-hidden="true" />
      <span>Back</span>
    </button>
  );
}
