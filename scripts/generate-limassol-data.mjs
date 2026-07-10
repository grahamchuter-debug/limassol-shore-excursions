#!/usr/bin/env node
/**
 * Generates Limassol / Cyprus-specific content data files from structured definitions.
 * Run: node scripts/generate-limassol-data.mjs
 *
 * Brand: "The Gateway to Cyprus" / "Island of Aphrodite"
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const DATA = join(import.meta.dirname, "..", "src/data");
mkdirSync(join(DATA, "imported-schedules"), { recursive: true });

function w(name, content) {
  writeFileSync(join(DATA, name), content, "utf8");
  console.log("wrote", name);
}

function esc(s) {
  return String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

const PORT_BASE =
  "Cruise ships dock at Limassol New Port (passenger terminal). Limassol Marina and the medieval old town sit roughly 10–15 minutes away by taxi. Kourion is about 20–25 minutes west along the coast; Aphrodite's Rock (Petra tou Romiou) typically 40–50 minutes; Troodos Mountains need 1–1.5 hours each way. Confirm all-aboard and keep a 60–90 minute return buffer.";

const GT = `[
      { method: "Taxi from New Port", detail: "Taxi rank at the passenger terminal — fastest to marina, old town or excursion meeting points.", time: "10–15 min to marina/old town", cost: "€15–25" },
      { method: "Shore excursion coach", detail: "Licensed operator with guide — Kourion, Kolossi, Aphrodite's Rock or Troodos routes timed to all-aboard.", time: "Door-to-door", cost: "Tour price" },
      { method: "Private transfer", detail: "Pre-booked vehicle for custom Cyprus routing — best for Troodos or multi-stop island days.", time: "Flexible", cost: "Private rate" },
    ]`;

const PORT_LOGISTICS =
  "Cruise ships dock at Limassol New Port / passenger terminal. City marina and old town are roughly 10–15 minutes away. Kourion lies about 20–25 minutes west along the coast. Aphrodite's Rock (Petra tou Romiou) is typically 40–50 minutes. Troodos Mountains need longer — allow 1–1.5 hours each way. Confirm your all-aboard time and keep a 60–90 minute return buffer.";

function faq(q, a) {
  return `{ question: "${esc(q)}", answer: "${esc(a)}" }`;
}

function rec(cat, title, desc, href) {
  return `{ category: "${cat}", title: "${esc(title)}", description: "${esc(desc)}", href: "${href}" }`;
}

function attraction(cfg) {
  return `  {
    slug: "${cfg.slug}",
    title: "${esc(cfg.title)}",
    seoTitle: "${esc(cfg.seoTitle)}",
    metaDescription: "${esc(cfg.meta)}",
    attractionName: "${esc(cfg.name)}",
    tagline: "${esc(cfg.tagline)}",
    overview: "${esc(cfg.overview)}",
    body: [
      "${esc(PORT_BASE)}",
      "${esc(cfg.body2)}",
      "${esc(cfg.body3)}",
    ],
    distanceFromPort: "${esc(cfg.distance)}",
    travelTime: "${esc(cfg.travel)}",
    timeNeeded: "${esc(cfg.timeNeeded)}",
    gettingThere: ${GT},
    highlights: [${cfg.highlights.map((h) => `"${esc(h)}"`).join(", ")}],
    tips: [${cfg.tips.map((t) => `"${esc(t)}"`).join(", ")}],
    faqs: [${cfg.faqs.map(([q, a]) => faq(q, a)).join(", ")}],
    relatedAttractionSlugs: [${cfg.related.map((r) => `"${r}"`).join(", ")}],
    relatedExcursionSlug: "${cfg.excursion}",
  }`;
}

function guide(cfg) {
  const recs = cfg.recommendations?.length
    ? `,\n    recommendations: [\n      ${cfg.recommendations.map((r) => rec(r.cat, r.title, r.desc, r.href)).join(",\n      ")}\n    ]`
    : "";
  return `  {
    slug: "${cfg.slug}",
    title: "${esc(cfg.title)}",
    seoTitle: "${esc(cfg.seoTitle)}",
    metaDescription: "${esc(cfg.meta)}",
    tagline: "${esc(cfg.tagline)}",
    overview: "${esc(cfg.overview)}",
    body: [
      "${esc(cfg.body1)}",
      "${esc(cfg.body2)}",
      "${esc(cfg.body3)}",
    ],
    highlights: [${cfg.highlights.map((h) => `"${esc(h)}"`).join(", ")}],
    tips: [${cfg.tips.map((t) => `"${esc(t)}"`).join(", ")}],
    faqs: [${cfg.faqs.map(([q, a]) => faq(q, a)).join(", ")}]${recs},
    relatedSlugs: [${cfg.related.map((r) => `"${r}"`).join(", ")}],
    imageKey: "${cfg.imageKey}",
    hubPath: "/guides",
  }`;
}

function excursion(cfg) {
  const featured = cfg.featured ? ",\n    featured: true" : "";
  return `  {
    slug: "${cfg.slug}",
    title: "${esc(cfg.title)}",
    seoTitle: "${esc(cfg.seoTitle)}",
    metaDescription: "${esc(cfg.meta)}",
    category: "${esc(cfg.category)}",
    tagline: "${esc(cfg.tagline)}",
    duration: "${esc(cfg.duration)}",
    pace: "${cfg.pace}",
    bestFor: "${esc(cfg.bestFor)}",
    overview: "${esc(cfg.overview)}",
    body: [
      "${esc(cfg.body1)}",
      "${esc(cfg.body2)}",
      "${esc(cfg.body3)}",
    ],
    highlights: [${cfg.highlights.map((h) => `"${esc(h)}"`).join(", ")}],
    included: [${cfg.included.map((i) => `"${esc(i)}"`).join(", ")}],
    portLogistics: PORT_LOGISTICS,
    tips: [${cfg.tips.map((t) => `"${esc(t)}"`).join(", ")}],
    faqs: [${cfg.faqs.map(([q, a]) => faq(q, a)).join(", ")}],
    relatedExcursionSlugs: [${cfg.related.map((r) => `"${r}"`).join(", ")}]${featured},
  }`;
}

function versus(cfg) {
  const seo =
    cfg.seoTitle ??
    `${cfg.optionA} vs ${cfg.optionB} — Limassol Cruise Passengers`;
  return `  {
    slug: "${cfg.slug}",
    title: "${esc(cfg.optionA)} vs ${esc(cfg.optionB)}",
    seoTitle: "${esc(seo)}",
    metaDescription: "${esc(cfg.summary)}",
    kind: "versus",
    optionA: "${esc(cfg.optionA)}",
    optionB: "${esc(cfg.optionB)}",
    summary: "${esc(cfg.summary)}",
    verdict: "${esc(cfg.verdict)}",
    overview: [${cfg.overview.map((o) => `"${esc(o)}"`).join(", ")}],
    comparisonTable: [${cfg.table.map((r) => `{ category: "${esc(r.category)}", optionA: "${esc(r.optionA)}", optionB: "${esc(r.optionB)}" }`).join(", ")}],
    faqs: [${cfg.faqs.map(([q, a]) => faq(q, a)).join(", ")}],
    relatedSlugs: [${cfg.related.map((r) => `"${r}"`).join(", ")}],
    imageKey: "${cfg.imageKey}",
  }`;
}

function comparisonGuide(cfg) {
  return `  {
    slug: "${cfg.slug}",
    title: "${esc(cfg.title)}",
    seoTitle: "${esc(cfg.seoTitle)}",
    metaDescription: "${esc(cfg.meta)}",
    kind: "guide",
    summary: "${esc(cfg.summary)}",
    verdict: "${esc(cfg.verdict)}",
    overview: [${cfg.overview.map((o) => `"${esc(o)}"`).join(", ")}],
    guideItems: [${cfg.guideItems.map((g) => `{
        name: "${esc(g.name)}",
        slug: "${g.slug}",
        href: "${g.href}",
        reason: "${esc(g.reason)}",
        topExcursion: "${esc(g.topExcursion)}",
        returnConfidence: "${esc(g.returnConfidence)}",
        walkingDifficulty: "${esc(g.walkingDifficulty)}",
      }`).join(", ")}],
    faqs: [${cfg.faqs.map(([q, a]) => faq(q, a)).join(", ")}],
    relatedSlugs: [${cfg.related.map((r) => `"${r}"`).join(", ")}],
    imageKey: "${cfg.imageKey}",
  }`;
}

function planningPage(cfg) {
  const recs = cfg.recs?.length
    ? `,\n    recommendations: [\n      ${cfg.recs.map((r) => rec(r.c, r.t, r.d, r.h)).join(",\n      ")}\n    ]`
    : "";
  return `  {
    slug: "${cfg.s}",
    title: "${esc(cfg.title)}",
    seoTitle: "${esc(cfg.seo)}",
    metaDescription: "${esc(cfg.meta)}",
    tagline: "${esc(cfg.tag)}",
    overview: "${esc(cfg.ov)}",
    body: ["${esc(cfg.b1)}", "${esc(cfg.b2)}", "${esc(cfg.b3)}"],
    highlights: [${cfg.hi.map((x) => `"${esc(x)}"`).join(", ")}],
    tips: [${cfg.ti.map((x) => `"${esc(x)}"`).join(", ")}],
    faqs: [${faq(cfg.q1 ?? "Is this relevant on a Limassol port day?", cfg.a1 ?? "Yes — Limassol sits on Eastern Mediterranean itineraries as the gateway to Cyprus, the Island of Aphrodite."), faq(cfg.q2 ?? "Where can I plan other ports?", cfg.a2 ?? "See our Mediterranean cruise planning hub for Athens, Rhodes, Santorini and multi-port itineraries.")}]${recs},
    relatedSlugs: [${cfg.rel.map((s) => `"${s}"`).join(", ")}],
    imageKey: "${cfg.img}",
    hubPath: "/plan-your-cruise-holiday",
  }`;
}

// ─── HIGHLIGHTS ──────────────────────────────────────────────────────────────

const attractions = [
  {
    slug: "kourion-guide",
    name: "Ancient Kourion",
    title: "Kourion Guide from Limassol Cruise Port",
    seoTitle: "Kourion Guide from Limassol — Theatre, Mosaics & Cliff Views",
    meta: "Visit Ancient Kourion from Limassol cruise port — Greco-Roman theatre, House of Eustolios mosaics, cliff-top views and realistic timings for cruise passengers.",
    tagline: "Cyprus's finest Greco-Roman city — theatre, mosaics and sea cliffs 20 minutes from your ship.",
    overview:
      "Ancient Kourion is the archaeological heart of a Limassol port day. Perched on cliffs above Episkopi Bay, the site holds a Greco-Roman theatre still used for performances, mosaic floors in the House of Eustolios, and views that make the ruins feel alive. From Limassol New Port it is roughly 20–25 minutes west.",
    body2:
      "Most shore excursions allow 90–120 minutes on site. Start at the theatre for the classic cliff panorama, then walk to the House of Eustolios mosaics and the early Christian basilica foundations. Summer heat on exposed limestone is serious — hat, water and morning slots matter.",
    body3:
      "Kourion pairs naturally with Kolossi Castle (10–15 minutes inland) and Aphrodite's Rock further west. On short calls, Kourion alone is the right priority. Do not confuse Kourion with Paphos mosaics — different site, different drive.",
    distance: "Approx. 15–20 km / 20–25 min west of Limassol New Port",
    travel: "20–25 minutes by excursion coach or taxi",
    timeNeeded: "Allow 1.5–2.5 hours on site",
    highlights: ["Greco-Roman theatre on the cliffs", "House of Eustolios mosaics", "Early Christian basilica remains", "Episkopi Bay panorama"],
    tips: ["Book morning slots in July and August", "Wear grippy shoes on uneven stone", "Combine with Kolossi on standard 8+ hour calls"],
    faqs: [
      ["Is Kourion worth it from Limassol?", "Yes — it is the closest world-class ancient site to the cruise port and the anchor of most Best of Cyprus days."],
      ["How long do I need at Kourion?", "90 minutes minimum for theatre and mosaics; 2–2.5 hours if you want a slower pace and photos."],
    ],
    related: ["ancient-cyprus-guide", "kolossi-castle-guide", "aphrodites-rock-guide"],
    excursion: "best-of-cyprus",
  },
  {
    slug: "aphrodites-rock-guide",
    name: "Aphrodite's Rock (Petra tou Romiou)",
    title: "Aphrodite's Rock Guide from Limassol Cruise Port",
    seoTitle: "Aphrodite's Rock Cyprus — Petra tou Romiou Cruise Port Guide",
    meta: "Aphrodite's Rock (Petra tou Romiou) from Limassol — mythology, coastal views, swim tips and realistic shore-excursion timings.",
    tagline: "Where Aphrodite rose from the foam — Cyprus's most mythic stretch of coast.",
    overview:
      "Aphrodite's Rock — Petra tou Romiou — is the legendary birthplace of Aphrodite on Cyprus's south coast. Sea stacks, pebble beach and open Mediterranean light make it the Island of Aphrodite made visible. From Limassol New Port allow 40–50 minutes each way.",
    body2:
      "Most cruise passengers stop 30–45 minutes for photos, a short beach walk and the viewpoint above the highway. Swimming is possible in calm summer seas — the pebbles are sharp and there is little shade. This is atmosphere and mythology, not a long archaeological visit.",
    body3:
      "Worth combining with Kourion and Kolossi on a Best of Cyprus day. Alone it does not fill a full port call — pair it with ancient sites or wine villages. Paphos town lies further west; only attempt on long calls or private tours.",
    distance: "Approx. 40–45 km / 40–50 min west of Limassol New Port",
    travel: "40–50 minutes by coach along the coastal highway",
    timeNeeded: "Allow 30–60 minutes at the rock and beach",
    highlights: ["Mythic birthplace of Aphrodite", "Sea-stack coastal photography", "Pebble beach swim in calm weather", "Viewpoint above the highway"],
    tips: ["Bring water shoes if you plan to swim", "Little shade — sun protection essential", "Combine with Kourion rather than visiting alone"],
    faqs: [
      ["Is Aphrodite's Rock worth visiting?", "Yes as part of a coastal Cyprus day — the mythology and views are memorable. Skip as a standalone full-day plan."],
      ["Can I swim there?", "Often yes in summer when seas are calm — expect pebbles, waves and no facilities beyond basic parking."],
    ],
    related: ["greek-mythology-cyprus-guide", "kourion-guide", "mediterranean-culture-cyprus"],
    excursion: "kourion-kolossi-aphrodite-rock",
  },
  {
    slug: "kolossi-castle-guide",
    name: "Kolossi Castle",
    title: "Kolossi Castle Guide from Limassol Cruise Port",
    seoTitle: "Kolossi Castle Cyprus — Crusader Keep from Limassol Port",
    meta: "Kolossi Castle from Limassol cruise port — Knights of St John, Commandaria wine history and how it fits a Cyprus shore day.",
    tagline: "A compact Crusader keep — Knights of St John and the Commandaria story in one stop.",
    overview:
      "Kolossi Castle is a stout 15th-century keep near Episkopi — headquarters of the Knights of St John (Hospitallers) and the historic heart of Commandaria wine production. From Limassol it is a short hop inland from the Kourion road — typically 20–30 minutes from the New Port.",
    body2:
      "Allow 30–45 minutes: climb the keep for countryside views, read the Hospitaller story, and note the sugar-mill ruins nearby. It is compact — easy to combine with Kourion without rushing either site.",
    body3:
      "Commandaria — one of the world's oldest named wines — was produced and traded from this estate. Pair Kolossi with a wine-village tasting on longer calls, or keep it as the Crusader chapter of a Best of Cyprus combo.",
    distance: "Approx. 14 km / 20–30 min west of Limassol New Port",
    travel: "20–30 minutes by coach; often sequenced after Kourion",
    timeNeeded: "Allow 30–45 minutes",
    highlights: ["Crusader keep of the Knights of St John", "Commandaria wine estate history", "Keep-top countryside views", "Sugar-mill ruins nearby"],
    tips: ["Combine with Kourion on the same morning", "Narrow stairs inside the keep — mind your footing", "Ask your guide about Commandaria tasting options nearby"],
    faqs: [
      ["Kolossi or Kourion if time is short?", "Kourion first — Kolossi is the excellent short add-on when hours allow."],
      ["Is Commandaria tasting at the castle?", "Not always on site — many tours taste in nearby villages or at a winery stop."],
    ],
    related: ["knights-of-st-john-cyprus", "commandaria-wine-guide", "richard-the-lionheart-cyprus"],
    excursion: "castles-crusaders-tour",
  },
  {
    slug: "troodos-mountains-guide",
    name: "Troodos Mountains",
    title: "Troodos Mountains Guide from Limassol Cruise Port",
    seoTitle: "Troodos Mountains from Limassol — Villages, Views & Cruise Timing",
    meta: "Troodos Mountains from Limassol cruise port — mountain villages, pine forests, painted churches and honest timing for a Cyprus shore day.",
    tagline: "Cool pine air and stone villages — Cyprus's mountain heart a world away from the marina.",
    overview:
      "The Troodos Mountains rise inland from Limassol — pine forests, stone villages, Byzantine painted churches and cooler air that feels like another island. From the New Port allow 1–1.5 hours each way; this is a full commitment, not a quick add-on.",
    body2:
      "Typical cruise routes visit one or two villages (often Platres, Omodos or Kakopetria), a viewpoint and sometimes a short winery or café stop. UNESCO-listed painted churches reward those who care about Byzantine art — confirm which church is on your itinerary; opening hours vary.",
    body3:
      "Choose Troodos when you have 9+ usable hours and want mountains over coastal archaeology — or book a private tour that mixes a shorter mountain loop with Kourion. On standard 7–8 hour calls, Best of Cyprus (Kourion–Kolossi–Aphrodite) is usually the wiser first visit.",
    distance: "Approx. 45–60 km / 1–1.5 hrs inland from Limassol New Port",
    travel: "1–1.5 hours each way depending on village and traffic",
    timeNeeded: "Allow a full day — 7–9 hours door-to-door typical",
    highlights: ["Pine-forest mountain scenery", "Stone villages and local cafés", "Byzantine painted churches", "Cooler climate than the coast"],
    tips: ["Only book on long port calls or private flexible days", "Carry a light layer — mountains are cooler", "Keep a generous 60–90 minute return buffer"],
    faqs: [
      ["Troodos or Kourion for first-timers?", "Kourion and the coast for most first visits; Troodos when you crave mountains or have already seen the ruins."],
      ["Is Troodos realistic on a cruise day?", "Yes on 9+ hour calls with an early start — tight on shorter schedules."],
    ],
    related: ["mountain-villages-cyprus", "commandaria-wine-guide", "kourion-guide"],
    excursion: "troodos-mountains-tour",
  },
  {
    slug: "commandaria-wine-guide",
    name: "Commandaria Wine",
    title: "Commandaria Wine Guide from Limassol",
    seoTitle: "Commandaria Wine Cyprus — Tasting Guide for Cruise Passengers",
    meta: "Commandaria wine from Limassol — the world's oldest named wine, Kolossi Knights history, village tastings and cruise-day logistics.",
    tagline: "Sweet, historic and uniquely Cypriot — Commandaria from the Knights' old estates.",
    overview:
      "Commandaria is Cyprus's legendary sweet wine — produced for centuries in the foothill villages north of Limassol and famously linked to the Knights of St John at Kolossi. For cruise passengers it is the most distinctive tasting you can fit into a shore day.",
    body2:
      "Wine-village tours typically visit Omodos or another Commandaria-region village for a cellar tasting, cobbled lanes and a light lunch. Expect dessert-wine intensity — small pours, local honey and halloumi pairings are common.",
    body3:
      "Combine with Kolossi Castle for the full Crusader-and-vineyard story, or fold a tasting into the Ultimate Cyprus Experience. Independent visitors can taxi to a village but need strict return timing from the mountains.",
    distance: "Commandaria villages typically 30–50 min north of Limassol",
    travel: "30–60 minutes depending on village",
    timeNeeded: "Allow 1–2 hours for tasting and village stroll",
    highlights: ["One of the world's oldest named wines", "Knights of St John heritage", "Village cellar tastings", "Pairs with Kolossi Castle history"],
    tips: ["Spit or pace yourself — sweet wine adds up", "Buy sealed bottles for the ship if allowed", "Ask which villages are on the route before booking"],
    faqs: [
      ["Is Commandaria only sweet wine?", "Traditional Commandaria is a sweet dessert style — some producers also offer dry local wines alongside."],
      ["Can I taste without a full wine tour?", "Yes — some Best of Cyprus and private tours add a short tasting stop."],
    ],
    related: ["kolossi-castle-guide", "mountain-villages-cyprus", "cypriot-food-guide"],
    excursion: "wine-villages-commandaria-tour",
  },
  {
    slug: "ancient-cyprus-guide",
    name: "Ancient Cyprus",
    title: "Ancient Cyprus Guide for Cruise Passengers",
    seoTitle: "Ancient Cyprus from Limassol — Kourion, Kingdoms & Archaeology",
    meta: "Ancient Cyprus for Limassol cruise passengers — Kourion, city-kingdoms, Greco-Roman heritage and how to plan archaeology into a port day.",
    tagline: "City-kingdoms, theatres and mosaics — Cyprus as a crossroads of the ancient Mediterranean.",
    overview:
      "Cyprus sat at the crossroads of Greek, Roman, Phoenician and later Byzantine worlds. From Limassol, Ancient Kourion is the practical headline site — theatre, mosaics and cliff-top ruins within 25 minutes of the New Port.",
    body2:
      "Beyond Kourion, serious archaeology fans look to Amathus (east of Limassol), Paphos mosaics (longer west drive) and museum collections in Limassol and Nicosia. Cruise days rarely fit more than one major site plus a castle or coastal stop.",
    body3:
      "Start with Kourion on every first visit. Add Kolossi for Crusader continuity. Save Paphos for long private days or overnight stays. Our Best of Cyprus and half-day Kourion tours are built around that honest hierarchy.",
    distance: "Kourion 20–25 min; Amathus ~15–20 min east; Paphos ~1 hr west",
    travel: "Varies by site — plan one primary ancient stop per port day",
    timeNeeded: "1.5–2.5 hours at Kourion typical",
    highlights: ["Kourion theatre and mosaics", "City-kingdom heritage", "Greco-Roman coastal ruins", "Links to Aphrodite mythology"],
    tips: ["Prioritise Kourion over distant sites on short calls", "Morning light is kinder on limestone", "Read greek-mythology-cyprus-guide for context"],
    faqs: [
      ["Kourion or Paphos mosaics?", "Kourion for Limassol callers — closer and more complete as a single shore stop. Paphos needs a long west drive."],
      ["Is there a museum in Limassol?", "Yes — useful on rainy or short calls, but outdoor Kourion is the star in good weather."],
    ],
    related: ["kourion-guide", "greek-mythology-cyprus-guide", "aphrodites-rock-guide"],
    excursion: "half-day-kourion-tour",
  },
  {
    slug: "greek-mythology-cyprus-guide",
    name: "Greek Mythology in Cyprus",
    title: "Greek Mythology Cyprus — Aphrodite & Island Legends",
    seoTitle: "Greek Mythology in Cyprus — Aphrodite's Island for Cruise Visitors",
    meta: "Greek mythology in Cyprus — Aphrodite's birthplace at Petra tou Romiou, sacred landscapes and how myth shapes a Limassol shore day.",
    tagline: "The Island of Aphrodite — myth written into rock, foam and place names.",
    overview:
      "Cyprus is Aphrodite's island in Greek myth — she rose from the sea at Petra tou Romiou. That story still shapes how visitors experience the south coast: rock, foam, fertility cults and a Mediterranean light that feels theatrical.",
    body2:
      "Cruise passengers meet the myth most directly at Aphrodite's Rock, then again in place names, museum sculpture and guide storytelling at Kourion. The cult of Aphrodite at Palaepaphos (near Kouklia) is historically important but usually too far for a standard Limassol call.",
    body3:
      "Treat mythology as atmosphere and context, not a checklist of temples. Pair Aphrodite's Rock with Kourion for a day that feels both ancient and legendary — the Best of Cyprus formula.",
    distance: "Aphrodite's Rock 40–50 min west of Limassol New Port",
    travel: "Coastal highway west — often after Kourion and Kolossi",
    timeNeeded: "30–60 minutes at the rock; myth context throughout the day",
    highlights: ["Birth of Aphrodite legend", "Petra tou Romiou sea stacks", "Sacred landscape storytelling", "Links to ancient cult sites west of Limassol"],
    tips: ["Visit the rock with a guide who tells the myth well", "Morning or late-afternoon light for photos", "Don't expect a large temple on the beach"],
    faqs: [
      ["Is the Aphrodite birth story 'real'?", "It is mythology — the landscape and cult history are real, and the legend is central to Cyprus's identity."],
      ["Best stop for mythology fans?", "Aphrodite's Rock plus a guide who connects it to Kourion and island cult history."],
    ],
    related: ["aphrodites-rock-guide", "ancient-cyprus-guide", "mediterranean-culture-cyprus"],
    excursion: "best-of-cyprus",
  },
  {
    slug: "richard-the-lionheart-cyprus",
    name: "Richard the Lionheart in Cyprus",
    title: "Richard the Lionheart in Cyprus — Crusader History",
    seoTitle: "Richard the Lionheart Cyprus — Crusader Conquest from Limassol",
    meta: "Richard the Lionheart in Cyprus — 1191 conquest, Limassol wedding legend and Crusader heritage for cruise passengers ashore.",
    tagline: "1191: Richard conquers Cyprus — Limassol enters the Crusader map.",
    overview:
      "In 1191 Richard the Lionheart seized Cyprus during the Third Crusade — a short, dramatic conquest that pulled the island into the Latin Crusader world. Limassol features in the story: tradition holds that Richard married Berengaria of Navarre here.",
    body2:
      "You will not find a single 'Richard museum stop' that fills a morning. Instead, Crusader Cyprus comes alive at Kolossi Castle (later Hospitaller stronghold), Limassol's medieval castle, and guide narratives that connect Lionheart, Templars and Knights of St John.",
    body3:
      "Book castles-crusaders-tour or fold Kolossi into Best of Cyprus if this history matters to you. Pair with knights-of-st-john-cyprus for the fuller military-order story.",
    distance: "Limassol medieval castle in old town; Kolossi 20–30 min west",
    travel: "Old town 10–15 min from New Port; Kolossi on the west road",
    timeNeeded: "30–45 min castle stops plus storytelling context",
    highlights: ["1191 Lionheart conquest", "Berengaria wedding tradition in Limassol", "Crusader-to-Hospitaller continuity", "Medieval Limassol castle"],
    tips: ["Ask guides for the Berengaria story in old town", "Kolossi is the best standing Crusader monument near port", "Combine with Commandaria history at Kolossi"],
    faqs: [
      ["Did Richard really marry in Limassol?", "Medieval sources and strong local tradition place the wedding in Cyprus — Limassol claims the story proudly."],
      ["Best excursion for Crusader fans?", "Castles & Crusaders or Best of Cyprus with Kolossi included."],
    ],
    related: ["knights-of-st-john-cyprus", "kolossi-castle-guide", "limassol-marina-old-town"],
    excursion: "castles-crusaders-tour",
  },
  {
    slug: "knights-of-st-john-cyprus",
    name: "Knights of St John in Cyprus",
    title: "Knights of St John in Cyprus — Kolossi & Commandaria",
    seoTitle: "Knights of St John Cyprus — Hospitallers, Kolossi & Wine",
    meta: "Knights of St John (Hospitallers) in Cyprus — Kolossi Castle, Commandaria estates and Crusader heritage from Limassol port.",
    tagline: "Hospitaller knights, a stone keep and the wine that funded an order.",
    overview:
      "The Knights of St John (Hospitallers) held estates around Kolossi — the castle you visit today is their compact power statement, tied to sugar production and Commandaria wine that travelled across the Mediterranean.",
    body2:
      "A cruise stop at Kolossi is the practical way to meet this history: climb the keep, hear how the order organised the countryside, then taste Commandaria in a nearby village if your tour includes it.",
    body3:
      "Rhodes later became the Hospitallers' great island fortress — if your cruise also calls at Rhodes, you can bookend the order's story across two ports. In Limassol, Kolossi is the chapter that fits a shore day.",
    distance: "Kolossi Castle ~20–30 min from Limassol New Port",
    travel: "Often combined with Kourion on the same coach loop",
    timeNeeded: "30–45 minutes at Kolossi",
    highlights: ["Hospitaller headquarters at Kolossi", "Commandaria wine estates", "Sugar-mill industrial archaeology", "Links to wider Crusader Mediterranean"],
    tips: ["Read the keep displays — they are concise and useful", "Pair with wine-villages-commandaria-tour on long calls", "Bring curiosity — this is history, not a theme park"],
    faqs: [
      ["Templars or Hospitallers at Kolossi?", "Kolossi is strongly associated with the Knights of St John (Hospitallers) in its later medieval phase."],
      ["Worth it without wine tasting?", "Yes — the keep and story stand alone; tasting is a bonus."],
    ],
    related: ["kolossi-castle-guide", "commandaria-wine-guide", "richard-the-lionheart-cyprus"],
    excursion: "castles-crusaders-tour",
  },
  {
    slug: "cypriot-food-guide",
    name: "Cypriot Food",
    title: "Cypriot Food Guide — Limassol Cruise Port Day",
    seoTitle: "Cypriot Food Limassol — Meze, Halloumi & What to Eat Ashore",
    meta: "What to eat in Limassol on a cruise port day — Cypriot meze, halloumi, souvlaki, Commandaria and honest marina vs old-town advice.",
    tagline: "Meze, grill smoke and halloumi — Cyprus on a plate between ship and shore.",
    overview:
      "Cypriot food is Greek-Levantine comfort with its own identity — halloumi, sheftalia, slow-cooked lamb, village salads and sticky Commandaria. Limassol's marina and old town make it easy to eat well without a long detour.",
    body2:
      "Order meze if you have time to share plates. Try grilled halloumi, fresh seafood near the marina, and soutzoukos or loukoumia if you want portable sweets. Excursion lunches in wine villages are often hearty and local — confirm inclusions when booking.",
    body3:
      "Marina restaurants are polished and pricier; old-town tavernas can feel more Cypriot. Euro is the currency; cards are widely accepted. For deeper food focus see halloumi-guide and commandaria-wine-guide.",
    distance: "Marina and old town 10–15 min from Limassol New Port",
    travel: "Taxi or included on city / private tours",
    timeNeeded: "Allow 60–90 minutes for a proper meze lunch",
    highlights: ["Cypriot meze culture", "Halloumi grilled or fresh", "Village lunch on wine tours", "Commandaria as dessert wine"],
    tips: ["Share meze — portions are generous", "Ask for village salad and warm pitta", "Leave room if Commandaria tasting follows"],
    faqs: [
      ["Is food expensive at the marina?", "Marina dining runs higher — old town and inland villages often offer better value."],
      ["Vegetarian options?", "Halloumi, salads, beans and grilled vegetables are widely available — meze can be adapted."],
    ],
    related: ["halloumi-guide", "commandaria-wine-guide", "limassol-marina-old-town"],
    excursion: "limassol-city-highlights",
  },
  {
    slug: "halloumi-guide",
    name: "Halloumi",
    title: "Halloumi Guide — Cyprus's Famous Cheese",
    seoTitle: "Halloumi in Cyprus — Taste Guide for Limassol Cruise Visitors",
    meta: "Halloumi in Cyprus — how locals eat it, where cruise passengers should try it in Limassol, and why it tastes different at source.",
    tagline: "Squeaky, grilled, unmistakable — halloumi tastes like Cyprus.",
    overview:
      "Halloumi is Cyprus's edible ambassador — a semi-hard cheese that holds its shape on the grill. Eating it here, fresh and local, is different from supermarket blocks at home.",
    body2:
      "Try it grilled as a meze starter, in a village salad, or with watermelon in summer — a classic Cypriot pairing. Many wine-village and private tours include a halloumi tasting or taverna lunch featuring it.",
    body3:
      "Buy vacuum-packed halloumi only if your ship and home country allow dairy souvenirs — ask before you shop. Otherwise enjoy it at the table; that is the point.",
    distance: "Available throughout Limassol marina, old town and villages",
    travel: "N/A — food experience",
    timeNeeded: "Part of lunch or a short tasting stop",
    highlights: ["Grilled halloumi meze", "Watermelon pairing in summer", "Village taverna versions", "Protected Cypriot product heritage"],
    tips: ["Order it hot off the grill", "Pair with local salad and olive oil", "Don't only eat it in tourist traps — ask your guide"],
    faqs: [
      ["Is halloumi only Cypriot?", "Cyprus is the spiritual and historic home — PDO-style protection debates continue, but this is where to taste it properly."],
      ["Can I take halloumi home?", "Sometimes — check ship rules and your country's import limits for dairy."],
    ],
    related: ["cypriot-food-guide", "mountain-villages-cyprus", "commandaria-wine-guide"],
    excursion: "wine-villages-commandaria-tour",
  },
  {
    slug: "mountain-villages-cyprus",
    name: "Mountain Villages of Cyprus",
    title: "Mountain Villages Cyprus — Omodos, Platres & Beyond",
    seoTitle: "Cyprus Mountain Villages from Limassol — Cruise Day Guide",
    meta: "Cyprus mountain villages from Limassol — Omodos, Platres, stone lanes, wine and realistic Troodos timing for cruise passengers.",
    tagline: "Stone lanes, church squares and vineyard air — village Cyprus above the coast.",
    overview:
      "Inland from Limassol, mountain and foothill villages preserve a slower Cyprus — cobbles, monastery courtyards, lace and wine shops, and cafés under plane trees. Omodos and Platres are common cruise-tour stops; others appear on private routes.",
    body2:
      "Expect 60–90 minutes free time in a village on most tours: taste Commandaria, browse, photograph the square. This is cultural texture after archaeology — not a substitute for Kourion on a first visit unless mountains are your priority.",
    body3:
      "Troodos routes need long port calls. Wine-village tours that stay in the Commandaria foothills are more realistic on standard days than a deep Troodos push to the highest ridges.",
    distance: "Foothill villages ~30–50 min; higher Troodos 1–1.5 hrs",
    travel: "North from Limassol into the hills",
    timeNeeded: "1–1.5 hours in-village typical on excursions",
    highlights: ["Omodos wine-village square", "Platres mountain-resort air", "Monastery and church courtyards", "Local sweets and Commandaria"],
    tips: ["Wear shoes for cobbles", "Agree a meeting time with your guide", "Village time evaporates — prioritise tasting vs shopping"],
    faqs: [
      ["Which village is best?", "Omodos is the classic wine-village stop; Platres suits cooler mountain atmosphere — itineraries vary."],
      ["Villages without Troodos?", "Yes — Commandaria foothill villages are closer and fit standard calls better."],
    ],
    related: ["troodos-mountains-guide", "commandaria-wine-guide", "cypriot-food-guide"],
    excursion: "wine-villages-commandaria-tour",
  },
  {
    slug: "mediterranean-culture-cyprus",
    name: "Mediterranean Culture in Cyprus",
    title: "Mediterranean Culture Cyprus — Crossroads Island",
    seoTitle: "Mediterranean Culture in Cyprus — Limassol Cruise Context",
    meta: "Mediterranean culture in Cyprus — Greek, Levantine and island identity for Limassol cruise passengers planning a meaningful shore day.",
    tagline: "Greek-speaking, Levant-facing, stubbornly Cypriot — culture at the crossroads.",
    overview:
      "Cyprus absorbs Mediterranean layers — Greek language and Orthodox tradition, Levantine flavours, Crusader stone, British-era leftovers and a modern marina skyline in Limassol. The island rewards curiosity more than checklist tourism.",
    body2:
      "On a cruise day you taste this mix in old-town lanes, taverna meze, Orthodox church courtyards and guide stories that jump from Aphrodite to Lionheart without apology. Limassol is cosmopolitan; villages feel older and quieter.",
    body3:
      "Use Limassol as a gateway to the island's character — not only a city stroll. Best of Cyprus, wine villages and private island tours are designed to show that wider Cyprus identity within ship timing.",
    distance: "Culture is everywhere — marina 10–15 min from New Port",
    travel: "City walks or island excursions",
    timeNeeded: "A full port day to feel the contrast of coast and hills",
    highlights: ["Greek Cypriot hospitality", "Orthodox and medieval layers", "Meze and café culture", "Coast-to-mountain contrast"],
    tips: ["Learn a few Greek greetings — appreciated", "Slow down for coffee in a village square", "Read mythology and Crusader guides for richer context"],
    faqs: [
      ["Is Cyprus 'Greek' or something else?", "Greek-speaking Republic of Cyprus with its own island identity — history is more layered than a simple label."],
      ["Best cultural day from Limassol?", "Kourion plus Kolossi plus a village tasting — or a private island loop."],
    ],
    related: ["limassol-marina-old-town", "cypriot-food-guide", "greek-mythology-cyprus-guide"],
    excursion: "private-cyprus-tour",
  },
  {
    slug: "limassol-marina-old-town",
    name: "Limassol Marina & Old Town",
    title: "Limassol Marina & Old Town Guide from Cruise Port",
    seoTitle: "Limassol Marina & Old Town — Cruise Passenger Walking Guide",
    meta: "Limassol Marina and medieval old town from the cruise port — castle, promenade, cafés, taxis and when city time beats island excursions.",
    tagline: "Yacht masts, medieval lanes and a castle keep — Limassol between ship and island.",
    overview:
      "Limassol Marina and the old town sit 10–15 minutes from the New Port — a polished waterfront, cafés, the medieval castle and lanes that still feel local a street or two inland. Ideal for independent hours, post-excursion coffee or passengers skipping long coach days.",
    body2:
      "Walk the promenade, visit Limassol Castle (medieval museum), browse old-town shops and eat meze. The marina is modern and photogenic; the castle quarter holds the deeper story — including Lionheart-era associations.",
    body3:
      "First-timers should not spend the whole call only in town if they can reach Kourion — the island's ancient and mythic highlights sit outside the marina. Use city time as the flexible bookend around a shore excursion.",
    distance: "10–15 minutes by taxi from Limassol New Port",
    travel: "Taxi recommended; no pleasant long walk from New Port for most passengers",
    timeNeeded: "Allow 2–3 hours for castle, lanes and a café stop",
    highlights: ["Limassol Marina waterfront", "Medieval castle museum", "Old-town lanes and cafés", "Promenade evening light"],
    tips: ["Taxi both ways from New Port — save energy for sightseeing", "Castle closes earlier than restaurants — check times", "Combine short city time with a morning Kourion tour"],
    faqs: [
      ["Can I walk from the cruise ship to the marina?", "It is not a short scenic stroll for most — taxis are the practical choice from Limassol New Port."],
      ["Marina or Kourion for first visit?", "Kourion (and the coast) first — marina as the afternoon or independent option."],
    ],
    related: ["cypriot-food-guide", "richard-the-lionheart-cyprus", "mediterranean-culture-cyprus"],
    excursion: "limassol-city-highlights",
  },
];

w(
  "highlights.ts",
  `import type { AttractionPage } from "./types";

export const highlights: AttractionPage[] = [
${attractions.map(attraction).join(",\n")}
];

export function getHighlightBySlug(slug: string): AttractionPage | undefined {
  return highlights.find((p) => p.slug === slug);
}

export function getAllHighlightSlugs(): string[] {
  return highlights.map((p) => p.slug);
}
`,
);

// ─── EXPERIENCES ─────────────────────────────────────────────────────────────

const experiences = [
  {
    slug: "limassol-for-first-time-visitors",
    title: "Limassol for First-Time Visitors",
    seoTitle: "Limassol for First-Time Cruise Visitors — Cyprus Port Day Guide",
    meta: "First time in Limassol on a cruise? Kourion, Aphrodite's Rock and Kolossi with realistic timing from Limassol New Port — the Gateway to Cyprus.",
    tagline: "Gateway to Cyprus — how to use your first Limassol call well.",
    overview:
      "First-time Limassol callers should think island, not only city. Kourion, Kolossi Castle and Aphrodite's Rock form the classic introduction to Cyprus — archaeology, Crusaders and mythology within a single well-timed day.",
    body1:
      "Standard 8–10 hour calls suit our Editor's Choice Best of Cyprus tour (Kourion, Kolossi and Aphrodite's Rock). Short calls under 6–7 usable hours: half-day Kourion only. Troodos needs a long call or a deliberate mountain-first choice.",
    body2:
      "Book popular coastal combo tours before sailing in peak summer. Multi-ship days fill coaches and Kourion paths by late morning — early departures matter.",
    body3:
      "Do not try Kourion, Troodos, wine villages and a long marina lunch on one standard call. Pick the coastal classic or the mountains — not both at depth. Keep a 60–90 minute return buffer to Limassol New Port.",
    highlights: ["Best of Cyprus on standard calls", "Half-day Kourion on short calls", "Marina time only after the island highlights"],
    tips: ["Book early in July–August", "Sun protection on limestone ruins", "Read best-excursion-first-time-visitors"],
    faqs: [
      ["City or island for first-timers?", "Island highlights first — Kourion and the Aphrodite coast. Marina is the flexible extra."],
      ["Troodos on a first visit?", "Only on long calls when mountains matter more to you than coastal archaeology."],
    ],
    recommendations: [
      { cat: "editors-choice", title: "Best of Cyprus", desc: "Kourion, Kolossi and Aphrodite's Rock — the essential first day.", href: "/shore-excursions/best-of-cyprus" },
      { cat: "best-short-port", title: "Half-Day Kourion Tour", desc: "Core ruins when hours are tight.", href: "/shore-excursions/half-day-kourion-tour" },
      { cat: "best-value", title: "Best excursions ranked", desc: "Our first-timer comparison guide.", href: "/compare/best-excursion-first-time-visitors" },
    ],
    related: ["independent-limassol-guide", "cyprus-cruise-guide", "one-day-in-cyprus"],
    imageKey: "history",
  },
  {
    slug: "independent-limassol-guide",
    title: "Independent Limassol Guide — DIY from the Cruise Port",
    seoTitle: "Independent Limassol Guide — Taxis, Marina, Kourion & Timings",
    meta: "Explore Limassol independently from the cruise port — taxis, marina, old town, Kourion access, currency, safety and return planning.",
    tagline: "Marina lanes on foot — Kourion by taxi with discipline.",
    overview:
      "Limassol splits into a walkable marina/old-town experience and island sights that need wheels. This guide covers taxis from New Port, DIY Kourion, tickets, heat, food, euros and getting back before all-aboard.",
    body1:
      "From ship to city: taxis at the passenger terminal reach marina and old town in 10–15 minutes (€15–25 typical). The New Port is not a short waterfront stroll for most passengers — budget for taxis both ways.",
    body2:
      "Kourion independently: taxi 20–25 minutes west — agree a wait or return pickup. Site paths are exposed; carry water. Aphrodite's Rock is a further coastal hop. Troodos DIY on a cruise clock is stressful — organised or private tours fit better.",
    body3:
      "Euros everywhere; cards widely accepted. English is widely spoken. Independent city time is easy; independent multi-stop island days need strict buffers — see can-you-explore-limassol-independently.",
    highlights: ["10–15 min taxi to marina/old town", "Kourion 20–25 min by road", "Euros and cards widely used", "60–90 min return buffer essential"],
    tips: ["Pre-arrange taxi return from Kourion", "Download offline maps", "Don't gamble Troodos timing solo on short calls"],
    faqs: [
      ["Can I visit without any excursion?", "Yes for marina and old town; Kourion DIY is possible with taxi discipline. Multi-stop island days favour tours."],
      ["How much cash for a DIY day?", "€80–150 covers taxis, tickets, water and a casual lunch for most couples — cards cover the rest."],
    ],
    recommendations: [
      { cat: "best-independent", title: "Can you explore independently?", desc: "Honest DIY vs guided comparison.", href: "/compare/can-you-explore-limassol-independently" },
      { cat: "editors-choice", title: "Best of Cyprus", desc: "When you want logistics handled.", href: "/shore-excursions/best-of-cyprus" },
      { cat: "best-value", title: "Private vs coach", desc: "Trade-offs for your party size.", href: "/compare/private-tour-vs-coach-tour" },
    ],
    related: ["can-you-explore-limassol-independently", "limassol-marina-old-town", "cyprus-cruise-guide"],
    imageKey: "city",
  },
  {
    slug: "one-day-in-cyprus",
    title: "One Day in Cyprus — Sample Cruise Itinerary",
    seoTitle: "One Day in Cyprus from Limassol — Hour-by-Hour Cruise Itinerary",
    meta: "One day in Cyprus on a Limassol cruise call — sample hour-by-hour itinerary for Kourion, Kolossi, Aphrodite's Rock and return-to-ship timing.",
    tagline: "Gangway to all-aboard — a realistic Cyprus port day hour by hour.",
    overview:
      "A standard Limassol port day centres on coastal Cyprus. This sample assumes an 08:00 arrival and 17:00 departure with a booked Best of Cyprus morning — adjust for your ship's times.",
    body1:
      "08:00–08:30: Disembark Limassol New Port, meet excursion. 08:30–09:00: Coach west to Kourion. 09:00–11:00: Theatre, mosaics and cliff views. 11:15–12:00: Kolossi Castle keep and Crusader story.",
    body2:
      "12:15–13:15: Lunch stop if included, or continue to Aphrodite's Rock. 13:30–14:15: Petra tou Romiou photos and beach time. 14:30–15:30: Return coach to Limassol. 15:30–16:00: Optional marina coffee if buffer allows.",
    body3:
      "Short-call variant: half-day Kourion only. Mountain variant (9+ hours): Troodos villages instead of Aphrodite. Always confirm all-aboard — usually 30–60 minutes before departure — and keep 60–90 minutes spare.",
    highlights: ["Morning Kourion when cooler", "Kolossi as the Crusader chapter", "Aphrodite's Rock for mythology and coast"],
    tips: ["Never stack Troodos plus full coastal combo on 8-hour calls", "Be at New Port 60–90 min before all-aboard", "Use the cruise planner for custom timing"],
    faqs: [
      ["Marina and Kourion same day?", "Yes on standard calls if the excursion returns early — keep the buffer sacred."],
      ["Troodos same day as Aphrodite?", "Only on long private days — too much driving for most group schedules."],
    ],
    recommendations: [
      { cat: "editors-choice", title: "Best of Cyprus", desc: "Matches this coastal itinerary.", href: "/shore-excursions/best-of-cyprus" },
      { cat: "best-short-port", title: "Half-Day Kourion", desc: "Compressed schedule for short calls.", href: "/shore-excursions/half-day-kourion-tour" },
      { cat: "best-independent", title: "Cruise planner", desc: "Custom plan for your ship times.", href: "/cruise-planner" },
    ],
    related: ["limassol-for-first-time-visitors", "cyprus-cruise-guide", "one-day-in-cyprus"],
    imageKey: "highlights",
  },
  {
    slug: "limassol-for-families",
    title: "Limassol for Families on a Cruise",
    seoTitle: "Family-Friendly Limassol Shore Excursions from Cruise Port",
    meta: "Limassol with kids from a cruise ship — family Cyprus tours, paced Kourion, marina time, shade breaks and realistic summer heat advice.",
    tagline: "Ruins, myths and ice cream — Cyprus paced for families.",
    overview:
      "Families do well in Limassol with early starts and honest pacing. Kourion's theatre thrills school-age children; Aphrodite's Rock makes mythology tangible; the marina offers a softer afternoon. Summer heat on limestone is the main adversary.",
    body1:
      "Family Cyprus tours shorten site time, build shade and toilet breaks, and skip marathon coach days. Ages 7+ cope best with Kourion paths. Strollers struggle on ruins — carriers help for toddlers.",
    body2:
      "Kolossi Castle's keep climb needs supervision. Aphrodite's Rock pebble beach is fun in calm water with water shoes. Troodos is cooler but involves long drives — better for older children on long calls.",
    body3:
      "Private tours shine for mixed ages and nap schedules. Share children's ages when booking. Ultimate Cyprus Experience caps guests and softens the day for premium family groups.",
    highlights: ["Family-paced Kourion routes", "Mythology at Aphrodite's Rock", "Marina ice cream fallback", "Private options for mixed ages"],
    tips: ["Pack hats, water and snacks", "Morning ruins only in peak summer", "Water shoes for the pebble beach"],
    faqs: [
      ["Kourion with toddlers?", "Challenging in heat — consider a shorter private stop or marina morning with one parent."],
      ["Best family excursion?", "Family Cyprus Tour or Best of Cyprus with realistic expectations on walking."],
    ],
    recommendations: [
      { cat: "best-families", title: "Family Cyprus Tour", desc: "Paced routing with heat awareness.", href: "/shore-excursions/family-cyprus-tour" },
      { cat: "editors-choice", title: "Best of Cyprus", desc: "Classic coastal day if kids can manage the walks.", href: "/shore-excursions/best-of-cyprus" },
      { cat: "best-luxury", title: "Private Cyprus Tour", desc: "Custom stops and vehicle flexibility.", href: "/shore-excursions/private-cyprus-tour" },
    ],
    related: ["limassol-for-first-time-visitors", "family-cyprus-tour", "limassol-marina-old-town"],
    imageKey: "family",
  },
  {
    slug: "cyprus-cruise-guide",
    title: "Cyprus Cruise Guide — Planning Your Limassol Port Day",
    seoTitle: "Cyprus from a Cruise Ship — Complete Limassol Port Guide",
    meta: "Planning Cyprus from your cruise ship at Limassol — transfers, Kourion, Aphrodite's Rock, Troodos, guides and return timing explained honestly.",
    tagline: "Everything cruise passengers need before booking a Cyprus shore day.",
    overview:
      "Limassol is the Gateway to Cyprus on Eastern Mediterranean itineraries. The New Port puts you within 25 minutes of Kourion and a morning's reach of Aphrodite's Rock — island discovery, not only a city call.",
    body1:
      "Transfers: licensed coaches meet at the passenger terminal. Taxis serve marina and DIY Kourion. Tickets: Kourion and Kolossi have site admissions — usually included on organised tours.",
    body2:
      "Choose your day type: coastal classic (Kourion–Kolossi–Aphrodite), mountains (Troodos), wine villages (Commandaria), or city highlights. Heat and driving time define summer visits — morning starts win.",
    body3:
      "Ship excursions guarantee wait-if-late policies; reputable independents track all-aboard with buffers. Compare private-tour-vs-coach-tour before you pay a premium.",
    highlights: ["Limassol New Port logistics", "Coastal classic vs Troodos choice", "60–90 minute return buffer", "Island identity beyond the marina"],
    tips: ["Book before peak summer sailing", "Decide coast vs mountains before you book", "Carry passport/ID if ticket systems ask"],
    faqs: [
      ["Is Limassol only a shopping port?", "No — it is the practical gateway to Kourion, Crusader castles, Aphrodite's coast and Troodos."],
      ["Guide necessary?", "Helpful for myth, Crusader context and pacing; city DIY is easy without one."],
    ],
    recommendations: [
      { cat: "editors-choice", title: "Best of Cyprus", desc: "Full coastal highlights with guide and timing.", href: "/shore-excursions/best-of-cyprus" },
      { cat: "best-historic", title: "Kourion Guide", desc: "Theatre, mosaics and site practicalities.", href: "/guides/kourion-guide" },
      { cat: "best-value", title: "Best Limassol excursions", desc: "Ranked options for your call length.", href: "/compare/best-limassol-shore-excursions" },
    ],
    related: ["kourion-guide", "limassol-for-first-time-visitors", "best-limassol-shore-excursions"],
    imageKey: "history",
  },
  {
    slug: "private-vs-group-limassol",
    title: "Private vs Group Tours in Limassol",
    seoTitle: "Private vs Group Limassol Shore Excursions — Which to Book?",
    meta: "Private vs group shore excursions from Limassol — cost, pacing, Troodos flexibility and when a coach tour is enough for Cyprus.",
    tagline: "Coach value or private flexibility — choose with your hours and party in mind.",
    overview:
      "Group coach tours deliver the Best of Cyprus route efficiently. Private tours unlock custom pacing, photography stops, Troodos-plus-coast hybrids and easier family logistics — at a higher total cost.",
    body1:
      "Choose group when you want the classic Kourion–Kolossi–Aphrodite day at a lower per-person price and are happy with fixed photo stops. Solo travellers and couples often find groups best value.",
    body2:
      "Choose private for parties of four or more, mixed mobility, serious photography, wine-focused routing or any attempt to blend mountains and coast. Ultimate Cyprus Experience is the premium exclusive end of that spectrum.",
    body3:
      "Both models can track all-aboard reliably — read operator reviews. See also private-tour-vs-coach-tour for a side-by-side table.",
    highlights: ["Group: best value on classic coastal route", "Private: custom island routing", "Families often prefer private pacing", "Premium flagship: Ultimate Cyprus Experience"],
    tips: ["Price private per person for 4–6 guests before dismissing it", "Ask about retail stop policies", "Share priorities when booking private"],
    faqs: [
      ["Private worth it for two?", "Sometimes — compare with small-group premiums; often better value at 4+."],
      ["Is the coach tour 'too touristy'?", "Good operators run excellent groups on the classic route — touristy is not the same as bad."],
    ],
    recommendations: [
      { cat: "best-luxury", title: "Private Cyprus Tour", desc: "Flexible island day from New Port.", href: "/shore-excursions/private-cyprus-tour" },
      { cat: "editors-choice", title: "Best of Cyprus", desc: "Strong group option for first-timers.", href: "/shore-excursions/best-of-cyprus" },
      { cat: "best-value", title: "Private vs coach comparison", desc: "Full versus table.", href: "/compare/private-tour-vs-coach-tour" },
    ],
    related: ["private-cyprus-tour", "ultimate-cyprus-experience", "private-tour-vs-coach-tour"],
    imageKey: "private",
  },
];

w(
  "experiences.ts",
  `import type { GuidePage } from "./types";

export const experiencePages: GuidePage[] = [
${experiences.map(guide).join(",\n")}
];

export function getExperienceBySlug(slug: string): GuidePage | undefined {
  return experiencePages.find((p) => p.slug === slug);
}

/** @deprecated Use getExperienceBySlug */
export const getExperiencePageBySlug = getExperienceBySlug;

