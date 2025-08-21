'use client';

import React, { useState, useMemo } from 'react';
import { 
  Calendar,
  MapPin,
  Users,
  Clock,
  ChevronLeft,
  ChevronRight,
  Plus,
  Filter,
  CheckCircle,
  AlertCircle,
  School
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Event, EventStatus } from '@/types';
import { formatDate, getEventStatusColor, getDrillDisplayName } from '@/utils/formatting';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';

export default function EventsPage() {
  const { events, currentUser, registerForEvent, unregisterFromEvent } = useApp();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [filterStatus, setFilterStatus] = useState<EventStatus | 'all'>('all');
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const filteredEvents = useMemo(() => {
    let filtered = [...events];
    
    if (filterStatus !== 'all') {
      filtered = filtered.filter(e => e.status === filterStatus);
    }
    
    if (selectedDate) {
      filtered = filtered.filter(e => isSameDay(e.date, selectedDate));
    }
    
    return filtered.sort((a, b) => a.date.getTime() - b.date.getTime());
  }, [events, filterStatus, selectedDate]);

  const eventsOnDate = (date: Date) => {
    return events.filter(e => isSameDay(e.date, date));
  };

  const handleRSVP = (eventId: string) => {
    if (!currentUser) return;
    
    const event = events.find(e => e.id === eventId);
    if (!event) return;
    
    if (event.registeredAthletes.includes(currentUser.id)) {
      unregisterFromEvent(eventId, currentUser.id);
    } else {
      registerForEvent(eventId, currentUser.id);
    }
  };

  const isRegistered = (eventId: string) => {
    if (!currentUser) return false;
    const event = events.find(e => e.id === eventId);
    return event ? event.registeredAthletes.includes(currentUser.id) : false;
  };

  const previousMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

  const EventCard = ({ event }: { event: Event }) => (
    <div className="card hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{event.name}</h3>
          <p className="text-sm text-gray-600">{event.schoolName}</p>
        </div>
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getEventStatusColor(event.status)}`}>
          {event.status.replace('_', ' ').toUpperCase()}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <Calendar className="h-4 w-4 mr-2" />
          {formatDate(event.date)}
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <MapPin className="h-4 w-4 mr-2" />
          {event.location}
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <Users className="h-4 w-4 mr-2" />
          {event.registeredAthletes.length} / {event.capacity} registered
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm font-medium text-gray-700 mb-2">Drills:</p>
        <div className="flex flex-wrap gap-1">
          {event.drills.map(drill => (
            <span key={drill} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
              {getDrillDisplayName(drill)}
            </span>
          ))}
        </div>
      </div>

      <p className="text-sm text-gray-600 mb-4">{event.description}</p>

      {event.status === EventStatus.UPCOMING && (
        <button
          onClick={() => handleRSVP(event.id)}
          className={`w-full ${
            isRegistered(event.id) 
              ? 'btn-secondary flex items-center justify-center space-x-2' 
              : 'btn-primary flex items-center justify-center space-x-2'
          }`}
        >
          {isRegistered(event.id) ? (
            <>
              <CheckCircle className="h-4 w-4" />
              <span>Registered</span>
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" />
              <span>RSVP</span>
            </>
          )}
        </button>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Event Schedule</h1>
          
          <div className="flex flex-wrap gap-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="input px-3 py-2"
            >
              <option value="all">All Events</option>
              <option value={EventStatus.UPCOMING}>Upcoming</option>
              <option value={EventStatus.IN_PROGRESS}>In Progress</option>
              <option value={EventStatus.COMPLETED}>Completed</option>
            </select>
            
            <div className="flex rounded-lg overflow-hidden border border-gray-300">
              <button
                onClick={() => setViewMode('calendar')}
                className={`px-4 py-2 ${viewMode === 'calendar' ? 'bg-primary-600 text-white' : 'bg-white text-gray-700'}`}
              >
                Calendar
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 ${viewMode === 'list' ? 'bg-primary-600 text-white' : 'bg-white text-gray-700'}`}
              >
                List
              </button>
            </div>
          </div>
        </div>

        {viewMode === 'calendar' ? (
          <div>
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={previousMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              
              <h2 className="text-xl font-semibold text-gray-900">
                {format(currentMonth, 'MMMM yyyy')}
              </h2>
              
              <button
                onClick={nextMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-px bg-gray-200 rounded-lg overflow-hidden">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="bg-gray-50 px-2 py-3 text-center text-sm font-medium text-gray-700">
                  {day}
                </div>
              ))}
              
              {Array.from({ length: monthDays[0].getDay() }).map((_, index) => (
                <div key={`empty-${index}`} className="bg-white p-2 min-h-[80px]" />
              ))}
              
              {monthDays.map(day => {
                const dayEvents = eventsOnDate(day);
                const isSelected = selectedDate && isSameDay(day, selectedDate);
                const isToday = isSameDay(day, new Date());
                
                return (
                  <button
                    key={day.toISOString()}
                    onClick={() => setSelectedDate(isSelected ? null : day)}
                    className={`
                      bg-white p-2 min-h-[80px] text-left hover:bg-gray-50 transition-colors
                      ${isSelected ? 'ring-2 ring-primary-500' : ''}
                      ${isToday ? 'bg-primary-50' : ''}
                    `}
                  >
                    <div className={`text-sm font-medium ${isToday ? 'text-primary-600' : 'text-gray-900'}`}>
                      {format(day, 'd')}
                    </div>
                    {dayEvents.length > 0 && (
                      <div className="mt-1 space-y-1">
                        {dayEvents.slice(0, 2).map(event => (
                          <div
                            key={event.id}
                            className={`text-xs px-1 py-0.5 rounded truncate ${
                              event.status === EventStatus.UPCOMING
                                ? 'bg-blue-100 text-blue-700'
                                : event.status === EventStatus.COMPLETED
                                ? 'bg-green-100 text-green-700'
                                : 'bg-yellow-100 text-yellow-700'
                            }`}
                          >
                            {event.name}
                          </div>
                        ))}
                        {dayEvents.length > 2 && (
                          <div className="text-xs text-gray-500">+{dayEvents.length - 2} more</div>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {selectedDate && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Events on {format(selectedDate, 'MMMM d, yyyy')}
                </h3>
                {eventsOnDate(selectedDate).length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {eventsOnDate(selectedDate).map(event => (
                      <EventCard key={event.id} event={event} />
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">No events scheduled for this date.</p>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>

      <div className="card bg-gradient-to-r from-primary-50 to-primary-100 border-primary-200">
        <div className="flex items-center space-x-4">
          <School className="h-12 w-12 text-primary-600" />
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-gray-900">Host an Event</h2>
            <p className="text-sm text-gray-600">
              Is your school interested in hosting a performance testing event? Contact us to schedule the van visit.
            </p>
          </div>
          <button className="btn-primary">
            Request Event
          </button>
        </div>
      </div>

      {currentUser && (
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">My Upcoming Events</h2>
          <div className="space-y-3">
            {events
              .filter(e => e.registeredAthletes.includes(currentUser.id) && e.status === EventStatus.UPCOMING)
              .map(event => (
                <div key={event.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{event.name}</p>
                    <p className="text-sm text-gray-600">{formatDate(event.date)} • {event.location}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm font-medium text-green-600">Registered</span>
                  </div>
                </div>
              ))}
            {events.filter(e => e.registeredAthletes.includes(currentUser.id) && e.status === EventStatus.UPCOMING).length === 0 && (
              <p className="text-gray-500 text-center py-4">You haven't registered for any upcoming events yet.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}