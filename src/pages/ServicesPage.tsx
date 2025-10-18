const ServicesPage = () => {
  return (
    <div className="page" aria-labelledby="services-heading">
      <header className="page-header">
        <h1 id="services-heading">Services tailored to modern product teams</h1>
        <p>
          We embed with your organisation to build resilient, inclusive experiences. Our approach mixes
          research, design, and engineering to unlock value at every stage of product maturity.
        </p>
      </header>

      <section className="page-section" aria-labelledby="engagement-heading">
        <h2 id="engagement-heading">How we engage</h2>
        <dl className="description-list">
          <div>
            <dt>Discovery partnerships</dt>
            <dd>Foundational research, prototyping, and decision frameworks delivered in focused sprints.</dd>
          </div>
          <div>
            <dt>Product transformation</dt>
            <dd>
              Cross-functional experiences that scale, including design systems, accessibility remediation, and
              engineering enablement.
            </dd>
          </div>
          <div>
            <dt>Launch programmes</dt>
            <dd>
              Dedicated teams to orchestrate product launches with careful quality assurance and motion-rich
              storytelling.
            </dd>
          </div>
        </dl>
      </section>

      <section className="page-section" aria-labelledby="principles-heading">
        <h2 id="principles-heading">Principles we lead with</h2>
        <ul className="principles-list">
          <li>
            <h3>Inclusive by default</h3>
            <p>
              Accessibility is a baseline. From semantic structure to focus management, we build parity between
              motion and usability.
            </p>
          </li>
          <li>
            <h3>Motion with intention</h3>
            <p>
              We choreograph delightful transitions responsibly—respecting user preferences while reinforcing
              clarity and hierarchy.
            </p>
          </li>
          <li>
            <h3>Performance-aware</h3>
            <p>
              Our engineering practices keep experiences fast across devices, with observability and resilience
              built into every layer.
            </p>
          </li>
        </ul>
      </section>
    </div>
  )
}

export default ServicesPage
