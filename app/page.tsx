import Filigree from '@/components/Filigree'
import {
  CompassIcon,
  MoonSvg,
  SunFaceSvg,
  CloudsSvg,
  PortraitSvg,
  SunIcon,
  BookIcon,
  HourglassIcon,
  ChaliceIcon,
  QuillIcon,
  PalmIcon,
  MothSvg,
} from '@/components/Icons'

const cards = [
  {
    theme: 'cream',
    icon: <SunIcon />,
    title: 'Instagram',
    sub: 'Daily ink, drawings & rituals',
    href: '#',
  },
  {
    theme: 'crimson',
    icon: <BookIcon />,
    title: 'Portfolio',
    sub: 'Explore my work & client stories',
    href: '#',
  },
  {
    theme: 'cream',
    icon: <HourglassIcon />,
    title: 'Booking',
    sub: 'Choose your experience',
    href: '#',
  },
  {
    theme: 'obsidian',
    icon: <ChaliceIcon />,
    title: 'Store',
    sub: 'Prints, flash, & curated items',
    href: '#',
  },
  {
    theme: 'cream',
    icon: <QuillIcon />,
    title: 'Newsletter',
    sub: 'Letters, lore & studio updates',
    href: '#',
  },
  {
    theme: 'crimson',
    icon: <PalmIcon />,
    title: 'Contact',
    sub: "Let's create something meaningful",
    href: '#',
  },
]

export default function Home() {
  return (
    <div className="phone-frame">
      <div className="outer-border">
        <Filigree />

        {/* HEADER */}
        <header className="header">
          <button className="compass-btn" aria-label="Compass">
            <CompassIcon />
          </button>
          <div className="site-name">
            <h1>
              <span className="stars-deco">✦</span>
              GRIMOIRES
              <span className="stars-deco">✦</span>
            </h1>
            <p className="tagline">· Your World, Curated ·</p>
          </div>
          <button className="menu-btn" aria-label="Menu">
            <span />
          </button>
        </header>

        {/* HERO */}
        <section className="hero">
          <div className="hero-sky">
            <div className="hero-sky-bg" />

            <div className="moon-svg">
              <MoonSvg />
            </div>
            <div className="sun-svg">
              <SunFaceSvg />
            </div>

            <CloudsSvg />

            {/* PORTRAIT */}
            <div className="portrait-wrap">
              <div className="portrait-circle">
                <div className="portrait-inner">
                  <div className="portrait-figure">
                    <PortraitSvg />
                  </div>
                </div>
                <div className="monogram">
                  <span>LM</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* NAME BLOCK */}
        <div className="name-block">
          <h2>Luna Marrow</h2>
          <p className="roles">
            Tattoo Artist <span>•</span> Illustrator <span>•</span> Storyteller
          </p>
          <p className="bio">
            I create timeless tattoos and illustrations
            <br />
            inspired by symbolism, mythology
            <br />
            and the unseen.
          </p>
          <div className="divider-orn">✦</div>
        </div>

        {/* CTA BUTTONS */}
        <div className="cta-row">
          <button className="btn btn-book">✦ Book a Session</button>
          <button className="btn btn-portfolio">View Portfolio</button>
          <button className="btn btn-contact">Contact Me ✉</button>
        </div>

        {/* CARDS */}
        <div className="cards">
          {cards.map((card) => (
            <a key={card.title} href={card.href} className={`card ${card.theme}`}>
              <div className="card-corner-tl" />
              <div className="card-icon">{card.icon}</div>
              <div className="card-text">
                <div className="card-title">{card.title}</div>
                <div className="card-sub">{card.sub}</div>
              </div>
              <div className="card-arrow">→</div>
              <div className="card-corner-br" />
            </a>
          ))}
        </div>

        {/* FOOTER */}
        <footer className="footer">
          <p className="footer-label">Memento Magia</p>
          <div className="footer-moth">
            <MothSvg />
          </div>
        </footer>
      </div>
    </div>
  )
}
