import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import SEO from '../components/SEO';
import { COMPANY_INFO } from '../constants';
import PlaceholderImage from '../components/PlaceholderImage';
import { validateEmail, validatePhone, validateText, validateFormFields } from '../utils/security';
import { rateLimiter, getRateLimitKey } from '../utils/rateLimiter';

// Security: Define allowed form fields to prevent mass assignment
const ALLOWED_FORM_FIELDS = ['name', 'email', 'phone', 'subject', 'message'] as const;

// Security: Input length limits to prevent DoS attacks
const INPUT_LIMITS = {
  name: { min: 2, max: 100 },
  email: { min: 5, max: 254 },
  phone: { min: 7, max: 20 },
  subject: { min: 3, max: 200 },
  message: { min: 10, max: 5000 },
} as const;

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setSubmitError(null);

    // Security: Rate limiting - prevent spam/abuse
    const rateLimitKey = getRateLimitKey('contact-form');
    if (!rateLimiter.isAllowed(rateLimitKey, 5, 60000)) { // 5 submissions per minute
      setSubmitError('Too many submissions. Please wait a moment before trying again.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Security: Validate and sanitize all inputs
      const validationErrors: Record<string, string> = {};

      const validatedName = validateText(formData.name, INPUT_LIMITS.name.max, INPUT_LIMITS.name.min);
      if (!validatedName) validationErrors.name = `Name must be between ${INPUT_LIMITS.name.min} and ${INPUT_LIMITS.name.max} characters.`;

      const validatedEmail = validateEmail(formData.email);
      if (!validatedEmail) validationErrors.email = 'Please enter a valid email address.';

      const validatedPhone = validatePhone(formData.phone);
      if (!validatedPhone) validationErrors.phone = 'Please enter a valid phone number.';

      const validatedSubject = validateText(formData.subject, INPUT_LIMITS.subject.max, INPUT_LIMITS.subject.min);
      if (!validatedSubject) validationErrors.subject = `Subject must be between ${INPUT_LIMITS.subject.min} and ${INPUT_LIMITS.subject.max} characters.`;

      const validatedMessage = validateText(formData.message, INPUT_LIMITS.message.max, INPUT_LIMITS.message.min);
      if (!validatedMessage) validationErrors.message = `Message must be between ${INPUT_LIMITS.message.min} and ${INPUT_LIMITS.message.max} characters.`;

      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        setIsSubmitting(false);
        return;
      }

      // Security: Use validated and sanitized values only
      const sanitizedData = validateFormFields({
        name: validatedName!,
        email: validatedEmail!,
        phone: validatedPhone!,
        subject: validatedSubject!,
        message: validatedMessage!,
      }, [...ALLOWED_FORM_FIELDS]);

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(sanitizedData),
      });

      if (!response.ok && response.status === 404) {
        setSubmitError('API endpoint not found. Please ensure you are running the development server with "vercel dev" instead of "npm run dev".');
        return;
      }

      let result;
      try {
        result = await response.json();
      } catch (error) {
        setSubmitError('An error occurred while submitting the form. Please try again or contact us directly.');
        return;
      }

      if (!response.ok || !result.success) {
        if (result.errors) {
          setErrors(result.errors);
        } else {
          setSubmitError(result.error || 'Failed to send message. Please try again.');
        }
        return;
      }

      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setSubmitError(null);
      setSubmitSuccess(true);

      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    } catch (error) {
      setSubmitError('An error occurred while submitting the form. Please try again or contact us directly.');
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    if (!ALLOWED_FORM_FIELDS.includes(name as any)) return;

    const limits = INPUT_LIMITS[name as keyof typeof INPUT_LIMITS];
    if (limits && value.length > limits.max) return;

    setFormData({
      ...formData,
      [name]: value
    });

    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "mainEntity": {
      "@type": "Organization",
      "name": COMPANY_INFO.name,
      "email": COMPANY_INFO.email,
      "telephone": COMPANY_INFO.phones[0],
      "address": {
        "@type": "PostalAddress",
        "streetAddress": COMPANY_INFO.address
      }
    }
  };

  return (
    <div className="bg-[#0a101a] min-h-screen">
      <SEO
        title="Contact Us | Noble Services Inc. | Liberia"
        description={`Contact ${COMPANY_INFO.name} for drilling, blasting, and mining services in Liberia. Get in touch with our expert team.`}
        keywords="contact mining services, drilling consultation, blasting services contact, Liberia mining company"
        structuredData={contactSchema}
      />

      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex flex-col justify-center items-center text-center overflow-hidden bg-brand-navy">
        {/* Parallax Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a101a] via-[#0a101a]/60 to-transparent z-10"></div>
          <div className="absolute inset-0 bg-brand-navy/60 mix-blend-multiply z-10"></div>
          <img
            src="/hero12.jpeg"
            alt="Contact Noble Services"
            className="w-full h-full object-cover fixed top-0 left-0 pointer-events-none opacity-40 mix-blend-luminosity grayscale contrast-125"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full pt-32 pb-20 mt-16 flex flex-col items-center">
          <div className="max-w-4xl space-y-10 flex flex-col items-center">
            <div className="inline-flex items-center space-x-3 bg-brand-gold/10 px-6 pt-[11px] pb-[7px] rounded-full border border-brand-gold/20 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-white font-sans relative bottom-[1px]">24/7 Response Readiness</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-serif text-white leading-[1.1] tracking-tight drop-shadow-xl pb-4">
              Initiate <br className="hidden md:block" />
              <span className="text-brand-gold">Dialogue</span>.
            </h1>

            <p className="text-xl md:text-2xl text-white/90 leading-relaxed font-light font-sans max-w-3xl drop-shadow-md">
              Our engineering and operations teams are standing by to architect bespoke solutions for your most demanding mining challenges.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="relative py-32 overflow-hidden bg-white z-10 -mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8">

            {/* Left Column: Contact Cards */}
            <div className="lg:col-span-2 space-y-6">

              <div className="bg-[#0d1522] rounded-[2rem] p-8 border border-white/5 hover:border-brand-gold/30 shadow-[0_20px_60px_rgba(0,0,0,0.5)] transition-all duration-500 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full blur-[40px] -translate-y-1/2 translate-x-1/2 group-hover:bg-brand-gold/15 transition-colors duration-700"></div>
                <div className="w-14 h-14 rounded-2xl bg-white/5 text-brand-gold flex items-center justify-center mb-6 border border-white/10 group-hover:bg-brand-gold group-hover:text-brand-navy transition-colors duration-500">
                  <MapPin size={24} />
                </div>
                <h3 className="text-xl font-bold font-serif text-white mb-2">Headquarters</h3>
                <p className="text-white/60 font-light leading-relaxed">
                  {COMPANY_INFO.address.split('P.O.Box').map((line, i) => (
                    <React.Fragment key={i}>
                      {i > 0 && <br />}
                      {i > 0 ? `P.O.Box ${line}` : line}
                    </React.Fragment>
                  ))}
                </p>
              </div>

              <div className="bg-[#0d1522] rounded-[2rem] p-8 border border-white/5 hover:border-brand-gold/30 shadow-[0_20px_60px_rgba(0,0,0,0.5)] transition-all duration-500 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full blur-[40px] -translate-y-1/2 translate-x-1/2 group-hover:bg-brand-gold/15 transition-colors duration-700"></div>
                <div className="w-14 h-14 rounded-2xl bg-white/5 text-brand-gold flex items-center justify-center mb-6 border border-white/10 group-hover:bg-brand-gold group-hover:text-brand-navy transition-colors duration-500">
                  <Mail size={24} />
                </div>
                <h3 className="text-xl font-bold font-serif text-white mb-2">Digital Comms</h3>
                <a href={`mailto:${COMPANY_INFO.email}`} className="text-white/60 hover:text-brand-gold transition-colors font-light">
                  {COMPANY_INFO.email}
                </a>
              </div>

              <div className="bg-[#0d1522] rounded-[2rem] p-8 border border-white/5 hover:border-brand-gold/30 shadow-[0_20px_60px_rgba(0,0,0,0.5)] transition-all duration-500 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full blur-[40px] -translate-y-1/2 translate-x-1/2 group-hover:bg-brand-gold/15 transition-colors duration-700"></div>
                <div className="w-14 h-14 rounded-2xl bg-white/5 text-brand-gold flex items-center justify-center mb-6 border border-white/10 group-hover:bg-brand-gold group-hover:text-brand-navy transition-colors duration-500">
                  <Phone size={24} />
                </div>
                <h3 className="text-xl font-bold font-serif text-white mb-2">Direct Line</h3>
                <div className="space-y-1">
                  {COMPANY_INFO.phones.map((phone, idx) => (
                    <a key={idx} href={`tel:${phone}`} className="block text-white/60 hover:text-brand-gold transition-colors font-light">
                      {phone}
                    </a>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-brand-navy to-[#0d1522] rounded-[2rem] p-8 border border-white/5 shadow-[0_20px_60px_rgba(0,0,0,0.5)] relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
                <div className="relative z-10 flex items-start gap-4">
                  <Clock className="text-brand-gold flex-shrink-0 mt-1" size={20} />
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-brand-gold mb-3">Operating Hours</h3>
                    <div className="space-y-2 text-sm text-white/80 font-light">
                      <p className="flex justify-between border-b border-white/10 pb-2">
                        <span>Mon - Fri</span>
                        <span>08:00 - 18:00</span>
                      </p>
                      <p className="flex justify-between border-b border-white/10 pb-2">
                        <span>Saturday</span>
                        <span>09:00 - 14:00</span>
                      </p>
                      <p className="flex justify-between text-white/40 pt-1">
                        <span>Sunday</span>
                        <span>Operations Closed</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Submission Form */}
            <div className="lg:col-span-3">
              <div className="bg-[#0d1522] border border-white/5 rounded-[2rem] p-8 lg:p-12 shadow-[0_30px_80px_rgba(0,0,0,0.6)] relative overflow-hidden h-full">

                {/* Form Background Accent */}
                <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none"></div>

                <div className="relative z-10">
                  <h2 className="text-3xl lg:text-4xl font-black font-serif text-white mb-8">Secure Transmission</h2>

                  {submitSuccess && (
                    <div className="mb-8 p-5 bg-green-500/10 border border-green-500/30 rounded-2xl flex items-start gap-3 backdrop-blur-sm">
                      <CheckCircle className="text-green-400 flex-shrink-0 mt-0.5" size={20} />
                      <p className="text-green-200 text-sm leading-relaxed">Transmission successful. Our engineering team has received your logs and will initiate contact shortly.</p>
                    </div>
                  )}

                  {submitError && (
                    <div className="mb-8 p-5 bg-red-500/10 border border-red-500/30 rounded-2xl flex items-start gap-3 backdrop-blur-sm">
                      <AlertCircle className="text-red-400 flex-shrink-0 mt-0.5" size={20} />
                      <p className="text-red-200 text-sm leading-relaxed">{submitError}</p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                      {/* Name */}
                      <div className="space-y-2">
                        <label htmlFor="name" className="block text-xs font-bold text-white/50 uppercase tracking-widest">
                          Full Name <span className="text-brand-gold">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          minLength={INPUT_LIMITS.name.min}
                          maxLength={INPUT_LIMITS.name.max}
                          value={formData.name}
                          onChange={handleChange}
                          className={`w-full bg-white/5 border ${errors.name ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-brand-gold/50'} rounded-xl px-5 py-4 text-white placeholder-white/20 outline-none focus:bg-white/10 transition-all duration-300 backdrop-blur-sm`}
                          placeholder="Commander Shepard"
                          aria-invalid={!!errors.name}
                        />
                        {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
                      </div>

                      {/* Phone */}
                      <div className="space-y-2">
                        <label htmlFor="phone" className="block text-xs font-bold text-white/50 uppercase tracking-widest">
                          Direct Line <span className="text-brand-gold">*</span>
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          minLength={INPUT_LIMITS.phone.min}
                          maxLength={INPUT_LIMITS.phone.max}
                          value={formData.phone}
                          onChange={handleChange}
                          className={`w-full bg-white/5 border ${errors.phone ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-brand-gold/50'} rounded-xl px-5 py-4 text-white placeholder-white/20 outline-none focus:bg-white/10 transition-all duration-300 backdrop-blur-sm`}
                          placeholder="+1 (555) 000-0000"
                          aria-invalid={!!errors.phone}
                        />
                        {errors.phone && <p className="text-xs text-red-400 mt-1">{errors.phone}</p>}
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="block text-xs font-bold text-white/50 uppercase tracking-widest">
                        Email Address <span className="text-brand-gold">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        maxLength={INPUT_LIMITS.email.max}
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full bg-white/5 border ${errors.email ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-brand-gold/50'} rounded-xl px-5 py-4 text-white placeholder-white/20 outline-none focus:bg-white/10 transition-all duration-300 backdrop-blur-sm`}
                        placeholder="operations@company.com"
                        aria-invalid={!!errors.email}
                      />
                      {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
                    </div>

                    {/* Subject */}
                    <div className="space-y-2">
                      <label htmlFor="subject" className="block text-xs font-bold text-white/50 uppercase tracking-widest">
                        Operational Sector <span className="text-brand-gold">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="subject"
                          name="subject"
                          required
                          value={formData.subject}
                          onChange={handleChange}
                          className={`w-full bg-white/5 border ${errors.subject ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-brand-gold/50'} rounded-xl px-5 py-4 text-white outline-none focus:bg-white/10 transition-all duration-300 backdrop-blur-sm appearance-none cursor-pointer [&>option]:text-brand-navy`}
                          aria-invalid={!!errors.subject}
                        >
                          <option value="" disabled className="text-brand-navy/50">Select Classification</option>
                          <option value="Drill & Blast Management">Drill & Blast Management</option>
                          <option value="Explosives Supply & Handling">Explosives Supply & Handling</option>
                          <option value="Industrial Mining Services">Industrial Mining Services</option>
                          <option value="Mining Rights & Project Development">Mining Rights & Project Development</option>
                          <option value="Contract Bidding & Representation">Contract Bidding & Representation</option>
                          <option value="Training & Certification">Training & Certification</option>
                          <option value="Other Protocol">Other Protocol</option>
                        </select>
                        <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none text-brand-gold">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                        </div>
                      </div>
                      {errors.subject && <p className="text-xs text-red-400 mt-1">{errors.subject}</p>}
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <label htmlFor="message" className="block text-xs font-bold text-white/50 uppercase tracking-widest flex justify-between">
                        <span>Transmission Payload <span className="text-brand-gold">*</span></span>
                        <span className="font-mono text-white/30">{formData.message.length}/{INPUT_LIMITS.message.max}</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        minLength={INPUT_LIMITS.message.min}
                        maxLength={INPUT_LIMITS.message.max}
                        rows={6}
                        value={formData.message}
                        onChange={handleChange}
                        className={`w-full bg-white/5 border ${errors.message ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-brand-gold/50'} rounded-xl px-5 py-4 text-white placeholder-white/20 outline-none focus:bg-white/10 transition-all duration-300 resize-none backdrop-blur-sm`}
                        placeholder="Detail your operational requirements here..."
                        aria-invalid={!!errors.message}
                      />
                      {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message}</p>}
                    </div>

                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-brand-gold text-brand-navy px-8 py-5 rounded-full font-bold uppercase tracking-[0.2em] text-sm hover:bg-white hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(251,191,36,0.3)] transition-all duration-500 flex items-center justify-center gap-3 group/btn cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                      >
                        {isSubmitting ? 'Transmitting Data...' : 'Initialize Contact'}
                        {!isSubmitting && <Send size={18} className="group-hover/btn:translate-x-2 group-hover/btn:-translate-y-1 transition-transform duration-300" />}
                      </button>
                    </div>

                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
