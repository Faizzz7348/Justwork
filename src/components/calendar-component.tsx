"use client"

import React, { useState, useMemo, useCallback, useRef, useEffect } from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import type { EventClickArg, DateSelectArg, EventInput, EventContentArg } from '@fullcalendar/core'
import { useTheme } from '@/components/theme-provider'

const CalendarComponent = React.memo(function CalendarComponent() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const calendarRef = useRef<FullCalendar>(null)
  const eventsRef = useRef<EventInput[]>([])
  const [events, setEvents] = useState<EventInput[]>([
    {
      id: '1',
      title: 'Meeting with Team',
      start: new Date().toISOString().split('T')[0] + 'T10:00:00',
      end: new Date().toISOString().split('T')[0] + 'T11:00:00',
      backgroundColor: theme === 'dark' ? '#2563eb' : '#3b82f6',
      borderColor: theme === 'dark' ? '#2563eb' : '#3b82f6',
      textColor: '#ffffff',
    },
    {
      id: '2',
      title: 'Lunch Break',
      start: new Date().toISOString().split('T')[0] + 'T12:00:00',
      end: new Date().toISOString().split('T')[0] + 'T13:00:00',
      backgroundColor: theme === 'dark' ? '#059669' : '#10b981',
      borderColor: theme === 'dark' ? '#059669' : '#10b981',
      textColor: '#ffffff',
    },
    {
      id: '3',
      title: 'Project Review',
      start: new Date().toISOString().split('T')[0] + 'T14:00:00',
      end: new Date().toISOString().split('T')[0] + 'T15:30:00',
      backgroundColor: theme === 'dark' ? '#7c3aed' : '#8b5cf6',
      borderColor: theme === 'dark' ? '#7c3aed' : '#8b5cf6',
      textColor: '#ffffff',
    },
  ])

  const handleDateSelect = useCallback((selectInfo: DateSelectArg) => {
    const title = prompt('Enter event title:')
    const calendarApi = selectInfo.view.calendar

    calendarApi.unselect()

    if (title) {
      const newEvent: EventInput = {
        id: String(Date.now()),
        title,
        start: selectInfo.startStr,
        end: selectInfo.endStr,
        allDay: selectInfo.allDay,
        backgroundColor: theme === 'dark' ? '#f59e0b' : '#f59e0b',
        borderColor: theme === 'dark' ? '#f59e0b' : '#f59e0b',
        textColor: '#ffffff',
      }
      setEvents(prev => [...prev, newEvent])
    }
  }, [])

  const handleEventClick = useCallback((clickInfo: EventClickArg) => {
    if (confirm(`Delete event '${clickInfo.event.title}'?`)) {
      setEvents(prev => prev.filter(event => event.id !== clickInfo.event.id))
    }
  }, [])

  const handleEventContent = useCallback((arg: EventContentArg) => {
    const dayStart = arg.event.start?.toISOString().split('T')[0]
    const dayEvents = events.filter(e => {
      const eventDate = typeof e.start === 'string' ? e.start.split('T')[0] : e.start?.toISOString().split('T')[0]
      return eventDate === dayStart
    })

    if (dayEvents.length > 1) {
      return {
        html: `<div style="font-size: 10px; font-weight: 500; padding: 2px 4px; text-align: center;">${dayEvents.length}+ events</div>`
      }
    }

    return {
      html: `<div style="font-size: 10px; font-weight: 500; padding: 2px 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: center;">${arg.event.title}</div>`
    }
  }, [events])

  const plugins = useMemo(() => [dayGridPlugin, timeGridPlugin, interactionPlugin], [])
  
  const headerToolbar = useMemo(() => ({
    left: 'prev,next today',
    center: 'title',
    right: 'dayGridMonth,timeGridWeek,timeGridDay'
  }), [])

  const headerToolbarMobile = useMemo(() => ({
    left: 'prev,next',
    center: 'title',
    right: 'today'
  }), [])

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    eventsRef.current = events
  }, [events])

  const currentTheme = theme
  const isDark = currentTheme === 'dark' || currentTheme === 'ocean'

  const [isMobile, setIsMobile] = useState(false)
  
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    const handleResize = () => {
      if (calendarRef.current) {
        const calendarApi = calendarRef.current.getApi()
        requestAnimationFrame(() => {
          calendarApi.updateSize()
        })
      }
    }

    const calendarWrapper = document.querySelector('.calendar-wrapper')
    const pageContent = document.querySelector('.page-content')
    const sidebarInset = document.querySelector('[class*="sidebar"]')?.parentElement
    
    let resizeObserver: ResizeObserver | null = null
    const observedElements: Element[] = []
    
    if (calendarWrapper || pageContent || sidebarInset) {
      resizeObserver = new ResizeObserver(() => {
        handleResize()
      })
      
      if (calendarWrapper) {
        resizeObserver.observe(calendarWrapper)
        observedElements.push(calendarWrapper)
      }
      if (pageContent && pageContent !== calendarWrapper) {
        resizeObserver.observe(pageContent)
        observedElements.push(pageContent)
      }
      if (sidebarInset && sidebarInset !== calendarWrapper && sidebarInset !== pageContent) {
        resizeObserver.observe(sidebarInset)
        observedElements.push(sidebarInset)
      }
    }

    window.addEventListener('resize', handleResize)
    
    const mutationObserver = new MutationObserver(() => {
      handleResize()
    })
    
    if (sidebarInset) {
      mutationObserver.observe(sidebarInset, {
        attributes: true,
        attributeFilter: ['class', 'style']
      })
    }
    
    handleResize()
    setTimeout(() => handleResize(), 0)
    setTimeout(() => handleResize(), 100)

    return () => {
      window.removeEventListener('resize', handleResize)
      if (resizeObserver) resizeObserver.disconnect()
      if (mutationObserver) mutationObserver.disconnect()
    }
  }, [setEvents])

  useEffect(() => {
    const styleId = 'calendar-custom-styles'
    if (document.getElementById(styleId)) return

    const style = document.createElement('style')
    style.id = styleId
    
    style.textContent = `
      .calendar-wrapper .fc {
        --fc-border-color: hsl(var(--border));
        --fc-button-bg-color: hsl(var(--primary));
        --fc-button-border-color: hsl(var(--primary));
        --fc-button-hover-bg-color: hsl(var(--primary) / 0.85);
        --fc-button-hover-border-color: hsl(var(--primary) / 0.85);
        --fc-button-active-bg-color: hsl(var(--primary) / 0.7);
        --fc-button-active-border-color: hsl(var(--primary) / 0.7);
        --fc-today-bg-color: hsl(var(--accent));
        width: 100% !important;
        height: 100% !important;
        max-width: 100% !important;
      }

      .calendar-wrapper {
        width: 100% !important;
        max-width: 100% !important;
        height: 100%;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      
      .calendar-wrapper .fc-view-harness {
        min-height: 600px !important;
        width: 100% !important;
        max-width: 100% !important;
        position: relative;
        overflow: hidden;
      }
      
      .calendar-wrapper .fc .fc-scrollgrid,
      .calendar-wrapper .fc .fc-scrollgrid-section,
      .calendar-wrapper .fc table {
        width: 100% !important;
        max-width: 100% !important;
        table-layout: fixed;
      }

      .calendar-wrapper .fc .fc-button {
        text-transform: capitalize;
        font-weight: 500;
        font-size: 10px;
        padding: 0.5rem 1rem;
        border-radius: 0.375rem;
        transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1) !important;
        color: hsl(var(--primary-foreground)) !important;
      }

      .calendar-wrapper .fc .fc-button:hover {
        transform: translateY(-2px) scale(1.05);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
      }

      .calendar-wrapper .fc-theme-standard td,
      .calendar-wrapper .fc-theme-standard th {
        border-color: hsl(var(--border));
      }

      .calendar-wrapper .fc .fc-col-header-cell {
        background-color: hsl(var(--muted));
        color: hsl(var(--foreground));
        font-weight: 600;
        font-size: 10px;
        padding: 0.75rem 0;
      }

      .calendar-wrapper .fc .fc-daygrid-day-number {
        color: hsl(var(--foreground));
        padding: 0.5rem;
        font-weight: 500;
        font-size: 11px;
        border-radius: 0.25rem;
      }
      
      .calendar-wrapper .fc .fc-daygrid-day-number:hover {
        background: hsl(var(--accent) / 0.5);
        transform: scale(1.1);
      }

      .calendar-wrapper .fc-daygrid-day {
        transition: background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
        position: relative;
      }

      .calendar-wrapper .fc-daygrid-day.fc-day-today {
        background-color: ${isDark ? 'hsl(var(--accent) / 0.35)' : 'hsl(var(--accent))'} !important;
        box-shadow: inset 0 0 0 2px hsl(var(--primary) / 0.4);
        transition: background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
      }

      .calendar-wrapper .fc-event {
        border-radius: 0.375rem;
        padding: 3px 6px;
        font-size: 10px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
        opacity: 0.95;
      }

      .calendar-wrapper .fc-event:hover {
        transform: scale(1.08) translateY(-3px);
        opacity: 1;
        box-shadow: 0 8px 16px rgba(0, 0, 0, 0.25);
        z-index: 10;
      }

      .calendar-wrapper .fc-event.fc-event-start,
      .calendar-wrapper .fc-event.fc-event-end {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
      }

      .calendar-wrapper .fc-event-title {
        transition: color 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
      }

      .dark .calendar-wrapper .fc-event {
        filter: brightness(0.9);
        background-color: hsl(var(--primary)) !important;
      }

      .dark .calendar-wrapper .fc-event:hover {
        filter: brightness(1.1);
      }

      .calendar-wrapper .fc-event {
        background-color: hsl(var(--primary)) !important;
        border-color: hsl(var(--primary)) !important;
        color: hsl(var(--primary-foreground)) !important;
      }

      .calendar-wrapper .fc-event-title {
        color: hsl(var(--primary-foreground)) !important;
      }

      .calendar-wrapper .fc .fc-toolbar-title {
        color: hsl(var(--foreground));
        font-size: 14px;
        font-weight: 600;
      }

      .calendar-wrapper .fc .fc-timegrid-slot-label {
        color: hsl(var(--muted-foreground));
        font-size: 9px;
      }

      .calendar-wrapper .fc .fc-highlight {
        background-color: ${isDark ? 'hsl(var(--accent) / 0.5)' : 'hsl(var(--accent) / 0.7)'} !important;
      }

      .calendar-wrapper .fc-theme-standard td,
      .calendar-wrapper .fc-theme-standard th {
        transition: border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
      }
    `
    document.head.appendChild(style)

    return () => {
      const existingStyle = document.getElementById(styleId)
      if (existingStyle) {
        existingStyle.remove()
      }
    }
  }, [currentTheme])

  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    )
  }

  return (
    <div className="w-full h-full calendar-wrapper" style={{ opacity: mounted ? 1 : 0, transition: 'opacity 0.3s ease-in-out' }}>
      <FullCalendar
        ref={calendarRef}
        plugins={plugins}
        headerToolbar={isMobile ? headerToolbarMobile : headerToolbar}
        initialView={isMobile ? "dayGridMonth" : "dayGridMonth"}
        editable={true}
        selectable={true}
        selectMirror={true}
        dayMaxEvents={isMobile ? 2 : 0}
        weekends={true}
        events={events}
        select={handleDateSelect}
        eventClick={handleEventClick}
        eventContent={handleEventContent}
        height="auto"
        contentHeight={isMobile ? 400 : 600}
        aspectRatio={isMobile ? 1.2 : 1.8}
        windowResize={(arg) => {
          arg.view.calendar.updateSize()
        }}
        stickyHeaderDates={true}
        dayMaxEventRows={isMobile ? 3 : 4}
        eventMaxStack={isMobile ? 2 : 3}
      />
    </div>
  )
})

export default CalendarComponent
