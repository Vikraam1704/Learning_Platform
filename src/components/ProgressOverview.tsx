import React from 'react';
import { Course } from '../App';
import { Trophy, Target, BookOpen, TrendingUp } from 'lucide-react';

interface ProgressOverviewProps {
  totalLessons: number;
  completedLessons: number;
  courses: Course[];
}

export const ProgressOverview: React.FC<ProgressOverviewProps> = ({
  totalLessons,
  completedLessons,
  courses
}) => {
  const overallProgress = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;
  const completedCourses = courses.filter(course => 
    course.completedLessons === course.lessons.length
  ).length;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
      <div className="flex items-center space-x-3 mb-8">
        <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
          <TrendingUp className="h-5 w-5 text-indigo-600" />
        </div>
        <h3 className="text-2xl font-bold text-slate-900">Your Progress</h3>
      </div>
      
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="text-center p-6 bg-slate-50 rounded-xl">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
            <BookOpen className="h-6 w-6 text-blue-600" />
          </div>
          <h4 className="text-sm font-medium text-slate-600 mb-1">Total Lessons</h4>
          <p className="text-2xl font-bold text-slate-900">{totalLessons}</p>
        </div>
        
        <div className="text-center p-6 bg-green-50 rounded-xl">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Target className="h-6 w-6 text-green-600" />
          </div>
          <h4 className="text-sm font-medium text-slate-600 mb-1">Completed</h4>
          <p className="text-2xl font-bold text-slate-900">{completedLessons}</p>
        </div>
        
        <div className="text-center p-6 bg-purple-50 rounded-xl">
          <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Trophy className="h-6 w-6 text-purple-600" />
          </div>
          <h4 className="text-sm font-medium text-slate-600 mb-1">Courses Done</h4>
          <p className="text-2xl font-bold text-slate-900">{completedCourses}</p>
        </div>
        
        <div className="text-center p-6 bg-indigo-50 rounded-xl">
          <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="h-6 w-6 text-indigo-600" />
          </div>
          <h4 className="text-sm font-medium text-slate-600 mb-1">Progress</h4>
          <p className="text-2xl font-bold text-slate-900">{Math.round(overallProgress)}%</p>
        </div>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-700">Overall Progress</span>
          <span className="text-sm font-medium text-slate-500">{Math.round(overallProgress)}%</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${overallProgress}%` }}
          />
        </div>
      </div>
    </div>
  );
};