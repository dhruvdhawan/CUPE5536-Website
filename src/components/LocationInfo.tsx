import { MapPin, Video, Mail } from 'lucide-react';
import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    L: any;
  }
}

function LocationInfo() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    if (mapRef.current && !mapInstanceRef.current && window.L) {
      mapInstanceRef.current = window.L.map(mapRef.current).setView([49.2818, -123.0997], 15);
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap contributors'
      }).addTo(mapInstanceRef.current);

      window.L.marker([49.2818, -123.0997]).addTo(mapInstanceRef.current)
        .bindPopup('312 Main St, Vancouver')
        .openPopup();
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-white border-t-4 border-b-4 border-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase text-gray-900 mb-4 px-4">
            Join Us
          </h2>
          <p className="text-base sm:text-lg md:text-xl font-bold text-gray-700 px-4">
            In Person or Virtual - Your Choice
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
          <div className="bg-white overflow-hidden border-4 border-black hover:shadow-xl transition-shadow flex flex-col">
            <div className="bg-black text-white p-4 sm:p-6">
              <MapPin className="w-6 h-6 sm:w-8 sm:h-8 mb-2" />
              <h3 className="text-xl sm:text-2xl font-black uppercase">In Person</h3>
            </div>

            <div className="p-4 sm:p-6 flex flex-col flex-grow">
              <p className="text-base sm:text-lg font-bold text-gray-900 mb-4">
                312 Main St<br />
                Vancouver, BC V6A 2T2
              </p>

              <div ref={mapRef} className="aspect-[4/3] overflow-hidden border-4 border-black mb-4 bg-gray-100 flex-grow"></div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=312+Main+St+Vancouver+BC+V6A+2T2"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-black text-white text-center py-2.5 sm:py-3 text-sm sm:text-base font-black uppercase hover:bg-gray-800 transition-colors border-2 border-black"
              >
                Get Directions
              </a>
            </div>
          </div>

          <div className="bg-white overflow-hidden border-4 border-black hover:shadow-xl transition-shadow flex flex-col">
            <div className="bg-black text-white p-4 sm:p-6">
              <Video className="w-6 h-6 sm:w-8 sm:h-8 mb-2" />
              <h3 className="text-xl sm:text-2xl font-black uppercase">Virtual Meeting</h3>
            </div>

            <div className="p-4 sm:p-6 flex flex-col flex-grow">
              <p className="text-base sm:text-lg font-bold text-gray-700 mb-4 sm:mb-6">
                Join via Zoom from anywhere
              </p>

              <div className="bg-gray-50 p-4 sm:p-6 border-4 border-gray-300 mb-4 sm:mb-6 flex-grow">
                <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-gray-900 mb-3" />
                <p className="text-xs sm:text-sm text-gray-600 mb-2">
                  Request Zoom link by email:
                </p>
                <a
                  href="mailto:info@cupe5536.ca?subject=Zoom Link Request for General Membership Meeting"
                  className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 hover:text-gray-700 break-all"
                >
                  info@cupe5536.ca
                </a>
              </div>

              <a
                href="mailto:info@cupe5536.ca?subject=Zoom%20Link%20Request%20for%20General%20Membership%20Meeting&body=Hello%2C%0D%0A%0D%0AI%20would%20like%20to%20request%20the%20Zoom%20link%20for%20the%20upcoming%20General%20Membership%20Meeting.%0D%0A%0D%0AThank%20you!"
                className="block w-full bg-black text-white text-center py-2.5 sm:py-3 text-sm sm:text-base font-black uppercase hover:bg-gray-800 transition-colors border-2 border-black"
              >
                Email for Zoom Link
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LocationInfo;
