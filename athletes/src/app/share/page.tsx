'use client';

import React, { useState } from 'react';
import { 
  Share2, 
  Link2, 
  Download, 
  Mail, 
  Copy, 
  CheckCircle,
  FileText,
  Eye,
  Send,
  Globe,
  Shield,
  QrCode
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatDate, formatPerformanceValue, getDrillDisplayName } from '@/utils/formatting';

export default function SharePage() {
  const { currentUser, performanceResults } = useApp();
  const [copiedLink, setCopiedLink] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState<'link' | 'pdf' | 'email'>('link');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [includeVideos, setIncludeVideos] = useState(true);
  const [includeAcademics, setIncludeAcademics] = useState(true);
  const [includePerformance, setIncludePerformance] = useState(true);

  if (!currentUser) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Please log in to share your profile.</p>
      </div>
    );
  }

  const profileUrl = `https://athletetracker.com/profile/${currentUser.id}`;
  const userResults = performanceResults.filter(r => r.athleteId === currentUser.id);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(profileUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  const handleGeneratePDF = () => {
    alert('PDF generation would be implemented here. The PDF would include selected profile sections.');
  };

  const handleSendEmail = () => {
    if (!recipientEmail) {
      alert('Please enter a recipient email address.');
      return;
    }
    alert(`Email would be sent to ${recipientEmail} with your profile information.`);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="card">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Share Your Profile</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <button
            onClick={() => setSelectedFormat('link')}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedFormat === 'link' 
                ? 'border-primary-500 bg-primary-50' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <Link2 className={`h-8 w-8 mx-auto mb-2 ${
              selectedFormat === 'link' ? 'text-primary-600' : 'text-gray-400'
            }`} />
            <p className="font-medium text-gray-900">Share Link</p>
            <p className="text-sm text-gray-600 mt-1">Get a shareable URL</p>
          </button>

          <button
            onClick={() => setSelectedFormat('pdf')}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedFormat === 'pdf' 
                ? 'border-primary-500 bg-primary-50' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <FileText className={`h-8 w-8 mx-auto mb-2 ${
              selectedFormat === 'pdf' ? 'text-primary-600' : 'text-gray-400'
            }`} />
            <p className="font-medium text-gray-900">Export PDF</p>
            <p className="text-sm text-gray-600 mt-1">Download portfolio</p>
          </button>

          <button
            onClick={() => setSelectedFormat('email')}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedFormat === 'email' 
                ? 'border-primary-500 bg-primary-50' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <Mail className={`h-8 w-8 mx-auto mb-2 ${
              selectedFormat === 'email' ? 'text-primary-600' : 'text-gray-400'
            }`} />
            <p className="font-medium text-gray-900">Email Profile</p>
            <p className="text-sm text-gray-600 mt-1">Send to recruiters</p>
          </button>
        </div>

        {selectedFormat === 'link' && (
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Your Profile Link</h3>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={profileUrl}
                  readOnly
                  className="input flex-1 bg-white"
                />
                <button
                  onClick={handleCopyLink}
                  className="btn-primary flex items-center space-x-2"
                >
                  {copiedLink ? (
                    <>
                      <CheckCircle className="h-4 w-4" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-sm text-gray-600 mt-3">
                Share this link with coaches, recruiters, or teammates to view your verified athletic profile.
              </p>
            </div>

            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-4">QR Code</h3>
              <div className="flex items-center space-x-6">
                <div className="w-32 h-32 bg-white rounded-lg flex items-center justify-center border-2 border-gray-200">
                  <QrCode className="h-24 w-24 text-gray-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-3">
                    Scan this QR code to quickly access your profile on mobile devices.
                  </p>
                  <button className="btn-secondary">
                    <Download className="h-4 w-4 mr-2" />
                    Download QR Code
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedFormat === 'pdf' && (
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Customize Your PDF</h3>
              <div className="space-y-3">
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={includePerformance}
                    onChange={(e) => setIncludePerformance(e.target.checked)}
                    className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                  />
                  <span className="text-gray-700">Include Performance Metrics</span>
                </label>
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={includeAcademics}
                    onChange={(e) => setIncludeAcademics(e.target.checked)}
                    className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                  />
                  <span className="text-gray-700">Include Academic Information</span>
                </label>
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={includeVideos}
                    onChange={(e) => setIncludeVideos(e.target.checked)}
                    className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                  />
                  <span className="text-gray-700">Include Video Links</span>
                </label>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">
                  Your PDF will be generated with your current profile information and selected sections.
                </p>
              </div>
              <button 
                onClick={handleGeneratePDF}
                className="btn-primary flex items-center space-x-2"
              >
                <Download className="h-4 w-4" />
                <span>Generate PDF</span>
              </button>
            </div>
          </div>
        )}

        {selectedFormat === 'email' && (
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Email Your Profile</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Recipient Email
                  </label>
                  <input
                    type="email"
                    value={recipientEmail}
                    onChange={(e) => setRecipientEmail(e.target.value)}
                    placeholder="coach@university.edu"
                    className="input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Preview
                  </label>
                  <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <p className="font-medium text-gray-900 mb-2">
                      Subject: Athletic Profile - {currentUser.firstName} {currentUser.lastName}
                    </p>
                    <div className="text-sm text-gray-600 space-y-2">
                      <p>Dear Coach,</p>
                      <p>
                        I'm {currentUser.firstName} {currentUser.lastName}, a {currentUser.position} from {currentUser.school}, 
                        graduating in {currentUser.graduationYear}. I'm excited to share my athletic profile with you.
                      </p>
                      <p>Key Highlights:</p>
                      <ul className="list-disc list-inside ml-2">
                        <li>GPA: {currentUser.gpa}</li>
                        <li>40-Yard Dash: {currentUser.stats.personalBests.fortyYardDash}s</li>
                        <li>Vertical Jump: {currentUser.stats.personalBests.verticalJump}"</li>
                      </ul>
                      <p>View my complete profile: {profileUrl}</p>
                      <p>Best regards,<br/>{currentUser.firstName}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button 
                onClick={handleSendEmail}
                className="btn-primary flex items-center space-x-2"
              >
                <Send className="h-4 w-4" />
                <span>Send Email</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Profile Preview</h2>
        
        <div className="bg-gradient-to-r from-primary-50 to-primary-100 rounded-lg p-6 mb-6">
          <div className="flex items-start space-x-4">
            <img
              src={currentUser.profileImage}
              alt={`${currentUser.firstName} ${currentUser.lastName}`}
              className="w-20 h-20 rounded-full border-4 border-white shadow-md"
            />
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900">
                {currentUser.firstName} {currentUser.lastName}
              </h3>
              <p className="text-gray-700">
                {currentUser.sport} • {currentUser.position} • Class of {currentUser.graduationYear}
              </p>
              <p className="text-gray-600">{currentUser.school}</p>
              <div className="flex items-center space-x-4 mt-3">
                <div className="flex items-center space-x-1">
                  <Shield className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-green-600 font-medium">Verified Athlete</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Eye className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-500">Public Profile</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Academic</h4>
            <div className="space-y-1 text-sm">
              <p className="text-gray-600">GPA: <span className="font-medium text-gray-900">{currentUser.gpa}</span></p>
              {currentUser.academicInfo.satScore && (
                <p className="text-gray-600">SAT: <span className="font-medium text-gray-900">{currentUser.academicInfo.satScore}</span></p>
              )}
              <p className="text-gray-600">Major: <span className="font-medium text-gray-900">{currentUser.academicInfo.major}</span></p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Physical</h4>
            <div className="space-y-1 text-sm">
              <p className="text-gray-600">Height: <span className="font-medium text-gray-900">{currentUser.height}</span></p>
              <p className="text-gray-600">Weight: <span className="font-medium text-gray-900">{currentUser.weight}</span></p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Performance</h4>
            <div className="space-y-1 text-sm">
              {userResults.slice(0, 3).map(result => (
                <p key={result.id} className="text-gray-600">
                  {getDrillDisplayName(result.drillType)}: 
                  <span className="font-medium text-gray-900 ml-1">
                    {formatPerformanceValue(result.value, result.unit)}
                  </span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-blue-50 border-blue-200">
        <div className="flex items-start space-x-3">
          <Globe className="h-5 w-5 text-blue-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Privacy & Visibility</h3>
            <p className="text-sm text-gray-600">
              Your profile is currently <span className="font-medium">public</span> and can be viewed by anyone with the link. 
              Only verified performance results and approved information are displayed. 
              You can adjust your privacy settings at any time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}