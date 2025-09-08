export default function AJInvestingLanding() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-black text-white grid place-items-center font-bold">AJ</div>
            <div className="leading-tight">
              <p className="font-semibold text-lg">AJ Investing</p>
              <p className="text-xs text-gray-500">Professional Market Insights</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#features" className="hover:text-gray-700">Features</a>
            <a href="#faq" className="hover:text-gray-700">FAQ</a>
            <a href="#compliance" className="hover:text-gray-700">Compliance</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href="https://discord.gg/hRQd89uU" className="inline-flex items-center rounded-xl px-4 py-2 text-sm font-semibold bg-black text-white shadow hover:opacity-90 transition">Join Discord</a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-b from-white to-gray-50">
        <div className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Professional finance community with direct access to the head of AJ Investing
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Weekly market outlooks, curated stock insights, real-time discussion, and member Q&A directly with leadership.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="https://discord.gg/hRQd89uU" className="inline-flex items-center rounded-2xl px-5 py-3 text-base font-semibold bg-black text-white shadow hover:opacity-90 transition">Join the Server</a>
              <a href="#features" className="inline-flex items-center rounded-2xl px-5 py-3 text-base font-semibold bg-white border shadow-sm hover:bg-gray-50 transition">See what you get</a>
            </div>
            {/* Trust badges */}
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-gray-500">
              <span className="inline-flex items-center gap-2 bg-white border rounded-full px-3 py-1">📈 Weekly Outlooks</span>
              <span className="inline-flex items-center gap-2 bg-white border rounded-full px-3 py-1">🧠 Curated Ideas</span>
              <span className="inline-flex items-center gap-2 bg-white border rounded-full px-3 py-1">❓ Direct Q&A</span>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-3xl border bg-white p-6 shadow-sm">
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-gray-900 text-white">
                  <p className="text-sm uppercase tracking-wider text-gray-300">This Week</p>
                  <p className="mt-1 text-lg font-semibold">Market Outlook</p>
                  <p className="mt-2 text-sm text-gray-200">Expect tactical volatility; watch rate-path guidance and key macro prints.</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border bg-white p-4">
                    <p className="text-xs text-gray-500">Signal</p>
                    <p className="font-semibold">Catalysts</p>
                    <ul className="mt-2 text-sm list-disc list-inside text-gray-600">
                      <li>Rates & Fed tone</li>
                      <li>Jobs & inflation</li>
                      <li>Earnings drift</li>
                    </ul>
                  </div>
                  <div className="rounded-2xl border bg-white p-4">
                    <p className="text-xs text-gray-500">Member Value</p>
                    <p className="font-semibold">Direct Q&A</p>
                    <p className="mt-2 text-sm text-gray-600">Ask your question straight to the head of AJ Investing.</p>
                  </div>
                </div>
                <div className="rounded-2xl border bg-white p-4">
                  <p className="text-sm font-medium">Join the community</p>
                  <p className="mt-2 text-sm text-gray-600">We don’t use email lists. Tap below to join AJ Investing on Discord.</p>
                  <a href="https://discord.gg/hRQd89uU" className="mt-3 inline-flex items-center rounded-xl bg-black text-white px-4 py-2">Join the Server</a>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 border-t bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold">What you get</h2>
          <p className="mt-2 text-gray-600">Signal over noise—built for serious investors and operators.</p>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Weekly Market Outlook',
                desc: 'Concise macro and sector read-throughs to frame risk-on/off.'
              },
              {
                title: 'Curated Stock Insights',
                desc: 'High-signal ideas and frameworks—not hype.'
              },
              {
                title: 'Direct Q&A Access',
                desc: 'Ask questions directly to the head of AJ Investing.'
              },
              {
                title: 'Real-time Discussion',
                desc: 'Structured channels for markets, strategy, and execution.'
              },
              {
                title: 'Professional Tone',
                desc: 'Finance-first, no gimmicks, no NSFW—built for credibility.'
              },
              {
                title: 'Member Events',
                desc: 'Live outlooks, AMAs, and workshops to level up your edge.'
              }
            ].map((f, i) => (
              <div key={i} className="rounded-2xl border p-6 bg-gray-50 hover:bg-white transition">
                <p className="font-semibold">{f.title}</p>
                <p className="mt-2 text-sm text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <a href="https://discord.gg/hRQd89uU" className="inline-flex items-center rounded-2xl px-5 py-3 text-base font-semibold bg-black text-white shadow hover:opacity-90 transition">Join the Discord</a>
          </div>
        </div>
      </section>

      {/* Optional Discord Widget */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-3xl border bg-white p-6">
            <h3 className="text-xl font-semibold">Preview the community</h3>
            <p className="mt-1 text-sm text-gray-600">Enable your server widget in Discord to use this embed.</p>
            <div className="mt-4">
              {/* Replace GUILD_ID with your server ID after enabling Server Widget */}
              <iframe
                title="Discord"
                src="https://discord.com/widget?id=GUILD_ID&theme=light"
                width="100%"
                height="400"
                allowTransparency={true}
                frameBorder="0"
                sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
                className="rounded-2xl border"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 bg-white border-t">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold">FAQs</h2>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border p-6">
              <p className="font-semibold">Is this a Web3 or NSFW server?</p>
              <p className="mt-2 text-sm text-gray-600">No. This is a professional Business/Finance community focused on markets and investing.</p>
            </div>
            <div className="rounded-2xl border p-6">
              <p className="font-semibold">Can I ask direct questions?</p>
              <p className="mt-2 text-sm text-gray-600">Yes—members can submit questions directly to the head of AJ Investing via our Q&A channel.</p>
            </div>
            <div className="rounded-2xl border p-6">
              <p className="font-semibold">What do members get weekly?</p>
              <p className="mt-2 text-sm text-gray-600">A market outlook, curated insights, and real-time discussion on catalysts and positioning.</p>
            </div>
            <div className="rounded-2xl border p-6">
              <p className="font-semibold">How do I join?</p>
              <p className="mt-2 text-sm text-gray-600">Click any “Join Discord” button on this page. You’ll be taken directly to the invite.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section id="compliance" className="py-12 bg-gray-50 border-t">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-2xl border bg-white p-6">
            <p className="text-sm text-gray-600">
              <span className="font-semibold">Disclosure:</span> Content is for educational purposes only and does not constitute financial, investment, or trading advice. No guarantees. Markets involve risk, including loss of principal.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 bg-white border-t">
        <div className="mx-auto max-w-6xl px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">© {new Date().getFullYear()} AJ Investing. All rights reserved.</p>
          <div className="flex items-center gap-4 text-sm">
            <a href="#compliance" className="hover:text-gray-700">Disclosures</a>
            <a href="https://discord.gg/hRQd89uU" className="hover:text-gray-700">Join Discord</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
