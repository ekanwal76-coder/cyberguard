"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Menu, Moon, ShieldCheck, X } from "lucide-react";
import { useState } from "react";

export default function Nav() {
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const links = [
    ["/learning", "Learning Academy"],
    ["/#tracks", "Learning tracks"],
    ["/tools", "Security tools"],
  ] as const;
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg">
      <nav className="wrap flex h-16 items-center gap-5">
        <Link href="/" className="mr-auto flex items-center gap-2 font-head font-bold"><ShieldCheck className="text-accent" />CyberShield</Link>
        <div className="hidden items-center gap-5 sm:flex">
          {links.map(([href, label]) => <Link key={href} href={href} className={href === "/tools" && pathname.startsWith("/tools") ? "nav-active" : ""} aria-current={href === "/tools" && pathname.startsWith("/tools") ? "page" : undefined}>{label}</Link>)}
        </div>
        <button className="btn !px-3" aria-label="Toggle light or dark theme" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}><Moon size={18} /></button>
        <button type="button" className="btn !px-3 sm:hidden" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen((value) => !value)}>{open ? <X size={18} /> : <Menu size={18} />}</button>
      </nav>
      {open && <div className="mobile-nav sm:hidden">
        {links.map(([href, label]) => <Link key={href} href={href} className={href === "/tools" && pathname.startsWith("/tools") ? "nav-active" : ""} onClick={() => setOpen(false)}>{label}</Link>)}
      </div>}
    </header>
  );
}
