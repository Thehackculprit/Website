import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import Link from 'next/link';

export default function ServicesPage() {
  const services = [
    {
      id: 'software-development',
      icon: '💻',
      title: 'Custom Software Development',
      description: 'Build robust, scalable software solutions tailored to your unique business requirements. Our expert team develops enterprise applications, APIs, and integrated systems that drive operational efficiency and business growth.',
      detailedDescription: 'From concept to deployment, we follow industry best practices to deliver high-quality software solutions. Our development process ensures reliability, security, and scalability while maintaining flexibility for future enhancements.',
      subServices: [
        { name: 'Enterprise Applications', description: 'Custom ERP, CRM, and business process automation solutions' },
        { name: 'API Development', description: 'RESTful and GraphQL APIs for seamless system integration' },
        { name: 'System Integration', description: 'Connect disparate systems for unified business operations' }
      ],
      technologies: ['Java', 'Python', '.NET', 'Node.js', 'React', 'Angular'],
      process: ['Requirements Analysis', 'System Design', 'Development', 'Testing', 'Deployment', 'Maintenance']
    },
    {
      id: 'web-development',
      icon: '🌐',
      title: 'Web Development',
      description: 'Create stunning, high-performance web applications that deliver exceptional user experiences. From corporate websites to complex web applications, we build solutions that engage and convert.',
      detailedDescription: 'Our web development combines cutting-edge technologies with user-centric design principles. We focus on performance, SEO optimization, and cross-browser compatibility to ensure your web presence stands out.',
      subServices: [
        { name: 'Corporate Websites', description: 'Professional websites that reflect your brand identity' },
        { name: 'Web Applications', description: 'Complex business applications with advanced functionality' },
        { name: 'E-commerce Platforms', description: 'Secure, scalable online stores with payment integration' },
        { name: 'Progressive Web Apps', description: 'App-like experiences with web technology' }
      ],
      technologies: ['React', 'Next.js', 'Angular', 'Vue.js', 'TypeScript', 'Tailwind CSS'],
      process: ['UX/UI Design', 'Frontend Development', 'Backend Integration', 'Performance Optimization', 'SEO Implementation', 'Testing']
    },
    {
      id: 'mobile-development',
      icon: '📱',
      title: 'Mobile App Development',
      description: 'Develop native and cross-platform mobile applications that deliver seamless experiences across all devices. Our mobile solutions combine innovation with user-centric design.',
      detailedDescription: 'From iOS to Android and cross-platform solutions, we create mobile apps that users love. Our focus on performance, security, and intuitive design ensures high user engagement and retention.',
      subServices: [
        { name: 'iOS Apps', description: 'Native iPhone and iPad applications with Swift' },
        { name: 'Android Apps', description: 'Native Android applications with Kotlin and Java' },
        { name: 'Hybrid Apps', description: 'Cross-platform solutions for cost-effective development' },
        { name: 'React Native', description: 'Native-like performance with JavaScript development' }
      ],
      technologies: ['Swift', 'Kotlin', 'React Native', 'Flutter', 'Xamarin', 'Ionic'],
      process: ['Concept Validation', 'UI/UX Design', 'App Development', 'Testing', 'App Store Deployment', 'Maintenance']
    },
    {
      id: 'cybersecurity',
      icon: '🔒',
      title: 'Cybersecurity Services',
      description: 'Protect your digital assets with enterprise-grade security solutions. Our comprehensive cybersecurity services ensure compliance, threat prevention, and incident response.',
      detailedDescription: 'In today\'s digital landscape, security is paramount. We provide end-to-end security services including risk assessment, penetration testing, and 24/7 monitoring to keep your business protected.',
      subServices: [
        { name: 'Security Audits', description: 'Comprehensive assessment of security vulnerabilities and risks' },
        { name: 'Penetration Testing', description: 'Ethical hacking to identify and fix security weaknesses' },
        { name: 'Compliance Management', description: 'ISO 27001, SOC 2, GDPR compliance and certification' },
        { name: 'Incident Response', description: '24/7 monitoring and rapid response to security incidents' }
      ],
      technologies: ['SIEM Tools', 'Firewall Management', 'Encryption Technologies', 'Vulnerability Scanners', 'Security Analytics'],
      process: ['Risk Assessment', 'Security Planning', 'Implementation', 'Monitoring', 'Incident Response', 'Compliance Auditing']
    },
    {
      id: 'ai-solutions',
      icon: '🤖',
      title: 'AI & Machine Learning Solutions',
      description: 'Transform your business with intelligent automation and predictive analytics powered by cutting-edge AI technologies. Our AI solutions drive efficiency and innovation.',
      detailedDescription: 'Harness the power of artificial intelligence to automate processes, gain insights, and create competitive advantages. From machine learning models to NLP solutions, we deliver tangible AI value.',
      subServices: [
        { name: 'Predictive Analytics', description: 'Forecast trends and outcomes with ML-powered insights' },
        { name: 'Computer Vision', description: 'Image recognition, object detection, and visual AI solutions' },
        { name: 'Natural Language Processing', description: 'Chatbots, sentiment analysis, and text processing' },
        { name: 'Chatbot Development', description: 'Intelligent conversational interfaces for customer service' }
      ],
      technologies: ['TensorFlow', 'PyTorch', 'OpenAI API', 'GPT Models', 'Scikit-learn', 'Hugging Face'],
      process: ['Data Analysis', 'Model Development', 'Training', 'Deployment', 'Monitoring', 'Optimization']
    },
    {
      id: 'cloud-devops',
      icon: '☁️',
      title: 'Cloud & DevOps',
      description: 'Accelerate your cloud journey with modern infrastructure and automated deployment pipelines. Our cloud and DevOps services ensure scalability and reliability.',
      detailedDescription: 'Transform your IT infrastructure with cloud-native solutions and DevOps best practices. We help you achieve faster deployment cycles, better reliability, and cost optimization.',
      subServices: [
        { name: 'Cloud Migration', description: 'Seamless migration to AWS, Azure, or Google Cloud' },
        { name: 'Infrastructure as Code', description: 'Automated infrastructure provisioning and management' },
        { name: 'CI/CD Pipelines', description: 'Automated testing, building, and deployment workflows' },
        { name: 'Containerization', description: 'Docker and Kubernetes for application portability' }
      ],
      technologies: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Jenkins', 'Terraform'],
      process: ['Cloud Assessment', 'Architecture Design', 'Migration Planning', 'Implementation', 'Optimization', 'Monitoring']
    },
    {
      id: 'data-analytics',
      icon: '📊',
      title: 'Data Analytics',
      description: 'Transform raw data into actionable insights with comprehensive analytics solutions. Our data analytics services enable data-driven decision making.',
      detailedDescription: 'Unlock the full potential of your data with advanced analytics and visualization solutions. From big data processing to real-time dashboards, we help you make informed business decisions.',
      subServices: [
        { name: 'Business Intelligence', description: 'Interactive dashboards and reporting solutions' },
        { name: 'Big Data Processing', description: 'Handle massive datasets with distributed computing' },
        { name: 'Data Visualization', description: 'Turn complex data into intuitive visual representations' },
        { name: 'Predictive Modeling', description: 'Forecast business metrics and trends with statistical models' }
      ],
      technologies: ['Power BI', 'Tableau', 'Apache Spark', 'Hadoop', 'Python Data Science', 'R'],
      process: ['Data Collection', 'Data Cleaning', 'Analysis', 'Visualization', 'Insight Generation', 'Reporting']
    },
    {
      id: 'ui-ux-design',
      icon: '🎨',
      title: 'UI/UX Design',
      description: 'Create exceptional user experiences with research-driven design. Our UI/UX services ensure your digital products are intuitive, accessible, and engaging.',
      detailedDescription: 'User experience is at the heart of successful digital products. Our design process combines user research, creative design, and usability testing to deliver delightful experiences.',
      subServices: [
        { name: 'User Research', description: 'Deep understanding of user needs and behaviors' },
        { name: 'Wireframing & Prototyping', description: 'Interactive prototypes for design validation' },
        { name: 'Design Systems', description: 'Consistent design language across all products' },
        { name: 'Accessibility Design', description: 'WCAG compliant designs for inclusive experiences' }
      ],
      technologies: ['Figma', 'Adobe XD', 'Sketch', 'InVision', 'Principle', 'Zeplin'],
      process: ['Research', 'Ideation', 'Design', 'Testing', 'Iteration', 'Implementation Support']
    },
    {
      id: 'it-consulting',
      icon: '💼',
      title: 'IT Consulting',
      description: 'Strategic technology consulting to align IT with business goals. Our consulting services guide digital transformation and technology optimization.',
      detailedDescription: 'Navigate the complex technology landscape with expert guidance. Our consultants help you make informed technology decisions that drive business value and competitive advantage.',
      subServices: [
        { name: 'Digital Strategy', description: 'Comprehensive technology roadmap for business growth' },
        { name: 'Technology Roadmap', description: 'Long-term technology planning and architecture' },
        { name: 'Process Optimization', description: 'Streamline business processes with technology' },
        { name: 'Vendor Selection', description: 'Objective evaluation and selection of technology partners' }
      ],
      technologies: ['Enterprise Architecture', 'TOGAF', 'ITIL', 'Agile Methodologies', 'Strategic Planning'],
      process: ['Assessment', 'Strategy Development', 'Planning', 'Implementation Guidance', 'Monitoring', 'Continuous Improvement']
    }
  ];

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <HeroSection
        title="Comprehensive Technology Services"
        subtitle="End-to-end solutions from strategy to implementation - empowering your digital transformation journey"
        backgroundImage={false}
      />

      {/* Services Overview */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
              Our Service Portfolio
            </h2>
            <p className="text-xl text-gray-text max-w-3xl mx-auto fade-in-up">
              Complete technology solutions designed to address every aspect of your digital transformation needs
            </p>
          </div>

          {/* Quick Service Links */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {services.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="px-4 py-2 bg-light-blue text-navy rounded-full hover:bg-teal hover:text-white transition-colors duration-300 text-sm font-medium"
              >
                {service.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      {services.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={`section-padding ${index % 2 === 0 ? 'bg-white' : 'bg-light-blue'}`}
        >
          <div className="container">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-start gap-8">
                {/* Service Header */}
                <div className="w-24 h-24 bg-gradient-to-br from-teal to-navy rounded-2xl flex items-center justify-center text-3xl text-white flex-shrink-0">
                  {service.icon}
                </div>

                <div className="flex-1">
                  <h3 className="text-3xl font-bold text-navy mb-4">{service.title}</h3>
                  <p className="text-lg text-gray-text leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <p className="text-gray-text leading-relaxed mb-8">
                    {service.detailedDescription}
                  </p>

                  {/* Sub-services */}
                  <div className="mb-8">
                    <h4 className="text-xl font-bold text-navy mb-4">Services Include</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {service.subServices.map((subService, subIndex) => (
                        <div key={subIndex} className="flex gap-3">
                          <div className="w-2 h-2 bg-teal rounded-full mt-2 flex-shrink-0"></div>
                          <div>
                            <h5 className="font-semibold text-navy mb-1">{subService.name}</h5>
                            <p className="text-sm text-gray-text">{subService.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mb-8">
                    <h4 className="text-xl font-bold text-navy mb-4">Technologies & Tools</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-4 py-2 bg-teal/10 text-teal font-medium rounded-full border border-teal/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Process */}
                  <div className="mb-8">
                    <h4 className="text-xl font-bold text-navy mb-4">Our Process</h4>
                    <div className="flex flex-wrap gap-3">
                      {service.process.map((step, stepIndex) => (
                        <div
                          key={stepIndex}
                          className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-gray-200"
                        >
                          <div className="w-6 h-6 bg-teal text-white rounded-full flex items-center justify-center text-xs font-bold">
                            {stepIndex + 1}
                          </div>
                          <span className="text-sm font-medium">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div>
                    <a
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="btn-primary"
                    >
                      Discuss Your Requirements
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-teal to-navy text-white">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 fade-in-up">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl mb-8 fade-in-up max-w-3xl mx-auto">
              Let's discuss how our services can help you achieve your digital transformation goals
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in-up">
              <Link href="/contact" className="btn-primary bg-white text-navy hover:bg-blue-50 text-lg px-8 py-4 shadow-xl">
                Start Your Project
              </Link>
              <Link href="/products" className="btn-secondary text-lg px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-teal">
                View Our Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}