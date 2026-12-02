import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import confetti from 'canvas-confetti';
import {
  CreditCard,
  Check,
  Sparkles,
  GraduationCap,
  Building2,
  ShieldCheck,
  Zap,
  Users,
  CheckCircle2,
  X,
  ArrowRight,
  Minus,
  Info
} from 'lucide-react';

export const SubscriptionPage = ({ isPublicPreview = false, onClosePreview = null }) => {
  const { user, setUser, isAuthenticated, setActiveTab } = useApp();

  const currentPlan = user?.subscriptionPlan || 'free';
  const currentCycle = user?.billingCycle || 'monthly';

  const [billingCycle, setBillingCycle] = useState(currentCycle === 'yearly' ? 'yearly' : 'monthly');
  const [schoolStudents, setSchoolStudents] = useState(200);
  const [checkoutPlan, setCheckoutPlan] = useState(null); // 'pro' | 'school' | null
  const [statusBanner, setStatusBanner] = useState('');

  // School inquiry state
  const [schoolForm, setSchoolForm] = useState({
    schoolName: '',
    adminName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || ''
  });

  const handleSelectPlan = (planId) => {
    if (!isAuthenticated || isPublicPreview) {
      if (onClosePreview) onClosePreview();
      return;
    }

    if (planId === 'free') {
      setUser({ subscriptionPlan: 'free', billingCycle: 'monthly' });
      setStatusBanner('Your account has been switched to the Student Free plan (Rs. 0).');
      setTimeout(() => setStatusBanner(''), 4000);
      return;
    }

    if (planId === 'pro') {
      setCheckoutPlan('pro');
      return;
    }

    if (planId === 'school') {
      setCheckoutPlan('school');
    }
  };

  const handleConfirmProUpgrade = (e) => {
    e.preventDefault();
    setUser({
      subscriptionPlan: 'pro',
      billingCycle
    });
    setCheckoutPlan(null);
    confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
    setStatusBanner(
      `Student Pro (${billingCycle === 'yearly' ? 'Rs. 999 / year' : 'Rs. 149 / month'}) is now active on your account!`
    );
    setTimeout(() => setStatusBanner(''), 5000);
  };

  const handleSchoolSubmit = (e) => {
    e.preventDefault();
    if (!schoolForm.schoolName.trim() || !schoolForm.email.trim()) return;
    setUser({
      subscriptionPlan: 'school',
      billingCycle: 'monthly'
    });
    setCheckoutPlan(null);
    confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
    setStatusBanner(
      `School Plan request submitted for ${schoolForm.schoolName} (${schoolStudents} students • Rs. ${(schoolStudents * 40).toLocaleString('en-IN')}/month). Onboarding support will reach out shortly.`
    );
    setSchoolForm({ schoolName: '', adminName: user?.name || '', email: user?.email || '', phone: user?.phone || '' });
    setTimeout(() => setStatusBanner(''), 6000);
  };

  const plans = [
    {
      id: 'free',
      name: 'Student Free',
      tagline: 'Essential tools to organize your everyday classes and assignments.',
      icon: GraduationCap,
      accent: '#49fbeb',
      priceDisplay: 'Rs. 0',
      priceSub: 'Forever free for individual students',
      badge: currentPlan === 'free' && isAuthenticated ? 'Current Plan' : null,
      features: [
        'Dashboard overview',
        'Academic records view',
        'Class schedule & weekly timetable',
        'Tasks & reminders tracker',
        'Basic Pomodoro focus timer'
      ],
      cta: currentPlan === 'free' && isAuthenticated ? 'Active Plan' : 'Use Student Free'
    },
    {
      id: 'pro',
      name: 'Student Pro',
      tagline: 'Full AI-powered academic mastery, practice quizzes, and career tools.',
      icon: Sparkles,
      accent: '#bdf532',
      popular: true,
      priceDisplay: billingCycle === 'yearly' ? 'Rs. 999' : 'Rs. 149',
      priceSub:
        billingCycle === 'yearly'
          ? 'per year (Save 44% vs Rs. 1,788/yr • Rs. 83/mo)'
          : 'per month (or Rs. 999 / year)',
      badge: currentPlan === 'pro' && isAuthenticated ? 'Active Pro' : 'Most Popular',
      features: [
        'Everything in Student Free',
        'AI Study Assistant tailored to your stream',
        'Exams & quizzes practice tracker',
        'Skills & strengths competency matrix',
        'Ambient sound generator for deep focus',
        'Student resume builder with PDF export',
        'Priority alerts & deadline notifications'
      ],
      cta:
        currentPlan === 'pro' && isAuthenticated
          ? 'Manage Pro Plan'
          : billingCycle === 'yearly'
            ? 'Upgrade to Pro — Rs. 999/yr'
            : 'Upgrade to Pro — Rs. 149/mo'
    },
    {
      id: 'school',
      name: 'School Plan',
      tagline: 'Complete institutional portal for schools, educators, parents, and cohorts.',
      icon: Building2,
      accent: '#7b5cff',
      priceDisplay: 'Rs. 40',
      priceSub: 'per student / month (minimum 200 students)',
      badge: currentPlan === 'school' && isAuthenticated ? 'Active School' : 'For Institutions',
      features: [
        'Branded school portal & custom domain',
        'Dedicated teacher and parent views',
        'Class rankings & cohort leaderboards',
        'Bulk student & staff CSV onboarding',
        'School-wide announcements & news',
        'Institution analytics & performance reports',
        'Dedicated onboarding & priority support'
      ],
      cta: currentPlan === 'school' && isAuthenticated ? 'School Portal Active' : 'Request School Plan'
    }
  ];

  const comparisonRows = [
    { feature: 'Student Dashboard & GPA View', free: true, pro: true, school: true },
    { feature: 'Academic Records & Transcripts', free: true, pro: true, school: true },
    { feature: 'Class Schedule & Weekly Timetable', free: true, pro: true, school: true },
    { feature: 'Tasks & Reminders', free: true, pro: true, school: true },
    { feature: 'Basic Focus Timer', free: true, pro: true, school: true },
    { feature: 'AI Study Assistant', free: false, pro: true, school: true },
    { feature: 'Exams & Quizzes Practice', free: false, pro: true, school: true },
    { feature: 'Skills & Strengths Matrix', free: false, pro: true, school: true },
    { feature: 'Ambient Sound Generator', free: false, pro: true, school: true },
    { feature: 'Resume Builder with PDF Export', free: false, pro: true, school: true },
    { feature: 'Priority Alerts', free: false, pro: true, school: true },
    { feature: 'Branded School Portal', free: false, pro: false, school: true },
    { feature: 'Teacher & Parent Views', free: false, pro: false, school: true },
    { feature: 'Class Rankings & Analytics', free: false, pro: false, school: true },
    { feature: 'Bulk Onboarding & Announcements', free: false, pro: false, school: true },
    { feature: 'Dedicated Onboarding Support', free: false, pro: false, school: true }
  ];

  const renderCell = (val) =>
    val ? (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#bdf532]/15 text-[#bdf532]">
        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
      </span>
    ) : (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/5 text-gray-600">
        <Minus className="w-3.5 h-3.5" />
      </span>
    );

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Top Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1b1b1d] via-[#201f21] to-[#1b1b1d] border border-white/10 p-6 md:p-8">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#bdf532]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-[#7b5cff]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#bdf532] font-['Geist'] uppercase tracking-wider">
              <CreditCard className="w-4 h-4" /> Subscription & Pricing Plans
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold text-white font-['Hanken_Grotesk'] tracking-tight mt-2">
              Choose the Right Plan for Your <span className="text-[#bdf532]">Learning Journey</span>
            </h1>
            <p className="text-sm text-gray-300 max-w-2xl mt-2 font-['Inter']">
              Start free with core student productivity tools, unlock AI-powered study & career features with Student Pro, or deploy a branded portal for your entire school.
            </p>
          </div>

          {/* Billing Cycle Toggle for Student Pro */}
          <div className="flex flex-col items-start lg:items-end gap-2">
            <div className="flex items-center p-1 rounded-2xl bg-[#131315] border border-white/10">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
                  billingCycle === 'monthly'
                    ? 'bg-[#bdf532] text-[#131315] shadow-[0_0_12px_rgba(189,245,50,0.25)]'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('yearly')}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 ${
                  billingCycle === 'yearly'
                    ? 'bg-[#bdf532] text-[#131315] shadow-[0_0_12px_rgba(189,245,50,0.25)]'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <span>Yearly</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold ${
                    billingCycle === 'yearly'
                      ? 'bg-[#131315] text-[#bdf532]'
                      : 'bg-[#bdf532]/15 text-[#bdf532]'
                  }`}
                >
                  Save 44%
                </span>
              </button>
            </div>
            {isAuthenticated && !isPublicPreview && (
              <span className="text-[11px] text-gray-400 font-['Geist']">
                Active Plan:{' '}
                <strong className="text-[#bdf532] uppercase">
                  {currentPlan === 'pro'
                    ? `Student Pro (${currentCycle})`
                    : currentPlan === 'school'
                      ? 'School Plan'
                      : 'Student Free'}
                </strong>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Banner */}
      {statusBanner && (
        <div className="p-4 rounded-2xl bg-[#bdf532]/15 border border-[#bdf532]/40 text-sm text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-[#bdf532] shrink-0" />
            <span>{statusBanner}</span>
          </div>
          <button onClick={() => setStatusBanner('')} className="text-gray-300 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 3 Pricing Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {plans.map((plan) => {
          const Icon = plan.icon;
          const isCurrent = isAuthenticated && !isPublicPreview && currentPlan === plan.id;

          return (
            <div
              key={plan.id}
              className={`relative rounded-2xl p-6 md:p-7 flex flex-col justify-between transition-all duration-200 ${
                plan.popular
                  ? 'bg-gradient-to-b from-[#201f21] to-[#1b1b1d] border-2 border-[#bdf532]/60 shadow-[0_0_30px_rgba(189,245,50,0.12)]'
                  : 'bg-[#1b1b1d] border border-white/10 hover:border-white/20'
              }`}
            >
              <div>
                {/* Top Header */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${plan.accent}1a`, color: plan.accent }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  {plan.badge && (
                    <span
                      className={`text-[11px] font-extrabold px-3 py-1 rounded-full font-['Geist'] uppercase tracking-wide ${
                        plan.popular
                          ? 'bg-[#bdf532] text-[#131315]'
                          : 'bg-white/10 text-gray-200 border border-white/10'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  )}
                </div>

                <h2 className="text-xl font-extrabold text-white font-['Hanken_Grotesk']">{plan.name}</h2>
                <p className="text-xs text-gray-400 mt-1.5 font-['Inter'] min-h-[34px]">{plan.tagline}</p>

                {/* Pricing */}
                <div className="mt-5 pb-5 border-b border-white/10">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl md:text-4xl font-black text-white font-['Hanken_Grotesk']">
                      {plan.priceDisplay}
                    </span>
                    {plan.id === 'pro' && (
                      <span className="text-xs font-semibold text-gray-400">
                        / {billingCycle === 'yearly' ? 'year' : 'month'}
                      </span>
                    )}
                    {plan.id === 'school' && (
                      <span className="text-xs font-semibold text-gray-400">/ student / month</span>
                    )}
                  </div>
                  <p className="text-xs text-[#bdf532] mt-1 font-['Geist']">{plan.priceSub}</p>
                  {plan.id === 'pro' && billingCycle === 'monthly' && (
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      Switch to Yearly for <strong className="text-white">Rs. 999 / year</strong>
                    </p>
                  )}
                </div>

                {/* School Plan Calculator */}
                {plan.id === 'school' && (
                  <div className="mt-4 p-3.5 rounded-xl bg-[#131315] border border-[#7b5cff]/30 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-300 font-semibold flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#7b5cff]" /> Estimated Students
                      </span>
                      <span className="font-mono font-bold text-white">{schoolStudents} students</span>
                    </div>
                    <input
                      type="range"
                      min={200}
                      max={2000}
                      step={50}
                      value={schoolStudents}
                      onChange={(e) => setSchoolStudents(Number(e.target.value))}
                      className="w-full accent-[#7b5cff] cursor-pointer"
                    />
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-gray-400">Min. 200 students</span>
                      <span className="font-bold text-[#cabeff]">
                        Est. Rs. {(schoolStudents * 40).toLocaleString('en-IN')} / month
                      </span>
                    </div>
                  </div>
                )}

                {/* Features List */}
                <ul className="mt-5 space-y-2.5">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-200 font-['Inter']">
                      <CheckCircle2
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: plan.accent }}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="mt-7 pt-4 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => handleSelectPlan(plan.id)}
                  disabled={isCurrent && plan.id === 'free'}
                  className={`w-full py-3 px-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all ${
                    isCurrent && plan.id === 'free'
                      ? 'bg-[#201f21] text-gray-400 border border-white/10 cursor-default'
                      : plan.popular
                        ? 'bg-[#bdf532] text-[#131315] hover:bg-[#a2d801] shadow-[0_0_20px_rgba(189,245,50,0.25)] cursor-pointer'
                        : plan.id === 'school'
                          ? 'bg-[#7b5cff] text-white hover:bg-[#6a48f5] shadow-[0_0_20px_rgba(123,92,255,0.25)] cursor-pointer'
                          : 'bg-[#201f21] text-white border border-white/15 hover:border-[#49fbeb]/50 cursor-pointer'
                  }`}
                >
                  <span>{isPublicPreview ? 'Sign Up / Log In to Choose' : plan.cta}</span>
                  {!(isCurrent && plan.id === 'free') && <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Feature Comparison Table */}
      <div className="p-6 rounded-2xl bg-[#1b1b1d] border border-white/5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-white font-['Hanken_Grotesk']">Full Plan Feature Comparison</h2>
            <p className="text-xs text-gray-400">Compare everything included across Student Free, Student Pro, and School Plan.</p>
          </div>
          {isAuthenticated && !isPublicPreview && (
            <button
              type="button"
              onClick={() => setActiveTab('dashboard')}
              className="text-xs font-bold text-[#bdf532] hover:underline self-start sm:self-center"
            >
              Back to Dashboard
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-xs font-['Geist'] text-gray-400 uppercase">
                <th className="py-3 px-4">Feature</th>
                <th className="py-3 px-4 text-center">Student Free<br /><span className="text-[10px] text-[#49fbeb]">Rs. 0</span></th>
                <th className="py-3 px-4 text-center">Student Pro<br /><span className="text-[10px] text-[#bdf532]">Rs. 149/mo • Rs. 999/yr</span></th>
                <th className="py-3 px-4 text-center">School Plan<br /><span className="text-[10px] text-[#cabeff]">Rs. 40/student/mo</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs font-['Inter']">
              {comparisonRows.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#201f21]/50 transition-colors">
                  <td className="py-3 px-4 font-medium text-gray-200">{row.feature}</td>
                  <td className="py-3 px-4 text-center">{renderCell(row.free)}</td>
                  <td className="py-3 px-4 text-center">{renderCell(row.pro)}</td>
                  <td className="py-3 px-4 text-center">{renderCell(row.school)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Confirm Student Pro Upgrade */}
      {checkoutPlan === 'pro' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="w-full max-w-md bg-[#1b1b1d] border border-[#bdf532]/40 rounded-2xl p-6 shadow-2xl relative space-y-5">
            <button
              onClick={() => setCheckoutPlan(null)}
              className="absolute top-5 right-5 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#bdf532]/15 text-[#bdf532] flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-white font-['Hanken_Grotesk']">Activate Student Pro</h3>
                <p className="text-xs text-gray-400">Unlock all AI, study, and resume export features</p>
              </div>
            </div>

            <form onSubmit={handleConfirmProUpgrade} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setBillingCycle('monthly')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    billingCycle === 'monthly'
                      ? 'bg-[#201f21] border-[#bdf532] text-white'
                      : 'bg-[#131315] border-white/10 text-gray-400'
                  }`}
                >
                  <span className="text-[10px] uppercase font-bold block">Monthly</span>
                  <span className="text-lg font-extrabold text-white">Rs. 149</span>
                  <span className="text-[10px] text-gray-400 block">per month</span>
                </button>
                <button
                  type="button"
                  onClick={() => setBillingCycle('yearly')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    billingCycle === 'yearly'
                      ? 'bg-[#201f21] border-[#bdf532] text-white'
                      : 'bg-[#131315] border-white/10 text-gray-400'
                  }`}
                >
                  <span className="text-[10px] uppercase font-bold text-[#bdf532] block">Yearly (Save 44%)</span>
                  <span className="text-lg font-extrabold text-white">Rs. 999</span>
                  <span className="text-[10px] text-gray-400 block">per year</span>
                </button>
              </div>

              <div className="p-3.5 rounded-xl bg-[#131315] border border-white/10 space-y-1.5 text-xs">
                <div className="flex justify-between text-gray-300">
                  <span>Account</span>
                  <span className="font-bold text-white">{user.email}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Selected Plan</span>
                  <span className="font-bold text-[#bdf532]">
                    Student Pro ({billingCycle === 'yearly' ? 'Rs. 999 / year' : 'Rs. 149 / month'})
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2 text-[11px] text-gray-400 bg-[#201f21] p-3 rounded-xl">
                <Info className="w-4 h-4 text-[#49fbeb] shrink-0 mt-0.5" />
                <span>Includes AI Study Assistant, exams & quizzes practice, skills matrix, ambient sound generator, resume PDF export, and priority alerts.</span>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCheckoutPlan(null)}
                  className="px-4 py-2.5 rounded-xl bg-[#201f21] text-gray-300 text-xs font-semibold hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#bdf532] text-[#131315] font-extrabold text-xs hover:bg-[#a2d801] flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Confirm Student Pro
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: School Plan Onboarding Request */}
      {checkoutPlan === 'school' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="w-full max-w-md bg-[#1b1b1d] border border-[#7b5cff]/40 rounded-2xl p-6 shadow-2xl relative space-y-4">
            <button
              onClick={() => setCheckoutPlan(null)}
              className="absolute top-5 right-5 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#7b5cff]/20 text-[#cabeff] flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-white font-['Hanken_Grotesk']">School Plan Onboarding</h3>
                <p className="text-xs text-gray-400">Rs. 40 / student / month • Minimum 200 students</p>
              </div>
            </div>

            <form onSubmit={handleSchoolSubmit} className="space-y-3.5">
              <div>
                <label className="text-xs font-semibold text-gray-300 block mb-1">School / Institution Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Delhi Public Academy"
                  value={schoolForm.schoolName}
                  onChange={(e) => setSchoolForm({ ...schoolForm, schoolName: e.target.value })}
                  className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#7b5cff]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1">Administrator Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Principal / Coordinator"
                    value={schoolForm.adminName}
                    onChange={(e) => setSchoolForm({ ...schoolForm, adminName: e.target.value })}
                    className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#7b5cff]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1">Total Students (min 200) *</label>
                  <input
                    type="number"
                    min={200}
                    required
                    value={schoolStudents}
                    onChange={(e) => setSchoolStudents(Math.max(200, Number(e.target.value) || 200))}
                    className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#7b5cff]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1">Official Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="admin@school.edu"
                    value={schoolForm.email}
                    onChange={(e) => setSchoolForm({ ...schoolForm, email: e.target.value })}
                    className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#7b5cff]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1">Contact Phone</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={schoolForm.phone}
                    onChange={(e) => setSchoolForm({ ...schoolForm, phone: e.target.value })}
                    className="w-full bg-[#201f21] border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#7b5cff]"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#131315] border border-[#7b5cff]/30 flex items-center justify-between text-xs">
                <span className="text-gray-300">Monthly Estimate ({schoolStudents} × Rs. 40)</span>
                <span className="font-extrabold text-[#cabeff]">
                  Rs. {(schoolStudents * 40).toLocaleString('en-IN')} / mo
                </span>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCheckoutPlan(null)}
                  className="px-4 py-2.5 rounded-xl bg-[#201f21] text-gray-300 text-xs font-semibold hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#7b5cff] text-white font-extrabold text-xs hover:bg-[#6a48f5]"
                >
                  Request Institutional Onboarding
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

