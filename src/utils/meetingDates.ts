export function getNextMeetingDate(): Date {
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();

  for (let monthOffset = 0; monthOffset < 24; monthOffset++) {
    const checkMonth = currentMonth + monthOffset;
    const year = currentYear + Math.floor(checkMonth / 12);
    const month = checkMonth % 12;

    const firstDay = new Date(year, month, 1);
    const firstDayOfWeek = firstDay.getDay();

    const firstTuesday = firstDayOfWeek <= 2
      ? 1 + (2 - firstDayOfWeek + 7) % 7
      : 1 + (9 - firstDayOfWeek);

    const thirdTuesday = firstTuesday + 14;
    const meetingDate = new Date(year, month, thirdTuesday, 17, 30);

    if (meetingDate > today) {
      return meetingDate;
    }
  }

  return new Date();
}

export function generateMeetingDates(count: number = 24): Date[] {
  const dates = [];
  const today = new Date();
  const nextMeeting = getNextMeetingDate();

  let currentCheckDate = new Date(nextMeeting);
  currentCheckDate.setMonth(currentCheckDate.getMonth() - 1);

  for (let i = 0; i < count + 2; i++) {
    const year = currentCheckDate.getFullYear();
    const month = currentCheckDate.getMonth();

    const firstDay = new Date(year, month, 1);
    const firstDayOfWeek = firstDay.getDay();

    const firstTuesday = firstDayOfWeek <= 2
      ? 1 + (2 - firstDayOfWeek + 7) % 7
      : 1 + (9 - firstDayOfWeek);

    const thirdTuesday = firstTuesday + 14;
    const meetingDate = new Date(year, month, thirdTuesday, 17, 30);

    dates.push(meetingDate);
    currentCheckDate.setMonth(currentCheckDate.getMonth() + 1);
  }

  dates.sort((a, b) => a.getTime() - b.getTime());

  const nextMeetingIndex = dates.findIndex(d => d.getTime() === nextMeeting.getTime());
  const startIndex = Math.max(0, nextMeetingIndex - 1);

  return dates.slice(startIndex, startIndex + count);
}
