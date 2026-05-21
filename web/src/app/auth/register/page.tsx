'use client';

import Link from 'next/link';
import { useState } from 'react';

const plans = [
  { id: 'free', name: 'Free', price: '$0/mo', desc: '100 req/day' },
  { id: 'basic', name: 'Basic', price: '$29/mo', desc: '5,000 req/day' },
  { id: 'pro', name: 'Pro', price: '$99/mo', desc: '50,000 req/day' },
];

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [plan, setPlan] = useState('free');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Amplify Auth signUp + create API key
  };

  return (
    <div className="grid-bg min-h-screen flex items-center justify-center px-4 py-12">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-3xl animate-glow" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="glass rounded-2xl p-8 glow-border">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-xl btn-primary flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">F</div>
            <h1 className="text-2xl font-bold">Create your account</h1>
            <p className="text-slate-400 text-sm mt-1">Get your API key in seconds</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full glass rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full glass rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Choose Plan</label>
              <div className="grid grid-cols-3 gap-2">
                {plans.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPlan(p.id)}
                    className={`p-3 rounded-xl text-center transition-all border ${
                      plan === p.id
                        ? 'border-indigo-500/60 bg-indigo-500/10 text-white'
                        : 'border-white/5 glass text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <p className="font-semibold text-sm">{p.name}</p>
                    <p className="text-xs mt-0.5 text-indigo-400">{p.price}</p>
                    <p className="text-xs text-slate-500">{p.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" className="w-full btn-primary text-white py-3 rounded-xl font-semibold mt-2">
              Create Account & Get API Key →
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-indigo-400 hover:text-indigo-300 transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
