import React from 'react';
import { Notification } from '../App';
import { X, CheckCircle, Trophy, Sparkles, Home } from 'lucide-react';

interface NotificationSystemProps {
  notifications: Notification[];
}

export const NotificationSystem: React.FC<NotificationSystemProps> = ({ notifications }) => {
  const getNotificationStyles = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'achievement':
        return 'bg-purple-50 border-purple-200 text-purple-800';
      case 'welcome':
        return 'bg-blue-50 border-blue-200 text-blue-800';
      case 'milestone':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      default:
        return 'bg-slate-50 border-slate-200 text-slate-800';
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'achievement':
        return <Trophy className="h-5 w-5 text-purple-600" />;
      case 'welcome':
        return <Home className="h-5 w-5 text-blue-600" />;
      case 'milestone':
        return <Sparkles className="h-5 w-5 text-yellow-600" />;
      default:
        return <CheckCircle className="h-5 w-5 text-slate-600" />;
    }
  };

  return (
    <div className="fixed top-20 right-4 z-50 space-y-3 max-w-sm">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`${getNotificationStyles(notification.type)} border rounded-xl p-4 shadow-lg backdrop-blur-sm transform transition-all duration-500 animate-in slide-in-from-right-full`}
        >
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0 mt-0.5">
              {getIcon(notification.type)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold">{notification.title}</h4>
                <span className="text-lg">{notification.icon}</span>
              </div>
              <p className="text-sm mt-1 opacity-90">{notification.message}</p>
            </div>
          </div>
          
          {/* Animated progress bar */}
          <div className="mt-3 w-full bg-white/30 rounded-full h-1 overflow-hidden">
            <div className="h-1 bg-current rounded-full animate-progress-bar" />
          </div>
        </div>
      ))}
      
      <style jsx>{`
        @keyframes progress-bar {
          from { width: 100%; }
          to { width: 0%; }
        }
        
        .animate-progress-bar {
          animation: progress-bar 5s linear forwards;
        }
        
        @keyframes slide-in-from-right-full {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        .animate-in {
          animation-fill-mode: both;
        }
        
        .slide-in-from-right-full {
          animation: slide-in-from-right-full 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};