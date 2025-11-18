'use client';

import { useState } from 'react';

interface ContactFormProps {
  formType: 'general' | 'careers' | 'internships';
  title?: string;
  subtitle?: string;
}

const ContactForm: React.FC<ContactFormProps> = ({ formType, title, subtitle }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    position: '',
    message: '',
    file: null as File | null,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.size <= 5242880) { // 5MB limit
      setFormData(prev => ({
        ...prev,
        file
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-green-800 mb-2">Thank You!</h3>
        <p className="text-green-600 mb-4">Your {formType} application has been submitted successfully.</p>
        <p className="text-sm text-green-600">Reference: #HC{Date.now().toString().slice(-8)}</p>
        <p className="text-sm text-green-600 mt-2">We'll get back to you within 24-48 hours.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      {title && (
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-navy mb-2">{title}</h3>
          {subtitle && <p className="text-gray-text">{subtitle}</p>}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-navy mb-2">
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal focus:border-transparent outline-none transition-all duration-300"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-navy mb-2">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal focus:border-transparent outline-none transition-all duration-300"
              placeholder="john@example.com"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-navy mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal focus:border-transparent outline-none transition-all duration-300"
              placeholder="+1 (555) 123-4567"
            />
          </div>

          {(formType === 'careers' || formType === 'internships') ? (
            <div>
              <label htmlFor="position" className="block text-sm font-medium text-navy mb-2">
                {formType === 'careers' ? 'Position' : 'Preferred Domain'} *
              </label>
              <select
                id="position"
                name="position"
                required
                value={formData.position}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal focus:border-transparent outline-none transition-all duration-300"
              >
                <option value="">Select...</option>
                {formType === 'careers' ? (
                  <>
                    <option value="software-engineer">Software Engineer</option>
                    <option value="frontend-developer">Frontend Developer</option>
                    <option value="backend-developer">Backend Developer</option>
                    <option value="fullstack-developer">Full Stack Developer</option>
                    <option value="ui-designer">UI/UX Designer</option>
                    <option value="product-manager">Product Manager</option>
                  </>
                ) : (
                  <>
                    <option value="software-development">Software Development</option>
                    <option value="web-development">Web Development</option>
                    <option value="mobile-development">Mobile Development</option>
                    <option value="ai-ml">AI & Machine Learning</option>
                    <option value="cybersecurity">Cybersecurity</option>
                    <option value="cloud-computing">Cloud Computing</option>
                    <option value="ui-ux-design">UI/UX Design</option>
                  </>
                )}
              </select>
            </div>
          ) : (
            <div>
              <label htmlFor="company" className="block text-sm font-medium text-navy mb-2">
                Company
              </label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal focus:border-transparent outline-none transition-all duration-300"
                placeholder="Acme Corporation"
              />
            </div>
          )}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-navy mb-2">
            {formType === 'careers' || formType === 'internships' ? 'Cover Letter / Message' : 'Message'} *
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            value={formData.message}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal focus:border-transparent outline-none transition-all duration-300 resize-none"
            placeholder={
              formType === 'careers' || formType === 'internships'
                ? 'Tell us about your background and why you\'re interested in this opportunity...'
                : 'How can we help you?'
            }
          />
        </div>

        {(formType === 'careers' || formType === 'internships') && (
          <div>
            <label htmlFor="file" className="block text-sm font-medium text-navy mb-2">
              Resume/CV (PDF, DOCX - Max 5MB) *
            </label>
            <input
              type="file"
              id="file"
              name="file"
              accept=".pdf,.doc,.docx"
              required
              onChange={handleFileChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal focus:border-transparent outline-none transition-all duration-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:teal file:bg-teal/10 hover:file:bg-teal/20"
            />
          </div>
        )}

        <div className="pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed text-lg px-6 py-4"
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Submitting...
              </div>
            ) : (
              formType === 'general' ? 'Send Message' : 'Submit Application'
            )}
          </button>
        </div>

        <div className="text-center text-sm text-gray-text">
          By submitting, you agree to our{' '}
          <a href="/terms" className="text-teal hover:text-navy">Terms of Service</a> and{' '}
          <a href="/privacy" className="text-teal hover:text-navy">Privacy Policy</a>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;