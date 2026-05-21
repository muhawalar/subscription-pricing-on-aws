import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'FinanceTrack — Real-Time Markets',
  description: 'Track stocks, currencies, and market trends in real-time.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0a0a0f] text-slate-100">
        <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg btn-primary flex items-center justify-center text-white font-bold text-sm">F</div>
              <span className="font-bold text-lg gradient-text">FinanceTrack</span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="/markets/stocks" className="text-slate-400 hover:text-white transition-colors text-sm">Stocks</Link>
              <Link href="/markets/currencies" className="text-slate-400 hover:text-white transition-colors text-sm">Currencies</Link>
              <Link href="/pricing" className="text-slate-400 hover:text-white transition-colors text-sm">Pricing</Link>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/auth/login" className="text-slate-400 hover:text-white transition-colors text-sm px-4 py-2">
                Sign In
              </Link>
              <Link href="/auth/register" className="btn-primary text-white text-sm px-4 py-2 rounded-lg font-medium">
                Get Started
              </Link>
            </div>
          </div>
        </nav>
        <main className="pt-16">{children}</main>
        <footer className="border-t border-white/5 mt-20 py-8 text-center text-slate-500 text-sm">
          © 2026 FinanceTrack · Real-time data powered by Alpha Vantage
        </footer>
      </body>
    </html>
  );
}
