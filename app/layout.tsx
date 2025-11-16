import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'AdGen ? AI Ad Image Generator',
  description: 'Create ad-ready images for Facebook & Instagram from prompt + product image.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b bg-white/70 backdrop-blur sticky top-0 z-30">
          <div className="container-narrow py-4 flex items-center justify-between">
            <Link href="/" className="font-semibold text-xl">AdGen</Link>
            <nav className="flex items-center gap-4 text-sm">
              <Link href="/create" className="px-3 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700">Create Ad</Link>
              <a href="https://agentic-5c603c00.vercel.app" className="px-3 py-2 rounded-lg border">Live</a>
            </nav>
          </div>
        </header>
        <main className="container-narrow py-8">
          {children}
        </main>
        <footer className="mt-16 border-t">
          <div className="container-narrow py-8 text-sm text-neutral-500">
            ? {new Date().getFullYear()} AdGen ? AI Ad Image Generator
          </div>
        </footer>
      </body>
    </html>
  );
}