export function getAllExperienceSlugs(): string[] {
  return experiencePages.map((p) => p.slug);
}
`,
);

// ─── EXCURSIONS ──────────────────────────────────────────────────────────────

const excursions = [
  {
    slug: "best-of-cyprus",
    title: "Best of Cyprus — Kourion, Kolossi & Aphrodite's Rock",
    seoTitle: "Best of Cyprus Shore Excursion — Editor's Choice from Limassol",
    meta: "Editor's Choice — Kourion, Kolossi Castle and Aphrodite's Rock on one cruise-timed shore excursion from Limassol New Port.",
    category: "Ancient & coastal",
    tagline: "Editor's Choice — ancient theatre, Crusader keep and the birthplace of Aphrodite.",
    duration: "6–7 hours",
    pace: "Relaxed",
    bestFor: "First-time visitors wanting the essential Cyprus introduction",
    overview:
      "Our Editor's Choice Best of Cyprus day sequences Ancient Kourion, Kolossi Castle and Aphrodite's Rock (Petra tou Romiou). Archaeology, Crusader history and mythology on one coastal loop timed to your ship from Limassol New Port.",
    body1:
      "Morning at Kourion — Greco-Roman theatre on the cliffs, mosaics and Episkopi Bay views. Mid-morning Kolossi Castle for Knights of St John and Commandaria heritage. Afternoon Aphrodite's Rock for the Island of Aphrodite moment.",
    body2:
      "Operators build return buffers for Limassol highway traffic. Optional lunch stops vary by departure — confirm meals when booking. This is the all-rounder we recommend on standard 8+ hour calls.",
    body3:
      "On calls under 7 usable hours choose half-day-kourion-tour. For mountains see troodos-mountains-tour. For the premium exclusive day see ultimate-cyprus-experience.",
    highlights: ["Kourion theatre and mosaics", "Kolossi Crusader keep", "Aphrodite's Rock coastal stop", "Return timed to all-aboard"],
    included: ["Licensed guide", "Coach transport from New Port", "Site entrances as listed", "Return timed to ship"],
    tips: ["Book before peak summer sailing", "Sun hat and water for Kourion", "Water shoes if you hope to paddle at the rock"],
    faqs: [
      ["Editor's Choice vs half-day Kourion?", "Best of Cyprus adds Kolossi and Aphrodite — choose it when hours allow."],
      ["Includes Troodos?", "No — mountains are a separate full-day commitment."],
    ],
    related: ["kourion-kolossi-aphrodite-rock", "half-day-kourion-tour", "ultimate-cyprus-experience"],
    featured: true,
  },
  {
    slug: "kourion-kolossi-aphrodite-rock",
    title: "Kourion, Kolossi & Aphrodite's Rock Tour",
    seoTitle: "Kourion, Kolossi & Aphrodite's Rock Shore Excursion — Limassol",
    meta: "Classic Cyprus combo from Limassol — Ancient Kourion, Kolossi Castle and Aphrodite's Rock with cruise-timed return to New Port.",
    category: "Ancient & coastal",
    tagline: "The classic coastal trio — ruins, Crusaders and mythic shoreline.",
    duration: "6–7 hours",
    pace: "Moderate",
    bestFor: "Passengers wanting the same classic combo as Best of Cyprus with standard group pacing",
    overview:
      "The classic Limassol shore combo: Kourion's cliff-top ruins, Kolossi's Hospitaller keep and Aphrodite's Rock on the road west. Same essential geography as Best of Cyprus — the route every first-timer should know.",
    body1:
      "Early coach west from New Port. Guided Kourion walk, short Kolossi visit, then coastal stop at Petra tou Romiou for photos and free time.",
    body2:
      "Slightly more photo-paced than historian-depth tours — still covers the icons. Confirm whether lunch is included.",
    body3:
      "Upgrade to private-cyprus-tour for flexible timing at the theatre, or ultimate-cyprus-experience for the luxury flagship day.",
    highlights: ["Ancient Kourion highlights", "Kolossi Castle", "Aphrodite's Rock", "Door-to-door coach"],
    included: ["Licensed guide", "Coach from cruise port", "Listed site entrances", "Return timed to ship"],
    tips: ["Morning departure preferred in summer", "Carry 1–2 litres water", "Decide swim plans before you dress"],
    faqs: [
      ["Difference from Best of Cyprus?", "Same classic stops — Best of Cyprus is our Editor's Choice framing of this essential day."],
      ["How far is the driving?", "Mostly coastal west — Kourion close; Aphrodite's Rock the longest hop."],
    ],
    related: ["best-of-cyprus", "castles-crusaders-tour", "private-cyprus-tour"],
    featured: true,
  },
  {
    slug: "troodos-mountains-tour",
    title: "Troodos Mountains Tour",
    seoTitle: "Troodos Mountains Shore Excursion from Limassol",
    meta: "Troodos Mountains tour from Limassol cruise port — villages, pine forests, viewpoints and cruise-timed return on long port calls.",
    category: "Mountains & villages",
    tagline: "Pine forests and stone villages — Cyprus's mountain heart from Limassol.",
    duration: "7–9 hours",
    pace: "Moderate",
    bestFor: "Passengers on long calls who prefer mountains over coastal archaeology",
    overview:
      "Leave the marina heat for Troodos — mountain villages, forest viewpoints and cooler air. A full-day inland commitment from Limassol New Port with 1–1.5 hour transfers each way.",
    body1:
      "Scenic drive into the Troodos range with stops in one or two villages (often including a wine or café break) and a panorama point. Some itineraries include a painted church — confirm when booking.",
    body2:
      "Not ideal under 8–9 usable hours. First-timers who have never seen Kourion should weigh this against Best of Cyprus carefully.",
    body3:
      "Private tours can shorten the mountain loop or combine a foothill village with a coastal stop — see private-cyprus-tour.",
    highlights: ["Troodos mountain scenery", "Village square free time", "Cooler climate", "Optional painted church"],
    included: ["Licensed guide", "Coach transport", "Village and viewpoint stops", "Return timed to ship"],
    tips: ["Long-call only", "Bring a light layer", "Motion-sickness care on mountain roads"],
    faqs: [
      ["Instead of Kourion?", "Only if mountains are your clear priority — most first-timers should see Kourion first."],
      ["Includes Commandaria tasting?", "Often a village tasting — confirm the winery stop."],
    ],
    related: ["wine-villages-commandaria-tour", "best-of-cyprus", "private-cyprus-tour"],
  },
  {
    slug: "wine-villages-commandaria-tour",
    title: "Wine Villages & Commandaria Tour",
    seoTitle: "Commandaria Wine Villages Tour from Limassol Cruise Port",
    meta: "Commandaria wine villages tour from Limassol — foothill villages, cellar tastings, Kolossi context and cruise-timed return.",
    category: "Wine & villages",
    tagline: "Commandaria country — village cellars and the Knights' wine story.",
    duration: "6–7 hours",
    pace: "Relaxed",
    bestFor: "Food and wine travellers wanting village Cyprus without a full Troodos push",
    overview:
      "Explore Commandaria-region villages north of Limassol — cellar tastings of Cyprus's historic sweet wine, cobbled squares and optional Kolossi Castle context for the Hospitaller estate story.",
    body1:
      "Drive into the foothills for guided tasting and free village time. Learn how Commandaria became one of the world's oldest named wines.",
    body2:
      "Less archaeology than Best of Cyprus — choose this when wine and villages outrank ruins, or when you have seen Kourion before.",
    body3:
      "Pairs beautifully with castles-crusaders-tour themes on a private custom day.",
    highlights: ["Commandaria tasting", "Wine-village lanes", "Local snacks or lunch options", "Kolossi wine heritage context"],
    included: ["Licensed guide", "Transport from port", "Tasting as listed", "Return timed to ship"],
    tips: ["Pace sweet-wine pours", "Cobbles need sturdy shoes", "Confirm lunch inclusion"],
    faqs: [
      ["Good for non-drinkers?", "Yes for village atmosphere — soft drinks usually available."],
      ["How far into Troodos?", "Typically foothill Commandaria villages — not the highest ridges."],
    ],
    related: ["commandaria-wine-guide", "troodos-mountains-tour", "castles-crusaders-tour"],
  },
  {
    slug: "castles-crusaders-tour",
    title: "Castles & Crusaders Tour",
    seoTitle: "Castles & Crusaders Shore Excursion from Limassol",
    meta: "Castles and Crusaders tour from Limassol — Kolossi Castle, Limassol medieval castle, Lionheart lore and Hospitaller stories.",
    category: "Castles & history",
    tagline: "Lionheart, Hospitallers and stone keeps — Crusader Cyprus in a day.",
    duration: "5–6 hours",
    pace: "Relaxed",
    bestFor: "History travellers focused on Crusader Cyprus rather than mythology coast",
    overview:
      "A Crusader-focused day linking Kolossi Castle, Limassol's medieval castle and the stories of Richard the Lionheart and the Knights of St John — with Commandaria heritage in the narrative.",
    body1:
      "Guided visits to the key keeps with time for museum rooms in Limassol Castle and the climb at Kolossi. Ideal when castles excite you more than pebble beaches.",
    body2:
      "Can include a short old-town walk. Aphrodite's Rock is usually omitted to keep the theme tight — add it on Best of Cyprus instead.",
    body3:
      "Strong pairing with wine-villages-commandaria-tour for a private two-theme custom day on long calls.",
    highlights: ["Kolossi Castle keep", "Limassol medieval castle", "Lionheart & Hospitaller storytelling", "Old-town context"],
    included: ["Licensed guide", "Transport", "Castle entrances as listed", "Return timed to ship"],
    tips: ["Narrow stairs — not ideal for limited mobility", "Ask for Berengaria wedding lore", "Morning light on Kolossi stone"],
    faqs: [
      ["Better than Best of Cyprus?", "Different focus — choose castles if Crusader history is your passion; Best of Cyprus for the balanced first visit."],
      ["Includes Kourion?", "Not always — confirm itinerary; many castle tours stay medieval-focused."],
    ],
    related: ["kolossi-castle-guide", "best-of-cyprus", "wine-villages-commandaria-tour"],
  },
  {
    slug: "private-cyprus-tour",
    title: "Private Cyprus Tour",
    seoTitle: "Private Cyprus Tour from Limassol Cruise Port",
    meta: "Private Cyprus tour from Limassol — custom routing at your pace, Kourion to Troodos options and reliable return-to-ship timing.",
    category: "Private touring",
    tagline: "Your vehicle, your Cyprus — tailored to your ship schedule.",
    duration: "5–9 hours flexible",
    pace: "Moderate",
    bestFor: "Families, photographers and mixed-interest groups wanting flexibility",
    overview:
      "Private Cyprus tours offer a dedicated vehicle and guide — customise Kourion, Kolossi, Aphrodite's Rock, wine villages or a Troodos loop around your hours ashore and interests.",
    body1:
      "Meet at Limassol New Port. Route designed around your priorities — coastal classic, Crusader castles, Commandaria tasting or mountain villages. No forced shopping stops.",
    body2:
      "Cost-effective for parties of four or more versus premium per-person group products. Solo travellers pay more per head but gain full control.",
    body3:
      "ultimate-cyprus-experience upgrades to the exclusive luxury flagship — max 8 guests, tasting, lunch and scenic coastal drive included.",
    highlights: ["Custom itinerary", "Private vehicle at each stop", "Photography time built in", "Flexible pacing"],
    included: ["Private guide", "Dedicated vehicle", "Site tickets as agreed", "Return timed to ship"],
    tips: ["Share priorities when booking", "Request early start in summer", "Specify child seats if needed"],
    faqs: [
      ["Private vs coach cost?", "Often similar per person for 4+ — see private-tour-vs-coach-tour."],
      ["Can we skip ruins for wine only?", "Yes on private — entirely your call."],
    ],
    related: ["ultimate-cyprus-experience", "best-of-cyprus", "private-tour-vs-coach-tour"],
  },
  {
    slug: "limassol-city-highlights",
    title: "Limassol City Highlights",
    seoTitle: "Limassol City Highlights Shore Excursion — Marina & Old Town",
    meta: "Limassol city highlights from the cruise port — marina, medieval castle, old town and promenade without long island drives.",
    category: "City",
    tagline: "Marina, castle and old town — Limassol when you stay close to port.",
    duration: "3–4 hours",
    pace: "Relaxed",
    bestFor: "Short calls, repeat visitors and passengers who prefer city time to coach days",
    overview:
      "A lighter Limassol day: marina waterfront, medieval castle, old-town lanes and café time. Honest offering — excellent for short calls or second visits; first-timers should still consider Kourion if hours allow.",
    body1:
      "Taxi or coach from New Port to marina and castle quarter. Guided orientation then free time for coffee, shopping and photos.",
    body2:
      "No Kourion, no Aphrodite's Rock — by design. Pair with an independent afternoon only if your all-aboard buffer remains healthy.",
    body3:
      "First-time visitors with 7+ hours should read our first-timer guide before choosing city-only.",
    highlights: ["Limassol Marina", "Medieval castle", "Old-town lanes", "Promenade cafés"],
    included: ["Local guide", "Transport from port", "Castle entrance if listed", "Return timed to ship"],
    tips: ["Ideal after a previous Cyprus call", "Check castle opening hours", "Save energy — heat still builds midday"],
    faqs: [
      ["Skip Kourion for this?", "Only if mobility, short hours or a repeat visit make island sites impractical."],
      ["Walkable from ship?", "New Port to marina is a taxi job for most — included transport helps."],
    ],
    related: ["limassol-marina-old-town", "half-day-kourion-tour", "independent-limassol-guide"],
  },
  {
    slug: "half-day-kourion-tour",
    title: "Half-Day Kourion Tour",
    seoTitle: "Half-Day Kourion Tour from Limassol — Short Port Calls",
    meta: "Half-day Kourion tour from Limassol cruise port — compressed ancient highlights for short port calls with reliable return timing.",
    category: "Short port",
    tagline: "Theatre and mosaics — Kourion when hours are tight.",
    duration: "3.5–4.5 hours",
    pace: "Moderate",
    bestFor: "Short port calls under 7 usable hours",
    overview:
      "Half-day Kourion strips the day to the essential ancient site — Greco-Roman theatre, key mosaics and cliff views — with direct return to Limassol New Port. For passengers who refuse to miss Cyprus's best nearby ruins on a tight schedule.",
    body1:
      "Earliest practical departure. No Aphrodite's Rock, no Troodos, no long village lunch. 90–120 minutes on site, then straight return with buffer.",
    body2:
      "Honest trade-off: you see the archaeological icon, not the full Island of Aphrodite story. Still beats marina-only on a first visit.",
    body3:
      "If your call lengthens, upgrade before sailing to best-of-cyprus if the operator allows.",
    highlights: ["Focused Kourion visit", "Early departure", "Direct return to New Port", "Essential photo stops"],
    included: ["Licensed guide", "Coach transport", "Kourion entrance", "Return timed to ship"],
    tips: ["Confirm ship times when booking", "No shopping detours", "Eat on ship if lunch is not included"],
    faqs: [
      ["Enough for first-timers?", "You see the headline ruins — return for Kolossi and Aphrodite on a future call if hooked."],
      ["Minimum call length?", "About 5 usable hours absolute minimum — 6+ safer."],
    ],
    related: ["best-of-cyprus", "limassol-city-highlights", "limassol-for-first-time-visitors"],
  },
  {
    slug: "family-cyprus-tour",
    title: "Family Cyprus Tour",
    seoTitle: "Family Cyprus Shore Excursion from Limassol",
    meta: "Family Cyprus tour from Limassol — paced Kourion, mythology at Aphrodite's Rock, shade breaks and child-friendly guiding.",
    category: "Family",
    tagline: "Myths and ruins paced for children — shade, stories and sanity.",
    duration: "5–6 hours",
    pace: "Relaxed",
    bestFor: "Families with school-age children on standard port calls",
    overview:
      "Family Cyprus tours shorten walking routes, build shade and toilet breaks, tell Aphrodite's story in kid-friendly language and depart early to beat summer heat.",
    body1:
      "Core Kourion highlights and a coastal mythology stop — Kolossi included when energy allows. Guides engage children with stories, not lectures.",
    body2:
      "Under-fives may prefer marina time with one parent while the other does a shorter private ruin stop. Share ages when booking.",
    body3:
      "Private-cyprus-tour with family briefing often works best for mixed ages and nap windows.",
    highlights: ["Early departure for cooler temps", "Shade and toilet stops planned", "Aphrodite myth storytelling", "Shorter walking distance"],
    included: ["Family-experienced guide", "Coach transport", "Listed entrances", "Return timed to ship"],
    tips: ["Pack twice the water", "Sun hats for everyone", "Water shoes for pebble beach"],
    faqs: [
      ["Stroller-friendly?", "Limited on ruins — baby carrier recommended."],
      ["Troodos with kids?", "Long drive — better for older children on long calls."],
    ],
    related: ["limassol-for-families", "best-of-cyprus", "private-cyprus-tour"],
  },
  {
    slug: "ultimate-cyprus-experience",
    title: "Ultimate Cyprus Experience",
    seoTitle: "Ultimate Cyprus Experience — Luxury Private Shore Day from Limassol",
    meta: "Ultimate Cyprus Experience from Limassol — max 8 guests, luxury vehicle, Kourion, Kolossi, Commandaria tasting, lunch and return guarantee.",
    category: "Luxury",
    tagline: "The premium exclusive Cyprus day — small group, luxury vehicle, flexible island routing.",
    duration: "7–9 hours flexible",
    pace: "Relaxed",
    bestFor: "Luxury travellers wanting the flagship Cyprus shore day",
    overview:
      "Our FUTURE WOW flagship: the Ultimate Cyprus Experience is the premium exclusive product from Limassol New Port. Maximum 8 guests, luxury vehicle, Kourion, Kolossi, a mountain village stop, Commandaria tasting, local lunch, scenic coastal drive, flexible itinerary and a return-to-ship guarantee.",
    body1:
      "Meet-and-greet at the passenger terminal. Your day weaves cliff-top archaeology at Kourion, Crusader Kolossi, a cooler village pause inland, guided Commandaria tasting and a proper Cypriot lunch — then a scenic coastal run that can include Aphrodite's Rock light depending on pace.",
    body2:
      "This is not a standard coach product. Guest count stays intimate; timing flexes around heat, photos and your ship's clock. Ideal for celebrations, discerning first-timers and travellers who want Cyprus without group-tour compromises.",
    body3:
      "Book early — exclusive departures are limited on multi-ship days. For a simpler private day without the full tasting-and-lunch package, see private-cyprus-tour.",
    highlights: ["Max 8 guests — exclusive feel", "Luxury vehicle", "Kourion & Kolossi", "Mountain village + Commandaria tasting", "Local lunch included", "Scenic coastal drive", "Return-to-ship guarantee"],
    included: ["Senior private guide", "Luxury vehicle", "Kourion and Kolossi entrances", "Commandaria tasting", "Local lunch", "Return-to-ship guarantee"],
    tips: ["Request dietary needs when booking", "Confirm whether Aphrodite's Rock is on your preferred pacing", "Dress for ruins and a nicer lunch table"],
    faqs: [
      ["How is this different from private-cyprus-tour?", "Ultimate is the premium exclusive package — capped guests, tasting, lunch and curated wow routing included."],
      ["Worth the upgrade?", "Yes for special occasions and travellers who want the fullest Cyprus day without logistics stress."],
    ],
    related: ["private-cyprus-tour", "best-of-cyprus", "wine-villages-commandaria-tour"],
    featured: true,
  },
];

w(
  "excursions.ts",
  `import type { ExcursionPage } from "./types";

