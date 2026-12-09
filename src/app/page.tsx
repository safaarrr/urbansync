import Image from "next/image";
import ContactForm from "./ContactForm";
import MobileNav from "./MobileNav";
import ServicesGrid from "./ServicesGrid";
import ScrollRevealObserver from "./ScrollRevealObserver";
import PageTransition from "./PageTransition";
import FloatingContact from "./FloatingContact";

const navItems = [
  ["Studio", "#studio"],
  ["Services", "#services"],
  ["Why Urban Sync", "#why-us"],
  ["Contact", "#contact"]
];

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a className="brand-lockup" href="#top" aria-label="Urban Sync — home">
      <Image
        src="/brand/Interlocking Gradient Swooshes Logo.png"
        alt=""
        width={1536}
        height={1024}
        sizes="52px"
        className="brand-symbol"
      />
      <span>URBAN SYNC</span>
    </a>
  );
}

export default function Home() {
  return (
    <main id="top">
            <ScrollRevealObserver />
      <PageTransition />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="top-shell">
        <header className="site-header page-wrap">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map(([label, href]) => (
              <a href={href} key={href}>{label}</a>
            ))}
            <a className="desktop-social-link" href="https://www.instagram.com/urban.sync_/" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
          </nav>
          <a className="header-cta" href="#contact">Start a project <span aria-hidden="true">↗</span></a>
          <MobileNav />
        </header>

        <section className="hero page-wrap" id="main-content" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line"></span> Independent creative studio</p>
            <h1 id="hero-title">Make ideas<br />move <em>people.</em></h1>
            <p className="hero-intro">
              We bring thoughtful design and digital craft together to help ambitious businesses find their next chapter.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#contact">Start a conversation <span aria-hidden="true">↗</span></a>
              <a className="text-link" href="#services">Explore what we do <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-footnote"><span className="status-dot"></span> Thoughtfully made. Made to matter.</div>
          </div>

          <div className="hero-art" aria-label="Urban Sync animated brand identity">
            <div className="hero-brand-stage">
              <span className="hero-brand-orbit hero-brand-orbit-one" aria-hidden="true"></span>
              <span className="hero-brand-orbit hero-brand-orbit-two" aria-hidden="true"></span>
              <div className="hero-symbol-stage">
                <Image
                  src="/brand/Interlocking Gradient Swooshes Logo.png"
                  alt="Urban Sync's approved interlocking gradient symbol"
                  width={1536}
                  height={1024}
                  priority
                  sizes="(max-width: 760px) 78vw, min(38vw, 430px)"
                  className="hero-mark"
                />
              </div>
              <div className="hero-wordmark"><span>URBAN SYNC</span></div>
              <p className="hero-brand-caption">Create · Design · Grow</p>
              <span className="hero-brand-index">INDEPENDENT CREATIVE STUDIO</span>
            </div>
          </div>
        </section>

        <div className="service-ribbon" aria-label="Studio capabilities">
          <div className="page-wrap ribbon-inner">
            <span>Brand</span><b className="ribbon-diamond" aria-hidden="true">◇</b><span>Digital</span><b className="ribbon-diamond" aria-hidden="true">◇</b><span>Web</span><b className="ribbon-diamond" aria-hidden="true">◇</b><span>Stories</span><b className="ribbon-diamond" aria-hidden="true">◇</b><span>Growth</span>
          </div>
        </div>
      </div>

      <section className="intro-section page-wrap" id="studio" data-reveal>
        <div className="section-kicker">
          <span className="section-index">01 / THE STUDIO</span>
          <span className="eyebrow-line"></span>
        </div>
        <div className="intro-grid">
          <p className="editorial-note">Good work<br />starts with<br /><em>good thinking.</em></p>
          <div className="intro-main">
            <h2>We connect the dots between <em>what you imagine</em> and what the world experiences.</h2>
            <p>
              Urban Sync is an independent creative studio working across digital experiences, visual identity and content. We believe the strongest work happens when every detail feels connected — from the first idea to the final interaction.
            </p>
            <a className="underlined-link" href="#contact">A little more about your idea <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <section className="manifesto" data-reveal>
        <div className="page-wrap manifesto-inner">
          <p className="section-index">02 / OUR POINT OF VIEW</p>
          <h2>Clarity in strategy.<br /><em>Character</em> in design.<br />Care in every detail.</h2>
          <div className="manifesto-bottom">
            <p>Not more noise. More meaning.<br />Not just made. Made with intention.</p>
            <span className="manifesto-mark" aria-hidden="true">◇</span>
          </div>
        </div>
      </section>

      <section className="services-section page-wrap" id="services" data-reveal>
        <div className="section-heading">
          <div>
            <p className="section-index">03 / WHAT WE DO</p>
            <h2>Different skills.<br /><em>One direction.</em></h2>
          </div>
          <p className="section-description">The right mix of creative and digital services, shaped around the work your business needs.</p>
        </div>
        <ServicesGrid />
      </section>

      <section className="why-us-section" id="why-us" data-reveal>
        <div className="page-wrap">
          <div className="section-heading why-us-heading">
            <div>
              <p className="section-index">04 / WHY URBAN SYNC</p>
              <h2>Good work starts<br />with <em>the right fit.</em></h2>
            </div>
            <p className="section-description">A thoughtful creative partner for businesses that want their digital presence to feel clear, distinctive and connected.</p>
          </div>
          <div className="why-us-grid">
            <article className="why-us-card">
              <span className="why-us-number">01</span>
              <span className="why-us-symbol" aria-hidden="true">◇</span>
              <h3>Thoughtful by design</h3>
              <p>We give every decision a purpose, bringing clarity and character to the details people notice.</p>
            </article>
            <article className="why-us-card">
              <span className="why-us-number">02</span>
              <span className="why-us-symbol" aria-hidden="true">↗</span>
              <h3>Shaped around you</h3>
              <p>We start with your goals, your audience and what makes your business different.</p>
            </article>
            <article className="why-us-card">
              <span className="why-us-number">03</span>
              <span className="why-us-symbol" aria-hidden="true">⌘</span>
              <h3>Creative meets digital</h3>
              <p>Brand identity, websites and content work better when they feel part of the same story.</p>
            </article>
            <article className="why-us-card">
              <span className="why-us-number">04</span>
              <span className="why-us-symbol" aria-hidden="true">＋</span>
              <h3>Clear at every step</h3>
              <p>Open communication and considered feedback keep the process focused from first idea to final handover.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="approach-section page-wrap" data-reveal>
        <div className="section-heading">
          <div>
            <p className="section-index">05 / HOW WE WORK</p>
            <h2>From first thought<br />to <em>finished form.</em></h2>
          </div>
          <p className="section-description">A simple, considered process that keeps the work moving and the important things in focus.</p>
        </div>
        <div className="approach-grid">
          <article><span>01</span><h3>Listen</h3><p>Understand your goals, your audience and the real problem worth solving.</p></article>
          <article><span>02</span><h3>Shape</h3><p>Find the direction, agree on the essentials and bring the idea into focus.</p></article>
          <article><span>03</span><h3>Make</h3><p>Build, refine and bring everything together with care in the details.</p></article>
        </div>
      </section>

      <section className="contact-section" id="contact" data-reveal>
        <div className="page-wrap contact-inner">
          <div className="contact-copy">
            <p className="section-index">06 / YOUR NEXT CHAPTER</p>
            <h2>Let's make<br />something <em>matter.</em></h2>
            <p>Bring us a starting point, a big question or a half-formed idea. We'll help you give it shape.</p>
            <div className="contact-aside"><span className="contact-star" aria-hidden="true">◇</span><span>Tell us what you're imagining.<br />We'll take it from there.</span></div>
          </div>
          <div className="contact-form-wrap">
            <p className="form-heading">Start with a hello.</p>
            <ContactForm />
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="page-wrap footer-top">
          <div><Brand footer /><p className="footer-tagline">Create · Design · Grow</p></div>
          <div className="footer-socials">
            <a href="https://www.instagram.com/urban.sync_/" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
            <a href="https://wa.me/918075641889?text=Hi%20Urban%20Sync%2C%20I%27d%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
            <a className="back-top" href="#top">Back to the top ↑</a>
          </div>
        </div>
        <div className="page-wrap footer-bottom">
          <span>© {new Date().getFullYear()} Urban Sync. All rights reserved.</span>
          <span>Independent creative studio · India</span>
        </div>
      </footer>
      <FloatingContact />
    </main>
  );
}
