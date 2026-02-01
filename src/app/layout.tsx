import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vtuber Super App",
  description: "Plan streams, track growth, and ship content like a pro",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-white text-zinc-950 antialiased`}
      >
        <div className="flex min-h-screen flex-col md:flex-row">
          <aside className="flex w-full flex-col gap-8 border-b border-zinc-200 bg-white px-6 py-8 md:w-72 md:border-b-0 md:border-r">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium tracking-tight">
                  Vtuber Super App
                </p>
                <p className="text-xs text-zinc-500">Creator studio</p>
              </div>
              <div className="h-2 w-2 rounded-full bg-fuchsia-500" />
            </div>
            <nav className="flex flex-col gap-2 text-sm">
              <a className="rounded-lg bg-zinc-900 px-3 py-2 text-white">
                Dashboard
              </a>
              <a className="rounded-lg px-3 py-2 text-zinc-600 transition hover:bg-zinc-100">
                Live ops
              </a>
              <a className="rounded-lg px-3 py-2 text-zinc-600 transition hover:bg-zinc-100">
                Content hub
              </a>
              <a className="rounded-lg px-3 py-2 text-zinc-600 transition hover:bg-zinc-100">
                Community
              </a>
              <a className="rounded-lg px-3 py-2 text-zinc-600 transition hover:bg-zinc-100">
                Assets
              </a>
            </nav>
            <div className="mt-auto rounded-2xl border border-zinc-200 p-4">
              <p className="text-xs font-medium text-zinc-800">
                Creator tier
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Add collab tools, growth insights, and monetization boosts.
              </p>
              <button className="mt-4 w-full rounded-xl border border-zinc-900 px-4 py-2 text-xs font-semibold text-zinc-900 transition hover:bg-zinc-900 hover:text-white">
                Start free trial
              </button>
            </div>
          </aside>
          <main className="flex-1 bg-zinc-50 px-6 py-8 md:px-10">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
