import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import ContactForm from '@/components/ContactForm';
import Link from 'next/link';

export default function ContactPage() {
  const contactInfo = {
    corporate: {
      address: 'Tech Park, Sector 125, Noida, Uttar Pradesh 201301, India',
      mapEmbed: 'https://maps.google.com/embed?pb=!1m18!1m12!1m3!2d77.3327!3d28.5842!2m3!1f0!2f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce528613b6a777%3A0x390ce524c6b0e9f5!2sTech%20Park!5e0!3m2!1sen!2sin!4v1725456502360!5m2!1sen!2sin!4v1725456502363!5m2!1sen!2sin!4v1725456502363!6m3!1m1!1s0x390ce528613b6a777%3A0x390ce524c6b0e9f5!2sTech%20Park!8m2!3d28.5842167!5e-77.3326289!4m5!1m0!1m0!1m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce528613b6a777%3A0x390ce524c6b0e9f5!2sTech%20Park!5e0!3m2!1sen!2sin!4v1725456502360!5m2!1sen!2sin!4v1725456502363!6m3!1m1!1s0x390ce528613b6a777%3A0x390ce524c6b0e9f5!2sTech%20Park!8m2!3d28.5842167!5e-77.3326289!19m1',
      directions: 'Take Metro to Noida Sector 125 station. The office is 5 minutes walking distance from the metro station.'
    },
    phones: [
      { type: 'Corporate', number: '+91 98765 43210', available: '24/7' },
      { type: 'Sales', number: '+91 98765 43211', available: 'Mon-Fri, 9 AM - 8 PM IST' },
      { type: 'Support', number: '+91 98765 43212', available: '24/7' },
      { type: 'HR', number: '+91 98765 43213', available: 'Mon-Fri, 9 AM - 6 PM IST' }
    ],
    emails: [
      { type: 'General Inquiry', email: 'info@hackculprit.com' },
      { type: 'Business Development', email: 'business@hackculprit.com' },
      { type: 'Support', email: 'support@hackculprit.com' },
      { type: 'HR & Careers', email: 'hr@hackculprit.com' },
      { type: 'Partnerships', email: 'partnerships@hackculprit.com' }
    ],
    businessHours: {
      weekday: 'Monday - Friday: 9:00 AM - 6:00 PM IST',
      saturday: 'Saturday: 10:00 AM - 4:00 PM IST',
      sunday: 'Sunday: Closed',
      support: 'Technical Support: 24/7 Available'
    }
  };

  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: '💼',
      url: 'https://linkedin.com/company/hackculprit',
      description: 'Connect with us professionally',
      followers: '25K+ followers'
    },
    {
      name: 'Twitter',
      icon: '🐦',
      url: 'https://twitter.com/hackculprit',
      description: 'Follow for tech updates',
      followers: '15K+ followers'
    },
    {
      name: 'Facebook',
      icon: '📘',
      url: 'https://facebook.com/hackculprit',
      description: 'Join our community',
      followers: '20K+ followers'
    },
    {
      name: 'Instagram',
      icon: '📷',
      url: 'https://instagram.com/hackculprit',
      description: 'See our company culture',
      followers: '18K+ followers'
    },
    {
      name: 'YouTube',
      icon: '📹',
      url: 'https://youtube.com/hackculprit',
      description: 'Watch tech tutorials',
      subscribers: '10K+ subscribers'
    },
    {
      name: 'GitHub',
      icon: '💻',
      url: 'https://github.com/hackculprit',
      description: 'Explore our open source',
      projects: '50+ repositories'
    }
  ];

  const inquiryTypes = [
    { value: 'general', label: 'General Inquiry', icon: '💬' },
    { value: 'business', label: 'Business Proposal', icon: '💼' },
    { value: 'support', label: 'Support Request', icon: '🛠️' },
    { value: 'partnership', label: 'Partnership Opportunity', icon: '🤝' },
    { value: 'careers', label: 'Career Inquiry', icon: '👔' },
    { value: 'internships', label: 'Internship Question', icon: '🎓' },
    { value: 'media', label: 'Media & Press', icon: '📢' },
    { value: 'feedback', label: 'Feedback', icon: '⭐' }
  ];

  const quickActions = [
    {
      title: 'Request Quote',
      description: 'Get a customized quote for your project requirements',
      icon: '📋',
      href: '#quote'
    },
    {
      title: 'Schedule Meeting',
      description: 'Book a consultation with our experts',
      icon: '📅',
      href: '#meeting'
    },
    {
      title: 'Support Chat',
      description: 'Get instant technical support',
      icon: '💬',
      href: '#support'
    },
    {
      title: 'Download Brochure',
      description: 'Get detailed information about our services',
      icon: '📄',
      href: '#brochure'
    }
  ];

  const locations = [
    {
      name: 'Corporate Office',
      address: 'Tech Park, Sector 125, Noida',
      city: 'Noida, Uttar Pradesh 201301',
      country: 'India',
      type: 'Headquarters',
      coordinates: '28.5842° N, 77.3327° E',
      phone: '+91 98765 43210',
      email: 'info@hackculprit.com',
      services: ['Corporate Meetings', 'Sales Discussions', 'Client Visits', 'Interviews', 'Training Sessions']
    },
    {
      name: 'Development Center',
      address: 'SEZ, Sector 135, Noida',
      city: 'Noida, Uttar Pradesh 201305',
      country: 'India',
      type: 'Development Hub',
      coordinates: '28.5495° N, 77.3831° E',
      phone: '+91 98765 43215',
      email: 'dev@hackculprit.com',
      services: ['Product Development', 'R&D', 'Testing', 'Innovation Lab', 'Hackathons']
    }
  ];

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <HeroSection
        title="Get in Touch with Hack Culprit"
        subtitle="We're here to help with your technology needs, business inquiries, and partnership opportunities"
        backgroundImage={false}
      />

      {/* Quick Actions Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
              How Can We Help You?
            </h2>
            <p className="text-xl text-gray-text fade-in-up">
              Choose the most convenient way to reach out to our team
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                href={action.href}
                className="card hover:border-teal transition-all duration-300 group fade-in-up"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-teal to-navy rounded-full flex items-center justify-center text-2xl text-white mx-auto mb-4 group-hover:scale-110 transition-transform">
                  {action.icon}
                </div>
                <h3 className="text-lg font-bold text-navy mb-2 group-hover:text-teal transition-colors">
                  {action.title}
                </h3>
                <p className="text-gray-text text-sm leading-relaxed">
                  {action.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="section-padding bg-light-blue">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
                Reach Out Anytime
              </h2>
              <p className="text-xl text-gray-text fade-in-up">
                Multiple channels to ensure you can connect with us conveniently
              </p>
            </div>

            {/* Contact Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {/* Address */}
              <div className="bg-white rounded-2xl p-8 fade-in-up">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-teal rounded-xl flex items-center justify-center text-2xl text-white mr-4">
                    📍
                  </div>
                  <h3 className="text-xl font-bold text-navy">Office Address</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-navy mb-2">Corporate Office</h4>
                    <p className="text-gray-text leading-relaxed">
                      {contactInfo.corporate.address}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-text mb-2">
                      <strong>Directions:</strong> {contactInfo.corporate.directions}
                    </p>
                    <Link
                      href={contactInfo.corporate.mapEmbed}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal hover:text-navy text-sm font-medium inline-flex items-center"
                    >
                      View on Maps
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V8a2 2 0 00-2-2h-4m-4 0h4m-4 0v16m8-16v16" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Phone Numbers */}
              <div className="bg-white rounded-2xl p-8 fade-in-up">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-teal rounded-xl flex items-center justify-center text-2xl text-white mr-4">
                    📞
                  </div>
                  <h3 className="text-xl font-bold text-navy">Phone Numbers</h3>
                </div>
                <div className="space-y-3">
                  {contactInfo.phones.map((phone, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <div>
                        <span className="font-medium text-navy">{phone.type}</span>
                        <span className="text-sm text-gray-text ml-2">({phone.available})</span>
                      </div>
                      <a
                        href={`tel:${phone.number}`}
                        className="text-teal hover:text-navy font-medium"
                      >
                        {phone.number}
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              {/* Email Addresses */}
              <div className="bg-white rounded-2xl p-8 fade-in-up">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-teal rounded-xl flex items-center justify-center text-2xl text-white mr-4">
                    ✉️
                  </div>
                  <h3 className="text-xl font-bold text-navy">Email Addresses</h3>
                </div>
                <div className="space-y-3">
                  {contactInfo.emails.map((email, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="font-medium text-navy">{email.type}</span>
                      <a
                        href={`mailto:${email.email}`}
                        className="text-teal hover:text-navy font-medium text-sm"
                      >
                        {email.email}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-white rounded-2xl p-8 fade-in-up">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-teal rounded-xl flex items-center justify-center text-2xl text-white mr-4">
                  🕐
                </div>
                <h3 className="text-xl font-bold text-navy">Business Hours</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-navy">Weekdays</span>
                  <span className="text-gray-text">{contactInfo.businessHours.weekday}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium text-navy">Saturday</span>
                  <span className="text-gray-text">{contactInfo.businessHours.saturday}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium text-navy">Sunday</span>
                  <span className="text-gray-text">{contactInfo.businessHours.sunday}</span>
                </div>
                <div className="pt-3 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-navy text-sm">Support</span>
                    <span className="text-teal text-sm">{contactInfo.businessHours.support}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
                Send Us a Message
              </h2>
              <p className="text-xl text-gray-text fade-in-up">
                Fill out the form below and we'll get back to you within 24 hours
              </p>
            </div>

            {/* Inquiry Type Selection */}
            <div className="bg-light-blue rounded-2xl p-8 mb-8 fade-in-up">
              <h3 className="text-xl font-bold text-navy mb-6 text-center">What type of inquiry do you have?</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {inquiryTypes.map((type) => (
                  <button
                    key={type.value}
                    className="flex flex-col items-center p-4 bg-white rounded-xl hover:bg-teal hover:text-white transition-all duration-300 border-2 border-transparent hover:border-teal group"
                  >
                    <span className="text-2xl mb-2 group-hover:scale-110 transition-transform">
                      {type.icon}
                    </span>
                    <span className="text-sm font-medium">{type.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <ContactForm
              formType="general"
              title="Contact Us"
              subtitle="Tell us about your inquiry and we'll connect you with the right team"
            />
          </div>
        </div>
      </section>

      {/* Multiple Locations Section */}
      <section className="section-padding bg-light-blue">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
              Our Locations
            </h2>
            <p className="text-xl text-gray-text fade-in-up">
              Visit us at our offices or connect with our team remotely
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {locations.map((location, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 fade-in-up">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-navy mb-2">{location.name}</h3>
                    <span className="px-3 py-1 bg-teal text-white text-sm font-medium rounded-full">
                      {location.type}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-navy mb-1">Address</h4>
                    <p className="text-gray-text">{location.address}</p>
                    <p className="text-gray-text">{location.city}</p>
                    <p className="text-gray-text">{location.country}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-navy mb-1">Coordinates</h4>
                      <p className="text-gray-text text-sm">{location.coordinates}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-navy mb-1">Phone</h4>
                      <a
                        href={`tel:${location.phone}`}
                        className="text-teal hover:text-navy text-sm"
                      >
                        {location.phone}
                      </a>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-navy mb-1">Email</h4>
                    <a
                      href={`mailto:${location.email}`}
                      className="text-teal hover:text-navy text-sm"
                    >
                      {location.email}
                    </a>
                  </div>

                  <div>
                    <h4 className="font-semibold text-navy mb-2">Services Available</h4>
                    <div className="flex flex-wrap gap-2">
                      {location.services.map((service, serviceIndex) => (
                        <span
                          key={serviceIndex}
                          className="px-3 py-1 bg-teal/10 text-teal text-xs font-medium rounded-full"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
              Connect With Us on Social Media
            </h2>
            <p className="text-xl text-gray-text fade-in-up">
              Follow us for latest tech insights, company updates, and community engagement
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center group fade-in-up"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-teal to-navy rounded-full flex items-center justify-center text-2xl text-white mx-auto mb-4 group-hover:scale-110 transition-transform">
                  {social.icon}
                </div>
                <h3 className="font-bold text-navy mb-1 group-hover:text-teal transition-colors">
                  {social.name}
                </h3>
                <p className="text-sm text-gray-text mb-1">{social.description}</p>
                <p className="text-xs text-teal font-medium">
                  {social.name === 'GitHub' ? social.projects : social.followers}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      {/* WhatsApp Floating Button */}
      <div className="fixed bottom-6 right-6 z-40 fade-in-up">
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 group"
          aria-label="Chat on WhatsApp"
        >
          <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-1.08l-.267-.15a1 1 0 01-.707-.293 1 1 0 01-.707.293l-.267.15c-.272.213-1.734.931-2.03 1.08a8.3 8.3 0 01-1.879-.254 10.024 10.024 0 01-2.387-.293c-.231-.084-.428-.15-.604-.207a1 1 0 01-.708-.292 1 1 0 01-.708.292c-.193.064-.378.13-.604.207-.262.127-.531.328-.823.498-.292.17-.425.342-.807.51-.231.068-.463.138-.807.51zm-4.972 3.24c0-1.274-1.023-2.297-2.297-2.297-1.274 0-2.297 1.023-2.297 2.297zm7.5-7.5a7.5 7.5 0 00-15 0v10.5a7.5 7.5 0 0015 0v-10.5z"/>
            <path d="M12.75 19.25v-2.875l-1.438.875a.75.75 0 00-.744.648L6.852 19.5a.75.75 0 00-.6-.9L10.125 12.9V15a.75.75 0 001.5 0v2.875l-4.919 2.938a.75.75 0 00-.744.648l3.716 5.227a.75.75 0 00.6.9l3.716-5.227a.75.75 0 00-.744-.648L11.25 19.25z"/>
          </svg>
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
            1
          </span>
        </a>

        {/* WhatsApp Quick Actions Tooltip */}
        <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block">
          <div className="bg-white rounded-lg shadow-xl p-2 w-48">
            {[
              { text: 'Request Quote', href: '#quote' },
              { text: 'Support Chat', href: '#support' },
              { text: 'Schedule Meeting', href: '#meeting' }
            ].map((action, index) => (
              <a
                key={index}
                href={action.href}
                className="block px-4 py-2 text-sm text-navy hover:bg-light-blue rounded transition-colors"
              >
                {action.text}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}