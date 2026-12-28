"use client";
import { useEffect, useState } from "react";

// Saved in this browser only. Holds progress, never secrets.
export function useSaved(key: string) {
  const [items, setItems] = useState<string[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem(key) ?? "[]");
      if (!Array.isArray(v) || !v.every((item) => typeof item === "string")) {
        setItems([]);
        setError("Saved progress was invalid and has been reset.");
      } else {
        setItems(v);
      }
    } catch {
      setItems([]);
      setError("Could not read saved progress from this browser.");
    }
  }, [key]);
  const save = (next: string[]) => {
    setItems(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setError(null);
    } catch {
      setError("Progress changed for this session but could not be saved in this browser.");
    }
  };
  return [items, save, error] as const;
}
