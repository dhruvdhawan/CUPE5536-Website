import { Calendar, MapPin, Mail, Clock } from 'lucide-react';
import { getNextMeetingDate } from '../utils/meetingDates';

function Hero() {
  const nextMeeting = getNextMeetingDate();
  const formattedDate = nextMeeting.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <section className="relative bg-gradient-to-br from-white via-gray-50 to-white text-black overflow-hidden border-b-4 border-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-24">
        <div className="text-center space-y-6 sm:space-y-8">
          <div className="flex justify-center mb-8 sm:mb-10 animate-float">
            <img
              src="/CUPE5536_LOGO.png"
              alt="CUPE 5536 Logo"
              className="w-56 h-56 sm:w-72 sm:h-72 md:w-96 md:h-96 drop-shadow-2xl"
            />
          </div>

          <div className="relative inline-block px-4">
            <div className="absolute inset-0 bg-gradient-to-r from-[#564090] via-[#e74c3c] to-[#2ecc71] opacity-20 blur-3xl animate-pulse-slow"></div>
            <h1 className="relative text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black leading-tight tracking-tight">
              <span className="inline-block bg-gradient-to-r from-[#564090] via-[#e74c3c] to-[#2ecc71] bg-clip-text text-transparent animate-gradient">
                BC HARM REDUCTION WORKERS
              </span>
            </h1>
          </div>

          <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-700 px-4 max-w-3xl mx-auto">
            Standing together for fair wages, safe workplaces, and dignity for all who serve our most vulnerable communities
          </p>

          <div className="bg-black text-white p-4 sm:p-6 md:p-8 inline-block transform -rotate-1 shadow-lg mx-4">
            <div className="transform rotate-1">
              <p className="text-xs sm:text-sm md:text-base font-bold mb-2 sm:mb-3 uppercase">Next Meeting</p>
              <p className="text-base sm:text-xl md:text-2xl font-black mb-3 sm:mb-4">{formattedDate}</p>
              <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 text-sm sm:text-base md:text-lg font-bold">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 sm:w-6 sm:h-6" />
                  <span>5:30 PM</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />
                  <span className="text-xs sm:text-sm md:text-lg">312 MAIN OR ZOOM</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 pt-4 text-xs sm:text-sm md:text-base font-semibold px-4">
            <div className="flex items-center gap-2 border-2 border-black px-3 sm:px-4 py-2">
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
              <span className="whitespace-nowrap">THIRD TUESDAY</span>
            </div>
            <div className="flex items-center gap-2 border-2 border-black px-3 sm:px-4 py-2">
              <Mail className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
              <span className="break-all">info@cupe5536.ca</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes gradient {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.2;
          }
          50% {
            opacity: 0.3;
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 8s ease infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}

export default Hero;
