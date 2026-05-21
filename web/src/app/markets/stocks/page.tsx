import Link from 'next/link';

const stocks = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: '302.25', change: '+1.09%', high: '302.80', low: '298.08', volume: '37.3M', up: true },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: '415.80', change: '+0.74%', high: '417.20', low: '412.50', volume: '22.1M', up: true },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: '178.32', change: '-0.32%', high: '180.10', low: '177.50', volume: '18.5M', up: false },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: '248.50', change: '+2.15%', high: '251.00', low: '243.20', volume: '95.2M', up: true },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: '192.45', change: '-0.58%', high: '194.30', low: '191.80', volume: '31.4M', up: false },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: '1087.20', change: '+3.42%', high: '1095.00', low: '1050.30', volume: '42.8M', up: true },
  { symbol: 'META', name: 'Meta Platforms', price: '524.10', change: '+1.23%', high: '527.40', low: '519.80', volume: '14.2M', up: true },
  { symbol: 'BRK.B', name: 'Berkshire Hathaway', price: '412.30', change: '-0.15%', high: '413.50', low: '410.20', volume: '3.8M', up: false },
];

export default function Stocks() {
  return (
    <div className="grid-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-extrabold mb-2">Stock Markets</h1>
          <p className="text-slate-400">Real-time prices for top US equities.</p>
        </div>

        {/* Search */}
        <div className="glass rounded-2xl p-2 flex items-center gap-3 mb-8 max-w-lg">
          <span className="text-slate-400 pl-3">🔍</span>
          <input
            type="text"
            placeholder="Search symbol or company..."
            className="flex-1 bg-transparent text-slate-200 placeholder-slate-500 text-sm py-2.5 focus:outline-none"
          />
        </div>

        {/* Table */}
        <div className="glass rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left p-4 text-slate-400 font-medium">Symbol</th>
                <th className="text-left p-4 text-slate-400 font-medium hidden md:table-cell">Company</th>
                <th className="text-right p-4 text-slate-400 font-medium">Price</th>
                <th className="text-right p-4 text-slate-400 font-medium">Change</th>
                <th className="text-right p-4 text-slate-400 font-medium hidden lg:table-cell">High</th>
                <th className="text-right p-4 text-slate-400 font-medium hidden lg:table-cell">Low</th>
                <th className="text-right p-4 text-slate-400 font-medium hidden md:table-cell">Volume</th>
              </tr>
            </thead>
            <tbody>
              {stocks.map((s) => (
                <tr key={s.symbol} className="border-b border-white/5 last:border-0 hover:bg-white/2 transition-colors cursor-pointer">
                  <td className="p-4">
                    <Link href={`/markets/stocks/${s.symbol}`} className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-xs font-bold text-indigo-400">
                        {s.symbol.slice(0, 2)}
                      </div>
                      <span className="font-bold">{s.symbol}</span>
                    </Link>
                  </td>
                  <td className="p-4 text-slate-400 hidden md:table-cell">{s.name}</td>
                  <td className="p-4 text-right font-semibold">${s.price}</td>
                  <td className={`p-4 text-right font-medium ${s.up ? 'text-green-400' : 'text-red-400'}`}>
                    {s.change}
                  </td>
                  <td className="p-4 text-right text-slate-400 hidden lg:table-cell">${s.high}</td>
                  <td className="p-4 text-right text-slate-400 hidden lg:table-cell">${s.low}</td>
                  <td className="p-4 text-right text-slate-400 hidden md:table-cell">{s.volume}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Upgrade prompt */}
        <div className="mt-6 glass rounded-2xl p-5 flex items-center justify-between glow-border">
          <div>
            <p className="font-semibold">Want real-time updates & full market access?</p>
            <p className="text-slate-400 text-sm">Upgrade to Basic or Pro for live data and 10,000+ symbols.</p>
          </div>
          <Link href="/pricing" className="btn-primary text-white px-5 py-2.5 rounded-xl text-sm font-medium flex-shrink-0">
            View Plans →
          </Link>
        </div>
      </div>
    </div>
  );
}
