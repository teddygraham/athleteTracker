import { format, formatDistance, parseISO } from 'date-fns';

export const formatDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'MMM d, yyyy');
};

export const formatDateTime = (date: Date | string): string => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'MMM d, yyyy h:mm a');
};

export const formatRelativeTime = (date: Date | string): string => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return formatDistance(d, new Date(), { addSuffix: true });
};

export const formatPerformanceValue = (value: number, unit: string): string => {
  if (unit === 'seconds') {
    return `${value.toFixed(2)}s`;
  } else if (unit === 'inches') {
    return `${value}"`;
  } else if (unit === 'feet') {
    return `${value}'`;
  } else if (unit === 'reps') {
    return `${value} reps`;
  }
  return `${value} ${unit}`;
};

export const getDrillDisplayName = (drillType: string): string => {
  const names: { [key: string]: string } = {
    '40_yard_dash': '40-Yard Dash',
    'vertical_jump': 'Vertical Jump',
    'broad_jump': 'Broad Jump',
    'shuttle_run': '5-10-5 Shuttle',
    'bench_press': 'Bench Press',
    'three_cone_drill': '3-Cone Drill',
  };
  return names[drillType] || drillType;
};

export const getEventStatusColor = (status: string): string => {
  const colors: { [key: string]: string } = {
    upcoming: 'bg-blue-100 text-blue-800',
    in_progress: 'bg-yellow-100 text-yellow-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
};

export const getEventStatusIcon = (status: string): string => {
  const icons: { [key: string]: string } = {
    upcoming: 'Calendar',
    in_progress: 'Clock',
    completed: 'CheckCircle',
    cancelled: 'XCircle',
  };
  return icons[status] || 'Circle';
};