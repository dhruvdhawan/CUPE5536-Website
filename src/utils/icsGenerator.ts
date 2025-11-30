export function generateICS(meetings: Date[]): string {
  const now = new Date();
  const timestamp = now.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  let icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//CUPE 5536//Meeting Schedule//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
  ].join('\r\n');

  meetings.forEach((meeting) => {
    const startDate = new Date(meeting);
    startDate.setHours(17, 30, 0, 0);

    const endDate = new Date(startDate);
    endDate.setHours(19, 0, 0, 0);

    const formatDate = (date: Date): string => {
      return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };

    icsContent += '\r\n' + [
      'BEGIN:VEVENT',
      `DTSTART:${formatDate(startDate)}`,
      `DTEND:${formatDate(endDate)}`,
      `DTSTAMP:${timestamp}`,
      `UID:${startDate.getTime()}@cupe5536.ca`,
      'SUMMARY:CUPE 5536 General Membership Meeting',
      'DESCRIPTION:Monthly General Membership Meeting for CUPE 5536 - BC Harm Reduction Workers\\n\\nNote: Virtual meeting link for Zoom will be sent via email to members at info@cupe5536.ca',
      'LOCATION:312 Main Street\\, Vancouver\\, BC',
      'STATUS:CONFIRMED',
      'SEQUENCE:0',
      'BEGIN:VALARM',
      'TRIGGER:-PT24H',
      'ACTION:DISPLAY',
      'DESCRIPTION:Reminder: CUPE 5536 Meeting Tomorrow',
      'END:VALARM',
      'END:VEVENT',
    ].join('\r\n');
  });

  icsContent += '\r\n' + 'END:VCALENDAR';

  return icsContent;
}

export function downloadICS(icsContent: string, filename: string = 'cupe5536-meetings.ics'): void {
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
}
