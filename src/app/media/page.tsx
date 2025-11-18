import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import Link from 'next/link';

export default function MediaPage() {
  const newsArticles = [
    {
      id: 1,
      title: 'Hack Culprit Achieves ISO 27001:2022 Certification',
      category: 'Company News',
      date: 'October 15, 2024',
      readTime: '3 min read',
      summary: 'Hack Culprit successfully achieves ISO 27001:2022 certification, demonstrating commitment to information security management and client data protection.',
      featuredImage: '🏆',
      tags: ['Certification', 'Security', 'Achievement']
    },
    {
      id: 2,
      title: 'Launch of AI Resume Screening System Revolutionizes Recruitment',
      category: 'Product Launch',
      date: 'October 5, 2024',
      readTime: '5 min read',
      summary: 'Our new AI-powered resume screening system reduces recruitment time by 80% while improving candidate quality through intelligent ranking.',
      featuredImage: '🤖',
      tags: ['AI', 'Product Launch', 'Innovation']
    },
    {
      id: 3,
      title: 'Strategic Partnership with Global Finance Corp',
      category: 'Partnership',
      date: 'September 28, 2024',
      readTime: '4 min read',
      summary: 'Hack Culprit signs strategic partnership agreement with Global Finance Corp to provide comprehensive digital transformation services.',
      featuredImage: '🤝',
      tags: ['Partnership', 'Digital Transformation', 'Enterprise']
    }
  ];

  const industryNews = [
    {
      id: 1,
      title: 'AI in Enterprise: Latest Trends and Adoption Rates',
      date: 'October 12, 2024',
      source: 'TechCrunch',
      summary: 'New report shows 65% of enterprises have adopted AI solutions in some form, with machine learning leading adoption.'
    },
    {
      id: 2,
      title: 'Cybersecurity Threats Increase by 45% in 2024',
      date: 'October 8, 2024',
      source: 'Security Week',
      summary: 'Industry report reveals significant increase in cybersecurity threats, emphasizing need for robust security measures.'
    },
    {
      id: 3,
      title: 'Cloud Computing Market to Reach $1.2 Trillion by 2028',
      date: 'October 3, 2024',
      source: 'Gartner',
      summary: 'Market analysis predicts continued growth in cloud computing adoption across enterprise sectors.'
    }
  ];

  const techBlogs = [
    {
      id: 1,
      title: 'Building Scalable Microservices Architecture with Node.js',
      author: 'Priya Sharma',
      role: 'Senior Software Engineer',
      date: 'October 10, 2024',
      readTime: '8 min read',
      summary: 'Learn best practices for designing and implementing scalable microservices using Node.js, Express, and modern deployment strategies.',
      featuredImage: '🏗️',
      tags: ['Node.js', 'Microservices', 'Architecture', 'Backend'],
      difficulty: 'Intermediate'
    },
    {
      id: 2,
      title: 'React Performance Optimization: Advanced Techniques',
      author: 'Rahul Verma',
      role: 'Frontend Lead',
      date: 'October 5, 2024',
      readTime: '12 min read',
      summary: 'Deep dive into React performance optimization techniques including code splitting, lazy loading, and state management best practices.',
      featuredImage: '⚡',
      tags: ['React', 'Performance', 'Frontend', 'JavaScript'],
      difficulty: 'Advanced'
    },
    {
      id: 3,
      title: 'Implementing CI/CD Pipelines with Docker and Jenkins',
      author: 'Anita Desai',
      role: 'DevOps Engineer',
      date: 'September 28, 2024',
      readTime: '10 min read',
      summary: 'Complete guide to setting up automated deployment pipelines using Docker containers and Jenkins for continuous integration.',
      featuredImage: '🔄',
      tags: ['DevOps', 'Docker', 'Jenkins', 'CI/CD'],
      difficulty: 'Intermediate'
    },
    {
      id: 4,
      title: 'Machine Learning for Business: A Practical Guide',
      author: 'Arjun Kumar',
      role: 'ML Engineer',
      date: 'September 20, 2024',
      readTime: '15 min read',
      summary: 'Comprehensive guide to implementing machine learning solutions for business problems, from data preparation to deployment.',
      featuredImage: '🧠',
      tags: ['Machine Learning', 'Python', 'Business Intelligence', 'Data Science'],
      difficulty: 'Advanced'
    }
  ];

  const caseStudies = [
    {
      id: 1,
      title: 'How Global Finance Corp Reduced Processing Time by 60%',
      client: 'Global Finance Corp',
      industry: 'Banking & Finance',
      solution: 'Custom Software Development',
      results: [
        '60% reduction in processing time',
        '85% improvement in system efficiency',
        '40% reduction in operational costs',
        '99.9% system uptime achieved'
      ],
      testimonial: 'Hack Culprit transformed our core banking systems. Their expertise and dedication exceeded our expectations.',
      duration: '6 months',
      technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'React', 'Docker'],
      featuredImage: '🏦'
    },
    {
      id: 2,
      title: 'E-commerce Success Story: Retail Solutions Ltd',
      client: 'Retail Solutions Ltd',
      industry: 'E-commerce & Retail',
      solution: 'Web Development & Cloud Migration',
      results: [
        '150% increase in online sales',
        '99.99% website uptime',
        '50% faster page load times',
        '30% improvement in conversion rate'
      ],
      testimonial: 'The new e-commerce platform transformed our business. Sales have skyrocketed and customers love the experience.',
      duration: '4 months',
      technologies: ['Next.js', 'Node.js', 'MongoDB', 'AWS', 'Redis'],
      featuredImage: '🛒'
    }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Webinar: AI in Business Transformation',
      date: 'November 5, 2024',
      time: '3:00 PM - 4:30 PM IST',
      type: 'Webinar',
      description: 'Join our experts to learn how AI can drive business transformation and competitive advantage.',
      speaker: 'Priya Nair, CTO',
      registrationLink: '#',
      featuredImage: '🎥'
    },
    {
      id: 2,
      title: 'Tech Conference 2024',
      date: 'November 15-16, 2024',
      time: '9:00 AM - 6:00 PM IST',
      type: 'Conference',
      location: 'Noida, India',
      description: 'Two-day technology conference featuring industry leaders, workshops, and networking opportunities.',
      speakers: ['Multiple Industry Experts'],
      registrationLink: '#',
      featuredImage: '🎤'
    },
    {
      id: 3,
      title: 'DevOps Workshop',
      date: 'November 22, 2024',
      time: '10:00 AM - 5:00 PM IST',
      type: 'Workshop',
      location: 'Hack Culprit Office, Noida',
      description: 'Hands-on workshop covering modern DevOps practices, CI/CD pipelines, and infrastructure as code.',
      speaker: 'Anita Desai, DevOps Engineer',
      registrationLink: '#',
      featuredImage: '🛠️'
    }
  ];

  const pastEvents = [
    {
      id: 1,
      title: 'Startup Meetup September 2024',
      date: 'September 25, 2024',
      type: 'Meetup',
      summary: 'Successful startup meetup with 150+ attendees, featuring pitches from 20 startups and networking sessions.',
      attendance: '150+ attendees',
      featuredImage: '🚀'
    },
    {
      id: 2,
      title: 'AI & ML Summit 2024',
      date: 'August 15-16, 2024',
      type: 'Summit',
      summary: 'Two-day summit on artificial intelligence and machine learning, with workshops and expert talks.',
      attendance: '300+ participants',
      featuredImage: '🤖'
    }
  ];

  const categories = [
    { name: 'Technology', count: 45 },
    { name: 'Business', count: 28 },
    { name: 'Company News', count: 15 },
    { name: 'Events', count: 12 },
    { name: 'Case Studies', count: 18 },
    { name: 'Thought Leadership', count: 22 }
  ];

  const tags = [
    'AI', 'Machine Learning', 'Cybersecurity', 'Cloud Computing', 'DevOps',
    'React', 'Node.js', 'Python', 'Java', 'Web Development',
    'Mobile Apps', 'Digital Transformation', 'Innovation', 'Strategy'
  ];

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <HeroSection
        title="Media & Insights Hub"
        subtitle="Stay updated with latest technology trends, company news, and industry insights"
        backgroundImage={false}
      />

      {/* Categories and Tags Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Categories */}
            <div>
              <h3 className="text-xl font-bold text-navy mb-4 fade-in-up">Categories</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <div
                    key={category.name}
                    className="flex justify-between items-center p-3 bg-light-blue rounded-lg hover:bg-teal hover:text-white transition-colors duration-300 cursor-pointer fade-in-up"
                  >
                    <span className="font-medium">{category.name}</span>
                    <span className="text-sm text-gray-text group-hover:text-white">
                      {category.count} articles
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Popular Tags */}
            <div>
              <h3 className="text-xl font-bold text-navy mb-4 fade-in-up">Popular Tags</h3>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-light-blue text-navy rounded-full text-sm font-medium hover:bg-teal hover:text-white transition-colors duration-300 cursor-pointer fade-in-up"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mt-8 fade-in-up">
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search articles, news, or topics..."
                  className="w-full px-12 py-4 border border-gray-300 rounded-full focus:ring-2 focus:ring-teal focus:border-transparent text-lg"
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                  <svg className="w-6 h-6 text-gray-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <button className="absolute right-2 top-1/2 transform -translate-y-1/2 px-6 py-2 bg-teal text-white rounded-full hover:bg-navy transition-colors duration-300">
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company News Section */}
      <section className="section-padding bg-light-blue">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
              Company News & Announcements
            </h2>
            <p className="text-xl text-gray-text fade-in-up">
              Latest updates about Hack Culprit's growth, achievements, and milestones
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsArticles.map((article) => (
              <div key={article.id} className="bg-white rounded-xl p-6 hover:shadow-xl transition-shadow duration-300 fade-in-up">
                <div className="w-16 h-16 bg-gradient-to-br from-teal to-navy rounded-lg flex items-center justify-center text-3xl text-white mb-4">
                  {article.featuredImage}
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-teal text-white text-xs font-medium rounded-full">
                    {article.category}
                  </span>
                  <span className="text-sm text-gray-text">{article.date}</span>
                </div>
                <h3 className="text-lg font-bold text-navy mb-3 hover:text-teal transition-colors cursor-pointer">
                  {article.title}
                </h3>
                <p className="text-gray-text leading-relaxed mb-4">
                  {article.summary}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {article.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-light-blue text-teal text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-sm text-gray-text">{article.readTime}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button className="btn-primary">View All News</button>
          </div>
        </div>
      </section>

      {/* Tech Blogs Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
              Technical Blogs & Tutorials
            </h2>
            <p className="text-xl text-gray-text fade-in-up">
              In-depth technical content written by our expert developers and engineers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {techBlogs.map((blog) => (
              <div key={blog.id} className="card hover:border-teal transition-colors duration-300 fade-in-up">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal to-navy rounded-lg flex items-center justify-center text-3xl text-white flex-shrink-0">
                    {blog.featuredImage}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-1 bg-teal/10 text-teal text-xs font-medium rounded-full">
                        {blog.difficulty}
                      </span>
                      <span className="text-sm text-gray-text">{blog.date}</span>
                      <span className="text-sm text-gray-text">•</span>
                      <span className="text-sm text-gray-text">{blog.readTime}</span>
                    </div>
                    <h3 className="text-lg font-bold text-navy mb-2 hover:text-teal transition-colors cursor-pointer">
                      {blog.title}
                    </h3>
                    <p className="text-gray-text leading-relaxed mb-3">
                      {blog.summary}
                    </p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-navy">{blog.author}</p>
                        <p className="text-xs text-gray-text">{blog.role}</p>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {blog.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-light-blue text-teal text-xs rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button className="btn-primary">Read All Blogs</button>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="section-padding bg-light-blue">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
              Success Stories & Case Studies
            </h2>
            <p className="text-xl text-gray-text fade-in-up">
              Real-world examples of how our solutions transform businesses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {caseStudies.map((study) => (
              <div key={study.id} className="bg-white rounded-2xl p-8 hover:shadow-xl transition-shadow duration-300 fade-in-up">
                <div className="flex items-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-teal to-navy rounded-xl flex items-center justify-center text-4xl text-white mr-4">
                    {study.featuredImage}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-navy">{study.client}</h3>
                    <p className="text-sm text-teal font-medium">{study.industry}</p>
                  </div>
                </div>

                <h4 className="text-lg font-bold text-navy mb-3">{study.title}</h4>
                <p className="text-gray-text mb-6">Solution: {study.solution}</p>

                <div className="mb-6">
                  <h5 className="font-semibold text-navy mb-3">Key Results:</h5>
                  <div className="grid grid-cols-2 gap-2">
                    {study.results.map((result, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-teal rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-gray-text">{result}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-light-blue rounded-lg p-4 mb-6">
                  <p className="text-gray-text italic">"{study.testimonial}"</p>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm text-gray-text">Duration: {study.duration}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {study.technologies.slice(0, 2).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-teal/10 text-teal text-xs rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="btn-primary">View All Case Studies</button>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 fade-in-up">
              Upcoming Events
            </h2>
            <p className="text-xl text-gray-text fade-in-up">
              Join our webinars, workshops, and conferences to stay ahead in technology
            </p>
          </div>

          {/* Upcoming Events */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="card hover:border-teal transition-colors duration-300 fade-in-up">
                <div className="w-16 h-16 bg-gradient-to-br from-teal to-navy rounded-lg flex items-center justify-center text-3xl text-white mx-auto mb-4">
                  {event.featuredImage}
                </div>
                <h3 className="text-lg font-bold text-navy mb-2">{event.title}</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-text">
                    <span>📅</span>
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-text">
                    <span>⏰</span>
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-text">
                    <span>🏷️</span>
                    <span>{event.type}</span>
                  </div>
                  {event.location && (
                    <div className="flex items-center gap-2 text-sm text-gray-text">
                      <span>📍</span>
                      <span>{event.location}</span>
                    </div>
                  )}
                </div>
                <p className="text-gray-text leading-relaxed mb-4">
                  {event.description}
                </p>
                {event.speaker && (
                  <div className="mb-4">
                    <span className="text-sm font-medium text-navy">Speaker: {event.speaker}</span>
                  </div>
                )}
                <button className="w-full btn-secondary">Register Now</button>
              </div>
            ))}
          </div>

          {/* Past Events */}
          <div>
            <h3 className="text-2xl font-bold text-navy mb-8 text-center fade-in-up">
              Past Events
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {pastEvents.map((event) => (
                <div key={event.id} className="card fade-in-up">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-teal to-navy rounded-lg flex items-center justify-center text-3xl text-white flex-shrink-0">
                      {event.featuredImage}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-navy mb-2">{event.title}</h4>
                      <div className="flex items-center gap-2 text-sm text-gray-text mb-2">
                        <span>📅</span>
                        <span>{event.date}</span>
                        <span>•</span>
                        <span>{event.type}</span>
                      </div>
                      <p className="text-gray-text leading-relaxed mb-2">
                        {event.summary}
                      </p>
                      <span className="text-sm text-teal font-medium">{event.attendance}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <button className="btn-primary">View All Events</button>
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="section-padding bg-gradient-to-r from-teal to-navy text-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 fade-in-up">
              Stay Updated with Our Newsletter
            </h2>
            <p className="text-xl mb-8 fade-in-up">
              Get the latest tech insights, company news, and event updates delivered to your inbox
            </p>
            <div className="max-w-xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-6 py-4 rounded-full text-navy focus:outline-none focus:ring-4 focus:ring-white/30"
                />
                <button className="btn-primary bg-white text-navy hover:bg-blue-50 px-8 py-4 shadow-xl">
                  Subscribe Now
                </button>
              </div>
              <p className="text-sm text-white/80 mt-4">
                Join 10,000+ professionals who trust our insights for career growth
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}