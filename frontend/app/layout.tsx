import "../styles/globals.css";
import Link from "next/link";
import type { ReactNode } from "react";


export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-b from-slate-50 via-gray-50 to-slate-100 text-slate-900">

        {/* NAVBAR */}

        <nav className="sticky top-0 z-50 border-b border-black/5 bg-white/70 backdrop-blur">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">

            <Link
              href="/"
              className="flex items-center gap-2 font-semibold tracking-tight text-slate-900 hover:text-slate-700 transition"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm">
                IC
              </span>
              <span className="text-base sm:text-lg">InfluConnect</span>
            </Link>

            <div className="flex items-center gap-1 sm:gap-2 text-sm">

              <Link
                href="/"
                className="rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-900/5 hover:text-slate-900 transition"
              >
                Home
              </Link>
            
              <Link
                href="/influencers"
                className="rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-900/5 hover:text-slate-900 transition"
              >
                Influencers
              </Link>

              <Link
                href="/campaigns"
                className="rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-900/5 hover:text-slate-900 transition"
              >
                Campaigns
              </Link>

              <Link
                href="/dashboard"
                className="rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-900/5 hover:text-slate-900 transition"
              >
                Dashboard
              </Link>

              <Link
                href="/login"
                className="ml-1 rounded-xl bg-slate-900 px-4 py-2 font-medium text-white shadow-sm hover:bg-slate-800 transition"
              >
                Login
              </Link>

            </div>

          </div>

        </nav>


        {/* PAGE CONTENT */}

        <main className="mx-auto w-full max-w-6xl px-6 py-10">{children}</main>

      </body>
    </html>
  );
}