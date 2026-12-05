import { useState } from 'react';
import Section from './Section.jsx';
import { profile, contactForm } from '../data/portfolio.js';

const EMPTY = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Please enter your name';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Please enter a valid email';
    if (form.message.trim().length < 10) errs.message = 'Message should be at least 10 characters';
    return errs;
  };

  // Falls back to the visitor's mail app if no Web3Forms key has been set yet.
  const openMailApp = () => {
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nRegards,\n${form.name}\n${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;

    if (!contactForm.accessKey) {
      openMailApp();
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: contactForm.accessKey,
          subject: `New message from ${form.name} via your portfolio`,
          from_name: 'Portfolio contact form',
          name: form.name,
          email: form.email,
          replyto: form.email,
          message: form.message,
          botcheck: e.target.botcheck.checked, // spam trap, real visitors never tick it
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setStatus('sent');
      setForm(EMPTY);
    } catch {
      setStatus('failed');
    }
  };

  return (
    <Section id="contact" eyebrow="05. Contact" title="Let's work together">
      <div className="contact-grid">
        <div>
          <p className="muted">
            Have a project in mind, a question, or just want to say hi? Give me a
            call or get in touch using the form, and I'll get back to you as soon
            as I can.
          </p>
          {profile.phone && (
            <div className="contact-email card">
              <span className="mono">{profile.phone}</span>
              <a
                href={`tel:${profile.phone.replace(/\s/g, '')}`}
                className="btn btn-ghost btn-sm"
              >
                Call
              </a>
            </div>
          )}
          <p className="muted small">📍 {profile.location}</p>
        </div>

        <form className="card contact-form" onSubmit={submit} noValidate>
          {[
            { name: 'name', label: 'Name', type: 'text' },
            { name: 'email', label: 'Email', type: 'email' },
          ].map((f) => (
            <label key={f.name}>
              {f.label}
              <input
                name={f.name}
                type={f.type}
                value={form[f.name]}
                onChange={update}
                aria-invalid={!!errors[f.name]}
              />
              {errors[f.name] && <small className="error">{errors[f.name]}</small>}
            </label>
          ))}
          <label>
            Message
            <textarea
              name="message"
              rows="5"
              value={form.message}
              onChange={update}
              aria-invalid={!!errors.message}
            />
            {errors.message && <small className="error">{errors.message}</small>}
          </label>

          {/* Hidden from people; bots that fill every field get filtered out. */}
          <input type="checkbox" name="botcheck" className="honeypot" tabIndex="-1" autoComplete="off" />

          <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending...' : 'Send message'}
          </button>

          {status === 'sent' && (
            <p className="form-status success" role="status">
              Thanks! Your message has been sent. I'll get back to you soon.
            </p>
          )}
          {status === 'failed' && (
            <p className="form-status error" role="alert">
              Sorry, the message couldn't be sent. Please try again
              {profile.phone ? `, or call me on ${profile.phone}` : ''}.
            </p>
          )}
        </form>
      </div>
    </Section>
  );
}
