'use client';

import React, { useState, useMemo } from 'react';
import { 
  Trophy, 
  Filter, 
  ChevronDown, 
  Medal, 
  TrendingUp,
  Calendar,
  School,
  CheckCircle,
  Search
} from 'lucide-react';
import { DrillType } from '@/types';
import { mockLeaderboardData } from '@/data/mockData';
import { formatDate, formatPerformanceValue, getDrillDisplayName } from '@/utils/formatting';

export default function LeaderboardsPage() {
  const [selectedDrill, setSelectedDrill] = useState<DrillType>(DrillType.FORTY_YARD_DASH);
  const [selectedSchool, setSelectedSchool] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState<'all' | 'week' | 'month' | 'year'>('all');

  const drills = [
    { value: DrillType.FORTY_YARD_DASH, label: '40-Yard Dash', unit: 'seconds' },
    { value: DrillType.VERTICAL_JUMP, label: 'Vertical Jump', unit: 'inches' },
    { value: DrillType.BROAD_JUMP, label: 'Broad Jump', unit: 'feet' },
    { value: DrillType.SHUTTLE_RUN, label: '5-10-5 Shuttle', unit: 'seconds' },
    { value: DrillType.BENCH_PRESS, label: 'Bench Press', unit: 'reps' },
    { value: DrillType.THREE_CONE_DRILL, label: '3-Cone Drill', unit: 'seconds' },
  ];

  const schools = ['all', 'Lincoln High School', 'Washington Academy', 'Jefferson Prep', 'Oak Ridge High', 'Central High'];

  const filteredData = useMemo(() => {
    let data = [...mockLeaderboardData];

    if (selectedSchool !== 'all') {
      data = data.filter(entry => entry.school === selectedSchool);
    }

    if (searchQuery) {
      data = data.filter(entry => 
        entry.athleteName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (dateFilter !== 'all') {
      const now = new Date();
      const filterDate = new Date();
      
      switch (dateFilter) {
        case 'week':
          filterDate.setDate(now.getDate() - 7);
          break;
        case 'month':
          filterDate.setMonth(now.getMonth() - 1);
          break;
        case 'year':
          filterDate.setFullYear(now.getFullYear() - 1);
          break;
      }
      
      data = data.filter(entry => entry.eventDate >= filterDate);
    }

    return data.map((entry, index) => ({ ...entry, rank: index + 1 }));
  }, [selectedDrill, selectedSchool, searchQuery, dateFilter]);

  const getMedalColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'text-yellow-500';
      case 2:
        return 'text-gray-400';
      case 3:
        return 'text-orange-600';
      default:
        return 'text-gray-300';
    }
  };

  const currentDrill = drills.find(d => d.value === selectedDrill);

  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Performance Leaderboards</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Drill Type</label>
            <div className="relative">
              <select
                value={selectedDrill}
                onChange={(e) => setSelectedDrill(e.target.value as DrillType)}
                className="input appearance-none pr-10"
              >
                {drills.map(drill => (
                  <option key={drill.value} value={drill.value}>
                    {drill.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">School Filter</label>
            <div className="relative">
              <select
                value={selectedSchool}
                onChange={(e) => setSelectedSchool(e.target.value)}
                className="input appearance-none pr-10"
              >
                {schools.map(school => (
                  <option key={school} value={school}>
                    {school === 'all' ? 'All Schools' : school}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Time Period</label>
            <div className="relative">
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value as any)}
                className="input appearance-none pr-10"
              >
                <option value="all">All Time</option>
                <option value="week">Past Week</option>
                <option value="month">Past Month</option>
                <option value="year">Past Year</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search Athlete</label>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name..."
                className="input pl-10"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary-50 to-primary-100 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-primary-900">
                {getDrillDisplayName(selectedDrill)} Rankings
              </h2>
              <p className="text-sm text-primary-700">
                {filteredData.length} athletes ranked • {currentDrill?.unit}
              </p>
            </div>
            <Trophy className="h-8 w-8 text-primary-600" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">Rank</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Athlete</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">School</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Performance</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
                <th className="text-center py-3 px-4 font-medium text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((entry) => (
                <tr key={`${entry.athleteId}-${entry.rank}`} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      {entry.rank <= 3 && (
                        <Medal className={`h-5 w-5 ${getMedalColor(entry.rank)}`} />
                      )}
                      <span className={`font-bold ${entry.rank <= 3 ? 'text-lg' : 'text-base'}`}>
                        #{entry.rank}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src="/api/placeholder/40/40"
                        alt={entry.athleteName}
                        className="h-10 w-10 rounded-full"
                      />
                      <div>
                        <p className="font-medium text-gray-900">{entry.athleteName}</p>
                        <p className="text-sm text-gray-500">ID: {entry.athleteId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-1">
                      <School className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-700">{entry.school}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-bold text-gray-900">
                        {formatPerformanceValue(entry.value, entry.unit)}
                      </span>
                      {entry.rank === 1 && (
                        <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded">
                          BEST
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-1 text-sm text-gray-600">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <span>{formatDate(entry.eventDate)}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    {entry.verified ? (
                      <div className="inline-flex items-center space-x-1 px-2 py-1 bg-green-100 text-green-800 rounded-full">
                        <CheckCircle className="h-3 w-3" />
                        <span className="text-xs font-medium">Verified</span>
                      </div>
                    ) : (
                      <span className="text-xs text-gray-500">Pending</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredData.length === 0 && (
          <div className="text-center py-12">
            <Trophy className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No results found for the selected filters.</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
          <div className="flex items-center justify-between mb-2">
            <Medal className="h-8 w-8 text-yellow-600" />
            <span className="text-2xl font-bold text-yellow-900">
              {filteredData[0]?.athleteName?.split(' ')[0] || 'TBD'}
            </span>
          </div>
          <h3 className="text-sm font-medium text-yellow-700">Current Leader</h3>
          <p className="text-xs text-yellow-600 mt-1">
            {filteredData[0]?.value && formatPerformanceValue(filteredData[0].value, filteredData[0].unit)}
          </p>
        </div>

        <div className="card bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-blue-900">
              {filteredData.filter(e => e.verified).length}
            </span>
          </div>
          <h3 className="text-sm font-medium text-blue-700">Verified Results</h3>
          <p className="text-xs text-blue-600 mt-1">Official measurements</p>
        </div>

        <div className="card bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div className="flex items-center justify-between mb-2">
            <School className="h-8 w-8 text-green-600" />
            <span className="text-2xl font-bold text-green-900">
              {new Set(filteredData.map(e => e.school)).size}
            </span>
          </div>
          <h3 className="text-sm font-medium text-green-700">Schools Represented</h3>
          <p className="text-xs text-green-600 mt-1">In current rankings</p>
        </div>
      </div>
    </div>
  );
}