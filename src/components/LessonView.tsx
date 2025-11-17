import React from 'react';
import { Lesson } from '../App';
import { ArrowLeft, CheckCircle, Code2 } from 'lucide-react';

interface LessonViewProps {
  lesson: Lesson;
  onComplete: (lessonId: string) => void;
  onBack: () => void;
}

export const LessonView: React.FC<LessonViewProps> = ({ lesson, onComplete, onBack }) => {
  const handleComplete = () => {
    if (!lesson.completed) {
      onComplete(lesson.id);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all duration-200"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Course</span>
        </button>
        
        <button
          onClick={handleComplete}
          className={`group flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 ${
            lesson.completed 
              ? 'bg-green-100 text-green-700 cursor-default' 
              : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 shadow-lg shadow-indigo-600/25 hover:shadow-xl'
          }`}
        >
          <CheckCircle className={`h-4 w-4 ${!lesson.completed ? 'group-hover:animate-spin' : ''}`} />
          <span>{lesson.completed ? 'Completed' : 'Mark Complete'}</span>
          {!lesson.completed && <span className="group-hover:animate-bounce">🎉</span>}
        </button>
      </div>

      {/* Lesson Content */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-8 border-b border-slate-200">
          <h1 className="text-3xl font-bold text-slate-900 mb-3">{lesson.title}</h1>
          <p className="text-lg text-slate-600">{lesson.description}</p>
        </div>

        <div className="p-8">
          <div className="prose prose-lg max-w-none">
            <div className="text-slate-700 leading-relaxed whitespace-pre-line text-base">
              {lesson.content}
            </div>
          </div>

          {lesson.codeExample && (
            <div className="mt-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                  <Code2 className="h-4 w-4 text-slate-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900">Code Example</h3>
              </div>
              
              <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-200">
                <div className="flex items-center justify-between px-4 py-3 bg-slate-800 border-b border-slate-700">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <span className="text-xs text-slate-400 font-mono">example.html</span>
                </div>
                <div className="p-6 overflow-x-auto">
                  <pre className="text-sm">
                    <code className="text-green-400 font-mono leading-relaxed">
                      {lesson.codeExample}
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};