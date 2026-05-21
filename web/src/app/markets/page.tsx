import Link from 'next/link';

const trending = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: '302.25', change: '+1.09%', up: true },
  { symbol: 'MSFT', name: 'Microsoft', price: '415.80', change: '+0.74%', up: true },
  { symbol: 'GOOGL', name: 'Alphabet', price: '178.32', change: '-0.32%', up: false },
  { symbol: 'TSLA', name: 'Tesla', price: '248.50', change: '+2.15%', up: true },
  { symbol: 'NVDA', name: 'NVIDIA', price: '1087.20', change: '+3.42%', up: true },
  { symbol: 'AMZN', name: 'Amazon', price: '192.45', change: '-0.58%', up: false },
];

const currencies = [
  { pair: 'USD/EUR', rate: '0.9234', change: '+0.12%', up: true },
  { pair: 'USD/JPY', rate: '156.42', change: '-0.08%', up: false },
  { pair: 'USD/GBP', rate: '0.7891', change: '+0.05%', up: true },
  { pair: 'USD/IDR', rate: '16,245', change: '-0.21%', up: false },
];

export default function Markets() {
  return (
    <div className="grid-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-extrabold mb-2">Markets</h1>
          <p className="text-slate-400">Real-time stocks and currency exchange rates.</p>
        </div>

        {/* Search */}
        <div className="glass rounded-2xl p-2 flex items-center gap-3 mb-10 max-w-lg">
          <span className="text-slate-400 pl-3">🔍</span>
          <input
            type="text"
            placeholder="Search symbol or company... e.g. AAPL, USD/EUR"
            className="flex-1 bg-transparent text-slate-200 placeholder-slate-500 text-sm py-2.5 focus:outline-none"
          />
        </div>

        {/* Stocks */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">📈 Trending Stocks</h2>
            <Link href="/markets/stocks" className="text-indigo-400 text-sm hover:text-indigo-300 transition-colors">View all →</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {trending.map((s) => (
              <Link href={`/markets/stocks/${s.symbol}`} key={s.symbol} className="glass glass-hover rounded-2xl p-4">
                <p className="font-bold text-sm">{s.symbol}</p>
                <p className="text-slate-500 text-xs mb-3 truncate">{s.name}</p>
                <p className="text-lg font-bold">${s.price}</p>
                <p className={`text-xs font-medium mt-1 ${s.up ? 'text-green-400' : 'text-red-400'}`}>{s.change}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Currencies */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">💱 Exchange Rates</h2>
            <Link href="/markets/currencies" className="text-indigo-400 text-sm hover:text-indigo-300 transition-colors">View all →</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {currencies.map((c) => (
              <Link href={`/markets/currencies/${c.pair.replace('/', '-')}`} key={c.pair} className="glass glass-hover rounded-2xl p-5">
                <p className="font-bold">{c.pair}</p>
                <p className="text-2xl font-bold mt-2">{c.rate}</p>
                <p className={`text-sm font-medium mt-1 ${c.up ? 'text-green-400' : 'text-red-400'}`}>{c.change}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
