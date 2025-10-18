import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { ContactForm } from "@/components/contact/contact-form";
import { CONTACT_BUDGET_OPTIONS, CONTACT_TOPIC_OPTIONS } from "@/lib/contact-schema";

const ContactMap = dynamic(() => import("@/components/contact/contact-map").then((mod) => mod.ContactMap), {
  ssr: false,
  loading: () => (
    <div className="contact-map contact-map--loading" aria-hidden="true">
      <div className="contact-map__placeholder" role="status" aria-live="polite">
        <p>Loading map…</p>
      </div>
    </div>
  )
});

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project conversation with Aurora Labs and find our studio details, office hours, and map."
};

const CONTACT_CHANNELS: Array<{ label: string; value: string; href: string }> = [
  { label: "New projects", value: "hello@aurora.studio", href: "mailto:hello@aurora.studio" },
  { label: "Press & speaking", value: "press@aurora.studio", href: "mailto:press@aurora.studio" },
  { label: "Phone", value: "+1 (415) 555-0199", href: "tel:+14155550199" }
];

const RESPONSE_NOTES: Array<{ title: string; description: string }> = [
  {
    title: "Typical response time",
    description: "We reply within two business days with next steps and a suggested workshop agenda."
  },
  {
    title: "Project start horizon",
    description: "We usually begin new engagements 3–4 weeks after alignment to protect quality."
  },
  {
    title: "Global collaboration",
    description: "Distributed partners are welcome — we run remote sprints across North America and Europe."
  }
];

export default function ContactPage() {
  return (
    <div className="contact-page">
      <header className="page-header">
        <span>Contact</span>
        <h1>Let’s build what’s next.</h1>
        <p>
          Share a little about your product ambitions, and our team will follow up with a collaborative plan, sample
          roadmap, and tailored credentials. Prefer email? Drop us a note at <a href="mailto:hello@aurora.studio">hello@aurora.studio</a>.
        </p>
      </header>

      <div className="contact-page__grid">
        <section className="contact-info" aria-labelledby="contact-info-heading">
          <div className="contact-card">
            <h2 id="contact-info-heading">Our studio</h2>
            <address className="contact-card__address">
              <span>1 Market Street</span>
              <span>Suite 200</span>
              <span>San Francisco, CA 94105</span>
            </address>
            <p className="contact-card__hours">Open Monday – Friday, 9am to 6pm Pacific Time.</p>
          </div>

          <div className="contact-card contact-card--channels">
            <h3>Talk with a person</h3>
            <dl className="contact-card__list">
              {CONTACT_CHANNELS.map((channel) => (
                <div key={channel.label} className="contact-card__item">
                  <dt>{channel.label}</dt>
                  <dd>
                    <a href={channel.href}>{channel.value}</a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="contact-card contact-card--notes">
            <h3>What to expect</h3>
            <ul>
              {RESPONSE_NOTES.map((note) => (
                <li key={note.title}>
                  <strong>{note.title}</strong>
                  <p>{note.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ContactForm topics={CONTACT_TOPIC_OPTIONS} budgets={CONTACT_BUDGET_OPTIONS} />
      </div>

      <section className="contact-page__map" aria-labelledby="contact-map-heading">
        <div className="contact-page__map-copy">
          <h2 id="contact-map-heading">Visit Aurora Labs</h2>
          <p>
            Our waterfront studio overlooks the Ferry Building. When you arrive, check in with reception and we will
            guide you upstairs for workshops, prototypes, and good coffee.
          </p>
        </div>
        <ContactMap />
      </section>
    </div>
  );
}
