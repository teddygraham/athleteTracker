'use client';

import React from 'react';
import Link from 'next/link';
import { Trophy, Calendar, Users, TrendingUp, Award, Clock } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatDate } from '@/utils/formatting';
import { EventStatus } from '@/types';

export default function HomePage() {
  const { currentUser, events, athletes, performanceResults } = useApp();
  
  const upcomingEvents = events
    .filter(e => e.status === EventStatus.UPCOMING)
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, 3);

  const topAthletes = athletes
    .sort((a, b) => {
      const aScore = a.stats.personalBests.fortyYardDash || 999;
      const bScore = b.stats.personalBests.fortyYardDash || 999;
      return aScore - bScore;
    })
    .slice(0, 5);

  const stats = {
    totalAthletes: athletes.length,
    totalEvents: events.length,
    verifiedResults: performanceResults.filter(r => r.verified).length,
    upcomingEvents: events.filter(e => e.status === EventStatus.UPCOMING).length,
  };

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-white">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Welcome back, {currentUser?.firstName}!
        </h1>
        <p className="text-primary-100 text-lg mb-6">
          Track your performance, connect with recruiters, and showcase your achievements.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link href="/profile" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
            View Profile
          </Link>
          <Link href="/events" className="btn-secondary bg-primary-500 text-white hover:bg-primary-400">
            Browse Events
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <Users className="h-8 w-8 text-primary-600" />
            <span className="text-2xl font-bold">{stats.totalAthletes}</span>
          </div>
          <h3 className="text-sm font-medium text-gray-600">Total Athletes</h3>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="h-8 w-8 text-accent-600" />
            <span className="text-2xl font-bold">{stats.upcomingEvents}</span>
          </div>
          <h3 className="text-sm font-medium text-gray-600">Upcoming Events</h3>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <Award className="h-8 w-8 text-yellow-600" />
            <span className="text-2xl font-bold">{stats.verifiedResults}</span>
          </div>
          <h3 className="text-sm font-medium text-gray-600">Verified Results</h3>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="h-8 w-8 text-green-600" />
            <span className="text-2xl font-bold">95%</span>
          </div>
          <h3 className="text-sm font-medium text-gray-600">Profile Complete</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Upcoming Events</h2>
            <Link href="/events" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View All
            </Link>
          </div>
          <div className="space-y-4">
            {upcomingEvents.map(event => (
              <div key={event.id} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0">
                  <Clock className="h-10 w-10 text-primary-600 bg-primary-100 rounded-lg p-2" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{event.name}</h3>
                  <p className="text-sm text-gray-600">{event.schoolName}</p>
                  <p className="text-sm text-gray-500 mt-1">{formatDate(event.date)}</p>
                </div>
                <Link
                  href={`/events/${event.id}`}
                  className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  Details
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Top Performers</h2>
            <Link href="/leaderboards" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View All
            </Link>
          </div>
          <div className="space-y-3">
            {topAthletes.map((athlete, index) => (
              <div key={athlete.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
                <img
                  src={athlete.profileImage}
                  alt={`${athlete.firstName} ${athlete.lastName}`}
                  className="h-10 w-10 rounded-full"
                />
                <div className="flex-1">
                  <p className="font-medium text-gray-900">
                    {athlete.firstName} {athlete.lastName}
                  </p>
                  <p className="text-sm text-gray-600">{athlete.school}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">
                    {athlete.stats.personalBests.fortyYardDash?.toFixed(2)}s
                  </p>
                  <p className="text-xs text-gray-500">40-yard</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card bg-gradient-to-r from-accent-50 to-accent-100 border-accent-200">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Complete Your Profile</h2>
            <p className="text-gray-600">
              Add your highlight videos and academic information to stand out to recruiters.
            </p>
          </div>
          <Link href="/profile" className="btn-primary">
            Update Profile
          </Link>
        </div>
      </div>
    </div>
  );
}