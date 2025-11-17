import React from 'react';
import { Achievement } from '../App';
import { ArrowLeft, Trophy, Star, Award, Target, Sparkles, Medal } from 'lucide-react';

interface AchievementsScreenProps {
  achievements: Achievement[];
  onBack: () => void;
}

export const AchievementsScreen: React.FC<AchievementsScreenProps> = ({ achievements, onBack }) => {
  const getAchievementIcon = (id: string) => {
    switch (id) {
      case 'first-lesson':
        return <Target className="h-8 w-8 text-green-600" />;
      case 'five-lessons':
        return <Star className="h-8 w-8 text-orange-600" />;
      case 'course-master':
        return <Trophy className="h-8 w-8 text-purple-600" />;
      default:
        return <Medal className="h-8 w-8 text-blue-600" />;
    }
  };

  const getAchievementGradient = (id: string) => {
    switch (id) {
      case 'first-lesson':
        return 'from-green-400 to-emerald-500';
      case 'five-lessons':
        return 'from-orange-400 to-red-500';
      case 'course-master':
        return 'from-purple-400 to-pink-500';
      default:
        return 'from-blue-400 to-indigo-500';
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
        <div className="inline-flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full">
          <Trophy className="h-6 w-6 text-purple-600" />
          <span className="text-purple-700 font-semibold">Your Achievements</span>
          <Sparkles className="h-5 w-5 text-pink-600" />
        </div>
        <h1 className="text-4xl font-bold text-slate-900">Achievements Gallery</h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Celebrate your learning milestones and track your progress through your web development journey.
        </p>
      </div>

      {/* Achievements Grid */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-slate-100">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">Unlocked Achievements</h2>
            <div className="flex items-center space-x-2 px-4 py-2 bg-white rounded-lg shadow-sm">
              <Award className="h-5 w-5 text-indigo-600" />
              <span className="font-semibold text-slate-700">{achievements.length} Earned</span>
            </div>
          </div>
        </div>

        <div className="p-8">
          {achievements.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Trophy className="h-12 w-12 text-slate-400" />
              </div>
              <h3 className="text-2xl font-semibold text-slate-700 mb-3">No Achievements Yet</h3>
              <p className="text-slate-500 max-w-md mx-auto">
                Start learning and completing lessons to unlock your first achievement! 
                Every step forward is worth celebrating.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-h-96 overflow-y-auto pr-2">
              {achievements.map((achievement, index) => (
                <div
                  key={achievement.id}
                  className="group relative bg-gradient-to-br from-white to-slate-50 rounded-xl border border-slate-200 p-4 hover:shadow-xl hover:border-slate-300 transition-all duration-300 transform hover:-translate-y-2"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Achievement Badge */}
                  <div className="relative mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${getAchievementGradient(achievement.id)} rounded-full flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <span className="text-xl">{achievement.icon}</span>
                    </div>
                    <div className="absolute inset-0 w-12 h-12 mx-auto rounded-full bg-gradient-to-br from-yellow-400/20 to-orange-500/20 animate-ping group-hover:animate-pulse" />
                  </div>

                  {/* Achievement Content */}
                  <div className="text-center space-y-2">
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors duration-300">
                      {achievement.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>

                  {/* Unlock Animation */}
                  <div className="absolute top-2 right-2">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    </div>
                  </div>

                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent to-indigo-50/50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Achievement Stats */}
      {achievements.length > 0 && (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Target className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-green-800">Learning Milestones</h3>
                <p className="text-green-600 text-sm">Track your progress</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Trophy className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-purple-800">Course Mastery</h3>
                <p className="text-purple-600 text-sm">Complete challenges</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Star className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-blue-800">Skill Building</h3>
                <p className="text-blue-600 text-sm">Develop expertise</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};