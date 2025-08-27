"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

interface CalendarModalProps {
  calendarOpen: boolean;
  setCalendarOpen: (open: boolean) => void;
}

export default function CalendarModal({
  calendarOpen,
  setCalendarOpen,
}: CalendarModalProps) {
  const [show, setShow] = useState(false);
  const [date, setDate] = useState<Date | null>(new Date());

  useEffect(() => {
    if (calendarOpen) {
      setShow(true);
    } else {
      const timer = setTimeout(() => setShow(false), 300);
      return () => clearTimeout(timer);
    }
  }, [calendarOpen]);

  if (!show && !calendarOpen) return null;

  return (
    <div
      onClick={() => setCalendarOpen(false)}
      className={`fixed inset-0 z-50 bg-black/20 transition-opacity duration-300 ${
        calendarOpen ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`
          fixed
          inset-4 md:top-0 md:left-auto md:right-0 md:w-[400px] md:h-full
          bg-black shadow-lg flex flex-col
          transform transition-transform duration-300
          ${calendarOpen ? "translate-x-0" : "translate-x-full md:translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-700">
          <h2 className="font-semibold text-lg text-white">Calendar</h2>
          <button onClick={() => setCalendarOpen(false)}>
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Calendar content */}
        <div className="flex-1 overflow-auto p-4">
         <Calendar
            onChange={(value) => {
              if (value instanceof Date) {
                setDate(value);
              } else if (Array.isArray(value)) {
                setDate(value[0] || null);
              } else {
                setDate(null);
              }
            }}
            value={date}
          />
        </div>
      </div>

      {/* Custom CSS override */}
      <style jsx global>{`
        .react-calendar {
          background-color: #000 !important;
          color: #fff !important;
          border: none !important;
          height: 100%;
        }
        .react-calendar__navigation button {
          color: #fff !important;
        }
        .react-calendar__month-view__days__day--neighboringMonth {
          color: #888 !important;
        }
        .react-calendar__tile {
          background: #000 !important;
          color: #fff !important;
        }
        .react-calendar__tile--active {
          background: #1e40af !important;
          color: #fff !important;
        }
        .react-calendar__month-view,
        .react-calendar__month-view__weekdays,
        .react-calendar__month-view__days {
          height: 100%;
        }
      `}</style>
    </div>
  );
}
