"use client";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Moon, ShieldCheck } from "lucide-react";

export default function Nav() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg">
      <nav className="wrap flex h-16 items-center gap-5">
        <Link href="/" className="mr-auto flex items-center gap-2 font-head font-bold"><ShieldCheck className="text-accent" />CyberShield</Link>
        <Link href="/#tracks" className="hidden sm:block">Learning tracks</Link>
        <Link href="/tools" className="text-sm">Security tools</Link>
        <button className="btn !px-3" aria-label="Toggle light or dark theme" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}><Moon size={18} /></button>
      </nav>
    </header>
  );
}
