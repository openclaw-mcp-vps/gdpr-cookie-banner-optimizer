export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          GDPR Compliance
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          A/B Test Cookie Consent Rates{" "}
          <span className="text-[#58a6ff]">Automatically</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Stop guessing which cookie banner converts. CookieOptimizer runs
          silent A/B tests on your site and auto-promotes the variant with the
          highest consent rate — so your ad revenue stays healthy and your legal
          team stays happy.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start Free Trial — $12/mo
          </a>
          <a
            href="#faq"
            className="inline-block border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Learn More
          </a>
        </div>
        <p className="mt-4 text-xs text-[#6e7681]">No credit card required for trial. Cancel anytime.</p>
      </section>

      {/* Feature highlights strip */}
      <section className="border-y border-[#21262d] bg-[#161b22] py-8">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          {[
            { icon: "⚡", title: "One-line embed", desc: "Drop a single script tag. Works on any site." },
            { icon: "📊", title: "Live analytics", desc: "Real-time consent rates per variant." },
            { icon: "🏆", title: "Auto-promote winner", desc: "Best variant goes live without manual work." }
          ].map((f) => (
            <div key={f.title}>
              <div className="text-2xl mb-2">{f.icon}</div>
              <div className="font-semibold text-white text-sm mb-1">{f.title}</div>
              <div className="text-xs text-[#8b949e]">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Simple Pricing</h2>
        <p className="text-[#8b949e] text-sm mb-10">One plan. Everything included.</p>
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-3">Pro</div>
          <div className="text-5xl font-extrabold text-white mb-1">$12</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited banner variants",
              "Automatic A/B testing engine",
              "Real-time consent dashboard",
              "Auto-promote winning variant",
              "Embeddable script for any site",
              "GDPR & ePrivacy compliant",
              "Email support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#3fb950] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-base"
          >
            Get Started — $12/mo
          </a>
          <p className="mt-3 text-xs text-[#6e7681]">7-day free trial. No credit card required.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: "How does the A/B testing work?",
              a: "You create multiple banner variants in your dashboard — different copy, colors, or button labels. Our script randomly serves each variant to visitors and tracks who clicks Accept. After reaching statistical significance, the winning variant is automatically promoted to 100% of traffic."
            },
            {
              q: "Is this compliant with GDPR and ePrivacy?",
              a: "Yes. CookieOptimizer only sets non-essential cookies after explicit user consent. The A/B test itself uses a first-party session identifier that falls under legitimate interest, so no prior consent is needed to run the test."
            },
            {
              q: "What sites is this compatible with?",
              a: "Any site that can include a JavaScript snippet — WordPress, Webflow, custom HTML, React, Next.js, and more. Just paste one script tag before </body> and you're live in under two minutes."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#21262d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-sm text-[#8b949e] leading-relaxed">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] py-8 text-center text-xs text-[#6e7681]">
        © {new Date().getFullYear()} CookieOptimizer. All rights reserved.
      </footer>
    </main>
  );
}
