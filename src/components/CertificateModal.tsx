import React, { useEffect, useState } from 'react';
import { Certificate } from '../App';
import { X, Download, Share2, Award, Star, Sparkles } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface CertificateModalProps {
  certificate: Certificate;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    setShowConfetti(true);
    
    // Auto-hide confetti after animation
    setTimeout(() => setShowConfetti(false), 3000);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      const certificateElement = document.getElementById('certificate-content');
      if (!certificateElement) return;

      const canvas = await html2canvas(certificateElement, {
        scale: 2,
        backgroundColor: '#ffffff',
        useCORS: true,
        allowTaint: true
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
      });

      const imgWidth = 297; // A4 landscape width in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save(`${certificate.courseName}_Certificate_${certificate.userName.replace(/\s+/g, '_')}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleShare = () => {
    // In a real app, this would open share options
    alert('Certificate sharing feature would be implemented here!');
  };

  const getCourseColors = (courseColor: string) => {
    switch (courseColor) {
      case 'html':
        return {
          primary: 'from-orange-400 to-red-500',
          secondary: 'from-orange-100 to-red-100',
          accent: 'text-orange-600',
          border: 'border-orange-200'
        };
      case 'css':
        return {
          primary: 'from-blue-400 to-indigo-500',
          secondary: 'from-blue-100 to-indigo-100',
          accent: 'text-blue-600',
          border: 'border-blue-200'
        };
      case 'javascript':
        return {
          primary: 'from-yellow-400 to-orange-500',
          secondary: 'from-yellow-100 to-orange-100',
          accent: 'text-yellow-600',
          border: 'border-yellow-200'
        };
      default:
        return {
          primary: 'from-purple-400 to-pink-500',
          secondary: 'from-purple-100 to-pink-100',
          accent: 'text-purple-600',
          border: 'border-purple-200'
        };
    }
  };

  const colors = getCourseColors(certificate.courseColor);

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-2 overflow-hidden">
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-3 h-3 rounded-full animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                backgroundColor: ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'][Math.floor(Math.random() * 6)],
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      )}

      <div 
        className={`bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[95vh] overflow-y-auto transform transition-all duration-500 ${
          isVisible ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
        }`}
      >
        {/* Certificate Header */}
        <div className="relative p-4 pb-0">
          <button
            onClick={handleClose}
            className="absolute top-2 right-2 p-2 hover:bg-slate-100 rounded-lg transition-colors duration-200 z-10"
          >
            <X className="h-6 w-6 text-slate-400" />
          </button>

          {/* Action Buttons */}
          <div className="absolute top-2 left-2 flex space-x-2">
            <button
              onClick={handleDownload}
              className={`flex items-center space-x-2 px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg transition-all duration-200 text-slate-700 font-medium text-sm ${
                isDownloading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              disabled={isDownloading}
            >
              <Download className={`h-4 w-4 ${isDownloading ? 'animate-spin' : ''}`} />
              <span>{isDownloading ? 'Generating...' : 'Download PDF'}</span>
            </button>
            <button
              onClick={handleShare}
              className="flex items-center space-x-2 px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg transition-all duration-200 text-slate-700 font-medium text-sm"
            >
              <Share2 className="h-4 w-4" />
              <span>Share</span>
            </button>
          </div>
        </div>

        {/* Certificate Content */}
        <div id="certificate-content" className="p-6 pt-12">
          {/* Decorative Border */}
          <div className={`relative bg-gradient-to-br ${colors.secondary} rounded-xl p-6 ${colors.border} border-2`}>
            {/* Corner Decorations */}
            <div className="absolute top-4 left-4">
              <div className={`w-6 h-6 bg-gradient-to-br ${colors.primary} rounded-full flex items-center justify-center`}>
                <Star className="h-3 w-3 text-white" />
              </div>
            </div>
            <div className="absolute top-4 right-4">
              <div className={`w-6 h-6 bg-gradient-to-br ${colors.primary} rounded-full flex items-center justify-center`}>
                <Sparkles className="h-3 w-3 text-white" />
              </div>
            </div>
            <div className="absolute bottom-4 left-4">
              <div className={`w-6 h-6 bg-gradient-to-br ${colors.primary} rounded-full flex items-center justify-center`}>
                <Award className="h-3 w-3 text-white" />
              </div>
            </div>
            <div className="absolute bottom-4 right-4">
              <div className={`w-6 h-6 bg-gradient-to-br ${colors.primary} rounded-full flex items-center justify-center`}>
                <Star className="h-3 w-3 text-white" />
              </div>
            </div>

            {/* Certificate Header */}
            <div className="text-center mb-6">
              <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${colors.primary} rounded-full mb-4 shadow-lg`}>
                <span className="text-2xl">{certificate.courseIcon}</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">Certificate of Completion</h1>
              <div className={`w-24 h-1 bg-gradient-to-r ${colors.primary} mx-auto rounded-full`}></div>
            </div>

            {/* Certificate Body */}
            <div className="text-center space-y-4">
              <p className="text-sm md:text-base text-slate-600">This is to certify that</p>
              
              <div className="py-2">
                <h2 className="text-2xl md:text-4xl font-bold text-slate-800 mb-2">{certificate.userName}</h2>
                <div className={`w-48 h-0.5 bg-gradient-to-r ${colors.primary} mx-auto`}></div>
              </div>

              <p className="text-sm md:text-base text-slate-600">has successfully completed the</p>
              
              <div className="py-1">
                <h3 className={`text-xl md:text-2xl font-bold ${colors.accent} mb-1`}>{certificate.courseName}</h3>
                <p className="text-sm text-slate-600">Web Development Course</p>
              </div>

              <p className="text-sm md:text-base text-slate-600">on</p>
              
              <div className="py-1">
                <p className="text-lg md:text-xl font-semibold text-slate-700">{certificate.completionDate}</p>
              </div>
            </div>

            {/* Certificate Footer */}
            <div className="flex justify-between items-end mt-6 pt-4 border-t border-slate-200">
              <div className="text-center">
                <div className={`w-20 h-0.5 bg-gradient-to-r ${colors.primary} mb-2`}></div>
                <p className="text-xs text-slate-600 font-medium">LearnHub Academy</p>
                <p className="text-xs text-slate-500">Platform</p>
              </div>
              
              <div className="text-center">
                <div className={`w-12 h-12 bg-gradient-to-br ${colors.primary} rounded-full flex items-center justify-center mb-2 mx-auto`}>
                  <Award className="h-6 w-6 text-white" />
                </div>
                <p className="text-xs text-slate-500">Verified</p>
              </div>
              
              <div className="text-center">
                <div className={`w-20 h-0.5 bg-gradient-to-r ${colors.primary} mb-2`}></div>
                <p className="text-xs text-slate-600 font-medium">Instructor</p>
                <p className="text-xs text-slate-500">Expert</p>
              </div>
            </div>

            {/* Certificate ID */}
            <div className="text-center mt-4 pt-2 border-t border-slate-200">
              <p className="text-xs text-slate-400">Certificate ID: {certificate.id}</p>
            </div>
          </div>
        </div>

        {/* Celebration Message */}
        <div className="text-center pb-4">
          <div className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full font-medium shadow-lg">
            <span>🎉</span>
            <span>Congratulations on your achievement!</span>
            <span>🚀</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes confetti {
          0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
        
        .animate-confetti {
          animation: confetti linear infinite;
        }
      `}</style>
    </div>
  );
};