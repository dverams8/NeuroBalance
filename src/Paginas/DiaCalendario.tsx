import React from 'react';
import { isSameMonth, isToday } from 'date-fns';

interface CalendarDayProps {
  day: Date;
  currentMonth: Date;
  onClick: (day: Date) => void;
}

const CalendarDay: React.FC<CalendarDayProps> = ({ day, currentMonth, onClick }) => {
  const isCurrentMonth: boolean = isSameMonth(day, currentMonth);
  const isTodayDate: boolean = isToday(day);

  const handleClick = (): void => onClick(day);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>): void => {
    if (e.key === 'Enter') onClick(day);
  };

  return (
    <div
      className={`calendar-day ${!isCurrentMonth ? 'other-month' : ''} ${isTodayDate ? 'today' : ''}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {day.getDate()}
    </div>
  );
};

export default CalendarDay;