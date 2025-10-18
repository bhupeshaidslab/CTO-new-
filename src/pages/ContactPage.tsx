const ContactPage = () => {
  return (
    <div className="page" aria-labelledby="contact-heading">
      <header className="page-header">
        <h1 id="contact-heading">Let’s build something meaningful together</h1>
        <p>
          Tell us about your idea, timeline, and the outcomes you are aiming for. We will reply within two
          business days.
        </p>
      </header>

      <section className="page-section" aria-labelledby="form-heading">
        <h2 id="form-heading">Start a conversation</h2>
        <form className="contact-form" aria-describedby="form-description">
          <p id="form-description">All fields are required unless marked optional.</p>
          <div className="form-field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" autoComplete="name" required />
          </div>
          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" required />
          </div>
          <div className="form-field">
            <label htmlFor="company">Company</label>
            <input id="company" name="company" autoComplete="organization" />
          </div>
          <div className="form-field">
            <label htmlFor="timeline">Desired timeline</label>
            <select id="timeline" name="timeline" defaultValue="" required>
              <option value="" disabled>
                Select a timeline
              </option>
              <option value="early">Within the next month</option>
              <option value="soon">One to three months</option>
              <option value="later">More than three months</option>
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="message">Project details</label>
            <textarea id="message" name="message" rows={5} required />
          </div>
          <button className="button button--primary" type="submit">
            Send message
          </button>
        </form>
      </section>

      <section className="page-section" aria-labelledby="contact-info-heading">
        <h2 id="contact-info-heading">Prefer to reach us directly?</h2>
        <ul className="contact-list">
          <li>
            <span className="contact-list__label">Email</span>
            <a href="mailto:hello@aurorastudio.com">hello@aurorastudio.com</a>
          </li>
          <li>
            <span className="contact-list__label">Phone</span>
            <a href="tel:+11234567890">+1 (123) 456-7890</a>
          </li>
        </ul>
      </section>
    </div>
  )
}

export default ContactPage