const PORT_LOGISTICS =
  "${esc(PORT_LOGISTICS)}";

export const excursions: ExcursionPage[] = [
${excursions.map(excursion).join(",\n")}
];

export function getExcursionBySlug(slug: string): ExcursionPage | undefined {
  return excursions.find((p) => p.slug === slug);
}

export function getAllExcursionSlugs(): string[] {
  return excursions.map((p) => p.slug);
}

export function getFeaturedExcursions(): ExcursionPage[] {
  return excursions.filter((p) => p.featured);
}
`,
);

// ─── COMPARISONS ─────────────────────────────────────────────────────────────

const comparisons = [
  comparisonGuide({
    slug: "best-limassol-shore-excursions",
    title: "Best Limassol Shore Excursions",
    seoTitle: "Best Limassol Shore Excursions — Ranked for Cruise Passengers",
    meta: "Best Limassol shore excursions ranked — Best of Cyprus, Kourion, Troodos, wine villages and private tours with honest timing advice.",
    summary:
      "The best Limassol shore excursions start with the coastal classic — Kourion, Kolossi and Aphrodite's Rock — then branch into mountains, wine or private custom days depending on your hours and interests.",
    verdict:
      "Book Best of Cyprus on standard first visits. Half-day Kourion on short calls. Troodos or wine villages when that is your clear passion. Ultimate Cyprus Experience when you want the premium exclusive day.",
    overview: [
      "Best of Cyprus: Editor's Choice coastal trio for first-timers.",
      "Half-day Kourion: short-call essential.",
      "Troodos / Commandaria: mountain and wine alternatives on longer days.",
      "Private / Ultimate: flexibility and luxury.",
    ],
    guideItems: [
      { name: "Best of Cyprus", slug: "best-of-cyprus", href: "/shore-excursions/best-of-cyprus", reason: "Editor's pick — Kourion, Kolossi and Aphrodite's Rock timed from New Port.", topExcursion: "Best of Cyprus", returnConfidence: "High on 8+ hour calls", walkingDifficulty: "Moderate — uneven ruins" },
      { name: "Half-Day Kourion", slug: "half-day-kourion-tour", href: "/shore-excursions/half-day-kourion-tour", reason: "Essential ruins when port hours are tight.", topExcursion: "Half-Day Kourion Tour", returnConfidence: "High on 5–6 hour calls", walkingDifficulty: "Moderate — faster pace" },
      { name: "Troodos Mountains", slug: "troodos-mountains-tour", href: "/shore-excursions/troodos-mountains-tour", reason: "Mountain villages when you prefer pines to coastal ruins.", topExcursion: "Troodos Mountains Tour", returnConfidence: "High on 9+ hour calls", walkingDifficulty: "Easy–moderate village walks" },
      { name: "Wine Villages & Commandaria", slug: "wine-villages-commandaria-tour", href: "/shore-excursions/wine-villages-commandaria-tour", reason: "Foothill tastings and village atmosphere.", topExcursion: "Wine Villages & Commandaria Tour", returnConfidence: "High on 7+ hour calls", walkingDifficulty: "Easy cobbles" },
      { name: "Ultimate Cyprus Experience", slug: "ultimate-cyprus-experience", href: "/shore-excursions/ultimate-cyprus-experience", reason: "Premium exclusive flagship — max 8 guests, lunch and tasting.", topExcursion: "Ultimate Cyprus Experience", returnConfidence: "Very high — return guarantee", walkingDifficulty: "Flexible" },
    ],
    faqs: [
      ["One excursion for most people?", "Best of Cyprus on 8+ hour calls."],
      ["City tour for first-timers?", "Only if hours or mobility block island sites — otherwise go to Kourion."],
    ],
    related: ["best-excursion-first-time-visitors", "limassol-for-first-time-visitors", "best-of-cyprus"],
    imageKey: "highlights",
  }),
  comparisonGuide({
    slug: "can-you-explore-limassol-independently",
    title: "Can You Explore Limassol Independently?",
    seoTitle: "Explore Limassol Independently — DIY Cruise Port Guide",
    meta: "Can you explore Limassol and Cyprus without a shore excursion? Taxis, marina, Kourion DIY and when organised tours make more sense.",
    summary:
      "Independent Limassol city time is easy by taxi to the marina and old town. Independent multi-stop Cyprus days (Kourion plus Aphrodite plus villages) need strict timing — tours remove that stress.",
    verdict:
      "DIY the marina confidently. DIY Kourion if you are disciplined with taxis and buffers. Book a tour for Troodos, multi-stop coastal combos or any day where missing the ship would ruin the cruise.",
    overview: [
      "Marina/old town: 10–15 min taxi — genuinely independent-friendly.",
      "Kourion: 20–25 min taxi — agree return pickup.",
      "Aphrodite's Rock and Troodos: longer drives — tours or private drivers wiser.",
      "Ship tours carry wait-if-late policies; independents do not.",
    ],
    guideItems: [
      { name: "Independent Limassol Guide", slug: "independent-limassol-guide", href: "/guides/independent-limassol-guide", reason: "Full DIY logistics from New Port.", topExcursion: "N/A — independent", returnConfidence: "High for city; moderate for DIY ruins", walkingDifficulty: "Easy in town; moderate at Kourion" },
      { name: "Best of Cyprus", slug: "best-of-cyprus", href: "/shore-excursions/best-of-cyprus", reason: "When you want the coastal trio handled.", topExcursion: "Best of Cyprus", returnConfidence: "High", walkingDifficulty: "Moderate" },
      { name: "Limassol City Highlights", slug: "limassol-city-highlights", href: "/shore-excursions/limassol-city-highlights", reason: "Guided city option without island driving.", topExcursion: "Limassol City Highlights", returnConfidence: "Very high", walkingDifficulty: "Easy" },
      { name: "Private Cyprus Tour", slug: "private-cyprus-tour", href: "/shore-excursions/private-cyprus-tour", reason: "Middle ground — private vehicle without coach pacing.", topExcursion: "Private Cyprus Tour", returnConfidence: "Very high", walkingDifficulty: "Flexible" },
    ],
    faqs: [
      ["Will the ship wait if I go independent?", "No — only ship excursions carry that guarantee. Keep 60–90 minutes buffer."],
      ["Taxi from Kourion reliable?", "Yes if pre-arranged — do not assume a rank is always waiting."],
    ],
    related: ["independent-limassol-guide", "private-tour-vs-coach-tour", "cyprus-cruise-guide"],
    imageKey: "city",
  }),
  versus({
    slug: "kourion-or-troodos-mountains",
    optionA: "Kourion & Coast",
    optionB: "Troodos Mountains",
    seoTitle: "Kourion or Troodos Mountains — Which Limassol Excursion?",
    summary:
      "On a Limassol port day choose coastal archaeology (Kourion, Kolossi, Aphrodite) or the Troodos Mountains — both excellent, not the same day.",
    verdict:
      "Choose Kourion and the coast for most first visits and standard 7–8 hour calls. Choose Troodos when you have 9+ hours and crave mountains, villages and cooler air — or when you have already seen the ruins.",
    overview: [
      "Kourion & coast: 20–50 min transfers, theatre, castles, mythology shoreline.",
      "Troodos: 1–1.5 hr transfers, pine forests, stone villages, painted churches.",
      "Private tours can blend foothills with a short coastal stop on long calls only.",
    ],
    table: [
      { category: "Transfer time", optionA: "20–50 minutes typical", optionB: "1–1.5 hours each way" },
      { category: "Best call length", optionA: "7–8+ hours", optionB: "9+ hours" },
      { category: "Headline experience", optionA: "Ancient ruins & Aphrodite coast", optionB: "Mountains & villages" },
      { category: "First-timer default", optionA: "Yes", optionB: "Only if mountains are the priority" },
      { category: "Heat in summer", optionA: "Exposed limestone — start early", optionB: "Cooler altitude" },
    ],
    faqs: [
      ["Can I do both?", "Not at depth on a standard call — pick one anchor."],
      ["Wine villages count as Troodos?", "Foothill Commandaria villages are a middle path — less driving than high Troodos."],
    ],
    related: ["kourion-guide", "troodos-mountains-guide", "best-of-cyprus"],
    imageKey: "mountains",
  }),
  versus({
    slug: "is-aphrodites-rock-worth-visiting",
    optionA: "Include Aphrodite's Rock",
    optionB: "Skip for More Ruin Time",
    seoTitle: "Is Aphrodite's Rock Worth Visiting from Limassol?",
    meta: "Is Aphrodite's Rock worth visiting on a Limassol cruise day? Honest take on mythology, swim time and whether to trade it for longer at Kourion.",
    summary:
      "Aphrodite's Rock is worth it on a coastal Cyprus day — mythology, sea stacks and photos. It is not worth burning a whole Limassol port call alone.",
    verdict:
      "Include Aphrodite's Rock on Best of Cyprus and similar combos. Skip it on very short calls in favour of Kourion. Do not expect a large temple — expect landscape and legend.",
    overview: [
      "Include: 30–45 min stop with mythic atmosphere and coastal photos.",
      "Skip: when hours only allow Kourion properly.",
      "Swim: possible in calm summer seas — pebbles, limited shade.",
    ],
    table: [
      { category: "Time needed", optionA: "30–60 minutes on site", optionB: "Reinvest in Kourion depth" },
      { category: "Drive from port", optionA: "40–50 minutes", optionB: "Kourion only 20–25 minutes" },
      { category: "Best for", optionA: "Mythology, photos, coast", optionB: "Archaeology focus" },
      { category: "Short port call", optionA: "Usually skip", optionB: "Prioritise" },
      { category: "First visit combo", optionA: "Yes with Kourion + Kolossi", optionB: "Half-day Kourion alone" },
    ],
    faqs: [
      ["Worth it without swimming?", "Yes — the viewpoint and story are the point for most cruise passengers."],
      ["Better than Kolossi?", "Different — rock is myth/coast; Kolossi is Crusader stone. Best days include both."],
    ],
    related: ["aphrodites-rock-guide", "best-of-cyprus", "greek-mythology-cyprus-guide"],
    imageKey: "coast",
  }),
  comparisonGuide({
    slug: "best-excursion-first-time-visitors",
    title: "Best Limassol Excursions for First-Time Visitors",
    seoTitle: "Best Limassol Shore Excursions for First-Timers — Cruise Port",
    meta: "Ranked Limassol shore excursions for first-time cruise passengers — Best of Cyprus, Kourion, private tours and realistic port timing.",
    summary:
      "First-timers need a Cyprus introduction with reliable timing from Limassol New Port — coastal archaeology and Aphrodite mythology before niche mountain days.",
    verdict:
      "Book Best of Cyprus before sailing in peak season. Morning departures protect afternoon return margins. Choose half-day Kourion if your call is short.",
    overview: [
      "Best of Cyprus is our Editor's Choice for balanced first visits.",
      "Kourion–Kolossi–Aphrodite classic combo suits the same traveller on standard group tours.",
      "Half-day Kourion fits short calls.",
      "Private / Ultimate suit families and luxury travellers wanting flexibility.",
    ],
    guideItems: [
      { name: "Best of Cyprus", slug: "best-of-cyprus", href: "/shore-excursions/best-of-cyprus", reason: "Editor's pick — ruins, Crusaders and Aphrodite sequenced well.", topExcursion: "Best of Cyprus", returnConfidence: "High on 8+ hour calls", walkingDifficulty: "Moderate" },
      { name: "Kourion, Kolossi & Aphrodite's Rock", slug: "kourion-kolossi-aphrodite-rock", href: "/shore-excursions/kourion-kolossi-aphrodite-rock", reason: "Same classic coastal trio on a standard group product.", topExcursion: "Kourion, Kolossi & Aphrodite's Rock", returnConfidence: "High on 8+ hour calls", walkingDifficulty: "Moderate" },
      { name: "Half-Day Kourion Tour", slug: "half-day-kourion-tour", href: "/shore-excursions/half-day-kourion-tour", reason: "Essential icons when your call is under 7 usable hours.", topExcursion: "Half-Day Kourion Tour", returnConfidence: "High on 5–6 hour calls", walkingDifficulty: "Moderate — faster pace" },
      { name: "Family Cyprus Tour", slug: "family-cyprus-tour", href: "/shore-excursions/family-cyprus-tour", reason: "Paced routing with shade breaks for school-age children.", topExcursion: "Family Cyprus Tour", returnConfidence: "High", walkingDifficulty: "Moderate — shortened route" },
      { name: "Ultimate Cyprus Experience", slug: "ultimate-cyprus-experience", href: "/shore-excursions/ultimate-cyprus-experience", reason: "Premium exclusive day with lunch, tasting and capped guests.", topExcursion: "Ultimate Cyprus Experience", returnConfidence: "Very high", walkingDifficulty: "Flexible" },
    ],
    faqs: [
      ["One excursion for first-timers?", "Best of Cyprus on 8+ hour calls — half-day Kourion on shorter calls."],
      ["Troodos for first-timers?", "Only if mountains are your clear priority over ancient sites."],
    ],
    related: ["limassol-for-first-time-visitors", "best-limassol-shore-excursions", "best-of-cyprus"],
    imageKey: "highlights",
  }),
  comparisonGuide({
    slug: "one-day-in-cyprus",
    title: "How to Spend One Day in Cyprus — Comparison Guide",
    seoTitle: "One Day in Cyprus from Limassol — Best Itinerary Options",
    meta: "How to spend one day in Cyprus on a Limassol cruise — compare the coastal classic, Troodos, wine villages and city options honestly.",
    summary:
      "One Cyprus port day forces a choice. Compare realistic itineraries — Best of Cyprus coastal classic, Troodos mountains, Commandaria villages and Limassol city — then execute one plan well.",
    verdict:
      "Standard 8–10 hour calls: Best of Cyprus. Long calls: Troodos or Ultimate Cyprus Experience. Short calls: half-day Kourion. Repeat visitors: city highlights or wine villages are finally fair choices.",
    overview: [
      "Plan A: Best of Cyprus — best first-timer balance.",
      "Plan B: Troodos — mountains and villages.",
      "Plan C: Commandaria wine villages — tasting focus.",
      "Plan D: Limassol city — short calls and repeat visitors.",
    ],
    guideItems: [
      { name: "Best of Cyprus", slug: "best-of-cyprus", href: "/shore-excursions/best-of-cyprus", reason: "Plan A — coastal classic first-timer day.", topExcursion: "Editor's Choice Best of Cyprus", returnConfidence: "High 8+ hours", walkingDifficulty: "Moderate" },
      { name: "Troodos Mountains Tour", slug: "troodos-mountains-tour", href: "/shore-excursions/troodos-mountains-tour", reason: "Plan B — mountain priority on long calls.", topExcursion: "Troodos Mountains Tour", returnConfidence: "High 9+ hours", walkingDifficulty: "Easy–moderate" },
      { name: "Wine Villages & Commandaria", slug: "wine-villages-commandaria-tour", href: "/shore-excursions/wine-villages-commandaria-tour", reason: "Plan C — wine and village culture.", topExcursion: "Wine Villages & Commandaria Tour", returnConfidence: "High", walkingDifficulty: "Easy" },
      { name: "One Day Guide", slug: "one-day-in-cyprus", href: "/guides/one-day-in-cyprus", reason: "Hour-by-hour sample timeline for Plan A.", topExcursion: "Varies by call length", returnConfidence: "Depends on plan", walkingDifficulty: "Varies" },
    ],
    faqs: [
      ["Coast and Troodos same day?", "Not at depth on standard calls — private long days only."],
      ["Marina afternoon after Kourion?", "Yes if you return with buffer — never cut all-aboard close."],
    ],
    related: ["one-day-in-cyprus", "limassol-for-first-time-visitors", "best-excursion-first-time-visitors"],
    imageKey: "highlights",
  }),
  versus({
    slug: "private-tour-vs-coach-tour",
    optionA: "Private Tour",
    optionB: "Coach Shore Excursion",
    seoTitle: "Private Tour vs Coach Tour — Limassol Cruise Passengers",
    summary:
      "Private Cyprus tours offer custom routing from Limassol New Port. Coach excursions cost less on the classic coastal route but follow fixed schedules.",
    verdict:
      "Choose private for families of four plus, mixed mobility, photography, Troodos hybrids or wine-focused days. Choose coach for value on Best of Cyprus when the fixed itinerary fits. Ultimate Cyprus Experience is the exclusive premium private package.",
    overview: [
      "Private: dedicated vehicle, custom stops, best for 4–8 guests.",
      "Coach: fixed Best of Cyprus-style routes, lower per-person cost, social for solos.",
      "Both reputable operators track all-aboard — private offers more margin control.",
    ],
    table: [
      { category: "Cost for couple", optionA: "Higher total, flexible value", optionB: "Lower per-person typical" },
      { category: "Itinerary", optionA: "Fully custom", optionB: "Fixed route" },
      { category: "Pacing", optionA: "Your speed", optionB: "Group consensus" },
      { category: "Troodos + coast", optionA: "Possible on long calls", optionB: "Rare on standard coaches" },
      { category: "Best for", optionA: "Families, photographers, luxury", optionB: "Solos, budget, classic route" },
    ],
    faqs: [
      ["Private worth it for two?", "Compare with Ultimate or small-group premiums — often better value at 4+."],
      ["Coach quality?", "Good operators run excellent Best of Cyprus days — read recent reviews."],
    ],
    related: ["private-cyprus-tour", "best-of-cyprus", "ultimate-cyprus-experience"],
    imageKey: "private",
  }),
];

w(
  "comparisons.ts",
  `import type { Comparison } from "./types";

