interface TimelineItem {
  time: string;
  title: string;
  description: string;
  highlight?: boolean;
}

const TIMELINE: TimelineItem[] = [
  {
    time: "Before arrival",
    title: "Approach the Island of Aphrodite",
    description: "Limassol opens Cyprus from the south coast — Kourion's cliffs and the Troodos foothills sit within a single cruise day of the New Port.",
    highlight: true,
  },
  {
    time: "Docking",
    title: "Limassol New Port",
    description: "Ships berth at the passenger terminal. Marina and Old Town are about 10–15 minutes by taxi; excursion coaches typically depart from the terminal.",
  },
  {
    time: "Don't miss",
    title: "Kourion Amphitheatre",
    description: "The cliff-top Greco-Roman theatre overlooking the Mediterranean is the defining image of a Limassol port day — plan morning light if you can.",
    highlight: true,
  },
  {
    time: "Don't miss",
    title: "Kolossi Castle",
    description: "A compact Crusader stronghold of the Knights of St John — history you can grasp in a short stop between coast and countryside.",
    highlight: true,
  },
  {
    time: "Don't miss",
    title: "Aphrodite's Rock",
    description: "Petra tou Romiou on the mythic south coast — birthplace of Aphrodite in legend, and one of Cyprus's most photographed coastal landmarks.",
  },
  {
    time: "Don't miss",
    title: "Troodos Mountains",
    description: "Pine forests, stone villages and cooler air inland — a different Cyprus when your call is long enough for the climb.",
  },
  {
    time: "Don't miss",
    title: "Commandaria country",
    description: "Historic sweet wine, cellar tastings and foothill village squares — Cyprus's wine story in a few well-timed stops.",
  },
  {
    time: "Don't miss",
    title: "Limassol Marina & Old Town",
    description: "If you stay in the city: marina cafés, the Medieval Castle and the seafront promenade make a relaxed independent afternoon.",
  },
  {
    time: "Don't miss",
    title: "Cypriot food & wine",
    description: "Halloumi, meze spreads, Commandaria and village tavernas — ask your guide for a local lunch if time allows.",
    highlight: true,
  },
];

export function ArrivalTimeline() {
  return (
    <section className="section-padding bg-coastal-50">
      <div className="container-wide">
        <p className="section-eyebrow">What not to miss</p>
        <h2 className="section-title mt-2">Don&apos;t miss on your Limassol port day</h2>
        <p className="section-subtitle">
          Visitors aren&apos;t only coming for the marina — they&apos;re coming to experience Cyprus beyond the city in one carefully timed day.
        </p>

        <div className="mt-10 relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-coastal-200 hidden sm:block" aria-hidden="true" />
          <div className="space-y-6">
            {TIMELINE.map((item) => (
              <div key={item.title} className="relative sm:pl-12">
                <div
                  className={`hidden sm:block absolute left-2.5 top-5 h-3 w-3 rounded-full border-2 border-white ${
                    item.highlight ? "bg-maple-500 ring-2 ring-maple-500/30" : "bg-coastal-400"
                  }`}
                  aria-hidden="true"
                />
                <div className={`card-feature ${item.highlight ? "border-maple-500/20 bg-gradient-to-br from-maple-500/5 to-white" : ""}`}>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="pill-accent text-xs font-semibold">{item.time}</span>
                    <h3 className="font-display text-lg font-bold text-gray-900">{item.title}</h3>
                  </div>
                  <p className="mt-2 text-sm text-gray-700 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-8 text-sm text-gray-500 text-center">
          Tip: Book Kourion-focused excursions for morning departures — cooler temperatures, thinner crowds and better light at the amphitheatre.
        </p>
      </div>
    </section>
  );
}
