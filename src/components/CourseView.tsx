import React from 'react';
import { Course, Lesson } from '../App';
import { ArrowLeft, CheckCircle, Circle, Clock, Play } from 'lucide-react';

interface CourseViewProps {
  course: Course;
  onLessonSelect: (lesson: Lesson) => void;
  onBack: () => void;
}

export const CourseView: React.FC<CourseViewProps> = ({ course, onLessonSelect, onBack }) => {
  const getColorClasses = (courseId: string) => {
    switch (courseId) {
      case 'html':
        return {
          bg: 'bg-orange-50',
          icon: 'bg-orange-100 text-orange-600',
          accent: 'text-orange-600',
          button: 'bg-orange-600 hover:bg-orange-700'
        };
      case 'css':
        return {
          bg: 'bg-blue-50',
          icon: 'bg-blue-100 text-blue-600',
          accent: 'text-blue-600',
          button: 'bg-blue-600 hover:bg-blue-700'
        };
      case 'javascript':
        return {
          bg: 'bg-yellow-50',
          icon: 'bg-yellow-100 text-yellow-600',
          accent: 'text-yellow-600',
          button: 'bg-yellow-600 hover:bg-yellow-700'
        };
      default:
        return {
          bg: 'bg-slate-50',
          icon: 'bg-slate-100 text-slate-600',
          accent: 'text-slate-600',
          button: 'bg-slate-600 hover:bg-slate-700'
        };
    }
  };

  const colors = getColorClasses(course.id);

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

      {/* Course Header */}
      <div className={`${colors.bg} rounded-2xl p-8 border border-slate-200`}>
        <div className="flex items-start space-x-6">
          <div className={`w-16 h-16 ${colors.icon} rounded-2xl flex items-center justify-center text-3xl font-bold shadow-sm`}>
            {course.icon}
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">{course.title}</h1>
            <p className="text-lg text-slate-600 mb-4">{course.description}</p>
            <div className="flex items-center space-x-6 text-sm text-slate-500">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4" />
                <span>{course.lessons.length} lessons</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4" />
                <span>{course.completedLessons} completed</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lessons List */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-xl font-bold text-slate-900">Course Content</h2>
          <p className="text-slate-600 mt-1">
            {course.completedLessons}/{course.lessons.length} lessons completed
          </p>
        </div>

        <div className="divide-y divide-slate-100">
          {course.lessons.map((lesson, index) => (
            <div
              key={lesson.id}
              className="group flex items-center space-x-4 p-6 hover:bg-slate-50 cursor-pointer transition-all duration-200"
              onClick={() => onLessonSelect(lesson)}
            >
              <div className="flex-shrink-0">
                {lesson.completed ? (
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                ) : (
                  <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center group-hover:bg-indigo-100 transition-colors duration-200">
                    <Play className="h-4 w-4 text-slate-500 group-hover:text-indigo-600" />
                  </div>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors duration-200">
                    {lesson.title}
                  </h3>
                  <span className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded-full">
                    Lesson {index + 1}
                  </span>
                </div>
                <p className="text-slate-600 mt-1 line-clamp-2">{lesson.description}</p>
              </div>
              
              <div className="flex-shrink-0">
                <ArrowLeft className="h-5 w-5 text-slate-400 group-hover:text-indigo-600 group-hover:-rotate-180 transition-all duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};