import Link from 'next/link';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  primaryCTA?: {
    text: string;
    href: string;
  };
  secondaryCTA?: {
    text: string;
    href: string;
  };
  backgroundImage?: boolean;
  trustIndicators?: string[];
}

const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  subtitle,
  primaryCTA,
  secondaryCTA,
  backgroundImage = true,
  trustIndicators,
}) => {
  return (
    <section className={`relative min-h-screen flex items-center justify-center overflow-hidden ${
      backgroundImage ? 'bg-gradient-to-br from-navy via-teal to-primary-blue' : 'bg-light-blue'
    }`}>
      {/* Background Pattern */}
      {backgroundImage && (
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>
      )}

      {/* Floating Elements */}
      {backgroundImage && (
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full float-animation"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-white/10 rounded-full float-animation" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-white/10 rounded-full float-animation" style={{ animationDelay: '4s' }}></div>
        </div>
      )}

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className={`text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight fade-in-up ${
            backgroundImage ? 'text-white' : 'text-navy'
          }`}>
            {title}
          </h1>

          <p className={`text-xl md:text-2xl mb-8 leading-relaxed fade-in-up max-w-3xl mx-auto ${
            backgroundImage ? 'text-blue-100' : 'text-gray-text'
          }`}>
            {subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 fade-in-up">
            {primaryCTA && (
              <Link
                href={primaryCTA.href}
                className="btn-primary bg-white text-navy hover:bg-blue-50 text-lg px-8 py-4 shadow-xl"
              >
                {primaryCTA.text}
              </Link>
            )}

            {secondaryCTA && (
              <Link
                href={secondaryCTA.href}
                className={`btn-secondary text-lg px-8 py-4 border-2 ${
                  backgroundImage
                    ? 'border-white text-white hover:bg-white hover:text-navy'
                    : 'border-navy text-navy hover:bg-navy hover:text-white'
                }`}
              >
                {secondaryCTA.text}
              </Link>
            )}
          </div>

          {/* Trust Indicators */}
          {trustIndicators && (
            <div className="flex flex-wrap justify-center items-center gap-8 fade-in-up">
              {trustIndicators.map((indicator, index) => (
                <div
                  key={index}
                  className={`text-sm md:text-base font-medium ${
                    backgroundImage ? 'text-blue-100' : 'text-gray-text'
                  }`}
                >
                  {indicator}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className={`w-6 h-10 border-2 rounded-full ${
          backgroundImage ? 'border-white/50' : 'border-navy/30'
        }`}>
          <div className={`w-1 h-3 rounded-full mx-auto mt-2 ${
            backgroundImage ? 'bg-white/50' : 'bg-navy/30'
          }`}></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;