import React from 'react';
import CalendarDay from './DiaCalendario';

interface CalendarGridProps {
  days: Date[];
  currentMonth: Date;
  onDayClick: (day: Date) => void;
}

const CalendarGrid: React.FC<CalendarGridProps> = ({ days, currentMonth, onDayClick }) => {
  const dayLabels: string[] = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  return (
    <div className="calendar-grid">
      <div className="calendar-weekdays">
        {dayLabels.map(day => <div key={day}>{day}</div>)}
      </div>
      <div className="calendar-days">
        {days.map(day => (
          <CalendarDay
            key={day.toISOString()}
            day={day}
            currentMonth={currentMonth}
            onClick={onDayClick}
          />
        ))}
      </div>
    </div>
  );
};

export default CalendarGrid;