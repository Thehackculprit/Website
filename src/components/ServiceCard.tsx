import Link from 'next/link';

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  href: string;
  technologies?: string[];
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  icon,
  title,
  description,
  href,
  technologies,
}) => {
  return (
    <div className="card group hover:border-teal border-2 border-transparent">
      <div className="flex items-center mb-4">
        <div className="w-16 h-16 bg-gradient-to-br from-teal to-navy rounded-xl flex items-center justify-center text-2xl text-white group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
      </div>

      <h3 className="text-xl font-bold text-navy mb-3 group-hover:text-teal transition-colors duration-300">
        {title}
      </h3>

      <p className="text-gray-text mb-4 leading-relaxed">
        {description}
      </p>

      {technologies && technologies.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.slice(0, 3).map((tech, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-light-blue text-navy text-xs font-medium rounded-full"
            >
              {tech}
            </span>
          ))}
          {technologies.length > 3 && (
            <span className="px-3 py-1 bg-light-blue text-navy text-xs font-medium rounded-full">
              +{technologies.length - 3}
            </span>
          )}
        </div>
      )}

      <Link
        href={href}
        className="inline-flex items-center text-teal font-medium hover:text-navy transition-colors duration-300"
      >
        Learn More
        <svg
          className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform duration-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </Link>
    </div>
  );
};

export default ServiceCard;