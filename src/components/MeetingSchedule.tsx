import { Calendar, Clock, Download } from 'lucide-react';
import { generateMeetingDates, getNextMeetingDate } from '../utils/meetingDates';
import { generateICS, downloadICS } from '../utils/icsGenerator';
import { useEffect, useRef } from 'react';

function MeetingSchedule() {
  const meetings = generateMeetingDates();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const nextMeeting = getNextMeetingDate();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const nextMeetingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      container.scrollTop = 0;
    }
  }, []);

  const handleExportCalendar = () => {
    const upcomingMeetings = meetings.filter(date => date >= today).slice(0, 6);
    const icsContent = generateICS(upcomingMeetings);
    downloadICS(icsContent);
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase text-gray-900 mb-4 px-4">
            Meeting Schedule
          </h2>
          <p className="text-base sm:text-lg md:text-xl font-bold text-gray-700 px-4 mb-6">
            Third Tuesday of Every Month at 5:30 PM
          </p>
          <button
            onClick={handleExportCalendar}
            className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 border-2 border-black font-bold uppercase text-sm hover:bg-white hover:text-black transition-colors"
          >
            <Download className="w-5 h-5" />
            Add to Your Calendar
          </button>
        </div>

        <div
          ref={scrollContainerRef}
          className="max-h-[600px] overflow-y-auto bg-white border-4 border-black p-4 sm:p-6 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200"
        >
          <div className="grid gap-4">
            {meetings.map((date, index) => {
              const isPast = date < today;
              const isToday = date.toDateString() === today.toDateString();
              const isUpcoming = date > today && index === meetings.findIndex(d => d > today);

              return (
                <div
                  key={index}
                  className={`flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-6 gap-3 sm:gap-0 border-2 border-gray-300 transition-all ${
                    isUpcoming
                      ? 'bg-black text-white border-black scale-[1.02]'
                      : isPast
                      ? 'bg-gray-50 opacity-60'
                      : 'bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
                    <div className={`p-2 sm:p-3 border-2 flex-shrink-0 ${isUpcoming ? 'border-white' : 'border-gray-900'}`}>
                      <Calendar className={`w-5 h-5 sm:w-6 sm:h-6 ${isUpcoming ? 'text-white' : 'text-gray-900'}`} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className={`text-base sm:text-lg md:text-xl font-black break-words ${isUpcoming ? 'text-white' : 'text-gray-900'}`}>
                        {date.toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <Clock className={`w-4 h-4 ${isUpcoming ? 'text-gray-300' : 'text-gray-500'}`} />
                        <p className={`text-sm font-semibold ${isUpcoming ? 'text-gray-300' : 'text-gray-500'}`}>
                          {date.toLocaleTimeString('en-US', {
                            hour: 'numeric',
                            minute: '2-digit',
                            hour12: true
                          })}
                        </p>
                      </div>
                    </div>
                  </div>

                  {isUpcoming && (
                    <span className="bg-white text-black px-3 sm:px-4 py-2 border-2 border-white text-xs sm:text-sm font-black uppercase whitespace-nowrap self-start sm:self-auto">
                      Next Meeting
                    </span>
                  )}
                  {isToday && !isUpcoming && (
                    <span className="bg-gray-900 text-white px-3 sm:px-4 py-2 border-2 border-gray-900 text-xs sm:text-sm font-black uppercase whitespace-nowrap self-start sm:self-auto">
                      Today
                    </span>
                  )}
                  {isPast && (
                    <span className="text-gray-400 text-xs sm:text-sm font-medium self-start sm:self-auto">
                      Completed
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default MeetingSchedule;
