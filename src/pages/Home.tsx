import { Users, Shield, Heart, HandHeart, ArrowRight, Award, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';
import Hero from '../components/Hero';
import Footer from '../components/Footer';

export default function Home() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (marqueeRef.current) {
      marqueeRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (marqueeRef.current) {
      marqueeRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  const collectiveAgreements = [
    { name: 'Community Subsector Association', org: 'Community Subsector Association of Bargaining Agents' },
    { name: "Nurses' Bargaining", org: "Nurses' Bargaining Association" },
    { name: 'Health Science Professionals', org: "Health Science Professionals' Bargaining Association" },
    { name: 'Community Social Services', org: 'Community Social Services Bargaining Association' }
  ];

  const coreValues = [
    { icon: Users, name: 'Solidarity', description: 'Standing together for collective strength' },
    { icon: Shield, name: 'Equality', description: 'Fair treatment and opportunities for all' },
    { icon: Award, name: 'Democracy', description: 'Member-driven decision making' },
    { icon: Heart, name: 'Integrity', description: 'Honest and ethical representation' },
    { icon: HandHeart, name: 'Respect', description: 'Dignity for every worker' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Hero />

      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              We Represent<br />BC Harm Reduction Workers
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              As CUPE 5536, we stand with the dedicated individuals on the front lines of harm reduction across BC,
              ensuring they receive the fair wages, benefits, and respect they deserve.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#564090] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">What We Fight For</h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Our members are the backbone of overdose prevention sites, safe consumption spaces, and outreach programs,
              working tirelessly to support some of the most vulnerable populations in our communities.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-6">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Fair Wages & Equitable Conditions</h3>
              <p className="text-white/90 leading-relaxed">
                Harm Reduction Workers provide essential services — saving lives, reducing harm, and advocating for marginalized
                individuals. We ensure our members are fairly compensated for their skills, experience, and dedication.
              </p>
              <ul className="mt-6 space-y-2 text-white/90">
                <li className="flex items-center">
                  <ArrowRight className="h-5 w-5 mr-2 flex-shrink-0" />
                  <span>Fair wages</span>
                </li>
                <li className="flex items-center">
                  <ArrowRight className="h-5 w-5 mr-2 flex-shrink-0" />
                  <span>Job security</span>
                </li>
                <li className="flex items-center">
                  <ArrowRight className="h-5 w-5 mr-2 flex-shrink-0" />
                  <span>Comprehensive benefits</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-6">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Respect & Protection</h3>
              <p className="text-white/90 leading-relaxed">
                Our members work in challenging environments, often facing immense physical and emotional demands.
                We ensure they are supported, protected, and respected in their workplaces.
              </p>
              <ul className="mt-6 space-y-2 text-white/90">
                <li className="flex items-center">
                  <ArrowRight className="h-5 w-5 mr-2 flex-shrink-0" />
                  <span>Safe working conditions</span>
                </li>
                <li className="flex items-center">
                  <ArrowRight className="h-5 w-5 mr-2 flex-shrink-0" />
                  <span>Proper staffing levels</span>
                </li>
                <li className="flex items-center">
                  <ArrowRight className="h-5 w-5 mr-2 flex-shrink-0" />
                  <span>Mental health resources</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-6">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Voice for the Vulnerable</h3>
              <p className="text-white/90 leading-relaxed">
                We stand up for workers at the heart of harm reduction, advocating for policies that prioritize their
                well-being and the people they serve.
              </p>
              <ul className="mt-6 space-y-2 text-white/90">
                <li className="flex items-center">
                  <ArrowRight className="h-5 w-5 mr-2 flex-shrink-0" />
                  <span>Shelters</span>
                </li>
                <li className="flex items-center">
                  <ArrowRight className="h-5 w-5 mr-2 flex-shrink-0" />
                  <span>Community health centres</span>
                </li>
                <li className="flex items-center">
                  <ArrowRight className="h-5 w-5 mr-2 flex-shrink-0" />
                  <span>Street outreach programs</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center">
            <p className="text-2xl font-bold mb-4">
              Through advocacy, bargaining, and organizing, we ensure BC Harm Reduction Workers have the voice,
              resources, and support they need to continue their crucial work.
            </p>
            <p className="text-xl text-white/90">
              We believe that by standing together, we can build a stronger, safer, and more equitable society for everyone.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              CUPE 5536 Collective Agreements
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              CUPE 5536 members are covered by four provincial collective agreements in the health care and
              community social services sector, and are members of their respective bargaining associations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {collectiveAgreements.map((agreement, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 rounded-xl p-6 hover:border-[#564090] hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-[#564090] rounded-lg flex items-center justify-center mb-4">
                  <BookOpen className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{agreement.name}</h3>
                <p className="text-sm text-gray-600">{agreement.org}</p>
              </div>
            ))}
          </div>

          <div className="text-center bg-blue-50 border-l-4 border-blue-500 rounded-lg p-8">
            <p className="text-lg text-gray-700">
              <strong className="text-gray-900">CUPE 5536 defends these agreements</strong> to ensure our members' rights are upheld.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Within the broader labour movement, we advocate for the issues that matter to CUPE 5536 members and
              the communities they serve. Everything we do is grounded in CUPE's core values.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-8 mb-12">
            {coreValues.map((value, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-[#564090] to-[#4a3577] rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <value.icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{value.name}</h3>
                <p className="text-sm text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center bg-[#564090] text-white rounded-2xl p-12">
            <h3 className="text-3xl font-bold mb-4">A Commitment to Justice and Solidarity</h3>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              We are committed to promoting economic and social justice for all workers, everywhere.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">Chartered and Affiliated With</h2>

          <div className="mb-12 text-center">
            <p className="text-2xl font-bold text-gray-900 mb-6">Chartered by CUPE</p>
            <a
              href="https://cupe.ca/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block hover:opacity-80 transition-opacity"
            >
              <img
                src="/CUPE N.png"
                alt="CUPE National logo"
                className="h-24 w-auto mx-auto"
              />
            </a>
          </div>

          <div className="relative">
            <p className="text-2xl font-bold text-gray-900 text-center mb-8">Affiliated to</p>

            <div className="logo-marquee-wrapper">
              <button
                onClick={scrollLeft}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg rounded-full p-3 transition-all duration-300 hover:scale-110"
                aria-label="Scroll left"
              >
                <ChevronLeft className="h-6 w-6 text-[#564090]" />
              </button>

              <button
                onClick={scrollRight}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg rounded-full p-3 transition-all duration-300 hover:scale-110"
                aria-label="Scroll right"
              >
                <ChevronRight className="h-6 w-6 text-[#564090]" />
              </button>

              <div className="logo-marquee-container" ref={marqueeRef}>
                <div className="logo-marquee">
                <a
                  href="https://www.cupe.bc.ca/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="logo-item"
                >
                  <img
                    src="/CUPE BC Logo.png"
                    alt="CUPE BC logo"
                    className="h-20 w-auto object-contain"
                  />
                </a>
                <a
                  href="https://metro.cupe.ca/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="logo-item"
                >
                  <img
                    src="/CUPE Metro.png"
                    alt="CUPE Metro Vancouver logo"
                    className="h-20 w-auto object-contain"
                  />
                </a>
                <a
                  href="https://vdlc.ca/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="logo-item"
                >
                  <img
                    src="/VDLC Logo.png"
                    alt="Vancouver & District Labour Council logo"
                    className="h-20 w-auto object-contain"
                  />
                </a>
                <a
                  href="https://victorialabour.ca/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="logo-item"
                >
                  <img
                    src="/VLC logo.jpg"
                    alt="Victoria Labour Council logo"
                    className="h-20 w-auto object-contain"
                  />
                </a>
                <a
                  href="https://vidc.cupe.ca/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="logo-item"
                >
                  <img
                    src="/VIDC Logo.png"
                    alt="Vancouver Island District Council logo"
                    className="h-20 w-auto object-contain"
                  />
                </a>
                <a
                  href="https://bcchs.cupe.ca"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="logo-item"
                >
                  <img
                    src="/image copy copy copy.png"
                    alt="CUPE Community Health Services logo"
                    className="h-20 w-auto object-contain"
                  />
                </a>
                <a
                  href="https://www.cupe.bc.ca/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="logo-item"
                >
                  <img
                    src="/CUPE BC Logo.png"
                    alt="CUPE BC logo"
                    className="h-20 w-auto object-contain"
                  />
                </a>
                <a
                  href="https://metro.cupe.ca/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="logo-item"
                >
                  <img
                    src="/CUPE Metro.png"
                    alt="CUPE Metro Vancouver logo"
                    className="h-20 w-auto object-contain"
                  />
                </a>
                <a
                  href="https://vdlc.ca/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="logo-item"
                >
                  <img
                    src="/VDLC Logo.png"
                    alt="Vancouver & District Labour Council logo"
                    className="h-20 w-auto object-contain"
                  />
                </a>
                <a
                  href="https://victorialabour.ca/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="logo-item"
                >
                  <img
                    src="/VLC logo.jpg"
                    alt="Victoria Labour Council logo"
                    className="h-20 w-auto object-contain"
                  />
                </a>
                <a
                  href="https://vidc.cupe.ca/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="logo-item"
                >
                  <img
                    src="/VIDC Logo.png"
                    alt="Vancouver Island District Council logo"
                    className="h-20 w-auto object-contain"
                  />
                </a>
                <a
                  href="https://bcchs.cupe.ca"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="logo-item"
                >
                  <img
                    src="/image copy copy copy.png"
                    alt="CUPE Community Health Services logo"
                    className="h-20 w-auto object-contain"
                  />
                </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-purple-50 to-pink-50 border-t-4 border-b-4 border-rainbow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-2xl font-bold text-gray-900">
            CUPE 5536 stands in solidarity with our 2SLGBTQIA+ members and communities
          </p>
        </div>
      </section>

      <Footer />

      <style>{`
        .border-rainbow {
          border-image: linear-gradient(90deg, #e74c3c, #f39c12, #f1c40f, #2ecc71, #3498db, #9b59b6) 1;
        }

        .logo-marquee-wrapper {
          position: relative;
          max-width: 1200px;
          margin: 0 auto;
        }

        .logo-marquee-container {
          position: relative;
          width: 100%;
          overflow-x: auto;
          overflow-y: hidden;
          padding: 2rem 0;
          scroll-behavior: smooth;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          -ms-overflow-style: none;
          mask-image: linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%);
          -webkit-mask-image: linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%);
        }

        .logo-marquee-container::-webkit-scrollbar {
          display: none;
        }

        .logo-marquee {
          display: flex;
          width: fit-content;
          animation: scroll 50s linear infinite;
          gap: 5rem;
        }

        .logo-marquee:hover {
          animation-play-state: paused;
        }

        .logo-item {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem 2rem;
          min-width: 180px;
          transition: transform 0.3s ease;
        }

        .logo-item:hover {
          transform: scale(1.15);
        }

        .logo-item img {
          max-height: 80px;
          width: auto;
          object-fit: contain;
        }

        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @media (max-width: 768px) {
          .logo-marquee {
            animation: scroll 35s linear infinite;
            gap: 3rem;
          }

          .logo-item {
            min-width: 120px;
            padding: 0.5rem 1rem;
          }

          .logo-item img {
            max-height: 60px !important;
          }

          .logo-marquee-wrapper button {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
