import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Zap, 
  Target, 
  Award, 
  TrendingUp, 
  Sparkles, 
  BookOpen, 
  Code, 
  Brain, 
  ShieldCheck,
  Plus
} from 'lucide-react';

export const SkillsStrengthsPage = () => {
  const { courses, user, setActiveTab } = useApp();

  const colors = ['#bdf532', '#7b5cff', '#49fbeb', '#ffb4ab', '#facc15', '#38bdf8'];

  // Map enrolled courses into academic competencies
  const skills = courses.map((c, idx) => {
    const score = parseInt(c.grade) || 85;
    let rank = 'Competent';
    if (score >= 93) rank = 'Mastery';
    else if (score >= 85) rank = 'Advanced';
    else if (score >= 75) rank = 'Proficient';

    return {
      name: c.subject,
      code: c.code || 'ACAD',
      level: Math.min(100, Math.max(0, score)),
      category: user.stream || 'Academic Studies',
      color: colors[idx % colors.length],
      rank
    };
  });

  const avgSkill = skills.length > 0 
    ? (skills.reduce((sum, s) => sum + s.level, 0) / skills.length).toFixed(1)
    : 'N/A';

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-[#1b1b1d] border border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#bdf532] font-['Geist'] uppercase tracking-wider">
            <Zap className="w-4 h-4" /> Skills & Strengths Matrix
          </div>
          <h1 className="text-2xl font-extrabold text-white font-['Hanken_Grotesk'] mt-1">
            Academic Competency & Mastery Matrix
          </h1>
          <p className="text-xs text-gray-400 mt-1 font-['Inter']">
            {user.name ? `${user.name}'s competency analytics based on enrolled course performance.` : 'Skill mastery overview.'}
          </p>
        </div>

        <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-[#201f21] border border-white/10">
          <Brain className="w-6 h-6 text-[#49fbeb]" />
          <div>
            <span className="text-[10px] text-gray-400 font-['Geist'] uppercase block">OVERALL PROFICIENCY</span>
            <span className="text-sm font-extrabold text-white font-['Hanken_Grotesk']">
              {avgSkill !== 'N/A' ? `${avgSkill} / 100` : 'Pending Courses'}
            </span>
          </div>
        </div>
      </div>

      {/* Skills Matrix Cards */}
      {skills.length === 0 ? (
        <div className="p-12 rounded-2xl bg-[#1b1b1d] border border-white/5 text-center flex flex-col items-center justify-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#bdf532]/10 text-[#bdf532] flex items-center justify-center">
            <Brain className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white font-['Hanken_Grotesk']">No Skills or Courses Enrolled</h3>
          <p className="text-xs text-gray-400 max-w-sm">
            Add your subjects on the Dashboard or Academic Records to generate your personalized academic competency matrix.
          </p>
          <button
            onClick={() => setActiveTab('dashboard')}
            className="px-4 py-2 rounded-xl bg-[#bdf532] text-[#131315] font-extrabold text-xs hover:bg-[#a2d801] transition-all inline-flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" /> Add Courses to Build Matrix
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skills.map((s, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#1b1b1d] border border-white/5 hover:border-white/20 transition-all duration-200 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-gray-300 font-['Geist']">
                    {s.category} • {s.code}
                  </span>
                  <h3 className="text-base font-bold text-white font-['Hanken_Grotesk'] mt-1">
                    {s.name}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-xl font-extrabold text-white font-['Hanken_Grotesk']">{s.level}%</span>
                  <span className="text-[10px] font-bold block text-[#bdf532]">{s.rank}</span>
                </div>
              </div>

              {/* Meter Bar */}
              <div className="w-full h-2.5 rounded-full bg-black/40 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${s.level}%`, backgroundColor: s.color }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
