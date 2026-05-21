'use client';

import { useState } from 'react';
import Link from 'next/link';

const watchlist = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: '302.25', change: '+1.09%', up: true },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: '248.50', change: '+2.15%', up: true },
  { symbol: 'GOOGL', name: 'Alphabet', price: '178.32', change: '-0.32%', up: false },
  { symbol: 'NVDA', name: 'NVIDIA', price: '1087.20', change: '+3.42%', up: true },
  { symbol: 'MSFT', name: 'Microsoft', price: '415.80', change: '+0.74%', up: true },
];

const recentSearches = ['AAPL', 'USD/EUR', 'MSFT', 'BTC', 'USD/IDR'];

export default function Dashboard() {
  const [tab, setTab] = useState<'watchlist' | 'usage'>('watchlist');

  const usageData = [45, 67, 23, 89, 54, 12, 23];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const todayUsage = 23;
  const dailyLimit = 100;

  return (
    <div className="grid-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold">My Dashboard</h1>
            <p className="text-slate-400 mt-1">Welcome back! Here's your market overview.</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="glass px-4 py-2 rounded-xl text-sm text-indigo-400 border border-indigo-500/20">
              Free Plan
            </span>
            <Link href="/pricing" className="btn-primary text-white px-5 py-2.5 rounded-xl text-sm font-medium">
              Upgrade →
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Watchlist', value: '5', icon: '⭐' },
            { label: 'Lookups Today', value: `${todayUsage}/${dailyLimit}`, icon: '🔍' },
            { label: 'Plan', value: 'Free', icon: '📋' },
            { label: 'Member Since', value: 'May 2026', icon: '📅' },
          ].map((s) => (
            <div key={s.label} className="glass rounded-2xl p-5">
              <p className="text-2xl mb-1">{s.icon}</p>
              <p className="text-xl font-bold">{s.value}</p>
              <p className="text-slate-400 text-xs mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {(['watchlist', 'usage'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium capitalize transition-all ${
                tab === t ? 'btn-primary text-white' : 'glass glass-hover text-slate-400'
              }`}
            >
              {t === 'watchlist' ? '⭐ Watchlist' : '📊 Usage'}
            </button>
          ))}
        </div>

        {tab === 'watchlist' && (
          <div className="space-y-4">
            <div className="glass rounded-2xl overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left p-4 text-slate-400 font-medium">Symbol</th>
                    <th className="text-left p-4 text-slate-400 font-medium hidden md:table-cell">Name</th>
                    <th className="text-right p-4 text-slate-400 font-medium">Price</th>
                    <th className="text-right p-4 text-slate-400 font-medium">Change</th>
                    <th className="p-4" />
                  </tr>
                </thead>
                <tbody>
                  {watchlist.map((s) => (
                    <tr key={s.symbol} className="border-b border-white/5 last:border-0 hover:bg-white/2 transition-colors">
                      <td className="p-4">
                        <Link href={`/markets/stocks/${s.symbol}`} className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-xs font-bold text-indigo-400">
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
                      <td className="p-4 text-right">
                        <button className="text-slate-500 hover:text-red-400 transition-colors text-xs">✕</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="glass rounded-2xl p-5">
              <p className="text-sm font-medium text-slate-400 mb-3">Recent Searches</p>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((s) => (
                  <Link key={s} href={`/markets/stocks/${s}`}
                    className="glass glass-hover px-3 py-1.5 rounded-lg text-sm text-slate-300">
                    {s}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'usage' && (
          <div className="space-y-4">
            <div className="glass rounded-2xl p-6">
              <div className="flex justify-between items-center mb-3">
                <p className="font-medium">Daily Lookup Quota</p>
                <p className="text-sm text-slate-400">{todayUsage} / {dailyLimit} used</p>
              </div>
              <div className="w-full bg-white/5 rounded-full h-3">
                <div
                  className="h-3 rounded-full"
                  style={{ width: `${(todayUsage / dailyLimit) * 100}%`, background: 'linear-gradient(90deg, #6366f1, #8b5cf6)' }}
                />
              </div>
              <p className="text-xs text-slate-500 mt-2">Resets daily at 00:00 UTC · <Link href="/pricing" className="text-indigo-400">Upgrade for more</Link></p>
            </div>

            <div className="glass rounded-2xl p-6">
              <h2 className="font-semibold mb-6">Lookups — Last 7 Days</h2>
              <div className="flex items-end gap-3 h-32">
                {usageData.map((val, i) => (
                  <div key={days[i]} className="flex-1 flex flex-col items-center gap-2">
                    <span className="text-xs text-slate-500">{val}</span>
                    <div
                      className="w-full rounded-t-lg"
                      style={{
                        height: `${(val / dailyLimit) * 100}%`,
                        minHeight: '4px',
                        background: 'linear-gradient(180deg, #6366f1, #8b5cf6)',
                      }}
                    />
                    <span className="text-xs text-slate-500">{days[i]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
