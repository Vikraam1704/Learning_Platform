import React, { useEffect, useState } from 'react';
import { Achievement } from '../App';
import { X, Sparkles } from 'lucide-react';

interface AchievementModalProps {
  achievement: Achievement;
  onClose: () => void;
}

export const AchievementModal: React.FC<AchievementModalProps> = ({ achievement, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => {
      handleClose();
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 overflow-hidden">
      <div 
        className={`bg-white rounded-2xl shadow-2xl max-w-sm w-full max-h-[90vh] overflow-y-auto transform transition-all duration-500 ${
          isVisible ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
        }`}
      >
        {/* Confetti Animation */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-gradient-to-r from-yellow-400 to-pink-500 rounded-full animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>

        <div className="relative p-6 text-center">
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-lg transition-colors duration-200"
          >
            <X className="h-5 w-5 text-slate-400" />
          </button>

          {/* Achievement Icon */}
          <div className="relative mb-4">
            <div className={`w-16 h-16 ${achievement.color} rounded-full flex items-center justify-center mx-auto shadow-lg animate-bounce-slow`}>
              <span className="text-2xl">{achievement.icon}</span>
            </div>
            <div className="absolute inset-0 w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-yellow-400/20 to-pink-500/20 animate-ping" />
          </div>

          {/* Achievement Content */}
          <div className="space-y-3">
            <div className="flex items-center justify-center space-x-2 text-yellow-500">
              <Sparkles className="h-5 w-5 animate-pulse" />
              <span className="text-sm font-medium uppercase tracking-wide">Achievement Unlocked!</span>
              <Sparkles className="h-5 w-5 animate-pulse" />
            </div>
            
            <h2 className="text-xl font-bold text-slate-900 animate-pulse">
              {achievement.title}
            </h2>
            
            <p className="text-slate-600 text-base">
              {achievement.description}
            </p>

            <div className="pt-2">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-sm font-medium shadow-lg">
                <span>🎉</span>
                <span>Keep up the amazing work!</span>
                <span>🚀</span>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Border */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500 opacity-20 animate-pulse" />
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
        
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        .animate-confetti {
          animation: confetti linear infinite;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};