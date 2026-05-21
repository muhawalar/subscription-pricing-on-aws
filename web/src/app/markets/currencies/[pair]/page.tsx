const history = [
  { date: 'May 15', rate: 0.9180 },
  { date: 'May 16', rate: 0.9205 },
  { date: 'May 17', rate: 0.9190 },
  { date: 'May 18', rate: 0.9220 },
  { date: 'May 19', rate: 0.9215 },
  { date: 'May 20', rate: 0.9234 },
];

export default function CurrencyDetail({ params }: { params: { pair: string } }) {
  const pair = params.pair.replace('-', '/').toUpperCase();
  const [base, target] = pair.split('/');
  const rate = 0.9234;
  const change = 0.0019;
  const isUp = change > 0;

  const min = Math.min(...history.map(h => h.rate));
  const max = Math.max(...history.map(h => h.rate));
  const range = max - min;

  return (
    <div className="grid-bg min-h-screen">
      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-lg font-bold text-purple-400">
              {base}
            </div>
            <div>
              <h1 className="text-3xl font-extrabold">{pair}</h1>
              <p className="text-slate-400 text-sm">{base} to {target} Exchange Rate</p>
            </div>
          </div>
          <button className="glass glass-hover px-4 py-2 rounded-xl text-sm text-slate-300">
            ⭐ Watchlist
          </button>
        </div>

        {/* Rate */}
        <div className="glass rounded-2xl p-8 mb-6 glow-border">
          <p className="text-slate-400 text-sm mb-1">Current Rate</p>
          <div className="flex items-end gap-4">
            <p className="text-6xl font-extrabold">1 {base} = {rate} {target}</p>
          </div>
          <p className={`text-lg font-semibold mt-2 ${isUp ? 'text-green-400' : 'text-red-400'}`}>
            {isUp ? '+' : ''}{change.toFixed(4)} today
          </p>
          <p className="text-slate-500 text-sm mt-1">Last updated: May 20, 2026 · 14:30 UTC</p>
        </div>

        {/* Converter */}
        <div className="glass rounded-2xl p-6 mb-6">
          <h2 className="font-semibold mb-4">Quick Converter</h2>
          <div className="flex items-center gap-3 flex-wrap">
            <input
              type="number"
              defaultValue="1"
              className="glass rounded-xl px-4 py-3 w-28 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            />
            <span className="font-bold text-slate-300">{base}</span>
            <span className="text-slate-400 text-xl">→</span>
            <div className="glass rounded-xl px-6 py-3 text-indigo-400 font-bold">{rate} {target}</div>
          </div>
        </div>

        {/* Mini chart */}
        <div className="glass rounded-2xl p-6 mb-6">
          <h2 className="font-semibold mb-6">Rate History (6 Days)</h2>
          <div className="flex items-end gap-2 h-32">
            {history.map((h) => {
              const heightPct = range === 0 ? 50 : ((h.rate - min) / range) * 80 + 20;
              return (
                <div key={h.date} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full rounded-t-lg"
                    style={{ height: `${heightPct}%`, background: 'linear-gradient(180deg, #a855f7, #8b5cf6)', minHeight: '8px' }}
                  />
                  <span className="text-xs text-slate-500">{h.date.split(' ')[1]}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upgrade */}
        <div className="glass rounded-2xl p-6 glow-border flex items-center justify-between">
          <div>
            <p className="font-semibold">Unlock Full Historical Data & Live Rates</p>
            <p className="text-slate-400 text-sm">Get real-time updates and 100+ days of history with Basic or Pro.</p>
          </div>
          <a href="/pricing" className="btn-primary text-white px-5 py-2.5 rounded-xl text-sm font-medium flex-shrink-0">
            Upgrade →
          </a>
        </div>
      </div>
    </div>
  );
}
