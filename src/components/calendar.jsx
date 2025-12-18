import dayjs from "dayjs";
import events from "../data/events.json";
import { useState } from "react";

const Calendar = () => {
  const [currentMonth, setCurrentMonth] = useState(dayjs());

  const startDay = currentMonth.startOf("month").startOf("week");
  const endDay = currentMonth.endOf("month").endOf("week");

  const days = [];
  let day = startDay;

  while (day.isBefore(endDay)) {
    days.push(day);
    day = day.add(1, "day");
  }

  const getEventsForDate = (date) =>
    events.filter((e) => dayjs(e.date).isSame(date, "day"));

  return (
    <div className="calendar-container">
      <div className="calendar-card">
        {/* Header */}
        <div className="calendar-header">
          <button
            onClick={() =>
              setCurrentMonth(currentMonth.subtract(1, "month"))
            }
          >
            ◀
          </button>

          <h2>{currentMonth.format("MMMM YYYY")}</h2>

          <button
            onClick={() =>
              setCurrentMonth(currentMonth.add(1, "month"))
            }
          >
            ▶
          </button>
        </div>

        {/* Week Days */}
        <div className="calendar-grid week-days">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((dayName) => (
            <div key={dayName} className="week-day">
              {dayName}
            </div>
          ))}
        </div>

        {/* Dates */}
        <div className="calendar-grid dates">
          {days.map((date, index) => (
            <div
              key={index}
              className={`date-cell ${
                date.isSame(dayjs(), "day") ? "today" : ""
              }`}
            >
              <span className="date-number">{date.date()}</span>

              {getEventsForDate(date).map((event, i) => (
                <div key={i} className="event-pill">
                  {event.title}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Calendar;
