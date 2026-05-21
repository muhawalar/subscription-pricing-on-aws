import Link from 'next/link';

const trending = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: '302.25', change: '+1.09%', up: true },
  { symbol: 'MSFT', name: 'Microsoft', price: '415.80', change: '+0.74%', up: true },
  { symbol: 'GOOGL', name: 'Alphabet', price: '178.32', change: '-0.32%', up: false },
  { symbol: 'TSLA', name: 'Tesla', price: '248.50', change: '+2.15%', up: true },
  { symbol: 'AMZN', name: 'Amazon', price: '192.45', change: '-0.58%', up: false },
  { symbol: 'NVDA', name: 'NVIDIA', price: '1087.20', change: '+3.42%', up: true },
];

const currencies = [
  { pair: 'USD/EUR', rate: '0.9234', change: '+0.12%', up: true },
  { pair: 'USD/JPY', rate: '156.42', change: '-0.08%', up: false },
  { pair: 'USD/GBP', rate: '0.7891', change: '+0.05%', up: true },
  { pair: 'USD/IDR', rate: '16,245', change: '-0.21%', up: false },
];

export default function Home() {
  return (
    <div className="grid-bg min-h-screen">
      {/* Hero */}
      <section className="relative max-w-7xl mx-auto px-6 pt-20 pb-12 text-center">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-indigo-600/10 rounded-full blur-3xl animate-glow" />
        </div>
        <div className="relative">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-indigo-400 mb-6 glow-border">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Markets are open · Live data
          </div>
          <h1 className="text-6xl md:text-7xl font-extrabold mb-4 leading-tight">
            Your Financial<br />
            <span className="gradient-text">Dashboard</span>
          </h1>
          <p className="text-xl text-slate-400 mb-8 max-w-xl mx-auto">
            Track stocks, currencies, and market trends in real-time. Simple, fast, and beautiful.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/auth/register" className="btn-primary text-white px-8 py-4 rounded-xl font-semibold text-lg">
              Start Tracking Free →
            </Link>
            <Link href="/markets" className="glass glass-hover text-slate-300 px-8 py-4 rounded-xl font-semibold text-lg">
              Browse Markets
            </Link>
          </div>
        </div>
      </section>

      {/* Search bar */}
      <section className="max-w-3xl mx-auto px-6 mb-12">
        <div className="glass rounded-2xl p-2 flex items-center gap-3 glow-border">
          <span className="text-slate-400 pl-3 text-lg">🔍</span>
          <input
            type="text"
            placeholder="Search stocks, currencies... e.g. AAPL, BTC, USD/EUR"
            className="flex-1 bg-transparent text-slate-200 placeholder-slate-500 text-sm py-3 focus:outline-none"
          />
          <Link href="/markets" className="btn-primary text-white px-5 py-3 rounded-xl text-sm font-medium">
            Search
          </Link>
        </div>
      </section>

      {/* Trending Stocks */}
      <section className="max-w-7xl mx-auto px-6 mb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">🔥 Trending Stocks</h2>
          <Link href="/markets/stocks" className="text-indigo-400 text-sm hover:text-indigo-300 transition-colors">View all →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {trending.map((stock) => (
            <Link href={`/markets/stocks/${stock.symbol}`} key={stock.symbol}
              className="glass glass-hover rounded-2xl p-4 cursor-pointer">
              <p className="font-bold text-sm">{stock.symbol}</p>
              <p className="text-slate-500 text-xs mb-3 truncate">{stock.name}</p>
              <p className="text-lg font-bold">${stock.price}</p>
              <p className={`text-xs font-medium mt-1 ${stock.up ? 'text-green-400' : 'text-red-400'}`}>
                {stock.change}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Currency Rates */}
      <section className="max-w-7xl mx-auto px-6 mb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">💱 Exchange Rates</h2>
          <Link href="/markets/currencies" className="text-indigo-400 text-sm hover:text-indigo-300 transition-colors">View all →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {currencies.map((c) => (
            <Link href={`/markets/currencies/${c.pair.replace('/', '-')}`} key={c.pair}
              className="glass glass-hover rounded-2xl p-5 cursor-pointer">
              <p className="font-bold">{c.pair}</p>
              <p className="text-2xl font-bold mt-2">{c.rate}</p>
              <p className={`text-sm font-medium mt-1 ${c.up ? 'text-green-400' : 'text-red-400'}`}>
                {c.change}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Subscription CTA */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="glass rounded-3xl p-10 glow-border relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/5 to-purple-600/5" />
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">Unlock Full Market Access</h2>
              <p className="text-slate-400">Get real-time data, historical charts, and unlimited searches with a Pro plan.</p>
            </div>
            <div className="flex gap-3 flex-shrink-0">
              <Link href="/pricing" className="glass glass-hover text-slate-300 px-6 py-3 rounded-xl font-medium">
                View Plans
              </Link>
              <Link href="/auth/register" className="btn-primary text-white px-6 py-3 rounded-xl font-semibold">
                Start Free →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
