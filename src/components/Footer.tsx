import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Products', href: '/products' },
    { name: 'Careers', href: '/careers' },
    { name: 'Internships', href: '/internships' },
  ];

  const services = [
    { name: 'Software Development', href: '/services#software-development' },
    { name: 'Web Development', href: '/services#web-development' },
    { name: 'Mobile App Development', href: '/services#mobile-development' },
    { name: 'Cybersecurity', href: '/services#cybersecurity' },
    { name: 'AI & Machine Learning', href: '/services#ai-solutions' },
    { name: 'Cloud & DevOps', href: '/services#cloud-devops' },
  ];

  const socialLinks = [
    { name: 'LinkedIn', href: 'https://linkedin.com/company/hackculprit', icon: '📇' },
    { name: 'Twitter', href: 'https://twitter.com/hackculprit', icon: '🐦' },
    { name: 'Facebook', href: 'https://facebook.com/hackculprit', icon: '📘' },
    { name: 'Instagram', href: 'https://instagram.com/hackculprit', icon: '📷' },
    { name: 'YouTube', href: 'https://youtube.com/hackculprit', icon: '📹' },
  ];

  return (
    <footer className="bg-navy text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* About Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-teal rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">HC</span>
              </div>
              <span className="text-2xl font-bold">Hack Culprit</span>
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed">
              AICTE-approved IT services partner empowering businesses with cutting-edge technology solutions
              including AI, Cybersecurity, Software Development, and Cloud Computing for SMEs, Enterprise, and Startups.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-teal/20 hover:bg-teal rounded-full flex items-center justify-center transition-colors duration-300"
                  aria-label={social.name}
                >
                  <span className="text-lg">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-teal">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-teal transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-teal">Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-gray-300 hover:text-teal transition-colors duration-300"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-teal">Contact Us</h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-start space-x-2">
                <span className="text-teal mt-1">📍</span>
                <div>
                  <p className="font-medium">Corporate Office</p>
                  <p className="text-sm">
                    Tech Park, Sector 125<br />
                    Noida, Uttar Pradesh 201301<br />
                    India
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-teal">📞</span>
                <div>
                  <p className="text-sm">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-teal">✉️</span>
                <div>
                  <p className="text-sm">info@hackculprit.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} Hack Culprit. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <Link href="/terms" className="text-gray-400 hover:text-teal transition-colors duration-300">
                Terms of Service
              </Link>
              <Link href="/privacy" className="text-gray-400 hover:text-teal transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link href="/cookies" className="text-gray-400 hover:text-teal transition-colors duration-300">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;