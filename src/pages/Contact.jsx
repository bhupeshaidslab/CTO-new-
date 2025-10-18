import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <section>
        <h1>Contact</h1>
        <p role="status">Thank you, {form.name}! We have received your message.</p>
      </section>
    );
  }

  return (
    <section>
      <h1>Contact</h1>
      <form onSubmit={onSubmit} aria-label="Contact form">
        <div className="form-row">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" value={form.name} onChange={onChange} placeholder="Your name" required />
        </div>
        <div className="form-row">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={onChange} placeholder="you@example.com" required />
        </div>
        <div className="form-row">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" value={form.message} onChange={onChange} placeholder="How can we help?" required />
        </div>
        <button type="submit">Send</button>
      </form>
    </section>
  );
}
