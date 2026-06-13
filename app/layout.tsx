import "./globals.css";
import Link from "next/link";
import { getCurrentUser } from "@/lib/session";
import { UserSwitcher } from "@/components/UserSwitcher";
import { Zap } from "lucide-react";
import { TimeMachine } from "@/components/TimeMachine";

export const metadata = { title: "Evolve — Intelligent EV Charging" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-background antialiased">
        <header className="bg-slate-900 border-b-[3px] border-primary">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-slate-900" strokeWidth={2.5} />
              </div>
              <span className="font-semibold text-white">Evolve</span>
              <span className="text-[11px] text-slate-400 uppercase tracking-widest ml-1 hidden sm:inline">
                EV Platform
              </span>
            </Link>

            <div className="flex items-center gap-1">
              <NavLink href="/" exact>Home</NavLink>
              <NavLink href="/availability">Book</NavLink>
              <NavLink href="/my-bookings">My bookings</NavLink>
              {user?.role === "admin" && <NavLink href="/admin">Admin</NavLink>}
              <div className="ml-4 pl-4 border-l border-slate-700">
                <UserSwitcher currentUserId={user?.id ?? null} currentUserName={user?.name ?? null} />
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-6 py-10">{children}</main>
        <TimeMachine />
      </body>
    </html>
  );
}

function NavLink({ href, children, exact }: { href: string; children: React.ReactNode; exact?: boolean }) {
  return (
    <Link
      href={href}
      className="px-3 py-1.5 text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded-md transition-colors"
    >
      {children}
    </Link>
  );
}