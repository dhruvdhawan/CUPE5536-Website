import { Mail, Calendar, Globe, Instagram, Clock } from 'lucide-react';
import { getNextMeetingDate } from '../utils/meetingDates';

function Footer() {
  const currentYear = new Date().getFullYear();
  const nextMeeting = getNextMeetingDate();
  const formattedDate = nextMeeting.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white border-t-4 border-[#564090] mt-auto overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#564090]/10 via-transparent to-[#564090]/10 animate-gradient-x"></div>

      <div className="relative py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
              <img
                src="/CUPE5536_LOGO.png"
                alt="CUPE 5536 Logo"
                className="w-24 h-24 sm:w-28 sm:h-28 mb-4 invert hover:scale-110 transition-transform duration-300"
              />
              <p className="text-gray-300 font-bold text-base bg-gradient-to-r from-gray-300 to-white bg-clip-text">
                BC Harm Reduction Workers
              </p>
            </div>

            <div className="text-center sm:text-left">
              <h4 className="font-black uppercase mb-4 text-base tracking-wide text-[#564090]">Contact</h4>
              <div className="space-y-3">
                <a
                  href="mailto:info@cupe5536.ca"
                  className="flex items-center justify-center sm:justify-start gap-2 text-gray-300 hover:text-white hover:translate-x-1 transition-all font-semibold text-base group"
                >
                  <Mail className="w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  info@cupe5536.ca
                </a>
                <a
                  href="https://www.cupe5536.ca/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center sm:justify-start gap-2 text-gray-300 hover:text-white hover:translate-x-1 transition-all font-semibold text-base group"
                >
                  <Globe className="w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  www.cupe5536.ca
                </a>
                <a
                  href="https://www.instagram.com/cupe5536/?hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center sm:justify-start gap-2 text-gray-300 hover:text-white hover:translate-x-1 transition-all font-semibold text-base group"
                >
                  <Instagram className="w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  @cupe5536
                </a>
              </div>
            </div>

            <div className="text-center sm:text-left sm:col-span-2 lg:col-span-1">
              <h4 className="font-black uppercase mb-4 text-base tracking-wide text-[#564090]">Next Meeting</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-center sm:justify-start gap-2 text-gray-300 font-semibold">
                  <Calendar className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">{formattedDate}</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2 text-gray-300 font-semibold">
                  <Clock className="w-5 h-5 flex-shrink-0" />
                  <span>5:30 PM</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6 text-center text-sm text-gray-400">
            <p>© {currentYear} CUPE 5536 - Standing in Solidarity</p>
          </div>
        </div>
      </div>

      <div className="pride-strip"></div>

      <style>{`
        @keyframes gradient-x {
          0%, 100% {
            transform: translateX(-100%);
          }
          50% {
            transform: translateX(100%);
          }
        }

        .animate-gradient-x {
          animation: gradient-x 15s ease-in-out infinite;
        }
      `}</style>
    </footer>
  );
}

export default Footer;
