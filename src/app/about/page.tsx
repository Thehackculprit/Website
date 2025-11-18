import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import Link from 'next/link';

export default function AboutPage() {
  const timeline = [
    {
      year: '2009',
      title: 'Founded',
      description: 'Hack Culprit started as a platform focused on technology education and skill development.'
    },
    {
      year: '2014',
      title: 'AICTE Recognition',
      description: 'Received official recognition from All India Council for Technical Education.'
    },
    {
      year: '2018',
      title: 'Corporate Expansion',
      description: 'Expanded from educational platform to full IT services provider for businesses.'
    },
    {
      year: '2021',
      title: 'Digital Transformation',
      description: 'Launched comprehensive digital transformation services and AI solutions.'
    },
    {
      year: '2024',
      title: 'Enterprise Excellence',
      description: 'Achieved ISO 27001 certification and expanded to enterprise-level solutions.'
    }
  ];

  const coreValues = [
    {
      icon: '🎯',
      title: 'Innovation',
      description: 'We embrace cutting-edge technologies and creative solutions to solve complex business challenges.'
    },
    {
      icon: '🤝',
      title: 'Integrity',
      description: 'We build trust through transparency, ethical practices, and accountability in all our engagements.'
    },
    {
      icon: '🚀',
      title: 'Excellence',
      description: 'We strive for the highest standards in quality, performance, and customer satisfaction.'
    },
    {
      icon: '💡',
      title: 'Knowledge',
      description: 'We continuously learn and share expertise to empower our team and clients.'
    },
    {
      icon: '🌱',
      title: 'Growth',
      description: 'We foster growth for our clients, team members, and community through sustainable practices.'
    },
    {
      icon: '🔗',
      title: 'Partnership',
      description: 'We believe in long-term relationships built on mutual trust and shared success.'
    }
  ];

  const leadership = [
    {
      name: 'Arun Sharma',
      title: 'CEO & Founder',
      bio: 'Visionary leader with 20+ years of experience in technology and business transformation. Passionate about leveraging technology to solve real-world business challenges.',
      expertise: ['Strategic Planning', 'Digital Transformation', 'Technology Leadership']
    },
    {
      name: 'Priya Nair',
      title: 'CTO',
      bio: 'Technology expert specializing in AI, cloud computing, and enterprise architecture. Led successful digital transformation projects for Fortune 500 companies.',
      expertise: ['AI & ML', 'Cloud Architecture', 'Enterprise Solutions']
    },
    {
      name: 'Raj Kumar',
      title: 'VP Operations',
      bio: 'Operational excellence expert with 15+ years of experience in scaling IT operations and ensuring service delivery excellence.',
      expertise: ['Operations Management', 'Quality Assurance', 'Process Optimization']
    },
    {
      name: 'Anita Desai',
      title: 'VP Human Resources',
      bio: 'People-focused leader passionate about building inclusive work cultures and talent development programs that drive organizational success.',
      expertise: ['Talent Development', 'Culture Building', 'HR Strategy']
    }
  ];

  const certifications = [
    {
      name: 'AICTE Approved',
      description: 'Official recognition from All India Council for Technical Education',
      image: '📜'
    },
    {
      name: 'MSME Certified',
      description: 'Micro, Small and Medium Enterprises Government Certification',
      image: '🏭'
    },
    {
      name: 'ISO 27001:2022',
      description: 'Information Security Management System Certification',
      image: '🔐'
    },
    {
      name: 'ISO 9001:2015',
      description: 'Quality Management System Certification',
      image: '✅'
    }
  ];

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <HeroSection
        title="About Hack Culprit"
        subtitle="From educational platform to enterprise technology partner - Our journey of innovation and excellence"
        primaryCTA={{
          text: 'Join Our Team',
          href: '/careers'
        }}
        secondaryCTA={{
          text: 'Contact Us',
          href: '/contact'
        }}
      />

      {/* Company Story Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
                Our Corporate Journey
              </h2>
              <p className="text-xl text-gray-text fade-in-up">
                From humble beginnings to becoming a trusted technology partner for enterprises worldwide
              </p>
            </div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-teal h-full hidden md:block"></div>

              <div className="space-y-12">
                {timeline.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-center fade-in-up ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    <div className="md:w-1/2 pr-8">
                      <div className={`text-center md:text-${index % 2 === 0 ? 'right' : 'left'}`}>
                        <h3 className="text-2xl font-bold text-teal mb-2">{item.year}</h3>
                        <h4 className="text-xl font-semibold text-navy mb-3">{item.title}</h4>
                        <p className="text-gray-text leading-relaxed">{item.description}</p>
                      </div>
                    </div>

                    <div className="md:w-12 h-12 bg-teal rounded-full flex items-center justify-center text-white font-bold shadow-lg mx-auto md:mx-0 my-4 md:my-0">
                      {index + 1}
                    </div>

                    <div className="md:w-1/2 md:pl-8"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="section-padding bg-light-blue">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-12 fade-in-up">
              Mission, Vision & Values
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
              <div className="fade-in-up">
                <div className="w-20 h-20 bg-gradient-to-br from-teal to-navy rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl text-white">🎯</span>
                </div>
                <h3 className="text-2xl font-bold text-navy mb-4">Our Mission</h3>
                <p className="text-gray-text leading-relaxed text-lg">
                  To empower businesses with innovative technology solutions that drive growth and transformation while maintaining the highest standards of security and reliability.
                </p>
              </div>

              <div className="fade-in-up">
                <div className="w-20 h-20 bg-gradient-to-br from-teal to-navy rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl text-white">🔮</span>
                </div>
                <h3 className="text-2xl font-bold text-navy mb-4">Our Vision</h3>
                <p className="text-gray-text leading-relaxed text-lg">
                  To become the most trusted technology partner for organizations worldwide, enabling digital excellence through cutting-edge solutions and unparalleled service quality.
                </p>
              </div>
            </div>

            {/* Core Values */}
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-navy mb-8 fade-in-up">Core Values</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {coreValues.map((value, index) => (
                <div key={index} className="text-center fade-in-up">
                  <div className="w-16 h-16 bg-teal rounded-full flex items-center justify-center text-2xl text-white mx-auto mb-4">
                    {value.icon}
                  </div>
                  <h4 className="text-xl font-bold text-navy mb-3">{value.title}</h4>
                  <p className="text-gray-text leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
              Leadership Team
            </h2>
            <p className="text-xl text-gray-text fade-in-up">
              Meet the visionaries steering Hack Culprit towards excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((leader, index) => (
              <div key={index} className="text-center fade-in-up">
                <div className="w-32 h-32 bg-gradient-to-br from-teal to-navy rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl text-white font-bold">
                    {leader.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-navy mb-2">{leader.name}</h3>
                <p className="text-teal font-medium mb-4">{leader.title}</p>
                <p className="text-gray-text leading-relaxed mb-4">{leader.bio}</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {leader.expertise.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 bg-light-blue text-navy text-xs font-medium rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Recognition Section */}
      <section className="section-padding bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
              Certifications & Recognition
            </h2>
            <p className="text-xl text-gray-text fade-in-up">
              Official certifications and industry recognition that validate our commitment to excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, index) => (
              <div key={index} className="text-center fade-in-up">
                <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center text-5xl shadow-lg mx-auto mb-4 hover:shadow-xl transition-shadow duration-300">
                  {cert.image}
                </div>
                <h3 className="text-lg font-bold text-navy mb-3">{cert.name}</h3>
                <p className="text-gray-text leading-relaxed">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Culture Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
                Life at Hack Culprit
              </h2>
              <p className="text-xl text-gray-text fade-in-up">
                Where innovation meets collaboration and growth meets opportunity
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {[
                {
                  icon: '🏢',
                  title: 'Work Environment',
                  description: 'Modern, collaborative workspaces designed to foster creativity and productivity. Flexible work arrangements and state-of-the-art technology infrastructure.'
                },
                {
                  icon: '📚',
                  title: 'Learning & Development',
                  description: 'Continuous learning opportunities through training programs, certifications, workshops, and knowledge sharing sessions to keep our team at the cutting edge.'
                },
                {
                  icon: '⚖️',
                  title: 'Work-Life Balance',
                  description: 'We believe in sustainable productivity with flexible hours, remote work options, wellness programs, and comprehensive benefits.'
                },
                {
                  icon: '🎉',
                  title: 'Team Culture',
                  description: 'Regular team events, celebrations, hackathons, and social activities that build lasting relationships and foster a sense of community.'
                }
              ].map((culture, index) => (
                <div key={index} className="flex gap-4 fade-in-up">
                  <div className="w-16 h-16 bg-teal rounded-xl flex items-center justify-center text-2xl text-white flex-shrink-0">
                    {culture.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-navy mb-2">{culture.title}</h3>
                    <p className="text-gray-text leading-relaxed">{culture.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center fade-in-up">
              <Link href="/careers" className="btn-primary text-lg px-8 py-4">
                Join Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}