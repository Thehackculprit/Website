import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import ServiceCard from '@/components/ServiceCard';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import Link from 'next/link';

export default function Home() {
  const services = [
    {
      icon: '🤖',
      title: 'AI & Machine Learning Solutions',
      description: 'Transform your business with intelligent automation and predictive analytics powered by cutting-edge AI technologies.',
      href: '/services#ai-solutions',
      technologies: ['TensorFlow', 'PyTorch', 'OpenAI']
    },
    {
      icon: '🔒',
      title: 'Cybersecurity Services',
      description: 'Protect your digital assets with enterprise-grade security solutions and compliance frameworks.',
      href: '/services#cybersecurity',
      technologies: ['ISO 27001', 'SOC 2', 'GDPR']
    },
    {
      icon: '💻',
      title: 'Custom Software Development',
      description: 'Build tailored software solutions that address your unique business challenges and drive growth.',
      href: '/services#software-development',
      technologies: ['Java', 'Python', '.NET']
    },
    {
      icon: '☁️',
      title: 'Cloud & DevOps',
      description: 'Accelerate your cloud journey with modern infrastructure and automated deployment pipelines.',
      href: '/services#cloud-devops',
      technologies: ['AWS', 'Azure', 'Docker']
    },
    {
      icon: '🌐',
      title: 'Web Development',
      description: 'Create stunning, high-performance web applications that deliver exceptional user experiences.',
      href: '/services#web-development',
      technologies: ['React', 'Next.js', 'TypeScript']
    },
    {
      icon: '📱',
      title: 'Mobile App Development',
      description: 'Develop native and cross-platform mobile applications that engage users across all devices.',
      href: '/services#mobile-development',
      technologies: ['React Native', 'Flutter', 'Swift']
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      company: 'Tech Innovations Inc.',
      role: 'CTO',
      testimonial: 'Hack Culprit transformed our digital infrastructure. Their AI solutions increased our efficiency by 40% within 6 months.'
    },
    {
      id: 2,
      name: 'Michael Chen',
      company: 'Global Finance Corp',
      role: 'IT Director',
      testimonial: 'The cybersecurity team at Hack Culprit is exceptional. They helped us achieve ISO 27001 compliance seamlessly.'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      company: 'StartUp Hub',
      role: 'CEO',
      testimonial: 'Their mobile app development exceeded our expectations. The app has received 5-star ratings from day one.'
    },
    {
      id: 4,
      name: 'David Kumar',
      company: 'Retail Solutions Ltd',
      role: 'VP Operations',
      testimonial: 'The cloud migration was flawless. Zero downtime and improved system performance by 60%.'
    },
    {
      id: 5,
      name: 'Lisa Wang',
      company: 'Healthcare Plus',
      role: 'Digital Lead',
      testimonial: 'Their web development team created an amazing patient portal that improved patient satisfaction significantly.'
    },
    {
      id: 6,
      name: 'James Thompson',
      company: 'Manufacturing Pro',
      role: 'CEO',
      testimonial: 'Custom software development solved our inventory management challenges. Excellent return on investment.'
    }
  ];

  const partners = [
    { name: 'TechCorp', logo: 'TC' },
    { name: 'InnovateLabs', logo: 'IL' },
    { name: 'GlobalSystems', logo: 'GS' },
    { name: 'DataDriven', logo: 'DD' },
    { name: 'CloudFirst', logo: 'CF' },
    { name: 'SecureNet', logo: 'SN' }
  ];

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <HeroSection
        title="Transform Your Business with Cutting-Edge Technology Solutions"
        subtitle="AICTE-Approved IT Services Partner for SMEs, Enterprise & Startups"
        primaryCTA={{
          text: 'Explore Services',
          href: '/services'
        }}
        secondaryCTA={{
          text: 'Schedule Consultation',
          href: '/contact'
        }}
        trustIndicators={['15+ Years Experience', '500+ Projects', 'AICTE Certified', 'ISO 27001']}
      />

      {/* Key Services Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
              Our Key Services
            </h2>
            <p className="text-xl text-gray-text max-w-3xl mx-auto fade-in-up">
              Comprehensive technology solutions designed to accelerate your digital transformation journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                {...service}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="btn-primary btn-lg">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding bg-light-blue">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
              Why Choose Hack Culprit
            </h2>
            <p className="text-xl text-gray-text max-w-3xl mx-auto fade-in-up">
              We deliver exceptional value through expertise, innovation, and commitment to your success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: '✓',
                title: 'AICTE Approved & Certified',
                description: 'Recognized by the All India Council for Technical Education for excellence in IT education and training.'
              },
              {
                icon: '👥',
                title: 'Industry Expert Professionals',
                description: 'Our team comprises seasoned professionals with 15+ years of experience across diverse technologies.'
              },
              {
                icon: '🛡️',
                title: 'Secure & Reliable Solutions',
                description: 'Enterprise-grade security frameworks ensuring your data and systems are protected at all times.'
              },
              {
                icon: '🕐',
                title: '24/7 Dedicated Support',
                description: 'Round-the-clock technical support to ensure your business operations run smoothly without interruption.'
              }
            ].map((feature, index) => (
              <div key={index} className="text-center fade-in-up">
                <div className="w-16 h-16 bg-teal rounded-full flex items-center justify-center text-2xl text-white mx-auto mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-text leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client & Partner Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
              Trusted by Leading Organizations Across Industries
            </h2>
            <p className="text-xl text-gray-text fade-in-up">
              We partner with industry leaders to drive digital excellence
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="flex items-center justify-center h-20 bg-gray-50 rounded-lg hover:bg-teal hover:text-white transition-all duration-300 cursor-pointer group"
              >
                <div className="text-2xl font-bold text-gray-400 group-hover:text-white">
                  {partner.logo}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-text fade-in-up">
              Real stories from businesses we've helped transform
            </p>
          </div>

          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section-padding bg-gradient-to-r from-teal to-navy text-white">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 fade-in-up">
              Ready to Accelerate Your Digital Transformation?
            </h2>
            <p className="text-xl mb-8 fade-in-up max-w-3xl mx-auto">
              Let's discuss how our technology solutions can help your business achieve new heights
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in-up">
              <Link href="/contact" className="btn-primary bg-white text-navy hover:bg-blue-50 text-lg px-8 py-4 shadow-xl">
                Get Started Today
              </Link>
              <Link href="/services" className="btn-secondary text-lg px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-teal">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
