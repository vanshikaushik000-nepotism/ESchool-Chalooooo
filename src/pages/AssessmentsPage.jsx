import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  FileText, 
  Clock, 
  Calendar, 
  AlertCircle, 
  CheckCircle2, 
  Award, 
  BookOpen, 
  Sparkles,
  Plus,
  X
} from 'lucide-react';

export const AssessmentsPage = () => {
  const { tasks, addTask, courses, user } = useApp();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [newExam, setNewExam] = useState({
    title: '',
    subject: '',
    date: '',
    time: '09:00 - 11:30 AM',
    room: 'Main Hall',
    weightage: '25%',
    priority: 'High'
  });

  // Filter tasks that are exams/tests or have high priority
  const examTasks = tasks.filter(t => 
    t.category === 'Exam' || 
    t.category === 'Test' || 
    t.category === 'Assessment' ||
    t.title.toLowerCase().includes('exam') ||
    t.title.toLowerCase().includes('test') ||
    t.title.toLowerCase().includes('midterm')
  );

  const handleAddExam = (e) => {
    e.preventDefault();
    if (!newExam.title.trim()) return;

    addTask({
      title: newExam.title.trim(),
      subject: newExam.subject.trim() || 'General',
      dueDate: newExam.date || 'Upcoming',
      priority: newExam.priority || 'High',
      category: 'Exam'
    });

    setNewExam({
      title: '',
      subject: '',
      date: '',
      time: '09:00 - 11:30 AM',
      room: 'Main Hall',
      weightage: '25%',
      priority: 'High'
    });
    setIsAddModalOpen(false);
  };

  const nextExam = examTasks.find(t => !t.completed);

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Top Banner & Next Exam Countdown */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#1b1b1d] via-[#201f21] to-[#1b1b1d] border border-white/5 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#bdf532] font-['Geist'] uppercase tracking-wider">
              <FileText className="w-4 h-4" /> Exam & Assessment Portal
            </div>
            <h1 className="text-2xl font-extrabold text-white font-['Hanken_Grotesk'] mt-1">
              Examination & Assessment Schedule
            </h1>
            <p className="text-xs text-gray-400 mt-1 font-['Inter']">
              {user.grade || 'Current Term'} • {user.stream || 'Academic Studies'} • Track upcoming tests, weightages, and scores.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-[#bdf532] text-[#131315] font-extrabold text-xs hover:bg-[#a2d801] transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(189,245,50,0.2)]"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              Schedule Exam / Test
            </button>
            {nextExam && (
              <div className="p-3.5 rounded-xl bg-[#131315] border border-[#bdf532]/30 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#bdf532]/20 text-[#bdf532] flex items-center justify-center font-bold">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 font-['Geist'] uppercase block">NEXT ASSESSMENT</span>
                  <h4 className="text-xs font-bold text-white truncate max-w-[140px]">{nextExam.title}</h4>
                  <span className="text-[10px] text-[#bdf532] font-mono">{nextExam.dueDate}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Upcoming Assessments Section */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white font-['Hanken_Grotesk']">Scheduled Assessments</h2>

        {examTasks.length === 0 ? (
          <div className="p-10 rounded-2xl bg-[#1b1b1d] border border-white/5 text-center flex flex-col items-center justify-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#bdf532]/10 text-[#bdf532] flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white font-['Hanken_Grotesk']">No Upcoming Exams Scheduled</h3>
            <p className="text-xs text-gray-400 max-w-sm">
              You do not have any tests, quizzes, or exams scheduled yet. Click below to add an assessment date and details.
            </p>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-[#201f21] border border-[#bdf532]/40 text-[#bdf532] text-xs font-bold hover:bg-[#bdf532]/10 transition-colors inline-flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" /> Schedule Your First Assessment
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {examTasks.map((exam, idx) => (
              <div
                key={exam.id || idx}
                className="p-5 rounded-2xl bg-[#1b1b1d] border border-white/5 hover:border-white/20 transition-all duration-200 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#bdf532] font-bold">{exam.subject}</span>
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded font-['Geist'] uppercase ${
                    exam.priority === 'Urgent'
                      ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  }`}>
                    {exam.priority} Priority
                  </span>
                </div>

                <h3 className="text-base font-bold text-white font-['Hanken_Grotesk']">
                  {exam.title}
                </h3>

                <div className="grid grid-cols-2 gap-2 text-xs text-gray-300 pt-2 border-t border-white/5 font-['Inter']">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-gray-400" /> Due: {exam.dueDate}
                  </span>
                  <span className="flex items-center gap-1 font-bold text-white">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#bdf532]" /> Status: {exam.completed ? 'Completed' : 'Pending'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Course Performance Results Table */}
      <div className="p-6 rounded-2xl bg-[#1b1b1d] border border-white/5 space-y-4">
        <h2 className="text-lg font-bold text-white font-['Hanken_Grotesk']">Current Course Academic Standing</h2>
        {courses.length === 0 ? (
          <p className="text-xs text-gray-400 py-4 text-center">No enrolled courses added yet. Add courses on the Dashboard to view performance standings.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-xs font-['Geist'] text-gray-400 uppercase">
                  <th className="py-3 px-4">Course / Subject</th>
                  <th className="py-3 px-4">Instructor</th>
                  <th className="py-3 px-4 text-center">Score %</th>
                  <th className="py-3 px-4 text-center">Letter Grade</th>
                  <th className="py-3 px-4 text-right">Academic Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm font-['Inter']">
                {courses.map((c, idx) => (
                  <tr key={c.id || idx} className="hover:bg-[#201f21]">
                    <td className="py-3.5 px-4 font-bold text-white font-['Hanken_Grotesk']">{c.subject}</td>
                    <td className="py-3.5 px-4 text-xs text-gray-400">{c.teacher || 'Faculty'}</td>
                    <td className="py-3.5 px-4 text-center font-bold text-[#bdf532] font-mono">{c.grade}</td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="px-2 py-0.5 rounded bg-[#bdf532]/20 text-[#bdf532] font-extrabold text-xs">
                        {c.letter || 'A'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right text-xs font-semibold text-emerald-400">
                      Enrolled & Active
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Exam Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="w-full max-w-md bg-[#1b1b1d] border border-white/10 rounded-2xl p-6 shadow-2xl relative">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#bdf532]/15 text-[#bdf532] flex items-center justify-center font-bold">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-['Hanken_Grotesk']">Schedule Assessment</h3>
                <p className="text-xs text-gray-400">Add an exam, test, or quiz to your schedule</p>
              </div>
            </div>

            <form onSubmit={handleAddExam} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-300 block mb-1.5">Assessment Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Midterm Examination, Unit Test 1"
                  value={newExam.title}
                  onChange={(e) => setNewExam({ ...newExam, title: e.target.value })}
                  className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#bdf532]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1.5">Subject</label>
                  <input
                    type="text"
                    placeholder="e.g. Mathematics, Physics"
                    value={newExam.subject}
                    onChange={(e) => setNewExam({ ...newExam, subject: e.target.value })}
                    className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#bdf532]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1.5">Date / Due Date</label>
                  <input
                    type="text"
                    placeholder="e.g. Tomorrow, March 20"
                    value={newExam.date}
                    onChange={(e) => setNewExam({ ...newExam, date: e.target.value })}
                    className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#bdf532]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-300 block mb-1.5">Priority</label>
                <select
                  value={newExam.priority}
                  onChange={(e) => setNewExam({ ...newExam, priority: e.target.value })}
                  className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#bdf532]"
                >
                  <option value="Urgent" className="bg-[#1b1b1d] text-white">Urgent / Critical</option>
                  <option value="High" className="bg-[#1b1b1d] text-white">High</option>
                  <option value="Medium" className="bg-[#1b1b1d] text-white">Medium</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-[#201f21] text-gray-300 text-xs font-semibold hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#bdf532] text-[#131315] font-extrabold text-xs hover:bg-[#a2d801] transition-all shadow-[0_0_15px_rgba(189,245,50,0.2)]"
                >
                  Save Assessment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
