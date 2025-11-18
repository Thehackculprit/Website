import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import ContactForm from '@/components/ContactForm';
import Link from 'next/link';

export default function CareersPage() {
  const cultureHighlights = [
    {
      icon: '💡',
      title: 'Innovation',
      description: 'We foster a culture of creativity and forward-thinking. Team members are encouraged to experiment, learn new technologies, and contribute innovative ideas that drive business growth.'
    },
    {
      icon: '📚',
      title: 'Learning Opportunities',
      description: 'Continuous professional development is at our core. We provide access to online courses, certifications, conferences, and internal knowledge sharing programs to help you grow.'
    },
    {
      icon: '⚖️',
      title: 'Work-Life Balance',
      description: 'We believe in sustainable work practices with flexible hours, remote work options, generous leave policies, and wellness programs that support your personal and professional life.'
    },
    {
      icon: '📈',
      title: 'Growth Path',
      description: 'Clear career progression paths with regular performance reviews, skill development plans, and internal mobility opportunities. Your growth is our priority.'
    }
  ];

  const employeeBenefits = [
    {
      category: 'Health & Wellness',
      icon: '❤️',
      benefits: [
        'Comprehensive health insurance for you and your family',
        'Mental health support and counseling services',
        'Fitness benefits and gym membership',
        'Regular health check-ups and wellness programs'
      ]
    },
    {
      category: 'Professional Growth',
      icon: '🚀',
      benefits: [
        'Annual training budget of $2000 per employee',
        'Conference attendance and external certifications',
        'Internal mentorship and knowledge sharing programs',
        'Access to premium online learning platforms'
      ]
    },
    {
      category: 'Work Environment',
      icon: '🏢',
      benefits: [
        'Flexible working hours and hybrid work options',
        'Modern, comfortable office spaces',
        'State-of-the-art equipment and tools',
        'Collaborative and inclusive work culture'
      ]
    },
    {
      category: 'Financial Benefits',
      icon: '💰',
      benefits: [
        'Competitive salary packages with performance bonuses',
        'Employee stock options and retirement plans',
        'Transportation and meal allowances',
        'Employee referral and recognition programs'
      ]
    }
  ];

  const openRoles = [
    {
      id: 1,
      title: 'Senior Software Engineer',
      department: 'Engineering',
      location: 'Noida, India / Remote',
      experience: '5+ years',
      type: 'Full-time',
      description: 'We are looking for experienced software engineers to join our product development team. You will work on cutting-edge projects using modern technologies and best practices.',
      requirements: [
        '5+ years of experience in software development',
        'Strong proficiency in JavaScript/TypeScript, React, Node.js',
        'Experience with cloud platforms (AWS/Azure)',
        'Understanding of software architecture and design patterns',
        'Strong problem-solving and communication skills'
      ],
      responsibilities: [
        'Design and develop scalable software applications',
        'Collaborate with cross-functional teams',
        'Write clean, maintainable code with comprehensive testing',
        'Mentor junior developers and conduct code reviews',
        'Participate in architectural decisions and technical planning'
      ]
    },
    {
      id: 2,
      title: 'UI/UX Designer',
      department: 'Design',
      location: 'Noida, India',
      experience: '3+ years',
      type: 'Full-time',
      description: 'Join our creative team to design exceptional user experiences for our digital products. You will work on web, mobile, and enterprise applications.',
      requirements: [
        '3+ years of experience in UI/UX design',
        'Proficiency in Figma, Adobe XD, and design tools',
        'Strong portfolio showcasing design process and outcomes',
        'Understanding of user research and usability testing',
        'Knowledge of responsive design and accessibility standards'
      ],
      responsibilities: [
        'Create wireframes, prototypes, and high-fidelity designs',
        'Conduct user research and usability testing',
        'Develop and maintain design systems and style guides',
        'Collaborate with developers to ensure design implementation',
        'Stay updated with design trends and best practices'
      ]
    },
    {
      id: 3,
      title: 'DevOps Engineer',
      department: 'Engineering',
      location: 'Noida, India / Remote',
      experience: '4+ years',
      type: 'Full-time',
      description: 'Help us build and maintain scalable infrastructure solutions. You will work on CI/CD pipelines, cloud infrastructure, and automation tools.',
      requirements: [
        '4+ years of experience in DevOps or related roles',
        'Strong knowledge of cloud platforms (AWS, Azure, GCP)',
        'Experience with containerization (Docker, Kubernetes)',
        'Proficiency in CI/CD tools (Jenkins, GitLab CI)',
        'Scripting skills in Python, Bash, or PowerShell'
      ],
      responsibilities: [
        'Design and implement CI/CD pipelines',
        'Manage cloud infrastructure and ensure high availability',
        'Automate deployment and monitoring processes',
        'Implement infrastructure as code using Terraform',
        'Troubleshoot and resolve infrastructure issues'
      ]
    },
    {
      id: 4,
      title: 'Business Development Manager',
      department: 'Sales',
      location: 'Noida, India',
      experience: '5+ years',
      type: 'Full-time',
      description: 'Drive business growth by identifying new opportunities and building relationships with potential clients. You will be responsible for the complete sales cycle.',
      requirements: [
        '5+ years of experience in B2B sales or business development',
        'Strong understanding of IT services and technology solutions',
        'Excellent communication and negotiation skills',
        'Proven track record of meeting sales targets',
        'Ability to work independently and manage multiple accounts'
      ],
      responsibilities: [
        'Identify and qualify new business opportunities',
        'Build and maintain relationships with prospective clients',
        'Conduct product demonstrations and solution presentations',
        'Prepare proposals and negotiate contracts',
        'Collaborate with technical teams to create tailored solutions'
      ]
    },
    {
      id: 5,
      title: 'Product Manager',
      department: 'Operations',
      location: 'Noida, India',
      experience: '4+ years',
      type: 'Full-time',
      description: 'Lead product development initiatives from concept to launch. You will work closely with engineering, design, and business teams to deliver value to customers.',
      requirements: [
        '4+ years of experience in product management',
        'Strong understanding of software development lifecycle',
        'Experience with product discovery and user research',
        'Excellent analytical and problem-solving skills',
        'Ability to translate business requirements into product specifications'
      ],
      responsibilities: [
        'Define product vision and roadmap',
        'Conduct market research and competitive analysis',
        'Create and maintain product backlog and user stories',
        'Work with engineering teams to ensure timely delivery',
        'Analyze product performance and user feedback'
      ]
    },
    {
      id: 6,
      title: 'HR Manager',
      department: 'Management',
      location: 'Noida, India',
      experience: '6+ years',
      type: 'Full-time',
      description: 'Lead HR initiatives and talent development programs. You will be responsible for recruitment, employee engagement, and organizational development.',
      requirements: [
        '6+ years of experience in HR management',
        'Strong knowledge of HR policies and labor laws',
        'Experience in talent acquisition and employee development',
        'Excellent interpersonal and communication skills',
        'MBA in HR or related field preferred'
      ],
      responsibilities: [
        'Oversee recruitment and onboarding processes',
        'Develop and implement HR policies and procedures',
        'Manage performance appraisal and development programs',
        'Handle employee relations and conflict resolution',
        'Ensure compliance with labor laws and regulations'
      ]
    }
  ];

  const jobCategories = ['All', 'Engineering', 'Design', 'Sales', 'Operations', 'Management'];
  const experienceLevels = ['All', 'Entry Level', 'Mid Level', 'Senior Level', 'Manager'];
  const jobTypes = ['All', 'Full-time', 'Part-time', 'Contract', 'Internship'];

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <HeroSection
        title="Build Your Career with Hack Culprit"
        subtitle="Join a team where innovation meets opportunity and where your growth is our priority"
        primaryCTA={{
          text: 'View Open Positions',
          href: '#open-roles'
        }}
        secondaryCTA={{
          text: 'Life at Hack Culprit',
          href: '#culture'
        }}
      />

      {/* Life at Hack Culprit Section */}
      <section id="culture" className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
              Life at Hack Culprit
            </h2>
            <p className="text-xl text-gray-text fade-in-up">
              Where passion meets purpose and innovation becomes part of your daily routine
            </p>
          </div>

          {/* Culture Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {cultureHighlights.map((highlight, index) => (
              <div key={index} className="text-center fade-in-up">
                <div className="w-20 h-20 bg-gradient-to-br from-teal to-navy rounded-full flex items-center justify-center text-3xl text-white mx-auto mb-6">
                  {highlight.icon}
                </div>
                <h3 className="text-xl font-bold text-navy mb-4">{highlight.title}</h3>
                <p className="text-gray-text leading-relaxed">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>

          {/* Photo Gallery Section (Placeholder) */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-navy mb-8 text-center fade-in-up">
              Our Team in Action
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((item) => (
                <div key={item} className="card fade-in-up">
                  <div className="h-48 bg-gradient-to-br from-teal to-navy rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-6xl text-white">
                      {item === 1 ? '🏢' : item === 2 ? '👥' : '🎉'}
                    </span>
                  </div>
                  <p className="text-center text-gray-text">
                    {item === 1 ? 'Modern office environment' :
                     item === 2 ? 'Team collaboration' :
                     'Celebrating success together'}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Employee Testimonials */}
          <div>
            <h3 className="text-2xl font-bold text-navy mb-8 text-center fade-in-up">
              What Our Team Says
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  name: 'Priya Sharma',
                  role: 'Senior Software Engineer',
                  quote: 'Hack Culprit has provided me with incredible opportunities to grow professionally while working on challenging projects that make a real impact.'
                },
                {
                  name: 'Rahul Verma',
                  role: 'Product Manager',
                  quote: 'The collaborative culture and focus on innovation make this the perfect place to build products that customers love.'
                },
                {
                  name: 'Anita Patel',
                  role: 'UI/UX Designer',
                  quote: 'I love the creative freedom and support for continuous learning. The company truly invests in our growth.'
                }
              ].map((testimonial, index) => (
                <div key={index} className="card fade-in-up">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-teal rounded-full flex items-center justify-center text-white font-bold mr-3">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h4 className="font-bold text-navy">{testimonial.name}</h4>
                      <p className="text-sm text-teal">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-text italic">"{testimonial.quote}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-light-blue">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
              Comprehensive Benefits Package
            </h2>
            <p className="text-xl text-gray-text fade-in-up">
              We invest in our team members with benefits that support your well-being and growth
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {employeeBenefits.map((category, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 fade-in-up">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-teal rounded-xl flex items-center justify-center text-2xl text-white mr-4">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold text-navy">{category.category}</h3>
                </div>
                <ul className="space-y-3">
                  {category.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-teal rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-text">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles Section */}
      <section id="open-roles" className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
              Open Positions
            </h2>
            <p className="text-xl text-gray-text fade-in-up">
              Find the perfect role to match your skills and aspirations
            </p>
          </div>

          {/* Filters */}
          <div className="bg-light-blue rounded-xl p-6 mb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-navy mb-2">Department</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal focus:border-transparent">
                  {jobCategories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-navy mb-2">Experience Level</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal focus:border-transparent">
                  {experienceLevels.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-navy mb-2">Job Type</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal focus:border-transparent">
                  {jobTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Job Listings */}
          <div className="space-y-6">
            {openRoles.map((job) => (
              <div key={job.id} className="card hover:border-teal transition-colors duration-300 fade-in-up">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-navy mb-2">{job.title}</h3>
                    <p className="text-gray-text mb-4">{job.description}</p>

                    <div className="flex flex-wrap gap-4 text-sm">
                      <span className="px-3 py-1 bg-teal/10 text-teal rounded-full font-medium">
                        {job.department}
                      </span>
                      <span className="px-3 py-1 bg-light-blue text-navy rounded-full">
                        📍 {job.location}
                      </span>
                      <span className="px-3 py-1 bg-light-blue text-navy rounded-full">
                        💼 {job.type}
                      </span>
                      <span className="px-3 py-1 bg-light-blue text-navy rounded-full">
                        📊 {job.experience}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button className="px-6 py-3 bg-teal text-white rounded-lg hover:bg-navy transition-colors duration-300">
                      View Details
                    </button>
                    <button className="px-6 py-3 bg-light-blue text-navy rounded-lg hover:bg-teal hover:text-white transition-colors duration-300">
                      Apply Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-text mb-4">
              Don't see the perfect fit? We're always looking for talented people.
            </p>
            <Link href="/contact" className="text-teal font-medium hover:text-navy">
              Send us your resume for future opportunities →
            </Link>
          </div>
        </div>
      </section>

      {/* Application Form Section */}
      <section className="section-padding bg-gray-50">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
                Ready to Join Us?
              </h2>
              <p className="text-xl text-gray-text fade-in-up">
                Submit your application and take the first step towards an exciting career
              </p>
            </div>

            <ContactForm
              formType="careers"
              title="Apply for a Position"
              subtitle="Tell us about yourself and why you'd be a great addition to our team"
            />
          </div>
        </div>
      </section>

      {/* Culture CTA */}
      <section className="section-padding bg-gradient-to-r from-teal to-navy text-white">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 fade-in-up">
              Ready to Accelerate Your Career?
            </h2>
            <p className="text-xl mb-8 fade-in-up max-w-3xl mx-auto">
              Join a team where your ideas matter, your growth is supported, and you make a real impact
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in-up">
              <Link href="/internships" className="btn-primary bg-white text-navy hover:bg-blue-50 text-lg px-8 py-4 shadow-xl">
                View Internships
              </Link>
              <Link href="#culture" className="btn-secondary text-lg px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-teal">
                Learn About Culture
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}