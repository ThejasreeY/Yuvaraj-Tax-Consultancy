
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Loader2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'General Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mapUrl = "https://www.google.com/maps/search/?api=1&query=3,+Nakkeeran+Street,+MGR+Nagar,+Chennai+600078";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setError(null);

    try {
      // Using Formspree to handle the email delivery to uvarajuva@yahoo.in
      const response = await fetch('https://formspree.io/f/uvarajuva@yahoo.in', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', service: 'General Inquiry', message: '' });
        setTimeout(() => setSubmitted(false), 8000);
      } else {
        throw new Error('Server responded with an error.');
      }
    } catch (err) {
      console.error('Submission error:', err);
      setError('We encountered an issue sending your message. Please call us directly at +91 98414 86203.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="pt-16 pb-20">
      {/* Header with Visual Background */}
      <section className="relative h-80 mb-20 flex items-center justify-center overflow-hidden">
        <img 
          src="https://static.vecteezy.com/system/resources/thumbnails/021/916/171/small_2x/website-page-contact-us-or-e-mail-marketing-concept-customer-support-hotline-contact-us-people-connection-cube-wood-with-email-call-phone-address-chat-message-icons-banner-with-copy-space-photo.jpg" 
          alt="Contact Support" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-rose-950/70"></div>
        <div className="relative z-10 text-center px-4">
          <span className="text-rose-300 font-bold uppercase tracking-widest text-sm mb-4 block">Get In Touch</span>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Let's Discuss Your Finances</h1>
          <p className="text-rose-100 text-lg max-w-2xl mx-auto">Expert financial consultation in Chennai tailored to your personal and business needs.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Details Cards */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-start space-x-6">
              <div className="bg-rose-100 p-4 rounded-2xl text-rose-900">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-slate-900 font-bold mb-1">Call Us</h3>
                <p className="text-slate-500 text-sm mb-2">Mon-Sat, 10am-7pm</p>
                <a href="tel:+919841486203" className="text-rose-900 font-bold hover:underline">+91 98414 86203</a>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-start space-x-6">
              <div className="bg-rose-100 p-4 rounded-2xl text-rose-900">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-slate-900 font-bold mb-1">Email Us</h3>
                <p className="text-slate-500 text-sm mb-2">We respond promptly</p>
                <a href="mailto:uvarajuva@yahoo.in" className="text-rose-900 font-bold hover:underline">uvarajuva@yahoo.in</a>
              </div>
            </div>

            <a 
              href={mapUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-start space-x-6 hover:shadow-md transition-shadow group"
            >
              <div className="bg-rose-100 p-4 rounded-2xl text-rose-900 group-hover:bg-rose-900 group-hover:text-white transition-colors">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-slate-900 font-bold mb-1">Visit Office</h3>
                <p className="text-slate-500 text-sm mb-2">Chennai, Tamil Nadu</p>
                <address className="text-slate-700 not-italic text-sm group-hover:text-rose-900 transition-colors">3, Nakkeeran Street, MGR Nagar, Chennai 600078</address>
                <span className="text-xs text-rose-900 font-bold mt-2 inline-block">Open in Maps →</span>
              </div>
            </a>

            <a 
              href={mapUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-slate-900 rounded-3xl overflow-hidden relative h-64 group shadow-xl block"
            >
              <img 
                src="https://images.unsplash.com/photo-1596422846543-75c6fc18a593?auto=format&fit=crop&q=80&w=800" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-60" 
                alt="Chennai Office Map"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <div className="bg-rose-900 p-3 rounded-full mb-4 shadow-lg animate-bounce group-hover:animate-none">
                  <MapPin className="text-white w-6 h-6" />
                </div>
                <h3 className="text-white font-bold text-xl">View on Google Maps</h3>
                <p className="text-rose-200 text-xs mt-2">3, Nakkeeran Street, Chennai</p>
                <div className="mt-4 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white text-xs font-bold border border-white/30">
                  Click to Navigate
                </div>
              </div>
            </a>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 lg:p-12 rounded-[40px] shadow-xl border border-slate-100">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                    <Send size={32} />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h2>
                  <p className="text-slate-600">Thank you for reaching out. Your details have been sent to Mr. Yuvaraj's inbox.</p>
                  <button onClick={() => setSubmitted(false)} className="mt-8 text-rose-900 font-bold hover:underline">Send another message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {error && (
                    <div className="p-4 bg-rose-50 border border-rose-200 text-rose-900 rounded-xl text-sm font-medium">
                      {error}
                    </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Full Name</label>
                      <input 
                        required
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-900 focus:border-transparent transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Email Address</label>
                      <input 
                        required
                        type="email" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-900 focus:border-transparent transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Phone Number</label>
                      <input 
                        required
                        type="tel" 
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-900 focus:border-transparent transition-all"
                        placeholder="+91 00000 00000"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Service Interested In</label>
                      <select 
                        value={formData.service}
                        onChange={(e) => setFormData({...formData, service: e.target.value})}
                        className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-900 focus:border-transparent transition-all bg-white"
                      >
                        <option>General Inquiry</option>
                        <option>Income Tax Filing</option>
                        <option>GST Consultant</option>
                        <option>GST Filing</option>
                        <option>Accounting Services</option>
                        <option>Insurance (mediclaim)</option>
                        <option>Life Insurance</option>
                        <option>Savings (pension)</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Message</label>
                    <textarea 
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-900 focus:border-transparent transition-all"
                      placeholder="Tell us about your requirements..."
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    disabled={isSending}
                    className="w-full bg-rose-900 text-white p-5 rounded-xl font-bold text-lg hover:bg-rose-800 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-rose-100 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSending ? (
                      <>
                        <Loader2 size={20} className="animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send size={20} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ/Pre-Contact Info */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MessageCircle className="mx-auto w-12 h-12 text-rose-900 mb-6" />
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Need immediate help?</h2>
          <p className="text-slate-600 text-lg mb-8">Try our AI Tax Advisor in the bottom right corner for quick answers to common tax questions. It's available 24/7!</p>
        </div>
      </section>
    </div>
  );
};

export default Contact;
