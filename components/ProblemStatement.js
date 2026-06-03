import { useRevealOnScroll } from '../hooks/useRevealOnScroll'

const CARDS = [
  {
    id: 'wildlife',
    emoji: '🐢',
    title: 'Wildlife ingestion & entanglement',
    points: [
      {
        label: 'Mistaken identity',
        text: 'Marine animals—especially sea turtles—often mistake popped or floating balloons for jellyfish.',
      },
      {
        label: 'Fatal blockages',
        text: 'Latex or mylar can block digestive tracts, leading to float syndrome or starvation.',
      },
    ],
  },
  {
    id: 'biodegrade',
    emoji: '🌱',
    title: 'Biodegradability',
    points: [
      {
        label: 'Chemical additives',
        text: 'Dyes, plasticizers, and preservatives leach into soil and water as balloons break down.',
      },
    ],
  },
  {
    id: 'microplastic',
    emoji: '🔬',
    title: 'Microplastic pollution',
    points: [
      {
        label: 'Fragmentation',
        text: "Balloons don't vanish—they shred into microplastics under UV and friction.",
      },
      {
        label: 'Food chain entry',
        text: 'Particles absorb toxins and move up the chain—eventually reaching us.',
      },
    ],
  },
  {
    id: 'starvation',
    emoji: '⚠️',
    title: 'Starvation in the wild',
    points: [
      {
        label: 'Lasting harm',
        text: 'Turtles and seabirds are especially at risk—they confuse balloon scraps with food more than hard plastic.',
      },
    ],
  },
]

const STATS = [
  { value: '2–12 hrs', label: 'average party use' },
  { value: '6 mo – 4 yr', label: 'to biodegrade' },
]

export default function ProblemStatement() {
  useRevealOnScroll('[data-problem-reveal]')

  return (
    <section id="problem" className="problem-section home-thq-problemstatement-elm">
      <div className="problem-bg-glow problem-bg-glow--a" aria-hidden="true" />
      <div className="problem-bg-glow problem-bg-glow--b" aria-hidden="true" />

      <div className="problem-inner">
        <header className="problem-header" data-problem-reveal>
          <span className="problem-eyebrow">why uplift exists</span>
          <h2 className="problem-title">THE PROBLEM STATEMENT</h2>
          <p className="problem-lead">
            Party balloons celebrate for hours—then linger in ecosystems for years.
          </p>
        </header>

        <div className="problem-grid">
          {CARDS.map((card, index) => (
            <article
              key={card.id}
              className="problem-card"
              data-problem-reveal
              style={{ '--reveal-delay': `${120 + index * 100}ms` }}
            >
              <span className="problem-card-emoji" aria-hidden="true">
                {card.emoji}
              </span>
              <h3 className="problem-card-title">{card.title}</h3>
              <ul className="problem-card-list">
                {card.points.map((point) => (
                  <li key={point.label}>
                    <strong>{point.label}</strong>
                    <span>{point.text}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}

          <article
            className="problem-card problem-card--stats"
            data-problem-reveal
            style={{ '--reveal-delay': '560ms' }}
          >
            <span className="problem-card-emoji" aria-hidden="true">
              ⏱️
            </span>
            <h3 className="problem-card-title">Contrast of use</h3>
            <p className="problem-stats-tagline">
              A few hours of fun vs. years in nature.
            </p>
            <div className="problem-stats-row">
              {STATS.map((stat) => (
                <div key={stat.label} className="problem-stat-pill">
                  <span className="problem-stat-value">{stat.value}</span>
                  <span className="problem-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
