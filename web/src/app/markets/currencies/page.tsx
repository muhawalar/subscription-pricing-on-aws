import Link from 'next/link';

const currencies = [
  { pair: 'USD/EUR', rate: '0.9234', change: '+0.12%', base: 'US Dollar', target: 'Euro', up: true },
  { pair: 'USD/JPY', rate: '156.42', change: '-0.08%', base: 'US Dollar', target: 'Japanese Yen', up: false },
  { pair: 'USD/GBP', rate: '0.7891', change: '+0.05%', base: 'US Dollar', target: 'British Pound', up: true },
  { pair: 'USD/IDR', rate: '16,245', change: '-0.21%', base: 'US Dollar', target: 'Indonesian Rupiah', up: false },
  { pair: 'USD/SGD', rate: '1.3421', change: '+0.03%', base: 'US Dollar', target: 'Singapore Dollar', up: true },
  { pair: 'USD/AUD', rate: '1.5234', change: '-0.14%', base: 'US Dollar', target: 'Australian Dollar', up: false },
  { pair: 'EUR/GBP', rate: '0.8542', change: '+0.07%', base: 'Euro', target: 'British Pound', up: true },
  { pair: 'EUR/JPY', rate: '169.42', change: '-0.11%', base: 'Euro', target: 'Japanese Yen', up: false },
];

export default function Currencies() {
  return (
    <div className="grid-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-extrabold mb-2">Currency Exchange</h1>
          <p className="text-slate-400">Live exchange rates updated every 5 minutes.</p>
        </div>

        {/* Converter teaser */}
        <div className="glass rounded-2xl p-6 mb-8 glow-border">
          <p className="text-sm text-slate-400 mb-4 font-medium">Quick Converter</p>
          <div className="flex items-center gap-3 flex-wrap">
            <input
              type="number"
              defaultValue="1"
              className="glass rounded-xl px-4 py-3 w-28 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            />
            <select className="glass rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none bg-transparent">
              <option>USD</option>
              <option>EUR</option>
              <option>GBP</option>
            </select>
            <span className="text-slate-400 text-xl">→</span>
            <select className="glass rounded-xl px-4 py-3 text-slate-200 text-sm focus:outline-none bg-transparent">
              <option>EUR</option>
              <option>USD</option>
              <option>JPY</option>
            </select>
            <div className="glass rounded-xl px-6 py-3 text-indigo-400 font-bold">= 0.9234</div>
            <Link href="/pricing" className="text-xs text-slate-500 hover:text-indigo-400 transition-colors">
              🔒 Unlock live rates
            </Link>
          </div>
        </div>

        {/* Table */}
        <div className="glass rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left p-4 text-slate-400 font-medium">Pair</th>
                <th className="text-left p-4 text-slate-400 font-medium hidden md:table-cell">From</th>
                <th className="text-left p-4 text-slate-400 font-medium hidden md:table-cell">To</th>
                <th className="text-right p-4 text-slate-400 font-medium">Rate</th>
                <th className="text-right p-4 text-slate-400 font-medium">Change</th>
              </tr>
            </thead>
            <tbody>
              {currencies.map((c) => (
                <tr key={c.pair} className="border-b border-white/5 last:border-0 hover:bg-white/2 transition-colors cursor-pointer">
                  <td className="p-4">
                    <Link href={`/markets/currencies/${c.pair.replace('/', '-')}`} className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-xs font-bold text-purple-400">
                        {c.pair.split('/')[0]}
                      </div>
                      <span className="font-bold">{c.pair}</span>
                    </Link>
                  </td>
                  <td className="p-4 text-slate-400 hidden md:table-cell">{c.base}</td>
                  <td className="p-4 text-slate-400 hidden md:table-cell">{c.target}</td>
                  <td className="p-4 text-right font-semibold">{c.rate}</td>
                  <td className={`p-4 text-right font-medium ${c.up ? 'text-green-400' : 'text-red-400'}`}>
                    {c.change}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
