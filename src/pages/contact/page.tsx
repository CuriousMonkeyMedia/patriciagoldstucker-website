import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../../components/feature/Navigation';
import Footer from '../../components/feature/Footer';
import { usePageMeta } from '../../hooks/usePageMeta';
import { submitNetlifyForm } from '../../lib/netlifyForm';
import { socialLinks } from '../../data/site';

const faqs = [
  {
    question: 'How can I request a book signing or speaking event?',
    answer: "I'd love to visit your bookstore, library, or event! Please send me details about your event, including date, location, and expected attendance through the contact form above.",
  },
  {
    question: 'Do you offer writing mentorship or manuscript reviews?',
    answer: "While I don't offer individual mentorship, I do conduct writing workshops throughout the year. Check my Events page for upcoming workshops and masterclasses.",
  },
];

const ContactPage = () => {
  usePageMeta('Contact Patricia Goldstucker | Author', 'Get in touch with author Patricia Goldstucker for book clubs, events, interviews and reader messages.', '/contact');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'' | 'success' | 'error'>('');

  useEffect(() => {
    // Prefill the subject when coming from an event "Register" button (/contact?subject=...)
    const subject = new URLSearchParams(window.location.search).get('subject');
    if (subject) setFormData((prev) => ({ ...prev, subject }));
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');
    const botField = (e.currentTarget.elements.namedItem('bot-field') as HTMLInputElement | null)?.value || '';

    try {
      await submitNetlifyForm('contact', {
        'bot-field': botField,
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      });
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-mist">
      <Navigation />

      <main>
        <section className="pb-12 pt-16 md:pb-16 md:pt-24">
          <div className="container-page">
            <h1 className="text-[clamp(3rem,7vw,4.5rem)] leading-[0.95]">Let's connect</h1>
            <p className="mt-6 max-w-measure text-lg">
              I'd love to hear from you. Whether you have questions about my books,
              want to discuss a potential collaboration, or simply wish to share your thoughts,
              please don't hesitate to reach out.
            </p>
          </div>
        </section>

        <section className="pb-20 md:pb-28">
          <div className="container-page grid gap-14 lg:grid-cols-[7fr_5fr] lg:gap-20">
            {/* Form */}
            <div>
              <h2 className="text-[2.25rem]">Send a message</h2>

              <form id="contact_form" name="contact" onSubmit={handleSubmit} className="mt-8 space-y-6">
                <p hidden>
                  <label>
                    Leave this empty: <input name="bot-field" />
                  </label>
                </p>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium">
                      Full name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      autoComplete="name"
                      className="field"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium">
                      Email address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      autoComplete="email"
                      className="field"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="mb-2 block text-sm font-medium">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="field"
                    placeholder="What would you like to discuss?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    maxLength={500}
                    aria-describedby="message-count"
                    className="field resize-y"
                    placeholder="Share your thoughts, questions, or ideas..."
                  ></textarea>
                  <p id="message-count" className="mt-1 text-right text-sm text-brown/70">
                    {formData.message.length}/500 characters
                  </p>
                </div>

                <button type="submit" disabled={isSubmitting} className="btn-gilt w-full disabled:opacity-70 sm:w-auto">
                  {isSubmitting ? 'Sending...' : 'Send message'}
                </button>

                <div aria-live="polite">
                  {submitStatus === 'success' && (
                    <p className="border-l-2 border-brown/30 pl-4 text-brown/70">
                      Thank you! Your message has been sent successfully.
                    </p>
                  )}
                  {submitStatus === 'error' && (
                    <p className="border-l-2 border-[#9B2C1F] pl-4 text-[#9B2C1F]">
                      Sorry, there was an error sending your message. Please try again.
                    </p>
                  )}
                </div>
              </form>
            </div>

            {/* Other ways to connect */}
            <div className="space-y-12">
              <div>
                <h2 className="text-[2.25rem]">Other ways to connect</h2>
                <h3 className="mt-6 font-sans text-base font-semibold">Email</h3>
                <p className="mt-1">
                  <a href="mailto:contact@patriciagoldstucker.com" className="text-link break-all">
                    contact@patriciagoldstucker.com
                  </a>
                </p>
                <p className="mt-1 text-sm text-brown/70">I typically respond within 24-48 hours</p>
              </div>

              {socialLinks.length > 0 && (
                <div className="border-t border-brown/10 pt-8">
                  <h3 className="text-2xl">Follow my journey</h3>
                  <ul className="mt-4 space-y-2">
                    {socialLinks.map((link) => (
                      <li key={link.name}>
                        <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-link">
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="border-t border-brown/10 pt-8">
                <h3 className="text-2xl">Newsletter</h3>
                <p className="mt-3">
                  Stay updated with my latest releases, writing insights, and upcoming events.
                  Join a community of fellow book lovers.
                </p>
                <Link to="/#newsletter" className="btn-outline-dark mt-6">
                  Subscribe to newsletter
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-paper py-20 md:py-28">
          <div className="container-page">
            <h2 className="text-[2.5rem]">Frequently asked questions</h2>
            <div className="mt-10 max-w-3xl border-b border-brown/10">
              {faqs.map((faq) => (
                <details key={faq.question} className="group border-t border-brown/10" open>
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <span className="mt-1 font-display text-2xl leading-none text-wine transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="max-w-measure pb-6 text-ink/85">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Schema.org JSON-LD */}
      <script type="application/ld+json">{JSON.stringify([{
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "name": "Contact Patricia Goldstucker",
        "description": "Get in touch with Patricia Goldstucker for book clubs, interviews, and inquiries.",
        "url": `${import.meta.env.VITE_SITE_URL || "https://patriciagoldstucker.com"}/contact`,
        "mainEntity": {
          "@type": "Person",
          "name": "Patricia Goldstucker",
          "email": "contact@patriciagoldstucker.com"
        }
      },{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map((f) => ({
          "@type": "Question",
          "name": f.question,
          "acceptedAnswer": { "@type": "Answer", "text": f.answer }
        }))
      }])}</script>

      <Footer />
    </div>
  );
};

export default ContactPage;
