import Link from "next/link";

export function HonestAdvice() {
  return (
    <section className="section-padding bg-white">
      <div className="container-wide max-w-4xl">
        <p className="section-eyebrow">Honest advice</p>
        <h2 className="section-title mt-2">Do You Need a Shore Excursion in Limassol?</h2>
        <p className="section-subtitle">Advice from an experienced cruiser — not a salesperson.</p>

        <div className="mt-10 space-y-8">
          <div className="card-feature">
            <h3 className="font-display text-xl font-bold text-gray-900">If you want a relaxed day, Limassol itself is enjoyable independently</h3>
            <p className="mt-3 text-gray-700 leading-relaxed">
              Limassol Marina, the Old Town, the Medieval Castle, the seafront promenade and local cafés make a pleasant port walk without leaving the city:
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 text-sm text-gray-700">
              <li className="flex items-center gap-2"><span className="text-coastal-600">✓</span> Limassol Marina waterfront</li>
              <li className="flex items-center gap-2"><span className="text-coastal-600">✓</span> Old Town &amp; Medieval Castle</li>
              <li className="flex items-center gap-2"><span className="text-coastal-600">✓</span> Seafront promenade walks</li>
              <li className="flex items-center gap-2"><span className="text-coastal-600">✓</span> Local cafés and Cypriot meze</li>
            </ul>
            <p className="mt-4 text-sm text-gray-600">
              On a repeat visit — or a short call — a marina and old-town day can be genuinely enjoyable and inexpensive by taxi.
            </p>
          </div>

          <div className="card-accent">
            <h3 className="font-display text-xl font-bold text-gray-900">However — most of Cyprus&apos; iconic experiences lie beyond the city</h3>
            <p className="mt-3 text-gray-700 leading-relaxed">
              Limassol is the Gateway to Cyprus. The sights that make this port day memorable sit outside town — and benefit from organised timing:
            </p>
            <ul className="mt-4 space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2"><span className="text-maple-600 mt-0.5">→</span> <span><strong>Kourion</strong> — cliff-top amphitheatre and mosaics overlooking the Mediterranean</span></li>
              <li className="flex items-start gap-2"><span className="text-maple-600 mt-0.5">→</span> <span><strong>Kolossi Castle</strong> — Crusader stronghold of the Knights of St John</span></li>
              <li className="flex items-start gap-2"><span className="text-maple-600 mt-0.5">→</span> <span><strong>Troodos Mountains</strong> — pine forests, stone villages and cooler air inland</span></li>
              <li className="flex items-start gap-2"><span className="text-maple-600 mt-0.5">→</span> <span><strong>Aphrodite&apos;s Rock</strong> — the mythic birthplace of Aphrodite on the south coast</span></li>
              <li className="flex items-start gap-2"><span className="text-maple-600 mt-0.5">→</span> <span><strong>Wine villages &amp; Commandaria</strong> — historic sweet wine and foothill cellar tastings</span></li>
            </ul>
            <p className="mt-4 text-sm text-gray-600">
              Independent multi-stop island days add taxi coordination and timing stress. Organised excursions handle logistics — and keep your return-to-ship buffer intact.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/compare/can-you-explore-limassol-independently" className="btn-secondary text-sm">Can I explore independently?</Link>
          <Link href="/guides/independent-limassol-guide" className="btn-secondary text-sm">Full independent guide</Link>
          <Link href="/compare/best-limassol-shore-excursions" className="btn-secondary text-sm">Best shore excursions</Link>
        </div>
      </div>
    </section>
  );
}
