import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SubscriptionPage } from './SubscriptionPage';
import { 
  GraduationCap, 
  Mail, 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  Award,
  Loader2,
  BrainCircuit,
  Fingerprint,
  CreditCard,
  X
} from 'lucide-react';

export const AuthPage = () => {
  const { login, register } = useApp();

  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [showPricing, setShowPricing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Login Form State (Clean, never pre-filled)
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Register Form State (Clean, never pre-filled)
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regGrade, setRegGrade] = useState('');
  const [regStream, setRegStream] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);

  // Password strength calculation
  const getPasswordStrength = (pass) => {
    if (!pass) return { score: 0, text: 'Empty', color: 'bg-gray-700' };
    if (pass.length < 6) return { score: 1, text: 'Too Short', color: 'bg-red-500' };
    let score = 1;
    if (pass.length >= 8) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[A-Z]/.test(pass) || /[^A-Za-z0-9]/.test(pass)) score++;
    if (score === 2) return { score: 2, text: 'Fair', color: 'bg-amber-500' };
    if (score >= 3) return { score: 3, text: 'Strong', color: 'bg-[#bdf532]' };
    return { score: 1, text: 'Weak', color: 'bg-red-400' };
  };

  const strength = getPasswordStrength(regPassword);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!loginIdentifier.trim()) {
      setError('Please enter your school email or Student ID.');
      return;
    }
    if (!loginPassword.trim()) {
      setError('Please enter your account password.');
      return;
    }

    setLoading(true);

    try {
      await login(loginIdentifier.trim(), loginPassword.trim());
      setSuccessMsg('Login successful! Entering portal...');
    } catch (err) {
      setError(err.message || 'Failed to sign in. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!regName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!regEmail.trim() || !regEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!regGrade) {
      setError('Please select your Grade / Class.');
      return;
    }
    if (!regStream) {
      setError('Please select your Academic Stream.');
      return;
    }
    if (regPassword.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setError('Passwords do not match. Please verify both passwords.');
      return;
    }

    setLoading(true);

    try {
      await register({
        name: regName.trim(),
        email: regEmail.trim().toLowerCase(),
        password: regPassword.trim(),
        grade: regGrade,
        stream: regStream
      });
      setSuccessMsg('Account created successfully! Welcome to ESchool Chalooooo.');
    } catch (err) {
      setError(err.message || 'Account creation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#131315] text-[#e5e1e4] flex items-center justify-center p-4 sm:p-6 lg:p-10 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-[-15%] left-[-10%] w-[500px] h-[500px] bg-[#bdf532]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-15%] right-[-10%] w-[550px] h-[550px] bg-[#7b5cff]/15 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#49fbeb]/5 rounded-full blur-[160px] pointer-events-none" />

      {/* Main Container Card */}
      <div className="w-full max-w-5xl bg-[#1b1b1d]/90 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 relative z-10">
        
        {/* Left / Info Showcase Column (5 cols on lg) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#161618] via-[#1b1b1d] to-[#121214] p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-white/5 flex flex-col justify-between relative overflow-hidden">
          
          {/* Subtle Decorative Circle */}
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#bdf532]/10 rounded-full blur-2xl" />

          {/* Top Branding */}
          <div className="space-y-4 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#bdf532] text-[#131315] flex items-center justify-center font-extrabold shadow-[0_0_20px_rgba(189,245,50,0.35)]">
                <GraduationCap className="w-7 h-7 stroke-[2.5]" />
              </div>
              <div>
                <h1 className="text-xl font-extrabold text-white font-['Hanken_Grotesk'] tracking-tight leading-none">
                  ESchool <span className="text-[#bdf532]">Chalooooo</span>
                </h1>
                <p className="text-[10px] text-[#c3c9ae] font-['Geist'] uppercase tracking-widest mt-1">
                  Student Performance Portal
                </p>
              </div>
            </div>

            <div className="pt-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#7b5cff]/20 text-[#cabeff] border border-[#7b5cff]/30 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-[#49fbeb]" /> Personalized Student Hub
              </span>
              <h2 className="text-2xl lg:text-3xl font-black text-white font-['Hanken_Grotesk'] tracking-tight mt-3 leading-snug">
                Your personal portal for <span className="text-[#bdf532]">academic excellence</span>.
              </h2>
              <p className="text-xs text-gray-400 mt-2 font-['Inter'] leading-relaxed">
                Create your student account to organize your classes, track assignments, monitor GPA rankings, and get study assistance.
              </p>
            </div>
          </div>

          {/* Feature Highlights Showcase */}
          <div className="my-8 space-y-3 relative z-10">
            <div className="p-3.5 rounded-2xl bg-[#201f21]/80 border border-white/5 flex items-start gap-3 transition-transform hover:translate-x-1">
              <div className="w-8 h-8 rounded-xl bg-[#bdf532]/15 text-[#bdf532] flex items-center justify-center shrink-0 mt-0.5">
                <Fingerprint className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white font-['Hanken_Grotesk']">Private Student Profile</h3>
                <p className="text-[11px] text-gray-400">All information you provide belongs strictly to your personal account.</p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#201f21]/80 border border-white/5 flex items-start gap-3 transition-transform hover:translate-x-1">
              <div className="w-8 h-8 rounded-xl bg-[#7b5cff]/20 text-[#cabeff] flex items-center justify-center shrink-0 mt-0.5">
                <BrainCircuit className="w-4 h-4 text-[#49fbeb]" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white font-['Hanken_Grotesk']">Smart AI Assistant</h3>
                <p className="text-[11px] text-gray-400">Study suggestions and notes tailored directly to your academic stream.</p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#201f21]/80 border border-white/5 flex items-start gap-3 transition-transform hover:translate-x-1">
              <div className="w-8 h-8 rounded-xl bg-[#49fbeb]/15 text-[#49fbeb] flex items-center justify-center shrink-0 mt-0.5">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white font-['Hanken_Grotesk']">Homework & Exam Tracker</h3>
                <p className="text-[11px] text-gray-400">Add tasks and reminders to keep all your deadlines under control.</p>
              </div>
            </div>
          </div>

          {/* Dynamic Live Student Badge Preview */}
          <div className="pt-4 border-t border-white/5 relative z-10 space-y-3">
            <div className="p-3 rounded-2xl bg-[#201f21]/90 border border-white/10 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#bdf532]/20 text-[#bdf532] flex items-center justify-center font-bold text-sm font-['Hanken_Grotesk'] shrink-0">
                {(regName || loginIdentifier || 'ST').trim().slice(0, 2).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-white truncate font-['Hanken_Grotesk']">
                  {regName.trim() || loginIdentifier.trim() || 'Student Account'}
                </p>
                <p className="text-[10px] text-gray-400 truncate">
                  {regGrade || regStream ? `${regGrade || ''} ${regStream ? '• ' + regStream : ''}` : 'Enter your details to register'}
                </p>
              </div>
              <ShieldCheck className="w-4 h-4 text-[#bdf532] shrink-0" />
            </div>

            <button
              type="button"
              onClick={() => setShowPricing(true)}
              className="w-full py-2.5 px-3 rounded-xl bg-[#131315] border border-[#bdf532]/30 hover:border-[#bdf532] text-xs font-bold text-[#bdf532] flex items-center justify-between transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <CreditCard className="w-4 h-4" />
                <span>View Subscription Plans & Pricing</span>
              </span>
              <span className="text-[10px] text-gray-400 font-normal">From Rs. 0</span>
            </button>
          </div>
        </div>

        {/* Right / Authentication Forms Column (7 cols on lg) */}
        <div className="lg:col-span-7 p-8 lg:p-10 flex flex-col justify-center">
          
          {/* Mode Switcher Tabs */}
          <div className="flex items-center p-1 rounded-2xl bg-[#131315] border border-white/10 mb-6 max-w-sm">
            <button
              type="button"
              onClick={() => { setMode('login'); setError(''); setSuccessMsg(''); }}
              className={`flex-1 py-2 px-4 rounded-xl text-xs font-extrabold transition-all duration-200 ${
                mode === 'login'
                  ? 'bg-[#bdf532] text-[#131315] shadow-lg shadow-[#bdf532]/20 font-["Hanken_Grotesk"]'
                  : 'text-gray-400 hover:text-white font-["Inter"]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setMode('register'); setError(''); setSuccessMsg(''); }}
              className={`flex-1 py-2 px-4 rounded-xl text-xs font-extrabold transition-all duration-200 ${
                mode === 'register'
                  ? 'bg-[#bdf532] text-[#131315] shadow-lg shadow-[#bdf532]/20 font-["Hanken_Grotesk"]'
                  : 'text-gray-400 hover:text-white font-["Inter"]'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Form Header */}
          <div className="mb-6">
            <h2 className="text-2xl font-black text-white font-['Hanken_Grotesk'] tracking-tight">
              {mode === 'login' ? 'Sign in to your account' : 'Create your student account'}
            </h2>
            <p className="text-xs text-gray-400 mt-1 font-['Inter']">
              {mode === 'login' 
                ? 'Enter your registered email or Student ID along with your password.' 
                : 'Fill in your academic information to create your student account.'}
            </p>
          </div>

          {/* Error & Success Alerts */}
          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-start justify-between gap-2.5 animate-slide-up">
              <div className="flex items-start gap-2.5 flex-1">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
              {mode === 'login' && (
                <button
                  type="button"
                  onClick={() => { setMode('register'); setError(''); }}
                  className="shrink-0 text-[11px] font-bold text-[#bdf532] hover:underline"
                >
                  Create Account →
                </button>
              )}
            </div>
          )}

          {successMsg && (
            <div className="mb-5 p-3.5 rounded-xl bg-[#bdf532]/10 border border-[#bdf532]/30 text-[#bdf532] text-xs flex items-start gap-2.5 animate-slide-up">
              <CheckCircle2 className="w-4 h-4 text-[#bdf532] shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* ----------------- SIGN IN FORM (Clean & Not Pre-filled) ----------------- */}
          {mode === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-300 font-['Geist'] block mb-1.5">
                  Email Address or Student ID
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    type="text"
                    required
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    placeholder="Enter your registered email or Student ID"
                    className="w-full bg-[#131315] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#bdf532] focus:ring-1 focus:ring-[#bdf532] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-300 font-['Geist'] block mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    type={showLoginPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full bg-[#131315] border border-white/10 rounded-xl pl-10 pr-10 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#bdf532] focus:ring-1 focus:ring-[#bdf532] transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                  >
                    {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-700 bg-[#131315] text-[#bdf532] focus:ring-0 focus:ring-offset-0 cursor-pointer"
                  />
                  <span className="text-xs text-gray-400 font-['Inter']">Stay signed in on this device</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 py-3 px-4 rounded-xl bg-[#bdf532] text-[#131315] font-extrabold text-xs hover:bg-[#a2d801] active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(189,245,50,0.3)] disabled:opacity-50 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In to Student Portal</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </>
                )}
              </button>

              <div className="text-center pt-3">
                <p className="text-xs text-gray-400 font-['Inter']">
                  Don't have an account yet?{' '}
                  <button
                    type="button"
                    onClick={() => { setMode('register'); setError(''); }}
                    className="text-[#bdf532] font-bold hover:underline cursor-pointer"
                  >
                    Create an account here
                  </button>
                </p>
              </div>
            </form>
          ) : (
            /* ----------------- CREATE ACCOUNT FORM (Clean & Not Pre-filled) ----------------- */
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-gray-300 font-['Geist'] block mb-1.5">
                    Student Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                      type="text"
                      required
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full bg-[#131315] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#bdf532] focus:ring-1 focus:ring-[#bdf532] transition-colors"
                    />
                  </div>
                </div>

                {/* School Email */}
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-gray-300 font-['Geist'] block mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                      type="email"
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="Enter your school or personal email"
                      className="w-full bg-[#131315] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#bdf532] focus:ring-1 focus:ring-[#bdf532] transition-colors"
                    />
                  </div>
                </div>

                {/* Grade (Unselected by default) */}
                <div>
                  <label className="text-xs font-semibold text-gray-300 font-['Geist'] block mb-1.5">
                    Grade / Class
                  </label>
                  <select
                    required
                    value={regGrade}
                    onChange={(e) => setRegGrade(e.target.value)}
                    className="w-full bg-[#131315] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#bdf532] transition-colors cursor-pointer"
                  >
                    <option value="" disabled>-- Select Grade / Class --</option>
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

                {/* Stream / Major (Unselected by default) */}
                <div>
                  <label className="text-xs font-semibold text-gray-300 font-['Geist'] block mb-1.5">
                    Academic Stream
                  </label>
                  <select
                    required
                    value={regStream}
                    onChange={(e) => setRegStream(e.target.value)}
                    className="w-full bg-[#131315] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#bdf532] transition-colors cursor-pointer"
                  >
                    <option value="" disabled>-- Select Academic Stream --</option>
                    <option value="Advanced Science & Tech">Advanced Science & Tech</option>
                    <option value="Computer Science & AI">Computer Science & AI</option>
                    <option value="Commerce & Financial Studies">Commerce & Financial Studies</option>
                    <option value="Humanities & Social Sciences">Humanities & Social Sciences</option>
                    <option value="Pre-Med & Biology">Pre-Med & Biology</option>
                  </select>
                </div>

                {/* Password */}
                <div>
                  <label className="text-xs font-semibold text-gray-300 font-['Geist'] block mb-1.5">
                    Create Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                      type={showRegPassword ? 'text' : 'password'}
                      required
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Min 6 characters"
                      className="w-full bg-[#131315] border border-white/10 rounded-xl pl-10 pr-10 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#bdf532] focus:ring-1 focus:ring-[#bdf532] transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegPassword(!showRegPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                    >
                      {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="text-xs font-semibold text-gray-300 font-['Geist'] block mb-1.5">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                      type={showRegPassword ? 'text' : 'password'}
                      required
                      value={regConfirmPassword}
                      onChange={(e) => setRegConfirmPassword(e.target.value)}
                      placeholder="Repeat password"
                      className={`w-full bg-[#131315] border rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none transition-colors ${
                        regConfirmPassword && regConfirmPassword !== regPassword
                          ? 'border-red-500'
                          : 'border-white/10 focus:border-[#bdf532]'
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Password Strength Indicator */}
              {regPassword && (
                <div className="space-y-1 pt-1">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-gray-400 font-['Geist']">Password Strength:</span>
                    <span className="font-bold text-white">{strength.text}</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#131315] rounded-full overflow-hidden flex gap-1">
                    <div className={`h-full flex-1 rounded-full ${strength.score >= 1 ? strength.color : 'bg-transparent'}`} />
                    <div className={`h-full flex-1 rounded-full ${strength.score >= 2 ? strength.color : 'bg-transparent'}`} />
                    <div className={`h-full flex-1 rounded-full ${strength.score >= 3 ? strength.color : 'bg-transparent'}`} />
                  </div>
                </div>
              )}

              {/* ID Notice */}
              <div className="p-3 rounded-xl bg-[#131315] border border-white/5 flex items-center justify-between text-[11px] text-gray-400">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#bdf532]" />
                  Unique Student ID will be generated upon creation
                </span>
                <span className="font-mono text-white text-[10px] bg-[#201f21] px-2 py-0.5 rounded border border-white/10">
                  STU-{new Date().getFullYear()}-AUTO
                </span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 py-3 px-4 rounded-xl bg-[#bdf532] text-[#131315] font-extrabold text-xs hover:bg-[#a2d801] active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(189,245,50,0.3)] disabled:opacity-50 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Creating account...</span>
                  </>
                ) : (
                  <>
                    <span>Create Account & Enter Portal</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </>
                )}
              </button>

              <div className="text-center pt-2">
                <p className="text-xs text-gray-400 font-['Inter']">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => { setMode('login'); setError(''); }}
                    className="text-[#bdf532] font-bold hover:underline cursor-pointer"
                  >
                    Sign in here
                  </button>
                </p>
              </div>
            </form>
          )}

        </div>
      </div>

      {/* Public Pricing Preview Modal */}
      {showPricing && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto relative">
            <div className="flex justify-end mb-3 sticky top-2 z-20">
              <button
                type="button"
                onClick={() => setShowPricing(false)}
                className="px-4 py-2 rounded-xl bg-[#1b1b1d] border border-white/15 text-xs font-bold text-white hover:border-[#bdf532] flex items-center gap-1.5 shadow-xl cursor-pointer"
              >
                <X className="w-4 h-4" /> Close Plans
              </button>
            </div>
            <SubscriptionPage
              isPublicPreview={true}
              onClosePreview={() => {
                setShowPricing(false);
                setMode('register');
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
