import React from 'react';
import { Course } from '../App';
import { ArrowRight, CheckCircle, Clock } from 'lucide-react';

interface CourseCardProps {
  course: Course;
  onSelect: () => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onSelect }) => {
  const progressPercentage = (course.completedLessons / course.lessons.length) * 100;
  const isCompleted = course.completedLessons === course.lessons.length;

  const getColorClasses = (courseId: string) => {
    switch (courseId) {
      case 'html':
        return {
          bg: 'bg-orange-50',
          border: 'border-orange-200',
          hover: 'hover:border-orange-300 hover:shadow-orange-100/50',
          icon: 'bg-orange-100 text-orange-600',
          progress: 'bg-orange-500'
        };
      case 'css':
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          hover: 'hover:border-blue-300 hover:shadow-blue-100/50',
          icon: 'bg-blue-100 text-blue-600',
          progress: 'bg-blue-500'
        };
      case 'javascript':
        return {
          bg: 'bg-yellow-50',
          border: 'border-yellow-200',
          hover: 'hover:border-yellow-300 hover:shadow-yellow-100/50',
          icon: 'bg-yellow-100 text-yellow-600',
          progress: 'bg-yellow-500'
        };
      default:
        return {
          bg: 'bg-slate-50',
          border: 'border-slate-200',
          hover: 'hover:border-slate-300 hover:shadow-slate-100/50',
          icon: 'bg-slate-100 text-slate-600',
          progress: 'bg-slate-500'
        };
    }
  };

  const colors = getColorClasses(course.id);

  return (
    <div 
      className={`group cursor-pointer p-8 ${colors.bg} rounded-2xl border ${colors.border} ${colors.hover} hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 active:scale-95`}
      onClick={onSelect}
    >
      <div className="flex items-start justify-between mb-6">
        <div className={`w-14 h-14 ${colors.icon} rounded-xl flex items-center justify-center text-2xl font-bold shadow-sm`}>
          <span className="group-hover:animate-bounce">{course.icon}</span>
        </div>
        <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-slate-600 group-hover:translate-x-2 group-hover:scale-110 transition-all duration-300" />
      </div>
      
      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-slate-700 transition-colors duration-300">
            {course.title}
          </h3>
          <p className="text-slate-600 leading-relaxed">
            {course.description}
          </p>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2 text-slate-500">
              <Clock className="h-4 w-4" />
              <span>{course.lessons.length} lessons</span>
            </div>
            <span className="font-medium text-slate-700">
              {course.completedLessons}/{course.lessons.length}
            </span>
          </div>
          
          <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
            <div 
              className={`${colors.progress} h-2 rounded-full transition-all duration-500 ease-out group-hover:animate-pulse`}
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          
          {isCompleted && (
            <div className="flex items-center space-x-2 text-green-600 pt-2">
              <CheckCircle className="h-4 w-4" />
              <span className="text-sm font-medium">Completed!</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};