const history = [
  { date: 'May 15', close: 295.10 },
  { date: 'May 16', close: 297.80 },
  { date: 'May 17', close: 294.50 },
  { date: 'May 18', close: 299.20 },
  { date: 'May 19', close: 298.97 },
  { date: 'May 20', close: 302.25 },
];

export default function StockDetail({ params }: { params: { symbol: string } }) {
  const symbol = params.symbol.toUpperCase();
  const price = 302.25;
  const change = 3.28;
  const changePercent = 1.09;
  const isUp = change > 0;

  const min = Math.min(...history.map(h => h.close));
  const max = Math.max(...history.map(h => h.close));
  const range = max - min;

  return (
    <div className="grid-bg min-h-screen">
      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-lg font-bold text-indigo-400">
                {symbol.slice(0, 2)}
              </div>
              <div>
                <h1 className="text-3xl font-extrabold">{symbol}</h1>
                <p className="text-slate-400 text-sm">Apple Inc. · NASDAQ</p>
              </div>
            </div>
          </div>
          <button className="glass glass-hover px-4 py-2 rounded-xl text-sm text-slate-300">
            ⭐ Watchlist
          </button>
        </div>

        {/* Price */}
        <div className="glass rounded-2xl p-8 mb-6 glow-border">
          <p className="text-slate-400 text-sm mb-1">Current Price</p>
          <div className="flex items-end gap-4">
            <p className="text-6xl font-extrabold">${price}</p>
            <p className={`text-xl font-semibold mb-2 ${isUp ? 'text-green-400' : 'text-red-400'}`}>
              {isUp ? '+' : ''}{change} ({isUp ? '+' : ''}{changePercent}%)
            </p>
          </div>
          <p className="text-slate-500 text-sm mt-2">Last updated: May 20, 2026 · 16:00 EST</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Open', value: '$298.50' },
            { label: 'High', value: '$302.80' },
            { label: 'Low', value: '$298.08' },
            { label: 'Volume', value: '37.3M' },
          ].map((s) => (
            <div key={s.label} className="glass rounded-2xl p-5">
              <p className="text-slate-400 text-xs mb-1">{s.label}</p>
              <p className="text-xl font-bold">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Mini chart */}
        <div className="glass rounded-2xl p-6 mb-6">
          <h2 className="font-semibold mb-6">Price History (6 Days)</h2>
          <div className="flex items-end gap-2 h-32">
            {history.map((h) => {
              const heightPct = range === 0 ? 50 : ((h.close - min) / range) * 80 + 20;
              return (
                <div key={h.date} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full rounded-t-lg"
                    style={{
                      height: `${heightPct}%`,
                      background: 'linear-gradient(180deg, #6366f1, #8b5cf6)',
                      minHeight: '8px',
                    }}
                  />
                  <span className="text-xs text-slate-500">{h.date.split(' ')[1]}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upgrade for full history */}
        <div className="glass rounded-2xl p-6 glow-border flex items-center justify-between">
          <div>
            <p className="font-semibold">Unlock Full Historical Data</p>
            <p className="text-slate-400 text-sm">Get 100+ days of OHLCV data with a Basic or Pro plan.</p>
          </div>
          <a href="/pricing" className="btn-primary text-white px-5 py-2.5 rounded-xl text-sm font-medium flex-shrink-0">
            Upgrade →
          </a>
        </div>
      </div>
    </div>
  );
}
