'use client';

import React, { useState } from 'react';
import { 
  Edit2, 
  Save, 
  X, 
  Trophy, 
  School, 
  MapPin, 
  Mail, 
  Instagram, 
  Twitter,
  Youtube,
  Award,
  Video,
  Plus,
  CheckCircle
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatDate, formatPerformanceValue, getDrillDisplayName } from '@/utils/formatting';
import { Athlete } from '@/types';

export default function ProfilePage() {
  const { currentUser, updateAthlete, performanceResults } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState<Athlete | null>(currentUser);

  if (!currentUser || !editedProfile) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Please log in to view your profile.</p>
      </div>
    );
  }

  const userResults = performanceResults.filter(r => r.athleteId === currentUser.id);

  const handleSave = () => {
    updateAthlete(currentUser.id, editedProfile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProfile(currentUser);
    setIsEditing(false);
  };

  const handleInputChange = (field: string, value: any) => {
    setEditedProfile(prev => {
      if (!prev) return prev;
      
      if (field.includes('.')) {
        const [parent, child] = field.split('.');
        return {
          ...prev,
          [parent]: {
            ...(prev as any)[parent],
            [child]: value
          }
        };
      }
      
      return { ...prev, [field]: value };
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="card">
        <div className="flex justify-between items-start mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Athlete Profile</h1>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="btn-primary flex items-center space-x-2"
            >
              <Edit2 className="h-4 w-4" />
              <span>Edit Profile</span>
            </button>
          ) : (
            <div className="flex space-x-2">
              <button
                onClick={handleSave}
                className="btn-primary flex items-center space-x-2"
              >
                <Save className="h-4 w-4" />
                <span>Save</span>
              </button>
              <button
                onClick={handleCancel}
                className="btn-secondary flex items-center space-x-2"
              >
                <X className="h-4 w-4" />
                <span>Cancel</span>
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <div className="text-center">
              <img
                src={editedProfile.profileImage}
                alt={`${editedProfile.firstName} ${editedProfile.lastName}`}
                className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-gray-200"
              />
              <h2 className="text-xl font-bold text-gray-900">
                {isEditing ? (
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={editedProfile.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      className="input text-center"
                      placeholder="First Name"
                    />
                    <input
                      type="text"
                      value={editedProfile.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      className="input text-center"
                      placeholder="Last Name"
                    />
                  </div>
                ) : (
                  `${editedProfile.firstName} ${editedProfile.lastName}`
                )}
              </h2>
              <p className="text-gray-600 mb-4">{editedProfile.sport} - {editedProfile.position}</p>
              
              <div className="space-y-2 text-sm text-left">
                <div className="flex items-center space-x-2 text-gray-600">
                  <School className="h-4 w-4" />
                  <span>{editedProfile.school}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Trophy className="h-4 w-4" />
                  <span>Class of {editedProfile.graduationYear}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Mail className="h-4 w-4" />
                  {isEditing ? (
                    <input
                      type="email"
                      value={editedProfile.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="input text-sm"
                      placeholder="Email"
                    />
                  ) : (
                    <span>{editedProfile.email}</span>
                  )}
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-3">Social Links</h3>
                <div className="space-y-2">
                  {editedProfile.socialLinks.instagram && (
                    <a href={`https://instagram.com/${editedProfile.socialLinks.instagram.replace('@', '')}`} 
                       className="flex items-center space-x-2 text-gray-600 hover:text-primary-600">
                      <Instagram className="h-4 w-4" />
                      <span className="text-sm">{editedProfile.socialLinks.instagram}</span>
                    </a>
                  )}
                  {editedProfile.socialLinks.twitter && (
                    <a href={`https://twitter.com/${editedProfile.socialLinks.twitter.replace('@', '')}`}
                       className="flex items-center space-x-2 text-gray-600 hover:text-primary-600">
                      <Twitter className="h-4 w-4" />
                      <span className="text-sm">{editedProfile.socialLinks.twitter}</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 space-y-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Bio</h3>
              {isEditing ? (
                <textarea
                  value={editedProfile.bio}
                  onChange={(e) => handleInputChange('bio', e.target.value)}
                  className="input min-h-[100px]"
                  placeholder="Tell us about yourself..."
                />
              ) : (
                <p className="text-gray-600">{editedProfile.bio}</p>
              )}
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Physical Stats</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-500">Height</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedProfile.height}
                      onChange={(e) => handleInputChange('height', e.target.value)}
                      className="input"
                      placeholder="Height"
                    />
                  ) : (
                    <p className="font-medium">{editedProfile.height}</p>
                  )}
                </div>
                <div>
                  <label className="text-sm text-gray-500">Weight</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedProfile.weight}
                      onChange={(e) => handleInputChange('weight', e.target.value)}
                      className="input"
                      placeholder="Weight"
                    />
                  ) : (
                    <p className="font-medium">{editedProfile.weight}</p>
                  )}
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Academic Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-500">GPA</label>
                  {isEditing ? (
                    <input
                      type="number"
                      step="0.01"
                      value={editedProfile.gpa}
                      onChange={(e) => handleInputChange('gpa', parseFloat(e.target.value))}
                      className="input"
                      placeholder="GPA"
                    />
                  ) : (
                    <p className="font-medium">{editedProfile.gpa.toFixed(2)}</p>
                  )}
                </div>
                <div>
                  <label className="text-sm text-gray-500">Major/Interest</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedProfile.academicInfo.major}
                      onChange={(e) => handleInputChange('academicInfo.major', e.target.value)}
                      className="input"
                      placeholder="Major"
                    />
                  ) : (
                    <p className="font-medium">{editedProfile.academicInfo.major}</p>
                  )}
                </div>
                {editedProfile.academicInfo.satScore && (
                  <div>
                    <label className="text-sm text-gray-500">SAT Score</label>
                    <p className="font-medium">{editedProfile.academicInfo.satScore}</p>
                  </div>
                )}
                {editedProfile.academicInfo.actScore && (
                  <div>
                    <label className="text-sm text-gray-500">ACT Score</label>
                    <p className="font-medium">{editedProfile.academicInfo.actScore}</p>
                  </div>
                )}
              </div>
              
              {editedProfile.academicInfo.awards.length > 0 && (
                <div className="mt-4">
                  <label className="text-sm text-gray-500">Awards & Honors</label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {editedProfile.academicInfo.awards.map((award, index) => (
                      <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-yellow-100 text-yellow-800">
                        <Award className="h-3 w-3 mr-1" />
                        {award}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Performance Metrics</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {Object.entries(editedProfile.stats.personalBests).map(([drill, value]) => (
                  value && (
                    <div key={drill} className="bg-gray-50 rounded-lg p-3">
                      <p className="text-sm text-gray-500">{getDrillDisplayName(drill)}</p>
                      <p className="text-lg font-bold text-gray-900">
                        {formatPerformanceValue(value, drill.includes('dash') || drill.includes('run') ? 'seconds' : 'inches')}
                      </p>
                    </div>
                  )
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-900">Verified Results</h2>
          <span className="text-sm text-gray-500">{userResults.length} results</span>
        </div>
        
        {userResults.length > 0 ? (
          <div className="space-y-3">
            {userResults.map(result => (
              <div key={result.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{getDrillDisplayName(result.drillType)}</p>
                  <p className="text-sm text-gray-600">Event ID: {result.eventId}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-gray-900">
                    {formatPerformanceValue(result.value, result.unit)}
                  </p>
                  <div className="flex items-center space-x-1 justify-end">
                    {result.verified && (
                      <>
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-xs text-green-600">Verified</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No verified results yet. Participate in events to build your performance history.</p>
        )}
      </div>

      {editedProfile.highlightVideos.length > 0 && (
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-900">Highlight Videos</h2>
            <button className="btn-secondary flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Add Video</span>
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {editedProfile.highlightVideos.map(video => (
              <div key={video.id} className="bg-gray-50 rounded-lg overflow-hidden">
                <img src={video.thumbnail} alt={video.title} className="w-full h-40 object-cover" />
                <div className="p-4">
                  <h3 className="font-medium text-gray-900">{video.title}</h3>
                  <p className="text-sm text-gray-600">Uploaded {formatDate(video.uploadDate)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}