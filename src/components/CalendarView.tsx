import React, { useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { EventClickArg, DateSelectArg } from '@fullcalendar/core';

interface Event {
  id: string;
  title: string;
  start: string;
  end?: string;
  backgroundColor?: string;
  borderColor?: string;
}

const CalendarView: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([
    {
      id: '1',
      title: 'Team Meeting',
      start: '2025-12-15T10:00:00',
      end: '2025-12-15T11:00:00',
      backgroundColor: '#3b82f6',
      borderColor: '#2563eb',
    },
    {
      id: '2',
      title: 'Project Deadline',
      start: '2025-12-20',
      backgroundColor: '#ef4444',
      borderColor: '#dc2626',
    },
    {
      id: '3',
      title: 'Client Presentation',
      start: '2025-12-18T14:00:00',
      end: '2025-12-18T16:00:00',
      backgroundColor: '#10b981',
      borderColor: '#059669',
    },
  ]);

  const handleDateSelect = (selectInfo: DateSelectArg) => {
    const title = prompt('Please enter event title:');
    const calendarApi = selectInfo.view.calendar;

    calendarApi.unselect();

    if (title) {
      const newEvent: Event = {
        id: String(Date.now()),
        title,
        start: selectInfo.startStr,
        end: selectInfo.endStr,
        backgroundColor: '#8b5cf6',
        borderColor: '#7c3aed',
      };
      
      setEvents([...events, newEvent]);
    }
  };

  const handleEventClick = (clickInfo: EventClickArg) => {
    if (
      confirm(
        `Are you sure you want to delete the event '${clickInfo.event.title}'?`
      )
    ) {
      clickInfo.event.remove();
      setEvents(events.filter((event) => event.id !== clickInfo.event.id));
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Calendar
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Manage your schedule and events
        </p>
      </div>

      <div className="bg-transparent rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <style>{`
          .fc .fc-button {
            background-color: #001f3f !important;
            border-color: #001f3f !important;
            color: #ffffff !important;
          }
          .fc .fc-button:hover {
            background-color: #003366 !important;
            border-color: #003366 !important;
          }
          .fc .fc-button:active,
          .fc .fc-button-active {
            background-color: #002952 !important;
            border-color: #002952 !important;
          }
          .dark .fc-theme-standard td,
          .dark .fc-theme-standard th {
            border-color: hsl(var(--border));
          }
          .dark .fc .fc-col-header-cell {
            background-color: hsl(var(--muted));
            color: hsl(var(--foreground));
          }
          .dark .fc .fc-daygrid-day-number {
            color: hsl(var(--foreground));
          }
          .dark .fc .fc-toolbar-title {
            color: hsl(var(--foreground));
          }
          .dark .fc .fc-daygrid-day.fc-day-today {
            background-color: hsl(var(--accent) / 0.35) !important;
          }
        `}</style>
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay',
          }}
          initialView="dayGridMonth"
          editable={true}
          selectable={true}
          selectMirror={true}
          dayMaxEvents={true}
          weekends={true}
          events={events}
          select={handleDateSelect}
          eventClick={handleEventClick}
          height="auto"
          contentHeight="600px"
          eventColor="#3b82f6"
        />
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Meetings
            </h3>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Click and drag to create new events
          </p>
        </div>

        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Events
            </h3>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Click on events to delete them
          </p>
        </div>

        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Deadlines
            </h3>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Switch between month, week, and day views
          </p>
        </div>
      </div>
    </div>
  );
};

export default CalendarView;
