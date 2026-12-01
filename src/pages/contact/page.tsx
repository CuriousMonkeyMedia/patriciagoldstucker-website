import { useState, useEffect } from 'react';
import Navigation from '../../components/feature/Navigation';
import Footer from '../../components/feature/Footer';
import { submitNetlifyForm } from '../../lib/netlifyForm';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    // Prefill the subject when coming from an event "Register" button (/contact?subject=...)
    const subject = new URLSearchParams(window.location.search).get('subject');
    if (subject) setFormData(prev => ({ ...prev, subject }));
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');
    
    try {
      await submitNetlifyForm('contact', {
        'bot-field': (e.target.elements['bot-field']?.value) || '',
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      });
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F1E8] via-[#E8DCC8] to-[#F0E6D6] corner-vines side-vines">
      {/* Side Vine Elements */}
      <div className="vine-left-top"></div>
      <div className="vine-left-middle"></div>
      <div className="vine-left-bottom"></div>
      <div className="vine-right-top"></div>
      <div className="vine-right-middle"></div>
      <div className="vine-right-bottom"></div>
      
      <Navigation />
      
      {/* Artistic Side Pillar */}
      <div className="fixed left-0 top-0 h-full w-16 artistic-pillar z-10">
        <div className="pillar-ornament" style={{ top: '10%' }}></div>
        <div className="pillar-ornament" style={{ top: '30%', animationDelay: '1s' }}></div>
        <div className="pillar-ornament" style={{ top: '50%', animationDelay: '2s' }}></div>
        <div className="pillar-ornament" style={{ top: '70%', animationDelay: '1.5s' }}></div>
        <div className="pillar-ornament" style={{ top: '90%', animationDelay: '0.5s' }}></div>
      </div>

      {/* Book spine decoration */}
      <div className="fixed left-0 top-0 bottom-0 w-12 book-spine z-10"></div>
      
      <main className="relative z-20 ml-12">
        {/* Hero Section */}
        <section className="py-20 px-6 lg:px-8">
          <div className="max-w-6xl mx-auto text-center">
            <div className={`space-y-8 ${isVisible ? 'animate-ink-flow' : 'opacity-0'}`}>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 relative inline-block" style={{ fontFamily: '"Playfair Display", serif' }}>
                <span className="relative z-10 bg-gradient-to-r from-amber-900 via-amber-700 to-amber-900 bg-clip-text text-transparent drop-shadow-lg">
                  Let's Connect
                </span>
              </h1>
              <div className="w-32 h-1 bg-amber-600 mx-auto rounded-full mb-8"></div>
              <p className="text-xl text-amber-800 leading-relaxed max-w-3xl mx-auto" style={{ fontFamily: '"Lora", serif' }}>
                I'd love to hear from you. Whether you have questions about my books, 
                want to discuss a potential collaboration, or simply wish to share your thoughts, 
                please don't hesitate to reach out.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-20 px-6 lg:px-8 bg-white/40">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Contact Form */}
              <div className={`${isVisible ? 'animate-book-open' : 'opacity-0'}`}>
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <div className="mb-8">
                    <h2 className="text-3xl font-bold text-amber-900 mb-4" style={{ fontFamily: '"Playfair Display", serif' }}>
                      Send a Message
                    </h2>
                    <div className="w-16 h-1 bg-amber-600 rounded-full"></div>
                  </div>

                  <form id="contact_form" name="contact" onSubmit={handleSubmit} className="space-y-6">
                    <p hidden><label>Leave this empty: <input name="bot-field" /></label></p>
                    <div className="input-group">
                      <label htmlFor="name" className="animated-label block text-sm font-medium text-amber-800 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="animated-input w-full px-4 py-3 border border-amber-300 rounded-lg focus:outline-none text-amber-900 bg-amber-50"
                        placeholder="Your full name"
                      />
                    </div>

                    <div className="input-group">
                      <label htmlFor="email" className="animated-label block text-sm font-medium text-amber-800 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="animated-input w-full px-4 py-3 border border-amber-300 rounded-lg focus:outline-none text-amber-900 bg-amber-50"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div className="input-group">
                      <label htmlFor="subject" className="animated-label block text-sm font-medium text-amber-800 mb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="animated-input w-full px-4 py-3 border border-amber-300 rounded-lg focus:outline-none text-amber-900 bg-amber-50"
                        placeholder="What would you like to discuss?"
                      />
                    </div>

                    <div className="input-group">
                      <label htmlFor="message" className="animated-label block text-sm font-medium text-amber-800 mb-2">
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
                        className="animated-textarea w-full px-4 py-3 border border-amber-300 rounded-lg focus:outline-none text-amber-900 bg-amber-50 resize-none"
                        placeholder="Share your thoughts, questions, or ideas..."
                      ></textarea>
                      <div className="text-right text-sm text-amber-600 mt-1">
                        {formData.message.length}/500 characters
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-amber-600 hover:bg-amber-700 disabled:bg-amber-400 text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-lg whitespace-nowrap"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center justify-center space-x-2">
                          <i className="ri-loader-4-line animate-spin"></i>
                          <span>Sending...</span>
                        </span>
                      ) : (
                        <span className="flex items-center justify-center space-x-2">
                          <span>Send Message</span>
                          <i className="ri-send-plane-line"></i>
                        </span>
                      )}
                    </button>

                    {submitStatus === 'success' && (
                      <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <i className="ri-check-line"></i>
                          <span>Thank you! Your message has been sent successfully.</span>
                        </div>
                      </div>
                    )}

                    {submitStatus === 'error' && (
                      <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <i className="ri-error-warning-line"></i>
                          <span>Sorry, there was an error sending your message. Please try again.</span>
                        </div>
                      </div>
                    )}
                  </form>
                </div>
              </div>

              {/* Contact Information */}
              <div className={`space-y-8 ${isVisible ? 'animate-book-open' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h3 className="text-2xl font-bold text-amber-900 mb-6" style={{ fontFamily: '"Playfair Display", serif' }}>
                    Other Ways to Connect
                  </h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="ri-mail-line text-amber-600 text-xl w-6 h-6 flex items-center justify-center"></i>
                      </div>
                      <div>
                        <h4 className="font-semibold text-amber-900 mb-1">Email</h4>
                        <p className="text-amber-700">contact@patriciagoldstucker.com</p>
                        <p className="text-amber-600 text-sm">I typically respond within 24-48 hours</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h3 className="text-2xl font-bold text-amber-900 mb-6" style={{ fontFamily: '"Playfair Display", serif' }}>
                    Follow My Journey
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <a href="https://www.instagram.com/authorpatriciagoldstucker" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 p-4 bg-amber-50 rounded-lg hover:bg-amber-100 transition-colors group">
                      <i className="ri-instagram-line text-2xl text-amber-700 group-hover:text-amber-800 w-8 h-8 flex items-center justify-center"></i>
                      <span className="text-amber-800 group-hover:text-amber-900 font-medium">Instagram</span>
                    </a>
                    
                    <a href="#" className="flex items-center space-x-3 p-4 bg-amber-50 rounded-lg hover:bg-amber-100 transition-colors group">
                      <i className="ri-linkedin-fill text-2xl text-amber-700 group-hover:text-amber-800 w-8 h-8 flex items-center justify-center"></i>
                      <span className="text-amber-800 group-hover:text-amber-900 font-medium">LinkedIn</span>
                    </a>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl shadow-lg p-8">
                  <h3 className="text-2xl font-bold text-amber-900 mb-4" style={{ fontFamily: '"Playfair Display", serif' }}>
                    Newsletter
                  </h3>
                  <p className="text-amber-800 mb-6 leading-relaxed">
                    Stay updated with my latest releases, writing insights, and upcoming events. 
                    Join a community of fellow book lovers.
                  </p>
                  <button className="w-full bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-lg whitespace-nowrap">
                    Subscribe to Newsletter
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 px-6 lg:px-8 bg-gradient-to-br from-[#F5F1E8] via-[#E8DCC8] to-[#F0E6D6]">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-bold mb-6 relative inline-block" style={{ fontFamily: '"Playfair Display", serif' }}>
                <span className="relative z-10 bg-gradient-to-r from-amber-900 via-amber-700 to-amber-900 bg-clip-text text-transparent drop-shadow-lg">
                  Frequently Asked Questions
                </span>
              </h2>
              <div className="w-24 h-1 bg-amber-600 mx-auto rounded-full"></div>
            </div>

            <div className="space-y-6">
              {[
                {
                  question: "How can I request a book signing or speaking event?",
                  answer: "I'd love to visit your bookstore, library, or event! Please send me details about your event, including date, location, and expected attendance through the contact form above."
                },
                {
                  question: "Do you offer writing mentorship or manuscript reviews?",
                  answer: "While I don't offer individual mentorship, I do conduct writing workshops throughout the year. Check my Events page for upcoming workshops and masterclasses."
                }
              ].map((faq, index) => (
                <div key={index} className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-lg font-semibold text-amber-900 mb-3" style={{ fontFamily: '"Bodoni Moda", serif' }}>
                    {faq.question}
                  </h3>
                  <p className="text-amber-800 leading-relaxed" style={{ fontFamily: '"Lora", serif' }}>
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Page number */}
      <div className="fixed bottom-8 right-8 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg z-30">
        <span className="text-amber-800 font-medium">Page 5</span>
      </div>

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
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How can I request a book signing or speaking event?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "I'd love to visit your bookstore, library, or event! Please send me details about your event, including date, location, and expected attendance through the contact form above."
            }
          },
          {
            "@type": "Question",
            "name": "Do you offer writing mentorship or manuscript reviews?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "While I don't offer individual mentorship, I do conduct writing workshops throughout the year. Check my Events page for upcoming workshops and masterclasses."
            }
          }
        ]
      }])}</script>

      <Footer />
    </div>
  );
};

export default ContactPage;
