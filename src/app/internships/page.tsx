import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import ContactForm from '@/components/ContactForm';
import Link from 'next/link';

export default function InternshipsPage() {
  const technicalDomains = [
    {
      name: 'Software Development',
      icon: '💻',
      description: 'Learn modern software development with hands-on projects in web, mobile, and enterprise applications.',
      skills: ['JavaScript', 'Python', 'Java', 'React', 'Node.js', 'Database Design'],
      duration: '3-6 months'
    },
    {
      name: 'Web Development',
      icon: '🌐',
      description: 'Master frontend and backend web technologies while building real-world web applications.',
      skills: ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB', 'API Design'],
      duration: '3-6 months'
    },
    {
      name: 'Mobile Development',
      icon: '📱',
      description: 'Develop iOS and Android applications using native and cross-platform technologies.',
      skills: ['Swift', 'Kotlin', 'React Native', 'Flutter', 'Mobile UI/UX', 'App Store Deployment'],
      duration: '4-6 months'
    },
    {
      name: 'AI & Machine Learning',
      icon: '🤖',
      description: 'Explore artificial intelligence and machine learning with practical projects and real datasets.',
      skills: ['Python', 'TensorFlow', 'PyTorch', 'Data Analysis', 'NLP', 'Computer Vision'],
      duration: '6 months'
    },
    {
      name: 'Cybersecurity',
      icon: '🔒',
      description: 'Learn cybersecurity fundamentals and practical skills for protecting digital infrastructure.',
      skills: ['Network Security', 'Ethical Hacking', 'Security Audits', 'Cryptography', 'SIEM Tools'],
      duration: '4-6 months'
    },
    {
      name: 'Cloud Computing',
      icon: '☁️',
      description: 'Gain hands-on experience with cloud platforms and modern DevOps practices.',
      skills: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'CI/CD', 'Infrastructure as Code'],
      duration: '4-6 months'
    },
    {
      name: 'Data Science',
      icon: '📊',
      description: 'Work with real data to develop analytical skills and build data-driven solutions.',
      skills: ['Python', 'R', 'Statistics', 'Data Visualization', 'Machine Learning', 'Big Data'],
      duration: '6 months'
    }
  ];

  const nonTechnicalDomains = [
    {
      name: 'UI/UX Design',
      icon: '🎨',
      description: 'Learn user-centered design principles and create beautiful, functional digital experiences.',
      skills: ['Design Thinking', 'Figma', 'Adobe XD', 'User Research', 'Prototyping', 'Design Systems'],
      duration: '3-4 months'
    },
    {
      name: 'Digital Marketing',
      icon: '📢',
      description: 'Master digital marketing strategies and campaign management for modern businesses.',
      skills: ['SEO', 'Social Media', 'Content Marketing', 'Analytics', 'PPC Advertising', 'Email Marketing'],
      duration: '3-4 months'
    },
    {
      name: 'Business Development',
      icon: '💼',
      description: 'Develop business acumen and learn client relationship management strategies.',
      skills: ['Sales Strategy', 'Client Relations', 'Market Research', 'Negotiation', 'Business Analytics', 'Presentation Skills'],
      duration: '3-6 months'
    },
    {
      name: 'Project Management',
      icon: '📋',
      description: 'Learn project management methodologies and lead technology projects to successful completion.',
      skills: ['Agile', 'Scrum', 'JIRA', 'Risk Management', 'Team Leadership', 'Stakeholder Management'],
      duration: '4-6 months'
    },
    {
      name: 'Quality Assurance',
      icon: '✅',
      description: 'Master software testing methodologies and ensure product quality and reliability.',
      skills: ['Manual Testing', 'Automation Testing', 'Test Planning', 'Bug Tracking', 'Performance Testing', 'API Testing'],
      duration: '3-4 months'
    }
  ];

  const benefits = [
    {
      icon: '🎓',
      title: 'AICTE Certification',
      description: 'Officially recognized internship certificate from All India Council for Technical Education, enhancing your academic and professional profile.'
    },
    {
      icon: '👨‍🏫',
      title: 'Industry Mentorship',
      description: 'One-on-one mentorship from experienced professionals who guide your learning and career development throughout the internship.'
    },
    {
      icon: '🛠️',
      title: 'Hands-on Projects',
      description: 'Work on real projects with actual clients, building practical experience that employers value.'
    },
    {
      icon: '💰',
      title: 'Competitive Stipend',
      description: 'Earn performance-based stipend that rewards your skills and contribution, with potential for full-time offers.'
    },
    {
      icon: '📜',
      title: 'Recommendation Letters',
      description: 'Receive strong recommendation letters from mentors and project managers for future job applications.'
    },
    {
      icon: '🎯',
      title: 'Career Support',
      description: 'Get job placement assistance, interview preparation, and access to our network of hiring partners.'
    }
  ];

  const selectionProcess = [
    {
      step: 1,
      title: 'Application Screening',
      description: 'Our team reviews your application, academic background, and skills to determine initial eligibility for the internship program.',
      duration: '1-2 weeks'
    },
    {
      step: 2,
      title: 'Technical Assessment',
      description: 'Complete online assessment tests based on your chosen domain to evaluate your technical knowledge and problem-solving skills.',
      duration: '1 week'
    },
    {
      step: 3,
      title: 'Interview Round',
      description: 'Virtual or in-person interviews with domain experts to discuss your skills, interests, and career goals.',
      duration: '1-2 weeks'
    },
    {
      step: 4,
      title: 'Final Selection',
      description: 'Successful candidates receive internship offers with domain assignments, start dates, and program details.',
      duration: '1 week'
    },
    {
      step: 5,
      title: 'Onboarding',
      description: 'Comprehensive orientation program including training, project assignment, and mentor introduction.',
      duration: '1 week'
    }
  ];

  const faqs = [
    {
      question: 'Who is eligible for the internship program?',
      answer: 'Students currently enrolled in undergraduate or graduate programs in Computer Science, IT, Engineering, or related fields. Graduates within 12 months are also eligible. Minimum 60% academic record required.'
    },
    {
      question: 'What is the duration of the internship program?',
      answer: 'We offer flexible durations: 3 months for basic programs, 6 months for comprehensive programs, and 12 months for advanced research projects. Duration can be extended based on performance.'
    },
    {
      question: 'Is the internship paid? What is the stipend amount?',
      answer: 'Yes, all internships are paid. Stipend ranges from ₹8,000 to ₹25,000 per month depending on domain, duration, and performance. Exceptional performers may receive additional bonuses.'
    },
    {
      question: 'Is the AICTE certificate recognized by universities and employers?',
      answer: 'Absolutely! Our AICTE approval ensures the certificate is recognized by all universities and valued by employers across India and internationally. It carries significant weight in academic and professional settings.'
    },
    {
      question: 'What are the working hours and schedule?',
      answer: 'Flexible schedule with 4-6 hours per day during regular business hours (10 AM - 7 PM IST). We accommodate academic schedules and exam periods with adjusted hours.'
    },
    {
      question: 'Will I get a job offer after the internship?',
      answer: 'Top-performing interns (top 20%) receive pre-placement offers for full-time positions. All interns get priority consideration for open roles and assistance with job applications.'
    },
    {
      question: 'What kind of projects will I work on?',
      answer: 'Real client projects and internal product development. You\'ll contribute to actual software products, websites, mobile apps, or AI systems that are deployed and used by customers.'
    },
    {
      question: 'Is remote work available?',
      answer: 'Yes, we offer hybrid and fully remote options. However, we recommend in-person attendance for mentorship benefits and networking opportunities.'
    }
  ];

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <HeroSection
        title="AICTE-Approved Internship Programs"
        subtitle="Build your career with industry-relevant skills, hands-on experience, and official certification"
        primaryCTA={{
          text: 'Apply Now',
          href: '#registration'
        }}
        secondaryCTA={{
          text: 'Explore Domains',
          href: '#domains'
        }}
      />

      {/* AICTE Approval Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-32 h-32 bg-gradient-to-br from-teal to-navy rounded-full flex items-center justify-center text-5xl text-white mx-auto mb-8">
              📜
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6 fade-in-up">
              Industry-Academia Partnership Initiative
            </h2>
            <p className="text-xl text-gray-text leading-relaxed mb-8 fade-in-up">
              Hack Culprit is officially approved by the All India Council for Technical Education (AICTE)
              to provide industry-relevant internship programs that bridge the gap between academic learning
              and professional requirements.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  icon: '✅',
                  title: 'AICTE Approved',
                  description: 'Official recognition ensuring quality and validity of your internship experience'
                },
                {
                  icon: '🎓',
                  title: 'Academic Credit',
                  description: 'Many universities accept our internships for academic credit requirements'
                },
                {
                  icon: '🌟',
                  title: 'Industry Recognized',
                  description: 'Certificate valued by employers across technology sectors'
                }
              ].map((benefit, index) => (
                <div key={index} className="text-center fade-in-up">
                  <div className="w-16 h-16 bg-teal rounded-full flex items-center justify-center text-2xl text-white mx-auto mb-4">
                    {benefit.icon}
                  </div>
                  <h3 className="text-lg font-bold text-navy mb-2">{benefit.title}</h3>
                  <p className="text-gray-text leading-relaxed">{benefit.description}</p>
                </div>
              ))}
            </div>

            <div className="bg-light-blue rounded-2xl p-8 fade-in-up">
              <h3 className="text-2xl font-bold text-navy mb-4">Program Highlights</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  'Real-world project experience with actual clients',
                  'Professional mentorship from industry experts',
                  'Hands-on training with cutting-edge technologies',
                  'Professional development workshops and seminars',
                  'Networking opportunities with industry professionals',
                  'Certificate of completion with AICTE endorsement'
                ].map((highlight, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-teal rounded-full flex items-center justify-center text-white text-xs font-bold mt-1 flex-shrink-0">
                      ✓
                    </div>
                    <span className="text-gray-text">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Available Domains Section */}
      <section id="domains" className="section-padding bg-light-blue">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
              Available Internship Domains
            </h2>
            <p className="text-xl text-gray-text fade-in-up">
              Choose from technical and non-technical domains based on your interests and career goals
            </p>
          </div>

          {/* Technical Domains */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-navy mb-8 text-center fade-in-up">
              Technical Internships
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {technicalDomains.map((domain, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 hover:shadow-xl transition-shadow duration-300 fade-in-up">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-teal to-navy rounded-xl flex items-center justify-center text-2xl text-white mr-4">
                      {domain.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-navy">{domain.name}</h4>
                      <span className="text-sm text-teal font-medium">{domain.duration}</span>
                    </div>
                  </div>
                  <p className="text-gray-text leading-relaxed mb-4">
                    {domain.description}
                  </p>
                  <div className="mb-4">
                    <h5 className="font-semibold text-navy mb-2">Skills You'll Learn:</h5>
                    <div className="flex flex-wrap gap-2">
                      {domain.skills.slice(0, 3).map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-3 py-1 bg-teal/10 text-teal text-xs font-medium rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                      {domain.skills.length > 3 && (
                        <span className="px-3 py-1 bg-teal/10 text-teal text-xs font-medium rounded-full">
                          +{domain.skills.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                  <button className="w-full btn-secondary text-sm">
                    Apply for {domain.name}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Non-Technical Domains */}
          <div>
            <h3 className="text-2xl font-bold text-navy mb-8 text-center fade-in-up">
              Non-Technical Internships
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {nonTechnicalDomains.map((domain, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 hover:shadow-xl transition-shadow duration-300 fade-in-up">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-teal to-navy rounded-xl flex items-center justify-center text-2xl text-white mr-4">
                      {domain.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-navy">{domain.name}</h4>
                      <span className="text-sm text-teal font-medium">{domain.duration}</span>
                    </div>
                  </div>
                  <p className="text-gray-text leading-relaxed mb-4">
                    {domain.description}
                  </p>
                  <div className="mb-4">
                    <h5 className="font-semibold text-navy mb-2">Skills You'll Learn:</h5>
                    <div className="flex flex-wrap gap-2">
                      {domain.skills.slice(0, 3).map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-3 py-1 bg-teal/10 text-teal text-xs font-medium rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                      {domain.skills.length > 3 && (
                        <span className="px-3 py-1 bg-teal/10 text-teal text-xs font-medium rounded-full">
                          +{domain.skills.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                  <button className="w-full btn-secondary text-sm">
                    Apply for {domain.name}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
              Internship Benefits
            </h2>
            <p className="text-xl text-gray-text fade-in-up">
              Comprehensive support and growth opportunities throughout your internship journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center card fade-in-up">
                <div className="w-20 h-20 bg-gradient-to-br from-teal to-navy rounded-full flex items-center justify-center text-3xl text-white mx-auto mb-6">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-navy mb-4">{benefit.title}</h3>
                <p className="text-gray-text leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selection Process Section */}
      <section className="section-padding bg-light-blue">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
                Selection Process
              </h2>
              <p className="text-xl text-gray-text fade-in-up">
                Our transparent and merit-based selection process ensures the best candidates are chosen
              </p>
            </div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-teal h-full hidden md:block"></div>

              <div className="space-y-12">
                {selectionProcess.map((step, index) => (
                  <div
                    key={step.step}
                    className={`flex items-center fade-in-up ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    <div className="md:w-1/2 pr-8">
                      <div className={`text-center md:text-${index % 2 === 0 ? 'right' : 'left'}`}>
                        <h3 className="text-xl font-bold text-teal mb-2">
                          Step {step.step}: {step.title}
                        </h3>
                        <p className="text-gray-text leading-relaxed mb-2">
                          {step.description}
                        </p>
                        <span className="px-3 py-1 bg-white text-teal text-sm font-medium rounded-full">
                          Duration: {step.duration}
                        </span>
                      </div>
                    </div>

                    <div className="md:w-12 h-12 bg-teal rounded-full flex items-center justify-center text-white font-bold shadow-lg mx-auto md:mx-0 my-4 md:my-0">
                      {step.step}
                    </div>

                    <div className="md:w-1/2 md:pl-8"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-gray-text fade-in-up">
                Everything you need to know about our internship program
              </p>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="card fade-in-up">
                  <details className="group">
                    <summary className="flex justify-between items-center cursor-pointer font-bold text-navy text-lg p-4 hover:text-teal transition-colors">
                      {faq.question}
                      <svg
                        className="w-5 h-5 transform group-open:rotate-180 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </summary>
                    <div className="px-4 pb-4">
                      <p className="text-gray-text leading-relaxed pt-2">
                        {faq.answer}
                      </p>
                    </div>
                  </details>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <p className="text-gray-text mb-4">
                Have more questions? We're here to help.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="mailto:internships@hackculprit.com" className="btn-primary">
                  Email Us
                </Link>
                <Link href="tel:+919876543210" className="btn-secondary">
                  Call: +91 98765 43210
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Form Section */}
      <section id="registration" className="section-padding bg-gray-50">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
                Ready to Start Your Journey?
              </h2>
              <p className="text-xl text-gray-text fade-in-up">
                Apply now and take the first step towards a successful technology career
              </p>
            </div>

            <ContactForm
              formType="internships"
              title="Internship Application"
              subtitle="Tell us about your educational background and preferred domain"
            />
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="section-padding bg-gradient-to-r from-teal to-navy text-white">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 fade-in-up">
              Need More Information?
            </h2>
            <p className="text-xl mb-8 fade-in-up max-w-3xl mx-auto">
              Our internship coordinators are available to answer your questions and guide you through the application process
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  icon: '✉️',
                  title: 'Email Support',
                  info: 'internships@hackculprit.com',
                  description: 'Get detailed program information'
                },
                {
                  icon: '📞',
                  title: 'Phone Support',
                  info: '+91 98765 43210',
                  description: 'Mon-Fri, 9 AM - 6 PM IST'
                },
                {
                  icon: '📍',
                  title: 'Office Visit',
                  info: 'Tech Park, Noida',
                  description: 'Schedule an in-person meeting'
                }
              ].map((contact, index) => (
                <div key={index} className="text-center fade-in-up">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-2xl text-white mx-auto mb-4">
                    {contact.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{contact.title}</h3>
                  <p className="text-lg mb-1">{contact.info}</p>
                  <p className="text-sm text-white/80">{contact.description}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in-up">
              <Link href="/careers" className="btn-primary bg-white text-navy hover:bg-blue-50 text-lg px-8 py-4 shadow-xl">
                View Full-Time Positions
              </Link>
              <Link href="/contact" className="btn-secondary text-lg px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-teal">
                General Inquiry
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}