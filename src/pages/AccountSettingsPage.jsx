import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Settings, 
  User, 
  Bell, 
  Save, 
  CheckCircle2,
  LogOut,
  Phone,
  Shield
} from 'lucide-react';

export const AccountSettingsPage = () => {
  const { user, setUser, logout, setActiveTab } = useApp();

  const [name, setName] = useState(user.name || '');
  const [email, setEmail] = useState(user.email || '');
  const [grade, setGrade] = useState(user.grade || '');
  const [stream, setStream] = useState(user.stream || '');
  const [avatar, setAvatar] = useState(user.avatar || '');
  const [phone, setPhone] = useState(user.phone || '');
  const [guardianName, setGuardianName] = useState(user.guardianName || '');
  const [guardianPhone, setGuardianPhone] = useState(user.guardianPhone || '');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [savedMessage, setSavedMessage] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
      setGrade(user.grade || '');
      setStream(user.stream || '');
      setAvatar(user.avatar || '');
      setPhone(user.phone || '');
      setGuardianName(user.guardianName || '');
      setGuardianPhone(user.guardianPhone || '');
    }
  }, [user]);

  const handleSave = (e) => {
    e.preventDefault();
    setUser({
      name,
      email,
      grade,
      stream,
      avatar,
      phone,
      guardianName,
      guardianPhone
    });
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 3000);
  };

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-2xl bg-[#1b1b1d] border border-white/5">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#bdf532] font-['Geist'] uppercase tracking-wider">
            <Settings className="w-4 h-4" /> Account & App Settings
          </div>
          <h1 className="text-2xl font-extrabold text-white font-['Hanken_Grotesk'] mt-1">
            System Preferences & Profile
          </h1>
          <p className="text-xs text-gray-400 mt-1 font-['Inter']">
            Manage your personal profile, contact information, and notifications.
          </p>
        </div>

        {savedMessage && (
          <span className="px-4 py-2 rounded-xl bg-[#bdf532]/20 text-[#bdf532] font-bold text-xs flex items-center gap-1.5 animate-pulse">
            <CheckCircle2 className="w-4 h-4" /> Information Saved!
          </span>
        )}
      </div>

      {/* Account Session Card */}
      <div className="p-6 rounded-2xl bg-[#1b1b1d] border border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src={user.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${user.name || 'Student'}`}
            alt={user.name}
            className="w-14 h-14 rounded-2xl object-cover ring-2 ring-[#bdf532]/30"
          />
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-white font-['Hanken_Grotesk']">{user.name || 'Student'}</h3>
              <span className="px-2 py-0.5 rounded-full bg-[#bdf532]/20 text-[#bdf532] text-[10px] font-bold">
                Active Account
              </span>
              <button
                type="button"
                onClick={() => setActiveTab('subscription')}
                className="px-2 py-0.5 rounded-full bg-[#7b5cff]/20 text-[#cabeff] border border-[#7b5cff]/30 text-[10px] font-bold uppercase hover:bg-[#7b5cff]/30 transition-colors cursor-pointer"
              >
                {user.subscriptionPlan === 'pro'
                  ? `Student Pro (${user.billingCycle || 'monthly'})`
                  : user.subscriptionPlan === 'school'
                    ? 'School Plan'
                    : 'Student Free • Upgrade'}
              </button>
            </div>
            <p className="text-xs text-gray-400 font-mono mt-0.5">ID: {user.id || 'N/A'} • {user.email}</p>
            <p className="text-[11px] text-[#49fbeb] mt-0.5">{user.grade || 'Grade Not Set'} • {user.stream || 'Stream Not Set'}</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-colors text-xs font-bold flex items-center gap-2 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out / Switch Account</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile Settings */}
        <div className="p-6 rounded-2xl bg-[#1b1b1d] border border-white/5 space-y-4">
          <h2 className="text-base font-bold text-white font-['Hanken_Grotesk'] flex items-center gap-2">
            <User className="w-5 h-5 text-[#bdf532]" /> General Profile Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-400 font-['Geist'] block mb-1">Student Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#bdf532]"
              />
            </div>

            <div>
              <label className="text-xs text-gray-400 font-['Geist'] block mb-1">School / Personal Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#bdf532]"
              />
            </div>

            <div>
              <label className="text-xs text-gray-400 font-['Geist'] block mb-1">Grade / Class</label>
              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#bdf532]"
              >
                <option value="" disabled>-- Select Grade --</option>
                <option value="Grade 9">Grade 9</option>
                <option value="Grade 10-A">Grade 10-A</option>
                <option value="Grade 10-B">Grade 10-B</option>
                <option value="Grade 11-A">Grade 11-A</option>
                <option value="Grade 11-B">Grade 11-B</option>
                <option value="Grade 12-A">Grade 12-A</option>
                <option value="Grade 12-B">Grade 12-B</option>
                <option value="Undergraduate Year 1">Undergraduate Year 1</option>
                <option value="Undergraduate Year 2">Undergraduate Year 2</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-gray-400 font-['Geist'] block mb-1">Academic Stream</label>
              <select
                value={stream}
                onChange={(e) => setStream(e.target.value)}
                className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#bdf532]"
              >
                <option value="" disabled>-- Select Stream --</option>
                <option value="Advanced Science & Tech">Advanced Science & Tech</option>
                <option value="Computer Science & AI">Computer Science & AI</option>
                <option value="Commerce & Financial Studies">Commerce & Financial Studies</option>
                <option value="Humanities & Social Sciences">Humanities & Social Sciences</option>
                <option value="Pre-Med & Biology">Pre-Med & Biology</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-gray-400 font-['Geist'] block mb-1">Student Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +1 (555) 019-2834"
                className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#bdf532]"
              />
            </div>

            <div>
              <label className="text-xs text-gray-400 font-['Geist'] block mb-1">Avatar Image URL (Optional)</label>
              <input
                type="text"
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                placeholder="https://..."
                className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#bdf532]"
              />
            </div>
          </div>
        </div>

        {/* Emergency & Guardian Contact */}
        <div className="p-6 rounded-2xl bg-[#1b1b1d] border border-white/5 space-y-4">
          <h2 className="text-base font-bold text-white font-['Hanken_Grotesk'] flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#49fbeb]" /> Guardian & Emergency Contact
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-400 font-['Geist'] block mb-1">Guardian Full Name</label>
              <input
                type="text"
                value={guardianName}
                onChange={(e) => setGuardianName(e.target.value)}
                placeholder="e.g. Jane Doe"
                className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#bdf532]"
              />
            </div>

            <div>
              <label className="text-xs text-gray-400 font-['Geist'] block mb-1">Guardian Phone Number</label>
              <input
                type="text"
                value={guardianPhone}
                onChange={(e) => setGuardianPhone(e.target.value)}
                placeholder="e.g. +1 (555) 987-6543"
                className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#bdf532]"
              />
            </div>
          </div>
        </div>

        {/* Notification Preferences */}
        <div className="p-6 rounded-2xl bg-[#1b1b1d] border border-white/5 space-y-4">
          <h2 className="text-base font-bold text-white font-['Hanken_Grotesk'] flex items-center gap-2">
            <Bell className="w-5 h-5 text-[#7b5cff]" /> Notification Preferences
          </h2>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#201f21]">
              <div>
                <h4 className="text-xs font-bold text-white">Email Exam Reminders</h4>
                <p className="text-[10px] text-gray-400">Receive email alerts before exams</p>
              </div>
              <button
                type="button"
                onClick={() => setEmailAlerts(!emailAlerts)}
                className={`w-10 h-6 rounded-full transition-colors relative p-0.5 cursor-pointer ${
                  emailAlerts ? 'bg-[#bdf532]' : 'bg-gray-700'
                }`}
              >
                <div className={`w-5 h-5 rounded-full bg-[#131315] transition-transform ${
                  emailAlerts ? 'translate-x-4' : 'translate-x-0'
                }`} />
              </button>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-[#201f21]">
              <div>
                <h4 className="text-xs font-bold text-white">SMS Deadline Notifications</h4>
                <p className="text-[10px] text-gray-400">Get text messages for urgent assignment deadlines</p>
              </div>
              <button
                type="button"
                onClick={() => setSmsAlerts(!smsAlerts)}
                className={`w-10 h-6 rounded-full transition-colors relative p-0.5 cursor-pointer ${
                  smsAlerts ? 'bg-[#bdf532]' : 'bg-gray-700'
                }`}
              >
                <div className={`w-5 h-5 rounded-full bg-[#131315] transition-transform ${
                  smsAlerts ? 'translate-x-4' : 'translate-x-0'
                }`} />
              </button>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center justify-end">
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-[#bdf532] text-[#131315] font-extrabold text-xs hover:bg-[#a2d801] transition-colors flex items-center gap-2 shadow-[0_0_15px_rgba(189,245,50,0.3)] cursor-pointer"
          >
            <Save className="w-4 h-4 stroke-[2.5]" /> Save My Information
          </button>
        </div>
      </form>
    </div>
  );
};