export const comparisons: Comparison[] = [
${comparisons.join(",\n")}
];

export function getComparisonBySlug(slug: string): Comparison | undefined {
  return comparisons.find((c) => c.slug === slug);
}

export function getAllComparisonSlugs(): string[] {
  return comparisons.map((c) => c.slug);
}

export function getComparisonDisplayTitle(comp: Comparison): string {
  if (comp.kind === "versus" && comp.optionA && comp.optionB) {
    return \`\${comp.optionA} vs \${comp.optionB}\`;
  }
  return comp.title;
}
`,
);

// ─── PLANNER ─────────────────────────────────────────────────────────────────

w(
  "planner.ts",
  `import { excursions } from "./excursions";

export interface PlannerInput {
  timeframe: "short" | "standard" | "long";
  arrivalTime?: string;
  departureTime?: string;
  adults: number;
  children: number;
  interests: string[];
  mobility: "full" | "some" | "limited";
  budget: "budget" | "mid" | "premium";
  style: "guided" | "mix" | "diy";
}

export interface PlannerLink {
  label: string;
  href: string;
  why: string;
}

export interface PlannerResult {
  headline: string;
  summary: string;
  excursions: PlannerLink[];
  transfers: PlannerLink[];
  stay: PlannerLink[];
  logistics: PlannerLink[];
  dayPlan: { time: string; text: string }[];
}

export const INTEREST_OPTIONS = [
  { id: "ancient-history", label: "Ancient history & Kourion" },
  { id: "mythology", label: "Aphrodite & mythology" },
  { id: "castles", label: "Castles & Crusaders" },
  { id: "wine", label: "Wine villages & Commandaria" },
  { id: "mountains", label: "Troodos Mountains" },
  { id: "photography", label: "Photography" },
  { id: "food", label: "Cypriot food & halloumi" },
  { id: "city", label: "Limassol marina & old town" },
];

const INTEREST_TO_EXCURSION: Record<string, string[]> = {
  "ancient-history": ["best-of-cyprus", "half-day-kourion-tour", "kourion-kolossi-aphrodite-rock"],
  mythology: ["best-of-cyprus", "kourion-kolossi-aphrodite-rock", "private-cyprus-tour"],
  castles: ["castles-crusaders-tour", "best-of-cyprus", "wine-villages-commandaria-tour"],
  wine: ["wine-villages-commandaria-tour", "ultimate-cyprus-experience", "troodos-mountains-tour"],
  mountains: ["troodos-mountains-tour", "wine-villages-commandaria-tour", "private-cyprus-tour"],
  photography: ["private-cyprus-tour", "best-of-cyprus", "ultimate-cyprus-experience"],
  food: ["wine-villages-commandaria-tour", "limassol-city-highlights", "ultimate-cyprus-experience"],
  city: ["limassol-city-highlights", "half-day-kourion-tour", "private-cyprus-tour"],
};

const ITINERARY_THEMES: Record<
  string,
  { headline: string; slugs: string[]; summary: string }
> = {
  "editors-choice": {
    headline: "Editor's Choice — Kourion • Kolossi • Aphrodite's Rock",
    slugs: ["best-of-cyprus", "kourion-kolossi-aphrodite-rock", "half-day-kourion-tour"],
    summary: "The essential Cyprus trio — ancient theatre, Crusader keep and the Island of Aphrodite from Limassol New Port.",
  },
  "best-historic": {
    headline: "Ancient Cyprus",
    slugs: ["best-of-cyprus", "half-day-kourion-tour", "castles-crusaders-tour"],
    summary: "Kourion mosaics, theatre cliffs and Crusader stone without rushing.",
  },
  mythology: {
    headline: "Island of Aphrodite",
    slugs: ["best-of-cyprus", "kourion-kolossi-aphrodite-rock", "private-cyprus-tour"],
    summary: "Mythic coastline and ancient sites — Petra tou Romiou with Kourion context.",
  },
  mountains: {
    headline: "Troodos Mountains",
    slugs: ["troodos-mountains-tour", "wine-villages-commandaria-tour", "private-cyprus-tour"],
    summary: "Pine forests, stone villages and cooler air inland from Limassol.",
  },
  "best-food": {
    headline: "Wine & Cypriot Flavours",
    slugs: ["wine-villages-commandaria-tour", "ultimate-cyprus-experience", "limassol-city-highlights"],
    summary: "Commandaria tastings, halloumi and village tables fitted to your port hours.",
  },
  "best-city": {
    headline: "Limassol City Day",
    slugs: ["limassol-city-highlights", "half-day-kourion-tour", "private-cyprus-tour"],
    summary: "Marina, medieval castle and old town — when you stay closer to port.",
  },
  "best-families": {
    headline: "Family Day",
    slugs: ["family-cyprus-tour", "best-of-cyprus", "private-cyprus-tour"],
    summary: "Paced ruins, mythology stories and flexible returns for children.",
  },
  "best-photography": {
    headline: "Photography Focus",
    slugs: ["private-cyprus-tour", "best-of-cyprus", "ultimate-cyprus-experience"],
    summary: "Theatre cliffs, sea stacks and village lanes at your pace.",
  },
  "best-luxury": {
    headline: "Ultimate Cyprus Experience",
    slugs: ["ultimate-cyprus-experience", "private-cyprus-tour", "best-of-cyprus"],
    summary: "Premium exclusive day — max 8 guests, tasting, lunch and return guarantee.",
  },
};

function excursionLink(slug: string, why: string): PlannerLink | null {
  const e = excursions.find((x) => x.slug === slug);
  if (!e) return null;
  return { label: e.title, href: \`/shore-excursions/\${slug}\`, why };
}

function usableHours(input: PlannerInput): number {
  if (input.arrivalTime && input.departureTime) {
    const [aH, aM] = input.arrivalTime.split(":").map(Number);
    const [dH, dM] = input.departureTime.split(":").map(Number);
    const arrivalMins = aH * 60 + aM;
    const departMins = dH * 60 + dM;
    const raw = (departMins - arrivalMins) / 60;
    return Math.max(0, raw - 1.5);
  }
  const map = { short: 5, standard: 7.5, long: 10 };
  return map[input.timeframe];
}

function pickTheme(input: PlannerInput): keyof typeof ITINERARY_THEMES {
  const { interests, children, style, mobility, timeframe, budget } = input;
  const active = interests.length ? interests : ["ancient-history"];

  if (budget === "premium") return "best-luxury";
  if (children > 0) return "best-families";
  if (active.includes("city") && !active.includes("ancient-history")) return "best-city";
  if (active.includes("mythology")) return "mythology";
  if (active.includes("mountains")) return "mountains";
  if (active.includes("wine") || active.includes("food")) return "best-food";
  if (active.includes("photography")) return "best-photography";
  if (active.includes("castles")) return "best-historic";
  if (active.includes("ancient-history")) return "best-historic";
  if (timeframe === "short" || usableHours(input) < 6) return "best-historic";
  if (mobility === "limited") return "editors-choice";
  return "editors-choice";
}

export function generateLimassolPlan(input: PlannerInput): PlannerResult {
  const { timeframe, arrivalTime, departureTime, adults, children, interests, mobility, budget, style } = input;
  const party = adults + children;
  const hasKids = children > 0;
  const hours = usableHours(input);

  const themeKey = pickTheme(input);
  const theme = ITINERARY_THEMES[themeKey];

  const excSlugs: string[] = [];
  const pushSlug = (s: string) => {
    if (s && !excSlugs.includes(s)) excSlugs.push(s);
  };

  for (const s of theme.slugs) pushSlug(s);

  const activeInterests = interests.length ? interests : ["ancient-history"];
  for (const interest of activeInterests) {
    for (const s of INTEREST_TO_EXCURSION[interest] ?? []) pushSlug(s);
  }
  if (hasKids) pushSlug("family-cyprus-tour");
  if (mobility === "limited") pushSlug("private-cyprus-tour");
  if (style === "diy") pushSlug("limassol-city-highlights");
  if (budget === "premium") pushSlug("ultimate-cyprus-experience");
  if (timeframe === "short" || hours < 6) pushSlug("half-day-kourion-tour");

  const reasonMap: Record<string, string> = {
    "best-of-cyprus": "Editor's Choice — Kourion, Kolossi and Aphrodite's Rock on one timed day.",
    "kourion-kolossi-aphrodite-rock": "Classic coastal trio with guide and coach from New Port.",
    "troodos-mountains-tour": "Mountain villages and pine-forest scenery on a long call.",
    "wine-villages-commandaria-tour": "Commandaria tastings in foothill wine villages.",
    "castles-crusaders-tour": "Kolossi and Limassol castles — Crusader Cyprus focus.",
    "private-cyprus-tour": mobility === "limited" ? "Private vehicle — essential for easy access and pacing." : "Flexible island routing for your group.",
    "family-cyprus-tour": "Shade breaks and shorter routes for children.",
    "ultimate-cyprus-experience": "Premium exclusive flagship — tasting, lunch and return guarantee.",
    "half-day-kourion-tour": "Essential ruins when port hours are tight.",
    "limassol-city-highlights": "Marina and old town when you stay closer to port.",
  };

  const excursionLinks = excSlugs
    .slice(0, 5)
    .map((s) => excursionLink(s, reasonMap[s] ?? "A strong match for your Limassol port day."))
    .filter((x): x is PlannerLink => x !== null);

  const transfers: PlannerLink[] = [
    {
      label: "Limassol Cruise Port Guide",
      href: "/cruise-port-guide",
      why: "New Port layout, taxi prices and marina access.",
    },
  ];
  if (party >= 3 || hasKids || mobility === "limited" || budget === "premium") {
    transfers.push({
      label: "Private Cyprus Tour",
      href: "/shore-excursions/private-cyprus-tour",
      why: "Strongest return confidence when highway traffic builds.",
    });
  }

  const logistics: PlannerLink[] = [
    { label: "Ship Schedules", href: "/ship-schedules/limassol", why: "See how many ships share your port day." },
    {
      label: "First-Time Limassol Guide",
      href: "/guides/limassol-for-first-time-visitors",
      why: "Choose coast vs mountains when hours are tight.",
    },
    {
      label: "Can You Explore Independently?",
      href: "/compare/can-you-explore-limassol-independently",
      why: "When DIY taxis beat organised tours.",
    },
  ];

  const topExc = excursionLinks[0]?.label ?? theme.headline;
  const dayPlan: { time: string; text: string }[] = [];

  const arriveLabel = arrivalTime ?? (timeframe === "short" ? "08:00" : timeframe === "long" ? "07:00" : "07:30");
  const departLabel = departureTime ?? (timeframe === "short" ? "14:00" : timeframe === "long" ? "18:00" : "17:00");

  dayPlan.push({
    time: "On arrival",
    text: \`Disembark at Limassol New Port (\${arriveLabel}). Meet your excursion at the passenger terminal, or taxi 10–15 minutes to the marina and old town for an independent start.\`,
  });

  if (themeKey === "mythology") {
    dayPlan.push({ time: "Morning", text: \`Coach west — \${topExc}. Kourion theatre and mosaics first.\` });
    dayPlan.push({ time: "Midday", text: "Kolossi Castle — Crusader keep — then continue to Aphrodite's Rock." });
    dayPlan.push({ time: "Afternoon", text: "Petra tou Romiou photos and return coach to Limassol New Port." });
  } else if (themeKey === "mountains") {
    dayPlan.push({ time: "Morning", text: "Drive inland to Troodos — village square and forest viewpoints." });
    dayPlan.push({ time: "Midday", text: "Café or Commandaria tasting in a mountain or foothill village." });
    dayPlan.push({ time: "Afternoon", text: "Return to port with a generous 60–90 minute buffer." });
  } else if (themeKey === "best-city") {
    dayPlan.push({ time: "Morning", text: "Taxi to marina and Limassol medieval castle — old-town lanes." });
    dayPlan.push({ time: "Midday", text: "Cypriot meze lunch near the waterfront." });
    dayPlan.push({ time: "Afternoon", text: "Promenade coffee before return to New Port — or optional half-day Kourion if booked." });
  } else if (themeKey === "best-food") {
    dayPlan.push({ time: "Morning", text: "Foothill wine villages — Commandaria cellar tasting." });
    dayPlan.push({ time: "Midday", text: "Village lunch with halloumi and local salads." });
    dayPlan.push({ time: "Afternoon", text: "Optional Kolossi context stop, then return to New Port." });
  } else if (themeKey === "best-luxury") {
    dayPlan.push({ time: "Morning", text: "Ultimate Cyprus Experience — Kourion and Kolossi at a relaxed private pace." });
    dayPlan.push({ time: "Midday", text: "Mountain village pause, Commandaria tasting and local lunch." });
    dayPlan.push({ time: "Afternoon", text: "Scenic coastal drive and return-to-ship guarantee timing." });
  } else if (hasKids) {
    dayPlan.push({ time: "Morning", text: "Early family Cyprus tour — shorter Kourion route with shade breaks." });
    dayPlan.push({ time: "Midday", text: "Mythology stop or return toward Limassol for lunch." });
    dayPlan.push({ time: "Afternoon", text: "Marina ice cream or early ship return — avoid peak heat." });
  } else {
    dayPlan.push({
      time: "Morning",
      text: \`Coastal Cyprus anchor first: \${topExc}. Early starts beat heat at Kourion.\`,
    });
    dayPlan.push({ time: "Midday", text: "Kolossi Castle and continue west toward Aphrodite's Rock." });
    dayPlan.push({ time: "Afternoon", text: "Return coach — marina coffee only if departure is 18:00 or later." });
  }

  dayPlan.push({
    time: "Return buffer",
    text: \`Be back at Limassol New Port 60–90 minutes before all-aboard (\${departLabel} sailing). Coastal and Troodos traffic can add time in peak season.\`,
  });

  const interestLabels = activeInterests
    .map((i) => INTEREST_OPTIONS.find((o) => o.id === i)?.label ?? i)
    .join(", ")
    .toLowerCase();

  return {
    headline: theme.headline,
    summary: \`\${theme.summary} A \${timeframe} Limassol port day (~\${hours.toFixed(1)} usable hours) for \${party} guest\${party === 1 ? "" : "s"} interested in \${interestLabels}.\`,
    excursions: excursionLinks,
    transfers,
    stay: [],
    logistics,
    dayPlan,
  };
}

/** @deprecated Use generateLimassolPlan */
export const generateKusadasiPlan = generateLimassolPlan;
/** @deprecated Use generateLimassolPlan */
export const generateKotorPlan = generateLimassolPlan;
`,
);

// ─── EDITORIAL ───────────────────────────────────────────────────────────────

w(
  "editorial.ts",
  `import type { EditorialCategory } from "./types";

export interface EditorialCategoryDef {
  id: EditorialCategory;
  label: string;
  shortLabel: string;
  description: string;
}

export const EDITORIAL_CATEGORIES: EditorialCategoryDef[] = [
  { id: "editors-choice", label: "Editor's Choice", shortLabel: "Editor's Choice", description: "Our top pick after comparing options for Limassol cruise passengers." },
  { id: "best-historic", label: "Best Historic Experience", shortLabel: "Historic", description: "Ancient Kourion, mosaics and Crusader castles without rushing." },
  { id: "best-independent", label: "Best Independent Experience", shortLabel: "Independent", description: "The smartest DIY approach when you prefer to explore from Limassol New Port." },
  { id: "best-coastal", label: "Best Coastal Experience", shortLabel: "Coastal", description: "Aphrodite's Rock, Episkopi Bay views and marina promenade timed to your ship." },
  { id: "best-view", label: "Best Viewpoints", shortLabel: "Viewpoints", description: "Kourion cliff theatre, Troodos panoramas and Petra tou Romiou sea stacks." },
  { id: "best-families", label: "Best for Families", shortLabel: "Families", description: "Paced for children and mixed-age groups with reliable return timing." },
  { id: "best-photography", label: "Best for Photography", shortLabel: "Photography", description: "Theatre cliffs, Aphrodite sea stacks and village lane shots." },
  { id: "best-food", label: "Best Food & Wine Experience", shortLabel: "Food & Wine", description: "Commandaria tastings, halloumi and meze that fit a cruise schedule." },
  { id: "best-luxury", label: "Best Luxury Experience", shortLabel: "Luxury", description: "Private vehicles, capped guest experiences and the Ultimate Cyprus day." },
  { id: "hidden-gem", label: "Hidden Gem", shortLabel: "Hidden Gem", description: "A rewarding alternative away from the busiest coach loops." },
  { id: "best-value", label: "Best Value", shortLabel: "Best Value", description: "Strong sightseeing per euro when budget matters as much as timing." },
  { id: "best-short-port", label: "Best for Short Port Calls", shortLabel: "Short Port", description: "Realistic when your ship is in Limassol for under seven usable hours." },
];

export function getEditorialLabel(id: EditorialCategory): string {
  return EDITORIAL_CATEGORIES.find((c) => c.id === id)?.label ?? id;
}
`,
);

// ─── HOMEPAGE ────────────────────────────────────────────────────────────────

w(
  "homepage.ts",
  `import type { FAQ, VisitorType, ExperienceCard } from "./types";

export const visitorTypes: VisitorType[] = [
  {
    id: "port-day",
    label: "I'm visiting Limassol for the day on a cruise",
    shortLabel: "Port day",
    description: "You're calling at Limassol for the day. Find shore excursions across Cyprus, planning guides and a realistic port-day itinerary from Limassol New Port.",
    href: "/shore-excursions",
    cta: "Plan my port day",
  },
  {
    id: "first-time",
    label: "It's my first time in Limassol",
    shortLabel: "First visit",
    description: "Kourion or Troodos? Marina or Aphrodite's Rock? Our first-timer guides help you choose confidently.",
    href: "/guides/limassol-for-first-time-visitors",
    cta: "First-timer guide",
  },
  {
    id: "independent",
    label: "I prefer to explore independently",
    shortLabel: "Independent",
    description: "Taxi to the marina and old town, DIY Kourion with discipline — when independent beats a ship tour.",
    href: "/guides/independent-limassol-guide",
    cta: "Independent guide",
  },
  {
    id: "planner",
    label: "I want a personalised itinerary",
    shortLabel: "Custom plan",
    description: "Tell us your hours ashore, interests and budget — get a tailored Limassol plan with return-to-ship timing.",
    href: "/cruise-planner",
    cta: "Use the planner",
  },
];

export interface HomeSection {
  slug: string;
  number: string;
  title: string;
  description: string;
  href: string;
  cta: string;
}

export const experienceCards: ExperienceCard[] = [
  {
    slug: "ancient-history",
    title: "Ancient History",
    description: "Kourion's cliff-top theatre and mosaics — Greco-Roman Cyprus 20 minutes from your ship.",
    href: "/guides/kourion-guide",
    cta: "Explore Kourion",
    imageKey: "history",
  },
  {
    slug: "coastal-cyprus",
    title: "Coastal Cyprus",
    description: "Aphrodite's Rock and the mythic south coast — where the goddess rose from the foam.",
    href: "/guides/aphrodites-rock-guide",
    cta: "Coastal Cyprus",
    imageKey: "coast",
  },
  {
    slug: "wine-villages",
    title: "Wine & Villages",
    description: "Commandaria country — historic sweet wine, cellar tastings and foothill village squares.",
    href: "/guides/commandaria-wine-guide",
    cta: "Wine villages",
    imageKey: "food",
  },
  {
    slug: "troodos-mountains",
    title: "Troodos Mountains",
    description: "Pine forests, stone villages and cooler air — Cyprus's mountain heart inland from Limassol.",
    href: "/guides/troodos-mountains-guide",
    cta: "Explore Troodos",
    imageKey: "mountains",
  },
  {
    slug: "castles-crusaders",
    title: "Castles & Crusaders",
    description: "Kolossi Castle, Knights of St John and Lionheart-era stories written in stone.",
    href: "/guides/kolossi-castle-guide",
    cta: "Crusader castles",
    imageKey: "medieval",
  },
  {
    slug: "private-island-tours",
    title: "Private Island Tours",
    description: "Private vehicles and custom Cyprus routing — coast, mountains or wine at your pace.",
    href: "/shore-excursions/private-cyprus-tour",
    cta: "Go private",
    imageKey: "private",
  },
];

export const coreSections: HomeSection[] = [
  { slug: "shore-excursions", number: "01", title: "Shore Excursions", description: "Kourion, Aphrodite's Rock, Troodos, wine villages and private island tours — cruise-timed from Limassol New Port.", href: "/shore-excursions", cta: "Browse excursions" },
  { slug: "guides", number: "02", title: "Limassol Planning Guides", description: "Authority guides for Kourion, mythology, Commandaria, Crusaders and every type of passenger.", href: "/guides", cta: "Read guides" },
  { slug: "cruise-port-guide", number: "03", title: "Limassol Cruise Port Guide", description: "New Port terminal, taxis to marina and old town, and practical arrival advice.", href: "/cruise-port-guide", cta: "Port guide" },
  { slug: "cruise-planner", number: "04", title: "Limassol Cruise Planner", description: "Answer a few questions — get a tailored Cyprus itinerary with return-to-ship confidence.", href: "/cruise-planner", cta: "Start planning" },
  { slug: "compare", number: "05", title: "Compare Options", description: "Kourion or Troodos, private vs coach, Aphrodite's Rock worth it — honest comparisons.", href: "/compare/best-limassol-shore-excursions", cta: "Compare options" },
  { slug: "ship-schedules", number: "06", title: "Cruise Ship Schedules", description: "See which ships call at Limassol and plan around published arrival and departure times.", href: "/ship-schedules/limassol", cta: "View schedules" },
  { slug: "one-day", number: "07", title: "One Day in Cyprus", description: "Hour-by-hour sample itineraries from gangway to all-aboard.", href: "/guides/one-day-in-cyprus", cta: "One-day guide" },
  { slug: "faq", number: "08", title: "FAQ", description: "Limassol cruise port questions answered — timing, taxis, Kourion and return buffers.", href: "/faq", cta: "Read FAQs" },
];

export function getHomepageFaqs(): FAQ[] {
  return [
    {
      question: "How far is Kourion from the Limassol cruise port?",
      answer: "Roughly 15–20 km west — typically 20–25 minutes by coach or taxi from Limassol New Port.",
    },
    {
      question: "Is Limassol town worth visiting without leaving for island sights?",
      answer: "The marina and old town are pleasant for cafés and the medieval castle, but first-timers should prioritise Kourion and the Aphrodite coast — Limassol is the Gateway to Cyprus.",
    },
    {
      question: "Should I book a shore excursion or explore independently?",
      answer: "Independent marina time is easy by taxi. Multi-stop island days (Kourion, Kolossi, Aphrodite's Rock) favour organised or private tours for timing — see our comparison guide.",
    },
    {
      question: "What is the best Limassol excursion for first-timers?",
      answer: "Best of Cyprus — Kourion, Kolossi and Aphrodite's Rock — on 8+ hour calls. Half-day Kourion on shorter calls. See our first-timer guide.",
    },
    {
      question: "Where do cruise ships dock in Limassol?",
      answer: "At Limassol New Port / passenger terminal. Marina and old town are about 10–15 minutes by taxi; Kourion is 20–25 minutes west.",
    },
  ];
}
`,
);

// ─── SCHEDULES ───────────────────────────────────────────────────────────────

w(
  "schedules.ts",
  `import type { ScheduleEntry, ShipSchedulePort } from "./types";
import {
  filterEntriesByMonth,
  filterEntriesByYear,
  getMonthsWithEntries,
  type ScheduleYear,
} from "@/lib/schedule-utils";
import limassolSchedule from "./imported-schedules/limassol.json";

const SCHEDULE_FAQS = [
  {
    question: "How accurate are Limassol cruise ship schedules?",
    answer:
      "Schedules are compiled from published timetables and updated periodically. Times and berths can change — confirm with your cruise line before booking excursions.",
  },
  {
    question: "How do I plan Kourion around my ship's arrival time?",
    answer:
      "Book the earliest coastal excursion slot on multi-ship days. Morning arrivals should head west to Kourion rather than lingering at the marina first.",
  },
  {
    question: "Can I visit Troodos on a short port call?",
    answer:
      "Calls under 8–9 usable hours are tight for Troodos — choose half-day Kourion or Best of Cyprus instead. Standard 8–11 hour calls suit the coastal classic; long calls open mountain options.",
  },
];

const SCHEDULE_TIPS = [
  "Check how many ships share your port day before booking popular coastal combos",
  "Start Kourion tours before 09:30 on multi-ship days",
  "Allow 60–90 minute return buffer to Limassol New Port",
  "Troodos needs a long call — do not force it onto a short schedule",
];

export const schedulePorts: ShipSchedulePort[] = [
  {
    slug: "limassol",
    name: "Limassol",
    country: "Cyprus",
    seoTitle: "Limassol Cruise Ship Schedule 2026",
    metaDescription:
      "Limassol cruise ship schedule — see which ships call at Limassol New Port and plan Cyprus shore excursions around published arrival and departure times.",
    intro:
      "Limassol is the Gateway to Cyprus on Eastern Mediterranean itineraries. Check scheduled arrivals and departures before booking shore excursions — Kourion and coastal combo crowd patterns depend on how many ships share your day.",
    description: "Cyprus cruise gateway — Kourion, Aphrodite's Rock and Troodos from Limassol New Port.",
    scheduleOverview:
      "Peak cruise traffic April through October, with heaviest calls June to September on Eastern Mediterranean itineraries calling at the Island of Aphrodite.",
    planningTips: SCHEDULE_TIPS,
    faqs: SCHEDULE_FAQS,
  },
];

const scheduleData: Record<string, ScheduleEntry[]> = {
  limassol: limassolSchedule as ScheduleEntry[],
};

export function getSchedulePortBySlug(slug: string): ShipSchedulePort | undefined {
  return schedulePorts.find((p) => p.slug === slug);
}

export function getAllSchedulePortSlugs(): string[] {
  return schedulePorts.map((p) => p.slug);
}

export function getScheduleEntries(slug: string): ScheduleEntry[] {
  return scheduleData[slug] ?? [];
}

export function getScheduleEntryCount(slug: string): number {
  return getScheduleEntries(slug).length;
}

export function getScheduleEntriesForYear(slug: string, year: ScheduleYear): ScheduleEntry[] {
  return filterEntriesByYear(getScheduleEntries(slug), year);
}

export function getScheduleEntriesForMonth(slug: string, monthKey: string): ScheduleEntry[] {
  return filterEntriesByMonth(getScheduleEntries(slug), monthKey);
}

export function getVerifiedMonthKeys(slug: string): string[] {
  return getMonthsWithEntries(getScheduleEntries(slug));
}

export function searchSchedulesByShip(query: string): { portSlug: string; entries: ScheduleEntry[] }[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  const results: { portSlug: string; entries: ScheduleEntry[] }[] = [];
  for (const port of schedulePorts) {
    const matches = getScheduleEntries(port.slug).filter(
      (e) => e.ship.toLowerCase().includes(q) || e.cruiseLine.toLowerCase().includes(q),
    );
    if (matches.length) results.push({ portSlug: port.slug, entries: matches });
  }
  return results;
}

export function getTodayTomorrowEntries(slug: string): { today: ScheduleEntry[]; tomorrow: ScheduleEntry[] } {
  const entries = getScheduleEntries(slug);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return {
    today: entries.filter((e) => e.date === fmt(today)),
    tomorrow: entries.filter((e) => e.date === fmt(tomorrow)),
  };
}
`,
);

// ─── PORT GUIDE ──────────────────────────────────────────────────────────────

w(
  "port-guide.ts",
  `import type { FAQ } from "./types";

export interface Terminal {
  name: string;
  quay: string;
  usedBy: string;
  cityAccess: string;
}

export interface PortGuideSection {
  heading: string;
  paragraphs: string[];
}

export const portGuideContent = {
  title: "Limassol Cruise Port Guide",
  subtitle: "Limassol New Port passenger terminal, taxis to marina and old town, Cyprus transfers and return-to-ship timing for cruise passengers.",
  terminals: [
    {
      name: "Limassol New Port — Passenger Terminal",
      quay: "Modern cruise passenger facilities at Limassol New Port",
      usedBy: "Most large ships on Eastern Mediterranean itineraries calling at Cyprus",
      cityAccess: "10–15 min taxi to marina and old town; excursion coaches meet at the terminal",
    },
    {
      name: "Limassol Marina & Old Town",
      quay: "Not a cruise berth — city waterfront and medieval quarter",
      usedBy: "Independent passengers taxiing from New Port",
      cityAccess: "Promenade, cafés, medieval castle and old-town lanes — best reached by taxi",
    },
    {
      name: "Shore excursion meeting points",
      quay: "Passenger terminal exit and designated coach zones",
      usedBy: "Licensed operators to Kourion, Kolossi, Aphrodite's Rock, Troodos and wine villages",
      cityAccess: "Door-to-door routing timed to all-aboard from Limassol New Port",
    },
  ] as Terminal[],
  sections: [
    {
      heading: "Where cruise ships dock in Limassol",
      paragraphs: [
        "Cruise ships dock at Limassol New Port / passenger terminal. The marina and medieval old town sit roughly 10–15 minutes away by taxi — pleasant, but not the whole reason ships call. Limassol is the Gateway to Cyprus: Kourion, Crusader castles, Aphrodite's Rock and Troodos all lie within a shore day's reach.",
        "Limassol appears on Eastern Mediterranean itineraries from spring through autumn, with heaviest traffic in summer. Multiple ships on the same day mean busier coaches and fuller paths at Kourion mid-morning.",
        "Think island discovery — mythology, archaeology, mountains and vineyards — not only a city shopping stop.",
      ],
    },
    {
      heading: "Getting from the port to town and island sights",
      paragraphs: [
        "Marina and old town: taxis from the passenger terminal typically take 10–15 minutes (€15–25 ballpark — confirm on the day). A long walk from New Port is not the pleasant waterfront stroll some European ports offer.",
        "Kourion: 20–25 minutes west by coach or taxi. Kolossi is a short inland hop on the same side of the city. Aphrodite's Rock (Petra tou Romiou): typically 40–50 minutes west along the coast. Troodos Mountains: allow 1–1.5 hours each way.",
        "Shore excursions meet at the terminal with licensed guides and return timing. Independent multi-stop days need pre-arranged taxis and strict buffers.",
      ],
    },
    {
      heading: "Facilities and practicalities",
      paragraphs: [
        "The passenger terminal offers basic facilities for embarking and disembarking guests. Currency is the euro. Cards are widely accepted in Limassol; carry some cash for small purchases and taxis if needed.",
        "Greek is the official language of the Republic of Cyprus; English is widely spoken in tourist areas. Summer heat is serious on exposed ruins — hat, sunscreen and water are essential at Kourion.",
        "Limassol is generally safe. Use licensed taxis, agree or meter fares clearly, and keep valuables close in busy marina crowds. Independent vs excursion: city DIY is easy; island combos favour organised timing.",
      ],
    },
    {
      heading: "Return-to-ship timing",
      paragraphs: [
        "Confirm all-aboard time — usually 30–60 minutes before departure. Keep a 60–90 minute buffer beyond expected travel time from Kourion, Aphrodite's Rock or Troodos.",
        "Coastal highway and inland mountain traffic can surprise afternoon planners. Independent passengers should be at New Port 90 minutes before all-aboard when coming from distant stops.",
        "Ship excursions carry delay guarantees; reputable independents track departure but will not wait if you miss the meeting point.",
      ],
    },
  ] as PortGuideSection[],
  faqs: [
    {
      question: "How far is Limassol marina from the cruise port?",
      answer: "About 10–15 minutes by taxi from Limassol New Port passenger terminal. Budget for a taxi rather than a long walk.",
    },
    {
      question: "Can I walk to Kourion from the cruise ship?",
      answer: "No — Kourion is roughly 20–25 minutes west by road. You need a coach, shore excursion or taxi.",
    },
    {
      question: "How far is Aphrodite's Rock from Limassol port?",
      answer: "Typically 40–50 minutes west along the coastal highway to Petra tou Romiou.",
    },
    {
      question: "How much time to return before all-aboard?",
      answer: "Allow driving time from your last stop plus a 60–90 minute buffer before all-aboard. Troodos needs the most generous margin.",
    },
  ] as FAQ[],
};

export const terminals = portGuideContent.terminals;
export const portGuideSections = portGuideContent.sections;
export const portGuideFaqs = portGuideContent.faqs;
`,
);

// ─── FAQS ────────────────────────────────────────────────────────────────────

w(
  "faqs.ts",
  `import type { FAQ } from "./types";
import { getHomepageFaqs } from "./homepage";

export const extraFaqs: FAQ[] = [
  {
    question: "Where do cruise ships dock in Limassol?",
    answer:
      "At Limassol New Port / passenger terminal. Marina and old town are 10–15 minutes by taxi; island sights need coaches or taxis.",
  },
  {
    question: "How long does a Best of Cyprus shore excursion take?",
    answer:
      "Typically 6–7 hours door-to-door including Kourion, Kolossi and Aphrodite's Rock with return buffer to New Port.",
  },
  {
    question: "Can I visit Kourion without a shore excursion?",
    answer:
      "Yes by taxi from the port — agree wait times and price. Organised tours handle tickets, guides and multi-stop timing more reliably.",
  },
  {
    question: "What is the best Limassol excursion for first-time visitors?",
    answer:
      "Best of Cyprus — Kourion, Kolossi and Aphrodite's Rock — on 8+ hour calls, or half-day Kourion on shorter calls.",
  },
  {
    question: "Should I book excursions through my cruise line?",
    answer:
      "Ship tours guarantee the vessel waits if their excursion is late. Reputable independent operators track all-aboard with buffers — often smaller groups and more flexible routing.",
  },
  {
    question: "Is a Limassol port day long enough for Kourion and Troodos?",
    answer:
      "Not at depth on standard calls. Choose coastal classic or mountains — private long days can blend foothills with a short coastal stop only when hours are generous.",
  },
  {
    question: "How early should I return to the port from Aphrodite's Rock?",
    answer:
      "Allow 40–50 minutes drive plus a 60–90 minute buffer before all-aboard. Book excursions with ship-tracking for safest timing.",
  },
  {
    question: "What currency is used in Limassol?",
    answer:
      "The euro. Cards work widely in Limassol; carry some cash for taxis and small purchases if needed.",
  },
  {
    question: "Are Limassol shore excursions suitable for limited mobility?",
    answer:
      "Kourion paths are uneven and exposed. Private tours with shorter routes and vehicle drops work better than full group walking days. Kolossi keep stairs are narrow.",
  },
  {
    question: "When is peak cruise season in Limassol?",
    answer:
      "April through October, with heaviest ship traffic June to September. Book popular coastal combos before sailing in peak summer.",
  },
];

export function getAllFaqs(): FAQ[] {
  return [...getHomepageFaqs(), ...extraFaqs];
}
`,
);

// ─── CRUISE PLANNING ─────────────────────────────────────────────────────────

const MED_BASE =
  "Limassol sits on Eastern Mediterranean itineraries as the Gateway to Cyprus — the Island of Aphrodite. Ships often pair Cyprus with Rhodes, Santorini, Athens and other Aegean or Levantine ports. Plan each port day using dedicated authority guides.";

const cruisePlanning = [
  {
    s: "mediterranean-cruise-planner",
    title: "Mediterranean Cruise Planner",
    seo: "Mediterranean Cruise Planner — Port-by-Port Shore Excursion Guides",
    meta: "Plan your Mediterranean cruise holistically — Limassol, Athens, Rhodes, Santorini and Eastern Med authority guides linked for multi-port itineraries.",
    tag: "One itinerary, many ports — link to the right guide at every stop.",
    ov: "Mediterranean cruises string together markedly different ports — Cyprus from Limassol, Acropolis from Piraeus, caldera from Santorini. Our network links authoritative port guides so you plan each day correctly.",
    b1: MED_BASE,
    b2: "Use Limassol for Kourion, Aphrodite's Rock and Troodos planning; Athens for Acropolis and Delphi; Rhodes for Old Town and Lindos. Match excursion booking to each port's geography.",
    b3: "Book independent excursions per port where timing favours it — Cyprus island loops need organised transport; some Greek island Old Towns are walkable.",
    hi: ["Port-specific authority guides", "Linked Eastern Med neighbours", "Realistic per-port timing"],
    ti: ["Plan each port separately", "Book early for peak July slots", "Keep 60–90 min buffers everywhere"],
    q1: "Is this site only for Limassol?", a1: "Limassol / Cyprus is our focus — we link to Athens, Rhodes, Santorini and broader Med planning resources.",
    q2: "Where is the main Med planner?", a2: "https://mediterraneancruiseplanner.com — hub for multi-port itinerary tools.",
    rel: ["athens-shore-excursions", "rhodes-shore-excursions", "santorini-shore-excursions"],
    img: "city",
  },
  {
    s: "athens-shore-excursions",
    title: "Athens Cruise Excursions — Greek Mainland",
    seo: "Athens Cruise Excursions — Cruise Port Guide (External)",
    meta: "Planning Athens on the same cruise as Limassol? Authority guide for Piraeus port, Acropolis, Delphi and Cape Sounion at athenscruiseexcursions.com.",
    tag: "Cyprus one day, Acropolis the next — plan both correctly.",
    ov: "Athens and Limassol often appear on Eastern Mediterranean itineraries — but they demand different planning. Piraeus is 10 km from the Acropolis; Limassol opens a whole island.",
    b1: MED_BASE,
    b2: "Athens highlights: Acropolis and Parthenon, Acropolis Museum, Plaka district and Delphi day trips. Allow 30–45 minutes transfer from Piraeus to central Athens.",
    b3: "Full authority site: https://athenscruiseexcursions.com — shore excursions, comparisons, ship schedules and cruise planner for Piraeus port days.",
    hi: ["Piraeus port transfers", "Acropolis and museum", "Delphi and Cape Sounion options"],
    ti: ["Do not assume Limassol timing fits Athens", "Pre-book Acropolis tickets in peak season", "Allow longer mainland transfers"],
    recs: [
      { c: "editors-choice", t: "Athens Cruise Excursions", d: "Full Athens cruise planning authority.", h: "https://athenscruiseexcursions.com" },
      { c: "best-historic", t: "Acropolis Guide", d: "Parthenon from Piraeus.", h: "https://athenscruiseexcursions.com" },
    ],
    rel: ["rhodes-shore-excursions", "santorini-shore-excursions", "mediterranean-cruise-planner"],
    img: "history",
  },
  {
    s: "santorini-shore-excursions",
    title: "Santorini Shore Excursions — Cyclades",
    seo: "Santorini Shore Excursions — Cruise Port Guide (External)",
    meta: "Calling at Santorini on your Mediterranean cruise? Authority guide for Oia, Fira, caldera views and tender operations at santorinishoreexcursion.com.",
    tag: "Caldera sunsets and tender logistics — Santorini needs its own plan.",
    ov: "Santorini pairs dramatic caldera views with tender operations — utterly different geography from Limassol's Cyprus coach days.",
    b1: MED_BASE,
    b2: "Santorini ships often tender — add 20–30 minutes each way. Highlights: Oia, Fira, Akrotiri and wine. Limassol the next day needs Kourion energy, not sunset chasing.",
    b3: "Full authority site: https://santorinishoreexcursion.com — excursions, comparisons and port guides for Cyclades cruise days.",
    hi: ["Tender operations common", "Oia and Fira villages", "Akrotiri Minoan ruins"],
    ti: ["Allow tender time in planning", "Limassol next day is Cyprus-focused", "Book wine tours early"],
    recs: [
      { c: "editors-choice", t: "Santorini Shore Excursions", d: "Full Santorini cruise planning authority.", h: "https://santorinishoreexcursion.com" },
      { c: "best-view", t: "Oia Caldera Guide", d: "Sunset viewpoints from Athinios.", h: "https://santorinishoreexcursion.com" },
    ],
    rel: ["rhodes-shore-excursions", "athens-shore-excursions", "mediterranean-cruise-planner"],
    img: "coast",
  },
  {
    s: "rhodes-shore-excursions",
    title: "Rhodes Shore Excursions — Dodecanese",
    seo: "Rhodes Shore Excursions — Cruise Port Guide (External)",
    meta: "Planning Rhodes on the same cruise as Limassol? Authority guide for Medieval Old Town, Lindos and Acropolis at rhodesshoreexcursion.com.",
    tag: "Medieval Rhodes and ancient Cyprus — consecutive historic days.",
    ov: "Rhodes and Limassol often share Eastern Mediterranean loops. Rhodes Old Town is walkable from the commercial port; Limassol needs coaches for Kourion — different transfer realities. Hospitaller history links Kolossi and Rhodes.",
    b1: MED_BASE,
    b2: "Rhodes highlights: Medieval Old Town, Palace of the Grand Master, Lindos Acropolis. Limassol: Kourion, Kolossi and Aphrodite's Rock. Pace yourself across consecutive walking days.",
    b3: "Full authority site: https://rhodesshoreexcursion.com — excursions, comparisons and port guides for Rhodes cruise days.",
    hi: ["Walkable Medieval Old Town", "Lindos Acropolis day trips", "Hospitaller link to Kolossi"],
    ti: ["Rhodes port walkable — Limassol island sights are not", "Vary active days across the week", "Book Lindos coaches early"],
    recs: [
      { c: "editors-choice", t: "Rhodes Shore Excursions", d: "Full Rhodes cruise planning authority.", h: "https://rhodesshoreexcursion.com" },
      { c: "best-historic", t: "Rhodes Old Town Guide", d: "Medieval streets from cruise port.", h: "https://rhodesshoreexcursion.com" },
    ],
    rel: ["santorini-shore-excursions", "athens-shore-excursions", "mediterranean-cruise-planner"],
    img: "medieval",
  },
  {
    s: "heraklion-shore-excursions",
    title: "Heraklion Shore Excursions — Crete",
    seo: "Heraklion Shore Excursions — Cruise Port Guide (External)",
    meta: "Calling at Heraklion on your Mediterranean cruise? Authority planning for Knossos and Crete shore days — complementary to Limassol's Cyprus call.",
    tag: "Minoan Crete and Aphrodite's Cyprus — two island chapters.",
    ov: "Heraklion and Limassol can appear on wider Eastern Med loops. Crete centres on Knossos and Heraklion museum; Cyprus centres on Kourion, mythology coast and Troodos.",
    b1: MED_BASE,
    b2: "Do not treat island ports as interchangeable. Knossos needs its own timing rules; Limassol needs coastal vs mountain choices. Plan each island on its own terms.",
    b3: "Use our Mediterranean planner hub for multi-port sequencing when Crete and Cyprus share a sailing.",
    hi: ["Knossos vs Kourion — different eras", "Two island cultures", "Separate booking per port"],
    ti: ["Never copy-paste excursion timing between islands", "Book Knossos and Kourion independently", "Watch consecutive heavy walking days"],
    recs: [
      { c: "editors-choice", t: "Mediterranean Cruise Planner", d: "Multi-port sequencing tools.", h: "https://mediterraneancruiseplanner.com" },
    ],
    rel: ["mediterranean-cruise-planner", "athens-shore-excursions", "rhodes-shore-excursions"],
    img: "history",
  },
  {
    s: "haifa-shore-excursions",
    title: "Haifa Shore Excursions — Eastern Med Neighbour",
    seo: "Haifa & Eastern Mediterranean — Context for Limassol Cruise Itineraries",
    meta: "Some Eastern Med itineraries pair Limassol with Levantine ports. Plan Cyprus thoroughly here — the next call does not replace Kourion or Aphrodite.",
    tag: "Cyprus first — then the next Eastern Med chapter.",
    ov: "Wider Eastern Med itineraries may include Levantine calls alongside Limassol. Each port has distinct visa, timing and sightseeing realities — Cyprus remains its own island day.",
    b1: MED_BASE,
    b2: "Use your Limassol call for Kourion, Kolossi, Aphrodite's Rock or Troodos. Do not save 'the ancient site' for a later port if Cyprus is your best window.",
    b3: "Confirm visa and security guidance with your cruise line for any Levantine calls — planning rules differ from EU Cyprus.",
    hi: ["Limassol for Cyprus highlights", "Separate planning per country", "Cruise-line visa guidance essential"],
    ti: ["Prioritise Cyprus archaeology at Limassol", "Read cruise-line advisories for later ports", "Keep buffers sacred everywhere"],
    recs: [
      { c: "editors-choice", t: "Best of Cyprus", d: "Make the Limassol call count.", h: "/shore-excursions/best-of-cyprus" },
      { c: "best-historic", t: "Cyprus Cruise Guide", d: "Full Limassol port-day planning.", h: "/guides/cyprus-cruise-guide" },
    ],
    rel: ["mediterranean-cruise-planner", "cyprus-cruise-guide", "best-of-cyprus"],
    img: "city",
  },
];

w(
  "cruise-planning.ts",
  `import type { GuidePage } from "./types";

export const cruisePlanningPages: GuidePage[] = [
${cruisePlanning.map(planningPage).join(",\n")}
];

export function getCruisePlanningPageBySlug(slug: string): GuidePage | undefined {
  return cruisePlanningPages.find((p) => p.slug === slug);
}

export function getAllCruisePlanningSlugs(): string[] {
  return cruisePlanningPages.map((p) => p.slug);
}

export const mediterraneanLinks = [
  {
    title: "Mediterranean Cruise Planner",
    href: "https://mediterraneancruiseplanner.com",
    description: "Multi-port itinerary tools for Eastern Mediterranean and Greek Isles cruises.",
  },
  {
    title: "Athens Cruise Excursions",
    href: "https://athenscruiseexcursions.com",
    description: "Piraeus port — Acropolis, museum and Delphi planning from Greece's mainland gateway.",
  },
  {
    title: "Santorini Shore Excursions",
    href: "https://santorinishoreexcursion.com",
    description: "Caldera villages, Oia sunsets and tender logistics on Cyclades cruise days.",
  },
  {
    title: "Rhodes Shore Excursions",
    href: "https://rhodesshoreexcursion.com",
    description: "Medieval Old Town and Lindos — Hospitaller history that links to Kolossi.",
  },
];
`,
);

// Sample / placeholder ship calls at Limassol
w(
  "imported-schedules/limassol.json",
  JSON.stringify(
    [
      {
        date: "2026-05-12",
        ship: "Celestyal Journey",
        cruiseLine: "Celestyal",
        arrival: "07:00",
        departure: "17:00",
        timeInPort: "10h",
        terminal: "Limassol New Port",
        callType: "Day call",
        notes: "Sample schedule entry — confirm with cruise line",
      },
      {
        date: "2026-06-03",
        ship: "MSC Orchestra",
        cruiseLine: "MSC Cruises",
        arrival: "08:00",
        departure: "18:00",
        timeInPort: "10h",
        terminal: "Limassol New Port",
        callType: "Day call",
        notes: "Sample schedule entry — confirm with cruise line",
      },
      {
        date: "2026-06-18",
        ship: "Celebrity Infinity",
        cruiseLine: "Celebrity Cruises",
        arrival: "07:30",
        departure: "16:00",
        timeInPort: "8.5h",
        terminal: "Limassol New Port",
        callType: "Day call",
        notes: "Sample schedule entry — confirm with cruise line",
      },
      {
        date: "2026-07-09",
        ship: "Norwegian Escape",
        cruiseLine: "Norwegian Cruise Line",
        arrival: "06:00",
        departure: "16:00",
        timeInPort: "10h",
        terminal: "Limassol New Port",
        callType: "Day call",
        notes: "Sample schedule entry — confirm with cruise line",
      },
      {
        date: "2026-09-14",
        ship: "Viking Sea",
        cruiseLine: "Viking",
        arrival: "08:00",
        departure: "17:00",
        timeInPort: "9h",
        terminal: "Limassol New Port",
        callType: "Day call",
        notes: "Sample schedule entry — confirm with cruise line",
      },
    ],
    null,
    2,
  ) + "\n",
);

console.log("Limassol data generation complete.");
