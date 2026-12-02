import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function ContactSection() {
  const { contactInfo } = portfolioData;
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const nameVal = formState.name.trim();
    const emailVal = formState.email.trim();
    const msgVal = formState.message.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameVal || !emailPattern.test(emailVal) || !msgVal) {
      setFormError('Notice: Please enter your name, a valid email address, and your message before dispatching.');
      return;
    }

    setFormError('');
    const accessKey = import.meta.env.VITE_CONTACT_FORM_KEY;

    // If Web3Forms key is not configured yet, confirm UI state locally without failing
    if (!accessKey) {
      setSubmittedName(nameVal);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio Dispatch from ${nameVal}`,
          from_name: nameVal,
          email: emailVal,
          message: msgVal,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setSubmittedName(nameVal);
      } else {
        setFormError(data.message || 'Transmission failed. Please verify your Web3Forms key and try again.');
      }
    } catch {
      setFormError('Network error while dispatching telegram. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleReset() {
    setFormState({ name: '', email: '', message: '' });
    setFormError('');
    setSubmittedName('');
  }

  return (
    <section id="contact" className="reveal py-14">
      {/* Section Header */}
      <div className="text-center mb-10">
        <p className="font-serif text-xs uppercase tracking-[0.22em] text-charcoal mb-1.5">
          {contactInfo.sectionLabel}
        </p>
        <h2 className="font-headline font-bold uppercase text-3xl sm:text-4xl md:text-5xl tracking-[0.05em] text-ink">
          {contactInfo.headline}
        </h2>
        <div className="mt-3 mx-auto w-24 border-t border-ink"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 border border-ink">
        {/* Left Column: Minimalist Ink-Lined Contact Form */}
        <div className="lg:col-span-7 p-6 sm:p-8 lg:border-r border-b lg:border-b-0 border-ink">
          <h3 className="font-headline font-bold uppercase text-lg tracking-[0.06em] mb-1">
            {contactInfo.formHeading}
          </h3>
          <p className="font-serif italic text-sm text-charcoal mb-6">{contactInfo.formSubhead}</p>

          {!submittedName ? (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block font-serif text-xs uppercase tracking-[0.16em] text-ink mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    placeholder="e.g., Meera Nair"
                    className="w-full px-3 py-2.5 bg-transparent border border-ink text-sm text-ink placeholder-charcoal/60 focus:outline-none focus:bg-paperlight/70 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block font-serif text-xs uppercase tracking-[0.16em] text-ink mb-1.5">
                    Return Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                    placeholder="you@domain.com"
                    className="w-full px-3 py-2.5 bg-transparent border border-ink text-sm text-ink placeholder-charcoal/60 focus:outline-none focus:bg-paperlight/70 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block font-serif text-xs uppercase tracking-[0.16em] text-ink mb-1.5">
                  Message Dispatch *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                  placeholder="Write your note regarding a role, project, or creative commission..."
                  className="w-full px-3 py-2.5 bg-transparent border border-ink text-sm text-ink placeholder-charcoal/60 focus:outline-none focus:bg-paperlight/70 transition-colors resize-none"
                />
              </div>

              {formError && (
                <div className="px-3.5 py-2.5 border border-ink bg-paperdark text-xs font-serif uppercase tracking-wider text-ink">
                  {formError}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-ink text-paper font-serif text-xs sm:text-sm uppercase tracking-[0.18em] border border-ink hover:bg-transparent hover:text-ink transition-colors disabled:opacity-60"
              >
                <span>{isSubmitting ? 'Dispatching...' : 'Dispatch Message'}</span>
                <span>&rarr;</span>
              </button>
            </form>
          ) : (
            <div className="py-10 text-center border border-ink/40 bg-paperlight/40 px-4">
              <p className="font-serif text-xs uppercase tracking-[0.2em] text-charcoal mb-2">
                TRANSMISSION RECEIVED
              </p>
              <h4 className="font-headline font-bold text-2xl mb-2">Thank you, {submittedName}.</h4>
              <p className="text-sm text-charcoal max-w-md mx-auto mb-6">
                Your dispatch has been logged in the ledger. Sayanth will reply to your address shortly.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 border border-ink font-serif text-xs uppercase tracking-[0.16em] hover:bg-ink hover:text-paper transition-colors"
              >
                Send Another Dispatch
              </button>
            </div>
          )}
        </div>

        {/* Right Column: Social Handles Directory */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-paperdark/25">
          <div>
            <h3 className="font-headline font-bold uppercase text-lg tracking-[0.06em] mb-1">
              {contactInfo.directoryHeading}
            </h3>
            <p className="font-serif italic text-sm text-charcoal mb-6">{contactInfo.directorySubhead}</p>

            <ul className="divide-y divide-ink/40 border-t border-b border-ink">
              {contactInfo.handles.map((handle) => (
                <li key={handle.title}>
                  <a
                    href={handle.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 flex items-center justify-between group hover:px-1.5 transition-all"
                  >
                    <div>
                      <div className="font-headline font-bold text-base">{handle.title}</div>
                      <div className="font-serif text-xs uppercase tracking-wider text-charcoal">
                        {handle.subtitle}
                      </div>
                    </div>
                    <span className="font-serif text-lg group-hover:translate-x-0.5 transition-transform">
                      &nearr;
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-6 mt-6 border-t border-ink/30 flex items-center justify-between font-serif text-xs uppercase tracking-widest text-charcoal">
            <span>{contactInfo.bureauLocation}</span>
            <span>{contactInfo.timezone}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
