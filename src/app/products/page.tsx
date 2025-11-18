import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import Link from 'next/link';

export default function ProductsPage() {
  const products = [
    {
      id: '404host',
      name: '404Host',
      tagline: 'Reliable Web Hosting Services',
      description: 'Enterprise-grade hosting solutions with 99.9% uptime guarantee, comprehensive security, and 24/7 expert support.',
      fullDescription: '404Host delivers reliable, secure, and scalable hosting solutions for businesses of all sizes. From small websites to enterprise applications, our hosting infrastructure is designed to ensure optimal performance and reliability.',
      icon: '🌐',
      features: [
        { name: '99.9% Uptime Guarantee', description: 'Reliable hosting with service level agreements' },
        { name: 'SSL Certificate', description: 'Free SSL certificates for all domains' },
        { name: 'Daily Backups', description: 'Automated daily backups with 30-day retention' },
        { name: '24/7 Support', description: 'Expert technical support available round the clock' },
        { name: 'DDoS Protection', description: 'Advanced protection against malicious attacks' },
        { name: 'CDN Integration', description: 'Global content delivery for fast loading times' }
      ],
      pricingTiers: [
        {
          name: 'Basic',
          price: '$9.99',
          period: '/month',
          features: ['10GB SSD Storage', '100GB Bandwidth', '1 Website', '5 Email Accounts', 'Daily Backups'],
          highlighted: false
        },
        {
          name: 'Professional',
          price: '$19.99',
          period: '/month',
          features: ['50GB SSD Storage', '500GB Bandwidth', '5 Websites', '20 Email Accounts', 'Daily Backups', 'Free SSL'],
          highlighted: true
        },
        {
          name: 'Enterprise',
          price: 'Custom',
          period: '',
          features: ['Unlimited Storage', 'Unlimited Bandwidth', 'Unlimited Websites', 'Unlimited Email Accounts', 'Dedicated Support', 'Custom Solutions'],
          highlighted: false
        }
      ],
      technicalSpecs: [
        { label: 'Storage Type', value: 'SSD NVMe' },
        { label: 'Control Panel', value: 'cPanel / Plesk' },
        { label: 'Server Locations', value: 'Global (US, EU, Asia)' },
        { label: 'PHP Versions', value: '7.4 - 8.2' },
        { label: 'Database Support', value: 'MySQL, PostgreSQL, MongoDB' },
        { label: 'Cache Systems', value: 'Redis, Varnish, Memcached' }
      ]
    },
    {
      id: 'bookshelf',
      name: 'Book Shelf App',
      tagline: 'Digital Library Management System',
      description: 'Comprehensive digital library solution for educational institutions, corporate libraries, and personal book management.',
      fullDescription: 'Book Shelf App transforms traditional library management into a seamless digital experience. Perfect for educational institutions, corporate libraries, and personal users who want to organize and access their book collections digitally.',
      icon: '📚',
      features: [
        { name: 'Multi-format Support', description: 'Support for PDF, EPUB, MOBI, and other formats' },
        { name: 'Offline Access', description: 'Download books for offline reading' },
        { name: 'Cloud Sync', description: 'Synchronize across all devices seamlessly' },
        { name: 'User Management', description: 'Advanced user roles and permissions' },
        { name: 'Search & Discovery', description: 'Powerful search with tags and metadata' },
        { name: 'Reading Progress', description: 'Track reading progress across devices' }
      ],
      targetAudience: [
        { type: 'Educational Institutions', description: 'Schools, colleges, and universities' },
        { type: 'Corporate Libraries', description: 'Companies with knowledge management needs' },
        { type: 'Personal Users', description: 'Individual book enthusiasts and collectors' },
        { type: 'Public Libraries', description: 'Community and government libraries' }
      ],
      platforms: ['Web Application', 'iOS App', 'Android App', 'Desktop Application'],
      pricingTiers: [
        {
          name: 'Personal',
          price: 'Free',
          period: '',
          features: ['100 Books', 'Single Device', 'Basic Features', 'Community Support'],
          highlighted: false
        },
        {
          name: 'Professional',
          price: '$4.99',
          period: '/month',
          features: ['Unlimited Books', 'Multi-device Sync', 'Advanced Features', 'Priority Support', 'Cloud Storage'],
          highlighted: true
        },
        {
          name: 'Enterprise',
          price: 'Contact Sales',
          period: '',
          features: ['Custom Solutions', 'White-label Options', 'API Access', 'Dedicated Support', 'Training'],
          highlighted: false
        }
      ]
    },
    {
      id: 'ai-resume',
      name: 'AI Resume Screening & Ranking System',
      tagline: 'Intelligent Talent Acquisition Solution',
      description: 'Revolutionary AI-powered system that automates resume screening, ranking, and candidate evaluation to streamline your recruitment process.',
      fullDescription: 'Transform your hiring process with our AI-powered resume screening system. Reduce screening time by 80% while improving candidate quality through intelligent ranking and bias detection.',
      icon: '🤖',
      features: [
        { name: 'Automated Resume Parsing', description: 'Extract and analyze resume data automatically' },
        { name: 'AI-Powered Ranking', description: 'Intelligent candidate scoring based on job requirements' },
        { name: 'Bias Detection', description: 'Identify and eliminate unconscious bias in screening' },
        { name: 'Analytics Dashboard', description: 'Comprehensive insights into recruitment metrics' },
        { name: 'ATS Integration', description: 'Seamless integration with existing ATS systems' },
        { name: 'Custom Scoring Models', description: 'Tailored evaluation criteria for each role' }
      ],
      benefits: [
        { metric: '80%', description: 'Reduction in screening time' },
        { metric: '60%', description: 'Improvement in candidate quality' },
        { metric: '95%', description: 'Compliance and accuracy rate' },
        { metric: '50%', description: 'Cost savings per hire' }
      ],
      integrations: ['Workday', 'Greenhouse', 'Lever', 'iCIMS', 'Oracle HCM', 'SAP SuccessFactors'],
      pricingTiers: [
        {
          name: 'Starter',
          price: '$299',
          period: '/month',
          features: ['100 Resumes/Month', 'Basic Analytics', 'Email Support', '2 User Accounts'],
          highlighted: false
        },
        {
          name: 'Professional',
          price: '$599',
          period: '/month',
          features: ['500 Resumes/Month', 'Advanced Analytics', 'Priority Support', '10 User Accounts', 'API Access'],
          highlighted: true
        },
        {
          name: 'Enterprise',
          price: 'Custom',
          period: '',
          features: ['Unlimited Resumes', 'Custom Analytics', 'Dedicated Support', 'Unlimited Users', 'Custom Integration'],
          highlighted: false
        }
      ]
    }
  ];

  const futureProducts = [
    {
      name: 'DevOps Automation Platform',
      description: 'Comprehensive CI/CD and infrastructure automation platform',
      status: 'Q2 2025',
      icon: '🚀'
    },
    {
      name: 'AI Customer Support Chatbot',
      description: 'Intelligent conversational AI for customer service',
      status: 'Q3 2025',
      icon: '💬'
    },
    {
      name: 'Blockchain Security Suite',
      description: 'Enterprise blockchain solutions for enhanced security',
      status: 'Q4 2025',
      icon: '🔗'
    }
  ];

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <HeroSection
        title="Our Product Portfolio"
        subtitle="Innovative solutions designed to solve real-world business challenges with cutting-edge technology"
        backgroundImage={false}
      />

      {/* Products Section */}
      {products.map((product, index) => (
        <section
          key={product.id}
          className={`section-padding ${index % 2 === 0 ? 'bg-white' : 'bg-light-blue'}`}
        >
          <div className="container">
            <div className="max-w-6xl mx-auto">
              {/* Product Header */}
              <div className="text-center mb-12">
                <div className="w-24 h-24 bg-gradient-to-br from-teal to-navy rounded-full flex items-center justify-center text-4xl text-white mx-auto mb-6">
                  {product.icon}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-navy mb-3 fade-in-up">
                  {product.name}
                </h2>
                <p className="text-xl text-teal font-medium mb-4 fade-in-up">
                  {product.tagline}
                </p>
                <p className="text-lg text-gray-text max-w-3xl mx-auto fade-in-up">
                  {product.description}
                </p>
              </div>

              <div className="text-center mb-12">
                <p className="text-gray-text leading-relaxed max-w-4xl mx-auto">
                  {product.fullDescription}
                </p>
              </div>

              {/* Features Grid */}
              <div className="mb-16">
                <h3 className="text-2xl font-bold text-navy mb-8 text-center fade-in-up">
                  Key Features
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {product.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="card fade-in-up">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-teal rounded-lg flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-1">
                          ✓
                        </div>
                        <div>
                          <h4 className="font-semibold text-navy mb-2">{feature.name}</h4>
                          <p className="text-sm text-gray-text">{feature.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Target Audience (for Book Shelf) */}
              {product.targetAudience && (
                <div className="mb-16">
                  <h3 className="text-2xl font-bold text-navy mb-8 text-center fade-in-up">
                    Target Audience
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {product.targetAudience.map((audience, audienceIndex) => (
                      <div key={audienceIndex} className="text-center card fade-in-up">
                        <h4 className="font-semibold text-navy mb-2">{audience.type}</h4>
                        <p className="text-sm text-gray-text">{audience.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Benefits (for AI Resume) */}
              {product.benefits && (
                <div className="mb-16">
                  <h3 className="text-2xl font-bold text-navy mb-8 text-center fade-in-up">
                    Proven Benefits
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {product.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="text-center card fade-in-up">
                        <div className="text-3xl font-bold text-teal mb-2">{benefit.metric}</div>
                        <p className="text-sm text-gray-text">{benefit.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Technical Specs (for 404Host) */}
              {product.technicalSpecs && (
                <div className="mb-16">
                  <h3 className="text-2xl font-bold text-navy mb-8 text-center fade-in-up">
                    Technical Specifications
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {product.technicalSpecs.map((spec, specIndex) => (
                      <div key={specIndex} className="card fade-in-up">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-navy">{spec.label}:</span>
                          <span className="text-teal font-medium">{spec.value}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Platforms (for Book Shelf) */}
              {product.platforms && (
                <div className="mb-16">
                  <h3 className="text-2xl font-bold text-navy mb-8 text-center fade-in-up">
                    Available Platforms
                  </h3>
                  <div className="flex flex-wrap justify-center gap-4">
                    {product.platforms.map((platform, platformIndex) => (
                      <span
                        key={platformIndex}
                        className="px-6 py-3 bg-teal text-white rounded-full font-medium"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Integrations (for AI Resume) */}
              {product.integrations && (
                <div className="mb-16">
                  <h3 className="text-2xl font-bold text-navy mb-8 text-center fade-in-up">
                    ATS Integrations
                  </h3>
                  <div className="flex flex-wrap justify-center gap-3">
                    {product.integrations.map((integration, integrationIndex) => (
                      <span
                        key={integrationIndex}
                        className="px-4 py-2 bg-light-blue text-navy rounded-lg font-medium"
                      >
                        {integration}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Pricing Tiers */}
              <div className="mb-12">
                <h3 className="text-2xl font-bold text-navy mb-8 text-center fade-in-up">
                  Pricing Plans
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {product.pricingTiers.map((tier, tierIndex) => (
                    <div
                      key={tierIndex}
                      className={`relative card ${
                        tier.highlighted
                          ? 'border-2 border-teal transform scale-105'
                          : 'border-2 border-gray-200'
                      } fade-in-up`}
                    >
                      {tier.highlighted && (
                        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                          <span className="bg-teal text-white px-4 py-1 rounded-full text-sm font-medium">
                            Most Popular
                          </span>
                        </div>
                      )}

                      <div className="text-center mb-6">
                        <h4 className="text-xl font-bold text-navy mb-2">{tier.name}</h4>
                        <div className="text-3xl font-bold text-teal mb-1">
                          {tier.price}
                          <span className="text-base font-normal text-gray-text">
                            {tier.period}
                          </span>
                        </div>
                      </div>

                      <ul className="space-y-3 mb-8">
                        {tier.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center gap-2">
                            <div className="w-5 h-5 bg-teal rounded-full flex items-center justify-center">
                              <span className="text-white text-xs">✓</span>
                            </div>
                            <span className="text-sm text-gray-text">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <button
                        className={`w-full py-3 rounded-lg font-medium transition-colors duration-300 ${
                          tier.highlighted
                            ? 'bg-teal text-white hover:bg-navy'
                            : 'bg-light-blue text-navy hover:bg-teal hover:text-white'
                        }`}
                      >
                        {tier.name === 'Enterprise' || tier.price === 'Contact Sales'
                          ? 'Contact Sales'
                          : tier.price === 'Free'
                          ? 'Start Free'
                          : 'Choose Plan'
                        }
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="text-center">
                <Link
                  href={`/contact?product=${encodeURIComponent(product.name)}`}
                  className="btn-primary"
                >
                  {product.name === '404Host' ? 'Choose Plan' :
                   product.name === 'Book Shelf App' ? 'Request Demo' :
                   'Schedule Demo'}
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Future Products Section */}
      <section className="section-padding bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
              Coming Soon
            </h2>
            <p className="text-xl text-gray-text fade-in-up">
              Innovation never stops - exciting products in our development pipeline
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {futureProducts.map((product, index) => (
              <div key={index} className="card fade-in-up">
                <div className="w-16 h-16 bg-gradient-to-br from-teal to-navy rounded-full flex items-center justify-center text-2xl text-white mx-auto mb-4">
                  {product.icon}
                </div>
                <h3 className="text-xl font-bold text-navy mb-3 text-center">
                  {product.name}
                </h3>
                <p className="text-gray-text leading-relaxed mb-4 text-center">
                  {product.description}
                </p>
                <div className="text-center">
                  <span className="px-4 py-2 bg-light-blue text-teal rounded-full font-medium">
                    {product.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <div className="bg-teal/10 border-2 border-teal/20 rounded-xl p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-navy mb-4">
                Join Our Beta Program
              </h3>
              <p className="text-gray-text mb-6">
                Be the first to try our upcoming products and help shape their development.
              </p>
              <Link href="/contact?subject=Beta+Program" className="btn-primary">
                Join Beta Testing
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-teal to-navy text-white">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 fade-in-up">
              Find the Perfect Solution for Your Business
            </h2>
            <p className="text-xl mb-8 fade-in-up max-w-3xl mx-auto">
              Contact our sales team to discuss which products best fit your needs and get personalized recommendations
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in-up">
              <Link href="/contact" className="btn-primary bg-white text-navy hover:bg-blue-50 text-lg px-8 py-4 shadow-xl">
                Get Custom Quote
              </Link>
              <Link href="/services" className="btn-secondary text-lg px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-teal">
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}