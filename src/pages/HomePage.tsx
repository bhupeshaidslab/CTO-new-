import { Link } from 'react-router-dom'

const HomePage = () => {
  return (
    <div className="page">
      <section className="page-hero" aria-labelledby="hero-heading">
        <p className="eyebrow">Experience-led product studio</p>
        <h1 id="hero-heading">Designing journeys that feel effortless and memorable</h1>
        <p className="lead">
          Aurora partners with ambitious teams to orchestrate multi-platform experiences that are fast,
          inclusive, and emotionally resonant. From strategy and systems to motion and polish, we help
          digital products move people.
        </p>
        <div className="page-hero__actions">
          <Link className="button button--primary" to="/contact">
            Start a project
          </Link>
          <Link className="button button--ghost" to="/services">
            Explore services
          </Link>
        </div>
      </section>

      <section className="page-section" aria-labelledby="capabilities-heading">
        <div className="section-heading">
          <h2 id="capabilities-heading">Capabilities shaped by motion and accessibility</h2>
          <p>
            We believe every detail—from micro-interactions to global architecture—should work for everyone.
            Our team blends research, design, engineering, and content to craft cohesive, inclusive stories.
          </p>
        </div>
        <div className="feature-grid">
          <article className="feature-card">
            <h3>Product strategy</h3>
            <p>Discovery sprints, service blueprints, and product roadmaps that keep momentum focused.</p>
          </article>
          <article className="feature-card">
            <h3>Experience design</h3>
            <p>Design systems, prototyping, and visual storytelling with accessibility built in from day one.</p>
          </article>
          <article className="feature-card">
            <h3>Engineering</h3>
            <p>Modern web applications with resilient architecture, fluid motion, and sustainable performance.</p>
          </article>
          <article className="feature-card">
            <h3>Enablement</h3>
            <p>Team training, audits, and embedded support to help your practice scale with confidence.</p>
          </article>
        </div>
      </section>

      <section className="page-section" aria-labelledby="stories-heading">
        <div className="section-heading">
          <h2 id="stories-heading">Moments of impact</h2>
          <p>A few ways we have helped teams stay ahead of expectation.</p>
        </div>
        <div className="stories-grid">
          <article className="story-card">
            <p className="story-card__badge">Healthcare</p>
            <h3>Guiding patients through complex care journeys</h3>
            <p>
              Reimagined appointment scheduling and intake for a national network, reducing wait times by 38%
              while upholding WCAG AAA standards.
            </p>
          </article>
          <article className="story-card">
            <p className="story-card__badge">Commerce</p>
            <h3>Making a bold brand feel effortless online</h3>
            <p>
              Built a performant, animated storefront with progressive enhancement that increased conversion by
              22% on low-bandwidth devices.
            </p>
          </article>
          <article className="story-card">
            <p className="story-card__badge">Education</p>
            <h3>Elevating community-led learning</h3>
            <p>
              Delivered an adaptive learning platform with focus-aware navigation and accessible storytelling
              tools for global facilitators.
            </p>
          </article>
        </div>
      </section>
    </div>
  )
}

export default HomePage
