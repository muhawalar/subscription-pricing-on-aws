import Link from 'next/link';

const tiers = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    description: 'Great for casual market watchers.',
    features: [
      '100 data lookups/day',
      'Top 50 stocks',
      'Major currency pairs',
      'Delayed data (15 min)',
      'Basic watchlist (5 symbols)',
    ],
    cta: 'Start Free',
    highlighted: false,
    badge: null,
  },
  {
    name: 'Basic',
    price: '$9',
    period: '/month',
    description: 'For active investors and traders.',
    features: [
      '5,000 data lookups/day',
      'All US stocks & ETFs',
      '150+ currency pairs',
      'Real-time data',
      'Watchlist (50 symbols)',
      '100-day price history',
    ],
    cta: 'Start Basic',
    highlighted: true,
    badge: 'Most Popular',
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/month',
    description: 'For power users and analysts.',
    features: [
      '50,000 data lookups/day',
      'Global stocks & indices',
      'All currency pairs + crypto',
      'Real-time streaming data',
      'Unlimited watchlist',
      'Full historical data',
      'Portfolio tracker',
    ],
    cta: 'Start Pro',
    highlighted: false,
    badge: null,
  },
];

export default function Pricing() {
  return (
    <div className="grid-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold mb-4">
            Choose Your <span className="gradient-text">Plan</span>
          </h1>
          <p className="text-slate-400 text-lg">Start free. Upgrade anytime. Cancel anytime.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-2xl p-8 ${
                tier.highlighted
                  ? 'bg-gradient-to-b from-indigo-600/20 to-purple-600/10 border border-indigo-500/40 glow-border scale-105'
                  : 'glass glass-hover'
              }`}
            >
              {tier.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="btn-primary text-white text-xs px-4 py-1 rounded-full font-semibold">
                    {tier.badge}
                  </span>
                </div>
              )}
              <h2 className="text-xl font-bold mb-1">{tier.name}</h2>
              <p className="text-slate-400 text-sm mb-4">{tier.description}</p>
              <div className="mb-6">
                <span className="text-5xl font-extrabold">{tier.price}</span>
                <span className="text-slate-400">{tier.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm">
                    <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xs flex-shrink-0">✓</span>
                    <span className="text-slate-300">{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/auth/register"
                className={`block text-center py-3 rounded-xl font-semibold transition-all ${
                  tier.highlighted ? 'btn-primary text-white' : 'glass glass-hover text-slate-300 hover:text-white'
                }`}
              >
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>

        <p className="text-center text-slate-500 text-sm mt-10">
          All plans include secure access, mobile-friendly dashboard, and email alerts.
        </p>
      </div>
    </div>
  );
}
