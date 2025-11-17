import React from 'react';
import { BookOpen, Home, User, LogOut, GraduationCap, Sparkles, Award, Trophy } from 'lucide-react';
import { User as UserType } from '../App';

interface HeaderProps {
  onBackToDashboard: () => void;
  user: UserType | null;
  onLogout: () => void;
  onShowAuth: () => void;
  onShowAchievements: () => void;
  onShowCertificates: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onBackToDashboard, 
  user, 
  onLogout, 
  onShowAuth,
  onShowAchievements,
  onShowCertificates,
  onShowProfile
}) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/25">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">LearnHub</h1>
                <p className="text-xs text-slate-500">Web Development Academy</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={onBackToDashboard}
              className="group flex items-center space-x-2 px-4 py-2 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all duration-200 font-medium transform hover:scale-105"
            >
              <Home className="h-4 w-4 group-hover:animate-bounce" />
              <span>Dashboard</span>
              <Sparkles className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            </button>
            
            {user && (
              <>
                <button
                  onClick={onShowAchievements}
                  className="group flex items-center space-x-2 px-4 py-2 text-slate-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-all duration-200 font-medium transform hover:scale-105"
                >
                  <Trophy className="h-4 w-4 group-hover:animate-bounce" />
                  <span>Achievements</span>
                </button>
                
                <button
                  onClick={onShowCertificates}
                  className="group flex items-center space-x-2 px-4 py-2 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all duration-200 font-medium transform hover:scale-105"
                >
                  <Award className="h-4 w-4 group-hover:animate-pulse" />
                  <span>Certificates</span>
                </button>
              </>
            )}
            
            {user ? (
              <div className="flex items-center space-x-3">
                <button
                  onClick={onShowProfile}
                  className="group flex items-center space-x-3 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg transition-all duration-200 transform hover:scale-105"
                >
                  <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                    <User className="h-4 w-4 text-indigo-600 group-hover:animate-pulse" />
                  </div>
                  <span className="text-sm font-medium text-slate-700">{user.name}</span>
                </button>
                <button
                  onClick={onLogout}
                  className="group flex items-center space-x-2 px-3 py-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 transform hover:scale-105"
                >
                  <LogOut className="h-4 w-4 group-hover:animate-pulse" />
                </button>
              </div>
            ) : (
              <button
                onClick={onShowAuth}
                className="group px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 font-medium shadow-lg shadow-indigo-600/25 transform hover:scale-105 hover:shadow-xl"
              >
                <span className="flex items-center space-x-2">
                  <span>Sign In</span>
                  <Sparkles className="h-4 w-4 group-hover:animate-spin" />
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};