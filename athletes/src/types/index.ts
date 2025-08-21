export interface Athlete {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  profileImage: string;
  bio: string;
  school: string;
  graduationYear: number;
  gpa: number;
  sport: string;
  position: string;
  height: string;
  weight: string;
  academicInfo: {
    major: string;
    satScore?: number;
    actScore?: number;
    awards: string[];
  };
  highlightVideos: Video[];
  stats: AthleteStats;
  verifiedResults: PerformanceResult[];
  claimedResults: string[];
  socialLinks: {
    instagram?: string;
    twitter?: string;
    youtube?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface Video {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
  uploadDate: Date;
}

export interface AthleteStats {
  gamesPlayed: number;
  personalBests: {
    fortyYardDash?: number;
    verticalJump?: number;
    broadJump?: number;
    shuttleRun?: number;
    benchPress?: number;
  };
  seasonStats?: {
    [key: string]: number | string;
  };
}

export interface PerformanceResult {
  id: string;
  athleteId: string;
  eventId: string;
  drillType: DrillType;
  value: number;
  unit: string;
  verified: boolean;
  verificationDate?: Date;
  rank?: number;
  percentile?: number;
  createdAt: Date;
}

export enum DrillType {
  FORTY_YARD_DASH = '40_yard_dash',
  VERTICAL_JUMP = 'vertical_jump',
  BROAD_JUMP = 'broad_jump',
  SHUTTLE_RUN = 'shuttle_run',
  BENCH_PRESS = 'bench_press',
  THREE_CONE_DRILL = 'three_cone_drill',
}

export interface Event {
  id: string;
  name: string;
  date: Date;
  location: string;
  schoolId: string;
  schoolName: string;
  address: string;
  description: string;
  drills: DrillType[];
  capacity: number;
  registeredAthletes: string[];
  status: EventStatus;
  createdAt: Date;
}

export enum EventStatus {
  UPCOMING = 'upcoming',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export interface School {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  athleticDirector: string;
  contactEmail: string;
  contactPhone: string;
}

export interface Leaderboard {
  drillType: DrillType;
  results: LeaderboardEntry[];
  lastUpdated: Date;
}

export interface LeaderboardEntry {
  rank: number;
  athleteId: string;
  athleteName: string;
  school: string;
  value: number;
  unit: string;
  eventDate: Date;
  verified: boolean;
}