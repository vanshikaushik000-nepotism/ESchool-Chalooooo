import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  User, 
  BookOpen, 
  Plus,
  Trash2,
  X
} from 'lucide-react';

export const TimetablePage = () => {
  const { timetable, addTimetableItem, deleteTimetableItem, user } = useApp();
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [isAddClassOpen, setIsAddClassOpen] = useState(false);

  const [newClass, setNewClass] = useState({
    day: 'Monday',
    time: '09:00 - 10:30 AM',
    subject: '',
    code: '',
    room: '',
    instructor: '',
    type: 'Lecture',
    status: 'Upcoming'
  });

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const courseColors = ['#bdf532', '#7b5cff', '#49fbeb', '#ffb4ab', '#facc15', '#38bdf8'];

  const handleCreateClass = (e) => {
    e.preventDefault();
    if (!newClass.subject.trim()) return;

    addTimetableItem({
      day: newClass.day || selectedDay,
      time: newClass.time.trim() || '09:00 - 10:30 AM',
      subject: newClass.subject.trim(),
      code: newClass.code.trim() || (newClass.subject.trim().substring(0, 4).toUpperCase() + '-101'),
      room: newClass.room.trim() || 'Classroom',
      instructor: newClass.instructor.trim() || 'Faculty Member',
      type: newClass.type || 'Lecture',
      status: newClass.status || 'Upcoming',
      color: courseColors[timetable.length % courseColors.length]
    });

    setNewClass({
      day: selectedDay,
      time: '09:00 - 10:30 AM',
      subject: '',
      code: '',
      room: '',
      instructor: '',
      type: 'Lecture',
      status: 'Upcoming'
    });
    setIsAddClassOpen(false);
  };

  const daySchedule = timetable.filter(item => 
    (item.day || 'Monday').toLowerCase() === selectedDay.toLowerCase()
  );

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-2xl bg-[#1b1b1d] border border-white/5">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#bdf532] font-['Geist'] uppercase tracking-wider">
            <CalendarIcon className="w-4 h-4" /> Class Schedule & Timetable
          </div>
          <h1 className="text-2xl font-extrabold text-white font-['Hanken_Grotesk'] mt-1">
            Weekly Timetable Matrix
          </h1>
          <p className="text-xs text-gray-400 mt-1 font-['Inter']">
            {user.grade || 'Current Term'} • {user.stream || 'Academic Studies'} • Classrooms & lecture allocations
          </p>
        </div>

        <button
          onClick={() => {
            setNewClass(prev => ({ ...prev, day: selectedDay }));
            setIsAddClassOpen(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-[#bdf532] text-[#131315] font-extrabold text-xs hover:bg-[#a2d801] transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(189,245,50,0.2)]"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Add Class to Timetable
        </button>
      </div>

      {/* Day Switcher Toolbar */}
      <div className="flex items-center gap-1.5 p-2 bg-[#1b1b1d] rounded-2xl border border-white/5 overflow-x-auto">
        {days.map((day) => {
          const countForDay = timetable.filter(t => (t.day || 'Monday').toLowerCase() === day.toLowerCase()).length;
          return (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-4 py-2 rounded-xl text-xs font-bold font-['Hanken_Grotesk'] transition-all flex items-center gap-2 whitespace-nowrap ${
                selectedDay === day
                  ? 'bg-[#bdf532] text-[#131315] shadow-[0_0_12px_rgba(189,245,50,0.25)]'
                  : 'text-gray-400 hover:text-white bg-[#201f21]'
              }`}
            >
              <span>{day}</span>
              {countForDay > 0 && (
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  selectedDay === day ? 'bg-[#131315] text-[#bdf532]' : 'bg-white/10 text-gray-300'
                }`}>
                  {countForDay}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Schedule Items List */}
      <div className="space-y-4">
        {daySchedule.length === 0 ? (
          <div className="p-12 rounded-2xl bg-[#1b1b1d] border border-white/5 text-center flex flex-col items-center justify-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#bdf532]/10 text-[#bdf532] flex items-center justify-center">
              <CalendarIcon className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-['Hanken_Grotesk']">
              No Classes Scheduled for {selectedDay}
            </h3>
            <p className="text-xs text-gray-400 max-w-sm">
              Your schedule is clear for this day. Click below to add a class, lecture, or lab session.
            </p>
            <button
              onClick={() => {
                setNewClass(prev => ({ ...prev, day: selectedDay }));
                setIsAddClassOpen(true);
              }}
              className="px-4 py-2 rounded-xl bg-[#201f21] border border-[#bdf532]/40 text-[#bdf532] text-xs font-bold hover:bg-[#bdf532]/10 transition-colors inline-flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" /> Add Class to {selectedDay}
            </button>
          </div>
        ) : (
          daySchedule.map((item, idx) => (
            <div
              key={item.id || idx}
              className="p-5 rounded-2xl bg-[#1b1b1d] border border-white/5 hover:border-white/20 transition-all duration-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 group"
            >
              <div className="flex items-start gap-4">
                <div 
                  className="w-1.5 h-16 rounded-full flex-shrink-0"
                  style={{ backgroundColor: item.color || courseColors[idx % courseColors.length] }}
                />

                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#bdf532]">{item.code || 'COURSE'}</span>
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-white/10 text-gray-300 font-['Geist']">
                      {item.type || 'Lecture'}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#bdf532]/15 text-[#bdf532]">
                      {item.status || 'Upcoming'}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white font-['Hanken_Grotesk'] mt-0.5">
                    {item.subject}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 mt-2 font-['Inter']">
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-gray-400" /> {item.instructor || 'Faculty Member'}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#49fbeb]" /> {item.room || 'Classroom'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 self-end md:self-center">
                <div className="px-4 py-2 rounded-xl bg-[#201f21] border border-white/5 text-right">
                  <span className="text-[10px] text-gray-400 font-['Geist'] uppercase block">Time Slot</span>
                  <span className="text-xs font-bold text-white font-mono flex items-center gap-1 mt-0.5">
                    <Clock className="w-3.5 h-3.5 text-[#bdf532]" /> {item.time}
                  </span>
                </div>
                <button
                  onClick={() => deleteTimetableItem(item.id)}
                  className="p-2 rounded-xl bg-[#201f21] text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                  title="Remove from schedule"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Class Modal */}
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
                <CalendarIcon className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-['Hanken_Grotesk']">Add Class to Timetable</h3>
                <p className="text-xs text-gray-400">Schedule a class with venue and instructor</p>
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
                    {days.map(d => (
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
                  <label className="text-xs font-semibold text-gray-300 block mb-1.5">Course Code</label>
                  <input
                    type="text"
                    placeholder="e.g. MATH-301"
                    value={newClass.code}
                    onChange={(e) => setNewClass({ ...newClass, code: e.target.value })}
                    className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#bdf532]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1.5">Class Type</label>
                  <select
                    value={newClass.type}
                    onChange={(e) => setNewClass({ ...newClass, type: e.target.value })}
                    className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#bdf532]"
                  >
                    {['Lecture', 'Lab', 'Workshop', 'Seminar', 'Discussion', 'Advisory', 'Extracurricular'].map(t => (
                      <option key={t} value={t} className="bg-[#1b1b1d] text-white">{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1.5">Room / Venue</label>
                  <input
                    type="text"
                    placeholder="e.g. Hall A - Room 302"
                    value={newClass.room}
                    onChange={(e) => setNewClass({ ...newClass, room: e.target.value })}
                    className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#bdf532]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1.5">Instructor Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Dr. Evelyn Vance"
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
                  Save to Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
