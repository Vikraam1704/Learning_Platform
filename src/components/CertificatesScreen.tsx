import React from 'react';
import { Certificate } from '../App';
import { ArrowLeft, Award, Download, Share2, Calendar, User, BookOpen, Star } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface CertificatesScreenProps {
  certificates: Certificate[];
  onBack: () => void;
}

export const CertificatesScreen: React.FC<CertificatesScreenProps> = ({ certificates, onBack }) => {
  const getCourseColors = (courseColor: string) => {
    switch (courseColor) {
      case 'html':
        return {
          primary: 'from-orange-400 to-red-500',
          secondary: 'from-orange-50 to-red-50',
          accent: 'text-orange-600',
          border: 'border-orange-200',
          bg: 'bg-orange-50'
        };
      case 'css':
        return {
          primary: 'from-blue-400 to-indigo-500',
          secondary: 'from-blue-50 to-indigo-50',
          accent: 'text-blue-600',
          border: 'border-blue-200',
          bg: 'bg-blue-50'
        };
      case 'javascript':
        return {
          primary: 'from-yellow-400 to-orange-500',
          secondary: 'from-yellow-50 to-orange-50',
          accent: 'text-yellow-600',
          border: 'border-yellow-200',
          bg: 'bg-yellow-50'
        };
      default:
        return {
          primary: 'from-purple-400 to-pink-500',
          secondary: 'from-purple-50 to-pink-50',
          accent: 'text-purple-600',
          border: 'border-purple-200',
          bg: 'bg-purple-50'
        };
    }
  };

  const handleDownload = async (certificate: Certificate) => {
    try {
      // Create a temporary certificate element for PDF generation
      const tempDiv = document.createElement('div');
      tempDiv.style.position = 'absolute';
      tempDiv.style.left = '-9999px';
      tempDiv.style.width = '800px';
      tempDiv.style.height = '600px';
      tempDiv.style.backgroundColor = 'white';
      tempDiv.style.padding = '40px';
      
      const colors = getCourseColors(certificate.courseColor);
      
      tempDiv.innerHTML = `
        <div style="border: 4px solid #e2e8f0; border-radius: 16px; padding: 40px; height: 100%; background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);">
          <div style="text-align: center; margin-bottom: 30px;">
            <div style="width: 80px; height: 80px; background: linear-gradient(135deg, ${colors.primary.replace('from-', '').replace(' to-', ', ')}); border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center; font-size: 32px;">
              ${certificate.courseIcon}
            </div>
            <h1 style="font-size: 36px; font-weight: bold; color: #1e293b; margin: 0 0 10px 0;">Certificate of Completion</h1>
            <div style="width: 120px; height: 4px; background: linear-gradient(90deg, ${colors.primary.replace('from-', '').replace(' to-', ', ')}); margin: 0 auto; border-radius: 2px;"></div>
          </div>
          
          <div style="text-align: center; margin-bottom: 40px;">
            <p style="font-size: 18px; color: #64748b; margin: 0 0 20px 0;">This is to certify that</p>
            <h2 style="font-size: 48px; font-weight: bold; color: #1e293b; margin: 0 0 20px 0;">${certificate.userName}</h2>
            <div style="width: 250px; height: 2px; background: linear-gradient(90deg, ${colors.primary.replace('from-', '').replace(' to-', ', ')}); margin: 0 auto 20px;"></div>
            <p style="font-size: 18px; color: #64748b; margin: 0 0 10px 0;">has successfully completed the</p>
            <h3 style="font-size: 32px; font-weight: bold; ${colors.accent}; margin: 0 0 10px 0;">${certificate.courseName}</h3>
            <p style="font-size: 16px; color: #64748b; margin: 0 0 20px 0;">Web Development Course</p>
            <p style="font-size: 18px; color: #64748b; margin: 0 0 10px 0;">on</p>
            <p style="font-size: 24px; font-weight: 600; color: #374151; margin: 0;">${certificate.completionDate}</p>
          </div>
          
          <div style="display: flex; justify-content: space-between; align-items: end; margin-top: 40px; padding-top: 30px; border-top: 2px solid #e2e8f0;">
            <div style="text-align: center;">
              <div style="width: 120px; height: 2px; background: linear-gradient(90deg, ${colors.primary.replace('from-', '').replace(' to-', ', ')}); margin-bottom: 8px;"></div>
              <p style="font-size: 14px; color: #64748b; font-weight: 600; margin: 0;">LearnHub Academy</p>
              <p style="font-size: 12px; color: #94a3b8; margin: 0;">Learning Platform</p>
            </div>
            <div style="text-align: center;">
              <p style="font-size: 12px; color: #94a3b8; margin: 0;">Certificate ID: ${certificate.id}</p>
            </div>
            <div style="text-align: center;">
              <div style="width: 120px; height: 2px; background: linear-gradient(90deg, ${colors.primary.replace('from-', '').replace(' to-', ', ')}); margin-bottom: 8px;"></div>
              <p style="font-size: 14px; color: #64748b; font-weight: 600; margin: 0;">Course Instructor</p>
              <p style="font-size: 12px; color: #94a3b8; margin: 0;">Web Development Expert</p>
            </div>
          </div>
        </div>
      `;
      
      document.body.appendChild(tempDiv);
      
      const canvas = await html2canvas(tempDiv, {
        scale: 2,
        backgroundColor: '#ffffff',
        useCORS: true,
        allowTaint: true
      });
      
      document.body.removeChild(tempDiv);

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
      });

      const imgWidth = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save(`${certificate.courseName}_Certificate_${certificate.userName.replace(/\s+/g, '_')}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  const handleShare = (certificate: Certificate) => {
    const shareText = `🎓 I just completed the ${certificate.courseName} course and earned my certificate! #WebDevelopment #Learning #Achievement`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Certificate Achievement',
        text: shareText,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(shareText);
      alert('Share text copied to clipboard!');
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-6">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all duration-200"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </button>
      </div>

      {/* Page Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full">
          <Award className="h-6 w-6 text-indigo-600" />
          <span className="text-indigo-700 font-semibold">Your Certificates</span>
          <Star className="h-5 w-5 text-purple-600" />
        </div>
        <h1 className="text-4xl font-bold text-slate-900">Certificate Collection</h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Your earned certificates showcase your completed courses and mastered skills in web development.
        </p>
      </div>

      {/* Certificates Grid */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-slate-100">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">Earned Certificates</h2>
            <div className="flex items-center space-x-2 px-4 py-2 bg-white rounded-lg shadow-sm">
              <Award className="h-5 w-5 text-indigo-600" />
              <span className="font-semibold text-slate-700">{certificates.length} Earned</span>
            </div>
          </div>
        </div>

        <div className="p-8">
          {certificates.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-12 w-12 text-slate-400" />
              </div>
              <h3 className="text-2xl font-semibold text-slate-700 mb-3">No Certificates Yet</h3>
              <p className="text-slate-500 max-w-md mx-auto">
                Complete your first course to earn your first certificate! 
                Each completed course awards you with a beautiful, downloadable certificate.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8 max-h-96 overflow-y-auto pr-2">
              {certificates.map((certificate, index) => {
                const colors = getCourseColors(certificate.courseColor);
                return (
                  <div
                    key={certificate.id}
                    className={`group relative ${colors.secondary} rounded-xl border ${colors.border} p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {/* Certificate Preview */}
                    <div className="relative mb-4">
                      <div className={`w-full h-32 bg-gradient-to-br ${colors.secondary} rounded-lg border-2 ${colors.border} p-3 flex flex-col items-center justify-center text-center`}>
                        <div className={`w-8 h-8 bg-gradient-to-br ${colors.primary} rounded-full flex items-center justify-center mb-2`}>
                          <span className="text-base">{certificate.courseIcon}</span>
                        </div>
                        <h3 className="font-bold text-slate-800 mb-1 text-sm">Certificate of Completion</h3>
                        <p className={`text-xs ${colors.accent} font-semibold`}>{certificate.courseName}</p>
                        <p className="text-xs text-slate-600 mt-1">{certificate.userName}</p>
                      </div>
                    </div>

                    {/* Certificate Details */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center space-x-3">
                        <BookOpen className="h-4 w-4 text-slate-500" />
                        <span className="text-sm font-medium text-slate-700">{certificate.courseName}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <User className="h-4 w-4 text-slate-500" />
                        <span className="text-sm text-slate-600">{certificate.userName}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Calendar className="h-4 w-4 text-slate-500" />
                        <span className="text-sm text-slate-600">{certificate.completionDate}</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-3">
                      <button
                        onClick={() => handleDownload(certificate)}
                        className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg transition-all duration-200 text-slate-700 font-medium group-hover:scale-105"
                      >
                        <Download className="h-4 w-4" />
                        <span>Download PDF</span>
                      </button>
                      <button
                        onClick={() => handleShare(certificate)}
                        className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg transition-all duration-200 text-slate-700 font-medium group-hover:scale-105"
                      >
                        <Share2 className="h-4 w-4" />
                        <span>Share</span>
                      </button>
                    </div>

                    {/* Verification Badge */}
                    <div className="absolute top-4 right-4">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <Award className="h-4 w-4 text-green-600" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Certificate Stats */}
      {certificates.length > 0 && (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Award className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-blue-800">Verified Credentials</h3>
                <p className="text-blue-600 text-sm">Downloadable certificates</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-green-800">Course Completion</h3>
                <p className="text-green-600 text-sm">Skill mastery proof</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Share2 className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-purple-800">Share & Showcase</h3>
                <p className="text-purple-600 text-sm">Professional portfolio</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};