import React from 'react';
import { Course } from '../App';
import { CourseCard } from './CourseCard';
import { ProgressOverview } from './ProgressOverview';
import { Code2, Palette, FileText, Sparkles } from 'lucide-react';

interface DashboardProps {
  courses: Course[];
  onCourseSelect: (course: Course) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ courses, onCourseSelect }) => {
  const totalLessons = courses.reduce((sum, course) => sum + course.lessons.length, 0);
  const completedLessons = courses.reduce((sum, course) => sum + course.completedLessons, 0);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium">
          <Sparkles className="h-4 w-4" />
          <span>Start Your Web Development Journey</span>
        </div>
        <h1 className="text-5xl font-bold text-slate-900 leading-tight">
          Master Web Development
          <span className="block text-indigo-600">One Step at a Time</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Learn HTML, CSS, and JavaScript through interactive lessons and hands-on projects. 
          Build real-world skills with our comprehensive curriculum.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="grid md:grid-cols-3 gap-8">
        <div className="group p-8 bg-white rounded-2xl border border-slate-200 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-100/50 transition-all duration-300 transform hover:scale-105 hover:-rotate-1 cursor-pointer">
          <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-200 transition-colors duration-300">
            <FileText className="h-6 w-6 text-orange-600 group-hover:animate-bounce" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-3">HTML Fundamentals</h3>
          <p className="text-slate-600 leading-relaxed">
            Learn the building blocks of the web. Master semantic HTML, forms, and document structure.
          </p>
        </div>
        
        <div className="group p-8 bg-white rounded-2xl border border-slate-200 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-300 transform hover:scale-105 cursor-pointer">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
            <Palette className="h-6 w-6 text-blue-600 group-hover:animate-pulse" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-3">CSS Styling</h3>
          <p className="text-slate-600 leading-relaxed">
            Create beautiful, responsive designs. Master Flexbox, Grid, and modern CSS techniques.
          </p>
        </div>
        
        <div className="group p-8 bg-white rounded-2xl border border-slate-200 hover:border-yellow-200 hover:shadow-xl hover:shadow-yellow-100/50 transition-all duration-300 transform hover:scale-105 hover:rotate-1 cursor-pointer">
          <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-yellow-200 transition-colors duration-300">
            <Code2 className="h-6 w-6 text-yellow-600 group-hover:animate-spin" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-3">JavaScript Programming</h3>
          <p className="text-slate-600 leading-relaxed">
            Add interactivity to your websites. Learn modern JavaScript, DOM manipulation, and more.
          </p>
        </div>
      </div>

      {/* Progress Overview */}
      <ProgressOverview
        totalLessons={totalLessons}
        completedLessons={completedLessons}
        courses={courses}
      />

      {/* Courses Section */}
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold text-slate-900">Choose Your Learning Path</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Select a course to begin your journey. Each course is designed to build upon the previous one.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map(course => (
            <CourseCard
              key={course.id}
              course={course}
              onSelect={() => onCourseSelect(course)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};