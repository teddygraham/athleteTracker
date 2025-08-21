import React from 'react';
import { CheckCircle, Shield, AlertCircle, Clock } from 'lucide-react';

interface VerificationBadgeProps {
  verified: boolean;
  date?: Date;
  eventName?: string;
  schoolName?: string;
  size?: 'sm' | 'md' | 'lg';
  showDetails?: boolean;
}

const VerificationBadge: React.FC<VerificationBadgeProps> = ({
  verified,
  date,
  eventName,
  schoolName,
  size = 'md',
  showDetails = false,
}) => {
  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1.5',
    lg: 'text-base px-4 py-2',
  };

  const iconSizes = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  };

  if (!verified) {
    return (
      <div className={`inline-flex items-center space-x-1 ${sizeClasses[size]} bg-gray-100 text-gray-600 rounded-full`}>
        <Clock className={iconSizes[size]} />
        <span className="font-medium">Pending Verification</span>
      </div>
    );
  }

  return (
    <div className="inline-block">
      <div className={`inline-flex items-center space-x-1.5 ${sizeClasses[size]} bg-green-100 text-green-800 rounded-full`}>
        <Shield className={iconSizes[size]} />
        <span className="font-medium">Verified</span>
        {date && showDetails && (
          <span className="text-green-600">• {date.toLocaleDateString()}</span>
        )}
      </div>
      
      {showDetails && (eventName || schoolName) && (
        <div className="mt-2 text-xs text-gray-600">
          {eventName && <p>Event: {eventName}</p>}
          {schoolName && <p>Location: {schoolName}</p>}
        </div>
      )}
    </div>
  );
};

export const VerificationTooltip: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="relative group inline-block">
      {children}
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
        <div className="flex items-center space-x-2">
          <CheckCircle className="h-3 w-3 text-green-400" />
          <span>Performance verified by official event timing</span>
        </div>
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
          <div className="w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-gray-900"></div>
        </div>
      </div>
    </div>
  );
};

export const VerificationStatus: React.FC<{ 
  verifiedCount: number; 
  totalCount: number;
  className?: string;
}> = ({ verifiedCount, totalCount, className = '' }) => {
  const percentage = totalCount > 0 ? (verifiedCount / totalCount) * 100 : 0;
  
  return (
    <div className={`bg-white rounded-lg p-4 border border-gray-200 ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-900">Verification Status</h3>
        <Shield className="h-5 w-5 text-green-600" />
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Verified Results</span>
          <span className="font-medium text-gray-900">{verifiedCount}/{totalCount}</span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-green-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>
        
        <p className="text-xs text-gray-500">
          {percentage === 100 
            ? 'All results verified!' 
            : `${Math.round(percentage)}% of your results are verified`}
        </p>
      </div>
    </div>
  );
};

export default VerificationBadge;