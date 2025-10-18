const CulturePage = () => {
  return (
    <div className="page" aria-labelledby="culture-heading">
      <header className="page-header">
        <h1 id="culture-heading">Culture that celebrates craft and care</h1>
        <p>
          The teams we partner with value curiosity, iteration, and community. Aurora is built around those
          same beliefs—creating space for thoughtful work and inclusive collaboration.
        </p>
      </header>

      <section className="page-section" aria-labelledby="values-heading">
        <h2 id="values-heading">Values that guide us</h2>
        <ul className="values-list">
          <li>
            <h3>Craft visible and invisible moments</h3>
            <p>
              We give as much care to structure, accessibility, and tooling as we do to motion and storytelling.
            </p>
          </li>
          <li>
            <h3>Share knowledge generously</h3>
            <p>
              Documentation, paired sessions, and open conversation ensure progress is sustainable for every
              team member.
            </p>
          </li>
          <li>
            <h3>Build for long-term trust</h3>
            <p>
              Clear communication, inclusive rituals, and measurable outcomes keep our partnerships strong.
            </p>
          </li>
        </ul>
      </section>

      <section className="page-section" aria-labelledby="rituals-heading">
        <h2 id="rituals-heading">Rituals that keep us grounded</h2>
        <ul className="rituals-list">
          <li>
            <span className="rituals-list__label">Studio critiques</span>
            <p>Weekly share-outs with multi-disciplinary feedback to refine journeys and accessibility.</p>
          </li>
          <li>
            <span className="rituals-list__label">Accessibility labs</span>
            <p>Hands-on audits with assistive technologies so every release remains usable for everyone.</p>
          </li>
          <li>
            <span className="rituals-list__label">Community hours</span>
            <p>Monthly volunteer sessions supporting open-source and local organisations.</p>
          </li>
        </ul>
      </section>
    </div>
  )
}

export default CulturePage
