import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';

export function ContactView({ data }) {
  const { contact, person } = data;
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <main className="subpage contact-page">
      <h1 className="subpage-title">{contact.heading}</h1>

      <div className="contact-layout">
        <div className="contact-info-col">
          <p className="contact-intro">{contact.intro}</p>
          <p className="contact-availability">
            <span className="availability-dot" aria-hidden="true" />
            {person.availability}
          </p>

          <button
            type="button"
            className="copy-email-btn"
            onClick={handleCopyEmail}
          >
            <span>{person.email}</span>
            {copied ? <Check size={15} /> : <Copy size={15} />}
          </button>

          <div className="contact-links-list">
            {contact.links.map((link) => {
              const isExternal = link.href.startsWith('http');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer' : undefined}
                  className="contact-link-row"
                >
                  <span className="contact-link-label">{link.label}</span>
                  <span className="contact-link-right">
                    <span className="contact-link-handle">{link.handle}</span>
                    <ArrowUpRight size={15} />
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        <form className="contact-form-card" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={(e) => {
                setSent(false);
                setForm({ ...form, name: e.target.value });
              }}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              type="email"
              placeholder="you@company.com"
              value={form.email}
              onChange={(e) => {
                setSent(false);
                setForm({ ...form, email: e.target.value });
              }}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="contact-message">Project brief</label>
            <textarea
              id="contact-message"
              rows={4}
              placeholder="Tell me about what you're building..."
              value={form.message}
              onChange={(e) => {
                setSent(false);
                setForm({ ...form, message: e.target.value });
              }}
              required
            />
          </div>

          <button type="submit" className="contact-submit-btn">
            {sent ? 'Message drafted — ready to send via email' : 'Send inquiry'}
            <ArrowUpRight size={15} />
          </button>
        </form>
      </div>
    </main>
  );
}
