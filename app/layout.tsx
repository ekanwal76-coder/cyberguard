import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Nav from "@/components/nav";

export const metadata = { title: "CyberShield", description: "Learn cybersecurity and build safer digital habits." };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Nav />
          <main>{children}</main>
          <footer className="wrap border-t border-line py-8 text-sm text-muted">CyberShield is a free practice project. It teaches safety habits and does not assess or guarantee your security.</footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
