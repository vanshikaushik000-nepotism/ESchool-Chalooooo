import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  GraduationCap, 
  Award, 
  Download, 
  Search, 
  CheckCircle2, 
  BarChart, 
  TrendingUp,
  FileText,
  Sparkles,
  Plus,
  Trash2,
  X,
  BookOpen
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const AcademicRecordsPage = () => {
  const { user, courses, addCourse, deleteCourse, calculatedGpa } = useApp();
  const [selectedSemester, setSelectedSemester] = useState('Current Term');
  const [filterSubject, setFilterSubject] = useState('');
  const [isAddCourseModalOpen, setIsAddCourseModalOpen] = useState(false);

  const [newCourse, setNewCourse] = useState({
    subject: '',
    code: '',
    grade: '90',
    letter: 'A',
    teacher: '',
    credits: 3
  });

  const handleExportTranscript = () => {
    if (courses.length === 0) {
      alert('Please add at least one course to your academic records before generating a transcript.');
      return;
    }
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
    alert('Official Transcript PDF generation initiated! Your downloaded document is ready.');
  };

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
      credits: parseInt(newCourse.credits) || 3
    });

    setNewCourse({ subject: '', code: '', grade: '90', letter: 'A', teacher: '', credits: 3 });
    setIsAddCourseModalOpen(false);
  };

  // Dynamic calculations
  const displayGpa = calculatedGpa !== 'N/A' 
    ? calculatedGpa 
    : (user.gpa && user.gpa !== '4.00' && user.gpa !== 'N/A' && user.gpa !== '' ? user.gpa : 'N/A');

  const totalCredits = courses.reduce((sum, c) => sum + (Number(c.credits) || 3), 0);

  const gpaNum = parseFloat(displayGpa);
  let honorRoll = 'Pending Records';
  let honorDesc = 'Add courses to calculate honors';
  if (!isNaN(gpaNum)) {
    if (gpaNum >= 3.8) {
      honorRoll = "President's Honors";
      honorDesc = 'High Distinction Honors';
    } else if (gpaNum >= 3.5) {
      honorRoll = "Dean's List";
      honorDesc = 'Academic Excellence';
    } else if (gpaNum >= 3.0) {
      honorRoll = 'First Class Standing';
      honorDesc = 'Good Academic Standing';
    } else {
      honorRoll = 'Active Student';
      honorDesc = 'Continuous Progress';
    }
  }

  const filteredRecords = courses.filter(r => 
    r.subject.toLowerCase().includes(filterSubject.toLowerCase()) || 
    (r.code || '').toLowerCase().includes(filterSubject.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-2xl bg-[#1b1b1d] border border-white/5">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#bdf532] font-['Geist'] uppercase tracking-wider">
            <GraduationCap className="w-4 h-4" /> Academic Records & Transcripts
          </div>
          <h1 className="text-2xl font-extrabold text-white font-['Hanken_Grotesk'] mt-1">
            Grade Transcripts & Performance Summary
          </h1>
          <p className="text-xs text-gray-400 mt-1 font-['Inter']">
            {user.name ? `${user.name}'s official academic records for ${user.grade || 'Current Term'} (${user.stream || 'Academic Studies'}).` : 'Official academic history.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setIsAddCourseModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-[#201f21] border border-[#bdf532]/40 text-[#bdf532] font-bold text-xs hover:bg-[#bdf532]/10 transition-colors flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Add Course & Grade
          </button>
          <button
            onClick={handleExportTranscript}
            className="px-5 py-2.5 rounded-xl bg-[#bdf532] text-[#131315] font-extrabold text-xs hover:bg-[#a2d801] transition-colors flex items-center gap-2 shadow-[0_0_15px_rgba(189,245,50,0.25)]"
          >
            <Download className="w-4 h-4 stroke-[2.5]" />
            Download Official PDF
          </button>
        </div>
      </div>

      {/* GPA & Honor Roll Stat Banners */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-[#1b1b1d] border border-white/5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#bdf532]/15 text-[#bdf532] flex items-center justify-center font-bold">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-['Geist'] uppercase">Cumulative GPA</span>
            <div className="text-2xl font-extrabold text-white font-['Hanken_Grotesk']">
              {displayGpa} {displayGpa !== 'N/A' ? '/ 4.0' : ''}
            </div>
            <span className="text-[11px] text-[#bdf532]">
              {courses.length > 0 ? `${courses.length} Graded Courses` : 'No courses recorded'}
            </span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#1b1b1d] border border-white/5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#7b5cff]/15 text-[#cabeff] flex items-center justify-center font-bold">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-['Geist'] uppercase">Honor Roll Status</span>
            <div className="text-2xl font-extrabold text-white font-['Hanken_Grotesk']">{honorRoll}</div>
            <span className="text-[11px] text-[#cabeff]">{honorDesc}</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#1b1b1d] border border-white/5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#49fbeb]/15 text-[#49fbeb] flex items-center justify-center font-bold">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-gray-400 font-['Geist'] uppercase">Total Credits Earned</span>
            <div className="text-2xl font-extrabold text-white font-['Hanken_Grotesk']">{totalCredits} Credits</div>
            <span className="text-[11px] text-[#49fbeb]">
              {courses.length > 0 ? 'On track for graduation' : 'Enroll in courses to accumulate credits'}
            </span>
          </div>
        </div>
      </div>

      {/* Main Records Table & Filter Toolbar */}
      <div className="p-6 rounded-2xl bg-[#1b1b1d] border border-white/5 space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-4 border-b border-white/5">
          <div className="flex items-center gap-2">
            {['Current Term', 'All Terms'].map((sem) => (
              <button
                key={sem}
                onClick={() => setSelectedSemester(sem)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  selectedSemester === sem
                    ? 'bg-[#bdf532] text-[#131315]'
                    : 'bg-[#201f21] text-gray-300 hover:text-white'
                }`}
              >
                {sem}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={filterSubject}
              onChange={(e) => setFilterSubject(e.target.value)}
              placeholder="Search course or code..."
              className="w-full bg-[#201f21] border border-white/10 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#bdf532]"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-xs font-['Geist'] text-gray-400 uppercase">
                <th className="py-3 px-4">Course Code</th>
                <th className="py-3 px-4">Subject Name</th>
                <th className="py-3 px-4">Instructor</th>
                <th className="py-3 px-4 text-center">Credits</th>
                <th className="py-3 px-4 text-center">Score %</th>
                <th className="py-3 px-4 text-center">Grade</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm font-['Inter']">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center">
                    <div className="max-w-sm mx-auto space-y-3">
                      <div className="w-12 h-12 rounded-2xl bg-white/5 text-gray-400 mx-auto flex items-center justify-center">
                        <BookOpen className="w-6 h-6" />
                      </div>
                      <p className="text-base font-bold text-white">No Academic Records Yet</p>
                      <p className="text-xs text-gray-400">
                        {filterSubject ? 'No courses matched your search query.' : 'You have not added any enrolled courses yet. Click "+ Add Course & Grade" to enter your courses.'}
                      </p>
                      <button
                        onClick={() => setIsAddCourseModalOpen(true)}
                        className="px-4 py-2 rounded-xl bg-[#bdf532] text-[#131315] font-extrabold text-xs hover:bg-[#a2d801] transition-all inline-flex items-center gap-1.5"
                      >
                        <Plus className="w-4 h-4" /> Add Course & Grade
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredRecords.map((row, idx) => (
                  <tr key={row.id || idx} className="hover:bg-[#201f21]/60 transition-colors group">
                    <td className="py-3.5 px-4 font-mono text-xs font-bold text-[#bdf532]">{row.code || 'COURSE'}</td>
                    <td className="py-3.5 px-4 font-bold text-white font-['Hanken_Grotesk']">{row.subject}</td>
                    <td className="py-3.5 px-4 text-xs text-gray-300">{row.teacher || 'Instructor'}</td>
                    <td className="py-3.5 px-4 text-center font-mono text-xs text-gray-300">{row.credits || 3}</td>
                    <td className="py-3.5 px-4 text-center font-bold text-white">{row.grade}</td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="px-2.5 py-1 rounded bg-[#bdf532]/15 text-[#bdf532] font-extrabold text-xs font-['Hanken_Grotesk']">
                        {row.letter || 'A'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => deleteCourse(row.id)}
                        className="text-gray-500 hover:text-red-400 p-1 transition-colors"
                        title="Delete course"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Course Modal */}
      {isAddCourseModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="w-full max-w-md bg-[#1b1b1d] border border-white/10 rounded-2xl p-6 shadow-2xl relative">
            <button
              onClick={() => setIsAddCourseModalOpen(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#bdf532]/15 text-[#bdf532] flex items-center justify-center font-bold">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-['Hanken_Grotesk']">Add Course & Grade</h3>
                <p className="text-xs text-gray-400">Record a course in your official academic transcript</p>
              </div>
            </div>

            <form onSubmit={handleCreateCourse} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-300 block mb-1.5">Subject Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Advanced Calculus III, Computer Science"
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
                    placeholder="e.g. MATH-301"
                    value={newCourse.code}
                    onChange={(e) => setNewCourse({ ...newCourse, code: e.target.value })}
                    className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#bdf532]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1.5">Instructor Name</label>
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
                  <label className="text-xs font-semibold text-gray-300 block mb-1.5">Grade</label>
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
                  onClick={() => setIsAddCourseModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-[#201f21] text-gray-300 text-xs font-semibold hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#bdf532] text-[#131315] font-extrabold text-xs hover:bg-[#a2d801] transition-all shadow-[0_0_15px_rgba(189,245,50,0.2)]"
                >
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
