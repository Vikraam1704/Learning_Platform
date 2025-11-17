import React, { useState } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { CourseView } from './components/CourseView';
import { LessonView } from './components/LessonView';
import { AuthModal } from './components/AuthModal';
import { NotificationSystem } from './components/NotificationSystem';
import { AchievementModal } from './components/AchievementModal';
import { CertificateModal } from './components/CertificateModal';
import { AchievementsScreen } from './components/AchievementsScreen';
import { CertificatesScreen } from './components/CertificatesScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { courses } from './data/courses';

export interface Course {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  lessons: Lesson[];
  completedLessons: number;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  content: string;
  codeExample?: string;
  completed: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
  location?: string;
  joinDate: string;
  totalLessonsCompleted: number;
  coursesCompleted: number;
  achievements: string[];
}

export interface Notification {
  id: string;
  type: 'success' | 'achievement' | 'welcome' | 'milestone';
  title: string;
  message: string;
  icon?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface Certificate {
  id: string;
  courseName: string;
  userName: string;
  completionDate: string;
  courseIcon: string;
  courseColor: string;
}

function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'course' | 'lesson' | 'achievements' | 'certificates' | 'profile'>('dashboard');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [coursesData, setCoursesData] = useState<Course[]>(courses);
  const [user, setUser] = useState<User | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showAchievement, setShowAchievement] = useState<Achievement | null>(null);
  const [showCertificate, setShowCertificate] = useState<Certificate | null>(null);
  const [userAchievements, setUserAchievements] = useState<Achievement[]>([]);
  const [userCertificates, setUserCertificates] = useState<Certificate[]>([]);

  const addNotification = (notification: Omit<Notification, 'id'>) => {
    const newNotification = { ...notification, id: Date.now().toString() };
    setNotifications(prev => [...prev, newNotification]);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== newNotification.id));
    }, 5000);
  };

  const checkAchievements = (updatedUser: User, completedLessons: number) => {
    const achievements: Achievement[] = [];

    // First lesson achievement
    if (completedLessons === 1 && !updatedUser.achievements.includes('first-lesson')) {
      achievements.push({
        id: 'first-lesson',
        title: '🎯 First Steps!',
        description: 'Completed your first lesson',
        icon: '🎯',
        color: 'bg-green-500'
      });
    }

    // 5 lessons milestone
    if (completedLessons === 5 && !updatedUser.achievements.includes('five-lessons')) {
      achievements.push({
        id: 'five-lessons',
        title: '🔥 On Fire!',
        description: 'Completed 5 lessons',
        icon: '🔥',
        color: 'bg-orange-500'
      });
    }

    // Course completion
    const completedCourses = coursesData.filter(course => 
      course.completedLessons === course.lessons.length
    ).length;

    if (completedCourses > updatedUser.coursesCompleted) {
      achievements.push({
        id: 'course-master',
        title: '🏆 Course Master!',
        description: 'Completed an entire course',
        icon: '🏆',
        color: 'bg-purple-500'
      });
    }

    // Show achievements
    achievements.forEach((achievement, index) => {
      setTimeout(() => {
        setShowAchievement(achievement);
        setUserAchievements(prev => [...prev, achievement]);
      }, index * 2000);
    });

    return achievements.map(a => a.id);
  };

  const handleCourseSelect = (course: Course) => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    setSelectedCourse(course);
    setCurrentView('course');
  };

  const handleLessonSelect = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setCurrentView('lesson');
  };

  const handleLessonComplete = (lessonId: string) => {
    if (!selectedCourse || !user) return;

    const updatedCourses = coursesData.map(course => {
      if (course.id === selectedCourse.id) {
        const updatedLessons = course.lessons.map(lesson => 
          lesson.id === lessonId ? { ...lesson, completed: true } : lesson
        );
        const completedCount = updatedLessons.filter(lesson => lesson.completed).length;
        return { ...course, lessons: updatedLessons, completedLessons: completedCount };
      }
      return course;
    });

    const totalCompleted = updatedCourses.reduce((sum, course) => sum + course.completedLessons, 0);
    const completedCourses = updatedCourses.filter(course => 
      course.completedLessons === course.lessons.length
    ).length;

    const updatedUser = {
      ...user,
      totalLessonsCompleted: totalCompleted,
      coursesCompleted: completedCourses,
      achievements: [...user.achievements, ...checkAchievements(user, totalCompleted)]
    };

    setUser(updatedUser);
    setCoursesData(updatedCourses);
    setSelectedCourse(updatedCourses.find(c => c.id === selectedCourse.id) || null);

    // Celebration messages
    const celebrationMessages = [
      '🎉 Fantastic work!',
      '🌟 You\'re amazing!',
      '🚀 Keep it up!',
      '💪 Crushing it!',
      '🔥 On fire!',
      '⭐ Brilliant!',
      '🎯 Perfect!'
    ];

    const randomMessage = celebrationMessages[Math.floor(Math.random() * celebrationMessages.length)];
    
    addNotification({
      type: 'achievement',
      title: randomMessage,
      message: 'Lesson completed successfully! You\'re making great progress!',
      icon: '🎊'
    });

    // Check for course completion
    const updatedCourse = updatedCourses.find(c => c.id === selectedCourse.id);
    if (updatedCourse && updatedCourse.completedLessons === updatedCourse.lessons.length) {
      // Generate certificate
      const certificate: Certificate = {
        id: `cert-${updatedCourse.id}-${Date.now()}`,
        courseName: updatedCourse.title,
        userName: user.name,
        completionDate: new Date().toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        }),
        courseIcon: updatedCourse.icon,
        courseColor: updatedCourse.id
      };

      setTimeout(() => {
        addNotification({
          type: 'milestone',
          title: '🏆 COURSE COMPLETED!',
          message: `Congratulations! You've mastered ${updatedCourse.title}!`,
          icon: '🎓'
        });
        
        // Show certificate after notification
        setTimeout(() => {
          setShowCertificate(certificate);
          setUserCertificates(prev => [...prev, certificate]);
        }, 2000);
      }, 1500);
    }
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    setSelectedCourse(null);
    setSelectedLesson(null);
  };

  const handleBackToCourse = () => {
    setCurrentView('course');
    setSelectedLesson(null);
  };

  const handleLogin = (email: string, password: string) => {
    const mockUser: User = {
      id: '1',
      name: email.split('@')[0],
      email: email,
      bio: 'Passionate web developer learning new technologies',
      location: 'San Francisco, CA',
      joinDate: new Date().toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
      totalLessonsCompleted: 0,
      coursesCompleted: 0,
      achievements: []
    };
    setUser(mockUser);
    setShowAuthModal(false);
  };

  const handleSignup = (name: string, email: string, password: string) => {
    const mockUser: User = {
      id: '1',
      name: name,
      email: email,
      bio: 'New to web development, excited to learn!',
      location: 'New York, NY',
      joinDate: new Date().toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
      totalLessonsCompleted: 0,
      coursesCompleted: 0,
      achievements: []
    };
    setUser(mockUser);
    setShowAuthModal(false);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('dashboard');
    setSelectedCourse(null);
    setSelectedLesson(null);
    setUserAchievements([]);
    setUserCertificates([]);
  };

  const handleShowAchievements = () => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    setCurrentView('achievements');
  };

  const handleShowCertificates = () => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    setCurrentView('certificates');
  };

  const handleShowProfile = () => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    setCurrentView('profile');
  };

  const handleUpdateProfile = (updatedUser: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updatedUser });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header 
        onBackToDashboard={handleBackToDashboard} 
        user={user}
        onLogout={handleLogout}
        onShowAuth={() => setShowAuthModal(true)}
        onShowAchievements={handleShowAchievements}
        onShowCertificates={handleShowCertificates}
        onShowProfile={handleShowProfile}
      />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        {currentView === 'dashboard' && (
          <Dashboard courses={coursesData} onCourseSelect={handleCourseSelect} />
        )}
        
        {currentView === 'course' && selectedCourse && (
          <CourseView 
            course={selectedCourse} 
            onLessonSelect={handleLessonSelect}
            onBack={handleBackToDashboard}
          />
        )}
        
        {currentView === 'lesson' && selectedLesson && selectedCourse && (
          <LessonView 
            lesson={selectedLesson}
            onComplete={handleLessonComplete}
            onBack={handleBackToCourse}
          />
        )}
        
        {currentView === 'achievements' && (
          <AchievementsScreen 
            achievements={userAchievements}
            onBack={handleBackToDashboard}
          />
        )}
        
        {currentView === 'certificates' && (
          <CertificatesScreen 
            certificates={userCertificates}
            onBack={handleBackToDashboard}
          />
        )}
        
        {currentView === 'profile' && user && (
          <ProfileScreen 
            user={user}
            onBack={handleBackToDashboard}
            onUpdateProfile={handleUpdateProfile}
          />
        )}
      </main>

      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onLogin={handleLogin}
          onSignup={handleSignup}
        />
      )}

      <NotificationSystem notifications={notifications} />
      
      {showAchievement && (
        <AchievementModal
          achievement={showAchievement}
          onClose={() => setShowAchievement(null)}
        />
      )}
      
      {showCertificate && (
        <CertificateModal
          certificate={showCertificate}
          onClose={() => setShowCertificate(null)}
        />
      )}
    </div>
  );
}

export default App;