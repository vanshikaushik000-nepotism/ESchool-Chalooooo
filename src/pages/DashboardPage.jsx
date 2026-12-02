import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  TrendingUp, 
  Award, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles,
  ChevronRight,
  Flame,
  Plus,
  BookOpen,
  Calendar,
  X,
  Trash2
} from 'lucide-react';

export const DashboardPage = () => {
  const { 
    setActiveTab, 
    user, 
    tasks, 
    toggleTaskCompletion,
    courses,
    addCourse,
    deleteCourse,
    timetable,
    addTimetableItem,
    deleteTimetableItem,
    calculatedGpa
  } = useApp();

  // Modals state
  const [isAddCourseOpen, setIsAddCourseOpen] = useState(false);
  const [isAddClassOpen, setIsAddClassOpen] = useState(false);

  // New Course form state
  const [newCourse, setNewCourse] = useState({
    subject: '',
    code: '',
    grade: '90',
    letter: 'A',
    teacher: '',
    credits: 3
  });

  // New Class form state
  const [newClass, setNewClass] = useState({
    day: 'Monday',
    time: '09:00 - 10:30 AM',
    subject: '',
    code: '',
    room: '',
    instructor: '',
    status: 'Upcoming'
  });

  // Derived tasks
  const urgentTasks = tasks.filter(t => !t.completed);
  const todayStr = new Date().toISOString().split('T')[0];
  const dueTodayTasks = tasks.filter(t => 
    !t.completed && 
    (t.dueDate?.toLowerCase().includes('today') || t.dueDate === todayStr)
  );

  // Derived schedule for today
  const todayDay = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const todayClasses = timetable.filter(item => 
    (item.day || 'Monday').toLowerCase() === todayDay.toLowerCase()
  );

  // Dynamic GPA
  const displayGpa = calculatedGpa !== 'N/A' 
    ? calculatedGpa 
    : (user.gpa && user.gpa !== '4.00' && user.gpa !== 'N/A' && user.gpa !== '' ? user.gpa : 'N/A');

  // Course accent colors
  const courseColors = ['#bdf532', '#7b5cff', '#49fbeb', '#ffb4ab', '#facc15', '#38bdf8'];

  // Handle Add Course
  const handleCreateCourse = (e) => {
    e.preventDefault();
    if (!newCourse.subject.trim()) return;

    const scoreNum = parseInt(newCourse.grade) || 85;
    let letterGrade = newCourse.letter;
    if (!letterGrade) {
      if (scoreNum >= 93) letterGrade = 'A+';
      else if (scoreNum >= 88) letterGrade = 'A';
      else if (scoreNum >= 80) letterGrade = 'B';
      else if (scoreNum >= 70) letterGrade = 'C';
      else letterGrade = 'D';
    }

    addCourse({
      subject: newCourse.subject.trim(),
      code: newCourse.code.trim() || newCourse.subject.trim().substring(0, 4).toUpperCase() + '-101',
      grade: `${scoreNum}%`,
      letter: letterGrade,
      progress: Math.min(100, Math.max(0, scoreNum)),
      teacher: newCourse.teacher.trim() || 'Instructor',
      credits: parseInt(newCourse.credits) || 3,
      color: courseColors[courses.length % courseColors.length]
    });

    setNewCourse({ subject: '', code: '', grade: '90', letter: 'A', teacher: '', credits: 3 });
    setIsAddCourseOpen(false);
  };

  // Handle Add Class
  const handleCreateClass = (e) => {
    e.preventDefault();
    if (!newClass.subject.trim()) return;

    addTimetableItem({
      day: newClass.day,
      time: newClass.time.trim() || '09:00 - 10:30 AM',
      subject: newClass.subject.trim(),
      code: newClass.code.trim() || (newClass.subject.trim().substring(0, 4).toUpperCase() + '-101'),
      room: newClass.room.trim() || 'Main Hall',
      instructor: newClass.instructor.trim() || 'Faculty Member',
      status: newClass.status || 'Upcoming',
      color: courseColors[timetable.length % courseColors.length]
    });

    setNewClass({
      day: 'Monday',
      time: '09:00 - 10:30 AM',
      subject: '',
      code: '',
      room: '',
      instructor: '',
      status: 'Upcoming'
    });
    setIsAddClassOpen(false);
  };

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Top Banner: Welcome Header & Quick Action Card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1b1b1d] via-[#201f21] to-[#1b1b1d] border border-white/10 p-6 md:p-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#bdf532]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-[#7b5cff]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-[#bdf532]/15 text-[#bdf532] text-xs font-bold font-['Geist'] border border-[#bdf532]/30 flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 fill-[#bdf532]" /> {user.streak || 1}-Day Active Streak
              </span>
              <span className="text-gray-400 text-xs font-['Geist']">{user.grade || 'Current Term'} • {user.stream || 'Academic Studies'}</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold text-white font-['Hanken_Grotesk'] tracking-tight">
              Welcome back, <span className="text-[#bdf532]">{user.name || 'Student'}</span> 👋
            </h1>
            <p className="text-sm text-gray-300 max-w-xl mt-2 font-['Inter'] font-light">
              Enrolled in <strong className="text-white font-semibold">{user.stream || 'Academic Studies'}</strong> ({user.grade || 'Current Term'}) • GPA: <strong className="text-[#bdf532] font-bold">{displayGpa}</strong> • <span className="text-[#49fbeb] font-semibold">{user.rank || 'Active Student'}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActiveTab('self_study')}
              className="px-5 py-3 rounded-xl bg-[#bdf532] text-[#131315] font-extrabold text-sm hover:bg-[#a2d801] transition-all duration-200 shadow-[0_0_20px_rgba(189,245,50,0.3)] flex items-center gap-2"
            >
              <Clock className="w-4 h-4 stroke-[2.5]" />
              Start Focus Session
            </button>
            <button
              onClick={() => setActiveTab('ai_assistant')}
              className="px-4 py-3 rounded-xl bg-[#201f21] text-white border border-white/10 text-sm font-semibold hover:border-[#7b5cff]/50 transition-colors flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#49fbeb]" />
              AI Assistant
            </button>
          </div>
        </div>
      </div>

      {/* Grid Row 1: Key Performance Metrics Cards (Dynamic - Real Student Data Only) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Overall GPA */}
        <div className="p-5 rounded-2xl bg-[#1b1b1d] border border-white/5 hover:border-[#bdf532]/30 transition-all duration-200 group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400 font-['Geist'] uppercase tracking-wider">Overall GPA</span>
            <div className="w-8 h-8 rounded-lg bg-[#bdf532]/10 text-[#bdf532] flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-extrabold text-white font-['Hanken_Grotesk']">{displayGpa}</div>
            <div className="flex items-center gap-1.5 mt-1 text-xs text-[#bdf532]">
              {courses.length > 0 ? (
                <>
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>{courses.length} Enrolled Subject{courses.length > 1 ? 's' : ''}</span>
                </>
              ) : (
                <span className="text-gray-400">Add courses to calculate</span>
              )}
            </div>
          </div>
        </div>

        {/* Metric 2: Attendance */}
        <div className="p-5 rounded-2xl bg-[#1b1b1d] border border-white/5 hover:border-[#7b5cff]/30 transition-all duration-200 group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400 font-['Geist'] uppercase tracking-wider">Attendance</span>
            <div className="w-8 h-8 rounded-lg bg-[#7b5cff]/10 text-[#cabeff] flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-extrabold text-white font-['Hanken_Grotesk']">{user.attendance || '100%'}</div>
            <div className="flex items-center gap-1.5 mt-1 text-xs text-[#cabeff]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Current Term Record</span>
            </div>
          </div>
        </div>

        {/* Metric 3: Weekly Focus */}
        <div className="p-5 rounded-2xl bg-[#1b1b1d] border border-white/5 hover:border-[#49fbeb]/30 transition-all duration-200 group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400 font-['Geist'] uppercase tracking-wider">Weekly Focus</span>
            <div className="w-8 h-8 rounded-lg bg-[#49fbeb]/10 text-[#49fbeb] flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-extrabold text-white font-['Hanken_Grotesk']">{user.weeklyFocusHours || '0.0'} hrs</div>
            <div className="flex items-center gap-1.5 mt-1 text-xs text-[#49fbeb]">
              <Flame className="w-3.5 h-3.5" />
              <span>Logged Study Time</span>
            </div>
          </div>
        </div>

        {/* Metric 4: Pending Assignments */}
        <div className="p-5 rounded-2xl bg-[#1b1b1d] border border-white/5 hover:border-amber-400/30 transition-all duration-200 group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400 font-['Geist'] uppercase tracking-wider">Pending Assignments</span>
            <div className="w-8 h-8 rounded-lg bg-amber-400/10 text-amber-400 flex items-center justify-center">
              <AlertCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-extrabold text-white font-['Hanken_Grotesk']">
              {urgentTasks.length} {urgentTasks.length === 1 ? 'Task' : 'Tasks'}
            </div>
            <div className="flex items-center gap-1.5 mt-1 text-xs text-amber-400">
              {dueTodayTasks.length > 0 ? (
                <>
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{dueTodayTasks.length} Due Today</span>
                </>
              ) : (
                <span className="text-gray-400">0 Due Today</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Grid Row 2: Course Progress & Active Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Course Progress Breakdown */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-[#1b1b1d] border border-white/5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-white font-['Hanken_Grotesk']">Course Progress & Performance</h3>
              <p className="text-xs text-gray-400 font-['Geist']">
                {courses.length > 0 ? `${courses.length} Active Courses Enrolled` : 'No courses enrolled yet'}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsAddCourseOpen(true)}
                className="px-3 py-1.5 rounded-xl bg-[#bdf532] text-[#131315] font-extrabold text-xs hover:bg-[#a2d801] transition-all flex items-center gap-1 shadow-[0_0_10px_rgba(189,245,50,0.2)]"
              >
                <Plus className="w-3.5 h-3.5" /> Add Course
              </button>
              <button 
                onClick={() => setActiveTab('academic_records')}
                className="text-xs font-bold text-[#bdf532] hover:underline flex items-center gap-1"
              >
                View Transcripts <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {courses.length === 0 ? (
            <div className="p-8 rounded-xl bg-[#201f21]/60 border border-white/5 text-center flex flex-col items-center justify-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#bdf532]/10 text-[#bdf532] flex items-center justify-center">
                <BookOpen className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-white font-['Hanken_Grotesk']">No Courses Added Yet</h4>
              <p className="text-xs text-gray-400 max-w-sm">
                Add your enrolled subjects and subjects to start tracking your grades, performance percentages, and GPA.
              </p>
              <button
                onClick={() => setIsAddCourseOpen(true)}
                className="px-4 py-2 rounded-xl bg-[#201f21] border border-[#bdf532]/40 text-[#bdf532] text-xs font-bold hover:bg-[#bdf532]/10 transition-colors flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" /> Add Your First Course
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {courses.map((course, idx) => {
                const color = course.color || courseColors[idx % courseColors.length];
                const progressVal = typeof course.progress === 'number' ? course.progress : parseInt(course.grade) || 80;

                return (
                  <div key={course.id || idx} className="p-4 rounded-xl bg-[#201f21] border border-white/5 space-y-2 group hover:border-white/10 transition-all">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-mono text-gray-400 font-['Geist']">
                          {course.code || 'COURSE'} • {course.teacher || 'Instructor'}
                        </span>
                        <h4 className="text-sm font-bold text-white font-['Hanken_Grotesk']">{course.subject}</h4>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <span className="text-base font-extrabold text-white font-['Hanken_Grotesk']">{course.grade || `${progressVal}%`}</span>
                          <span className="ml-2 text-xs font-bold px-2 py-0.5 rounded bg-white/10 text-[#bdf532]">{course.letter || 'A'}</span>
                        </div>
                        <button
                          onClick={() => deleteCourse(course.id)}
                          className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 transition-opacity p-1"
                          title="Remove course"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-2 rounded-full bg-black/40 overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${progressVal}%`, backgroundColor: color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Upcoming Class Schedule & Tasks */}
        <div className="space-y-6">
          {/* Upcoming Schedule */}
          <div className="p-6 rounded-2xl bg-[#1b1b1d] border border-white/5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white font-['Hanken_Grotesk']">Today's Schedule</h3>
                <span className="text-[10px] font-mono text-[#bdf532]">{todayDay}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsAddClassOpen(true)}
                  className="px-2.5 py-1 rounded-lg bg-[#201f21] border border-white/10 text-[#bdf532] text-xs font-bold hover:bg-white/5 transition-colors flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> Class
                </button>
                <button 
                  onClick={() => setActiveTab('timetable')}
                  className="text-xs text-gray-400 hover:text-white font-bold transition-colors"
                >
                  Full
                </button>
              </div>
            </div>

            {todayClasses.length === 0 ? (
              <div className="p-6 rounded-xl bg-[#201f21]/40 border border-white/5 text-center space-y-2">
                <div className="w-10 h-10 rounded-xl bg-white/5 text-gray-400 mx-auto flex items-center justify-center">
                  <Calendar className="w-5 h-5" />
                </div>
                <p className="text-xs font-bold text-white">No classes scheduled for {todayDay}</p>
                <p className="text-[11px] text-gray-400">
                  {timetable.length > 0 
                    ? `You have ${timetable.length} classes scheduled on other days.` 
                    : 'Your timetable is empty. Add your daily classes.'}
                </p>
                <button
                  onClick={() => {
                    setNewClass(prev => ({ ...prev, day: todayDay }));
                    setIsAddClassOpen(true);
                  }}
                  className="mt-1 px-3 py-1.5 rounded-lg bg-[#bdf532] text-[#131315] font-extrabold text-xs hover:bg-[#a2d801] transition-all inline-flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> Add Class for Today
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {todayClasses.map((item, idx) => (
                  <div 
                    key={item.id || idx} 
                    className="p-3 rounded-xl border bg-[#201f21] border-[#bdf532]/30 shadow-[0_0_15px_rgba(189,245,50,0.06)] group transition-all"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono text-gray-400 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#bdf532]" /> {item.time}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#bdf532] text-[#131315]">
                          {item.status || 'Scheduled'}
                        </span>
                        <button
                          onClick={() => deleteTimetableItem(item.id)}
                          className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 transition-opacity p-0.5"
                          title="Remove class"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <h4 className="text-sm font-bold text-white mt-1 font-['Hanken_Grotesk']">{item.subject}</h4>
                    <p className="text-xs text-gray-400">{item.room || 'Classroom'} • {item.instructor || 'Faculty'}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Tasks Card */}
          <div className="p-6 rounded-2xl bg-[#1b1b1d] border border-white/5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white font-['Hanken_Grotesk']">Priority Tasks</h3>
              <button 
                onClick={() => setActiveTab('tasks')}
                className="text-xs text-[#bdf532] font-bold hover:underline"
              >
                Manage Tasks
              </button>
            </div>

            {urgentTasks.length === 0 ? (
              <div className="p-5 rounded-xl bg-[#201f21]/40 border border-white/5 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-[#bdf532] mx-auto opacity-80" />
                <p className="text-xs font-bold text-white">No pending tasks!</p>
                <p className="text-[11px] text-gray-400">You are all caught up on assignments.</p>
                <button
                  onClick={() => setActiveTab('tasks')}
                  className="px-3 py-1.5 rounded-lg bg-[#201f21] border border-white/10 text-xs font-bold text-gray-300 hover:text-white transition-colors"
                >
                  + Add New Task
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {urgentTasks.slice(0, 4).map((t) => (
                  <div 
                    key={t.id}
                    onClick={() => toggleTaskCompletion(t.id)}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-[#201f21] border border-white/5 hover:border-white/20 transition-colors cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={t.completed}
                      onChange={() => {}}
                      className="w-4 h-4 rounded border-gray-600 accent-[#bdf532]"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-white truncate">{t.title}</p>
                      <p className="text-[10px] text-gray-400">{t.subject} • {t.dueDate}</p>
                    </div>
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                      t.priority === 'Urgent' ? 'bg-red-500/20 text-red-300' : 'bg-amber-500/20 text-amber-300'
                    }`}>
                      {t.priority}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MODAL 1: Add Course */}
      {isAddCourseOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="w-full max-w-md bg-[#1b1b1d] border border-white/10 rounded-2xl p-6 shadow-2xl relative">
            <button
              onClick={() => setIsAddCourseOpen(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#bdf532]/15 text-[#bdf532] flex items-center justify-center font-bold">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-['Hanken_Grotesk']">Add Enrolled Course</h3>
                <p className="text-xs text-gray-400">Record your subject, grade, and instructor</p>
              </div>
            </div>

            <form onSubmit={handleCreateCourse} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-300 block mb-1.5">Subject Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mathematics, Organic Chemistry, English"
                  value={newCourse.subject}
                  onChange={(e) => setNewCourse({ ...newCourse, subject: e.target.value })}
                  className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#bdf532]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1.5">Course Code</label>
                  <input
                    type="text"
                    placeholder="e.g. MATH-101"
                    value={newCourse.code}
                    onChange={(e) => setNewCourse({ ...newCourse, code: e.target.value })}
                    className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#bdf532]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1.5">Instructor / Teacher</label>
                  <input
                    type="text"
                    placeholder="e.g. Dr. Vance"
                    value={newCourse.teacher}
                    onChange={(e) => setNewCourse({ ...newCourse, teacher: e.target.value })}
                    className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#bdf532]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1.5">Score %</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={newCourse.grade}
                    onChange={(e) => setNewCourse({ ...newCourse, grade: e.target.value })}
                    className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#bdf532]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1.5">Letter Grade</label>
                  <select
                    value={newCourse.letter}
                    onChange={(e) => setNewCourse({ ...newCourse, letter: e.target.value })}
                    className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#bdf532]"
                  >
                    {['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'D', 'F'].map(g => (
                      <option key={g} value={g} className="bg-[#1b1b1d] text-white">{g}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1.5">Credits</label>
                  <input
                    type="number"
                    min="1"
                    max="6"
                    value={newCourse.credits}
                    onChange={(e) => setNewCourse({ ...newCourse, credits: e.target.value })}
                    className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#bdf532]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => setIsAddCourseOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-[#201f21] text-gray-300 text-xs font-semibold hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#bdf532] text-[#131315] font-extrabold text-xs hover:bg-[#a2d801] transition-all shadow-[0_0_15px_rgba(189,245,50,0.2)]"
                >
                  Save Course
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Add Class */}
      {isAddClassOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="w-full max-w-md bg-[#1b1b1d] border border-white/10 rounded-2xl p-6 shadow-2xl relative">
            <button
              onClick={() => setIsAddClassOpen(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#bdf532]/15 text-[#bdf532] flex items-center justify-center font-bold">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-['Hanken_Grotesk']">Add Class Schedule</h3>
                <p className="text-xs text-gray-400">Set class day, time slot, and venue</p>
              </div>
            </div>

            <form onSubmit={handleCreateClass} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1.5">Day of Week *</label>
                  <select
                    value={newClass.day}
                    onChange={(e) => setNewClass({ ...newClass, day: e.target.value })}
                    className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#bdf532]"
                  >
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(d => (
                      <option key={d} value={d} className="bg-[#1b1b1d] text-white">{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1.5">Time Slot *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 09:00 - 10:30 AM"
                    value={newClass.time}
                    onChange={(e) => setNewClass({ ...newClass, time: e.target.value })}
                    className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#bdf532]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-300 block mb-1.5">Subject / Class Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Advanced Calculus III, Physics Lab"
                  value={newClass.subject}
                  onChange={(e) => setNewClass({ ...newClass, subject: e.target.value })}
                  className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#bdf532]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1.5">Room / Venue</label>
                  <input
                    type="text"
                    placeholder="e.g. Room 302, Science Lab"
                    value={newClass.room}
                    onChange={(e) => setNewClass({ ...newClass, room: e.target.value })}
                    className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#bdf532]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1.5">Instructor</label>
                  <input
                    type="text"
                    placeholder="e.g. Prof. Vance"
                    value={newClass.instructor}
                    onChange={(e) => setNewClass({ ...newClass, instructor: e.target.value })}
                    className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#bdf532]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => setIsAddClassOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-[#201f21] text-gray-300 text-xs font-semibold hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#bdf532] text-[#131315] font-extrabold text-xs hover:bg-[#a2d801] transition-all shadow-[0_0_15px_rgba(189,245,50,0.2)]"
                >
                  Save Class
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
