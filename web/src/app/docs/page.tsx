const faqs = [
  {
    q: 'How often is the data updated?',
    a: 'Free plan data is delayed by 15 minutes. Basic and Pro plans receive real-time data updated every minute.',
  },
  {
    q: 'What markets are covered?',
    a: 'Free covers top 50 US stocks and major currency pairs. Basic adds all US stocks and ETFs. Pro adds global stocks, indices, and crypto.',
  },
  {
    q: 'What is a "data lookup"?',
    a: 'Each time you view a stock price, exchange rate, or historical chart, it counts as one lookup against your daily quota.',
  },
  {
    q: 'Can I upgrade or downgrade my plan?',
    a: 'Yes, you can change your plan at any time from your account settings. Changes take effect immediately.',
  },
  {
    q: 'Is my payment information secure?',
    a: 'Yes, all payments are processed securely. We never store your card details on our servers.',
  },
  {
    q: 'Do you offer refunds?',
    a: 'We offer a 7-day money-back guarantee on all paid plans. Contact support if you are not satisfied.',
  },
];

export default function Help() {
  return (
    <div className="grid-bg min-h-screen">
      <div className="max-w-3xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold mb-4">
            Help <span className="gradient-text">Center</span>
          </h1>
          <p className="text-slate-400 text-lg">Answers to common questions about FinanceTrack.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="glass glass-hover rounded-2xl p-6">
              <h3 className="font-semibold mb-2">{faq.q}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 glass rounded-2xl p-8 text-center glow-border">
          <p className="text-xl font-bold mb-2">Still have questions?</p>
          <p className="text-slate-400 text-sm mb-6">Our support team is here to help.</p>
          <a href="mailto:support@financetrack.io" className="btn-primary text-white px-8 py-3 rounded-xl font-semibold inline-block">
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}
