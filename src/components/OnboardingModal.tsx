import React, { useState } from 'react';
import { ArrowRight, Check, ShieldCheck, UserCheck, Users, X } from 'lucide-react';
import { useCircuit } from '../context/CircuitContext';
import { AcademicLevel, MepField } from '../types/circuit';
import { NIGERIAN_UNIVERSITIES } from '../data/mockData';
import { BrandLogo } from './BrandLogo';

const LEVELS: AcademicLevel[] = [
  '100 Level',
  '200 Level',
  '300 Level',
  '400 Level',
  '500 Level',
  'Recent Grad / NYSC',
];

export const OnboardingModal: React.FC = () => {
  const {
    authModalMode,
    setAuthModalMode,
    completeStudentOnboarding,
    student,
    mentors,
    setPersona,
    setRoute,
  } = useCircuit();

  const [fullName, setFullName] = useState(student.name);
  const [email, setEmail] = useState(student.email);
  const [university, setUniversity] = useState(student.university);
  const [field, setField] = useState<MepField>(student.fieldOfInterest);
  const [level, setLevel] = useState<AcademicLevel>(student.academicLevel);
  const [isAdult, setIsAdult] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);

  if (!authModalMode) return null;

  const isSignup = authModalMode === 'signup';

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      setFormError('Please enter your full name and university email.');
      return;
    }
    if (!isAdult) {
      setFormError('You must confirm that you are 18+ to join The Circuit.');
      return;
    }
    completeStudentOnboarding({
      name: fullName.trim(),
      email: email.trim(),
      university,
      fieldOfInterest: field,
      academicLevel: level,
      isAdultConfirmed: isAdult,
    });
  };

  const quickLogin = (role: 'student' | 'mentor' | 'admin') => {
    setPersona(role);
    setAuthModalMode(null);
    if (role === 'student') setRoute('mentors');
    if (role === 'mentor') setRoute('mentor-portal');
    if (role === 'admin') setRoute('admin');
  };

  const showcaseMentor = mentors[0];

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#141414]/95 p-3 sm:p-6 md:p-10 flex items-start md:items-center justify-center"
      onClick={() => setAuthModalMode(null)}
    >
      <div
        className="relative w-full max-w-[1160px] bg-[#FAFAF7] rounded-[6px] overflow-hidden shadow-2xl border border-[#E6E6DF] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={() => setAuthModalMode(null)}
          aria-label="Close sign-up modal"
          className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-9 h-9 rounded-[4px] bg-white border border-[#E6E6DF] text-[#141414] hover:bg-[#F2F2EC] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Panel — Exact recreation of desktop-student-signup.svg */}
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between bg-[#FAFAF7]">
            <div>
              <BrandLogo onClick={() => setAuthModalMode(null)} />

              <p className="mt-7 text-[11px] font-bold tracking-[0.14em] uppercase text-[#705900]">
                YOUR NEXT STEP STARTS HERE
              </p>

              <h1 className="font-display text-[36px] sm:text-[46px] font-bold leading-[1.06] tracking-[-0.03em] text-[#141414] mt-3">
                Good advice.
                <br />
                <span className="yellow-underline">Real people.</span>
              </h1>

              <p className="text-[15.5px] leading-[1.55] text-[#5A5A53] mt-4 max-w-[440px]">
                A little guidance can change your whole picture of what comes next.
              </p>
            </div>

            {/* Chika Okafor Showcase Card (matching desktop-student-signup.svg) */}
            <div className="mt-8 rounded-[4px] overflow-hidden border border-[#E6E6DF] bg-white max-w-[440px]">
              <div className="h-[220px] sm:h-[245px] w-full overflow-hidden bg-[#F2F2EC]">
                <img
                  src={showcaseMentor.photoUrl}
                  alt={showcaseMentor.name}
                  style={{ objectPosition: showcaseMentor.photoFocus || '50% 18%' }}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-[#141414] px-4 py-3 flex items-center justify-between gap-2">
                <div>
                  <p className="font-display text-[14px] font-bold text-white leading-tight">
                    {showcaseMentor.name}
                  </p>
                  <p className="text-[12px] text-[#A9A9A0] mt-0.5">
                    {showcaseMentor.role} · {showcaseMentor.employer}
                  </p>
                </div>
                <span className="bg-[#FFD52B] text-[#141414] text-[10px] font-bold px-2 py-0.5 rounded-[2px] uppercase">
                  Verified
                </span>
              </div>
            </div>
          </div>

          {/* Right Panel — Account Form Card */}
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 bg-white border-t lg:border-t-0 lg:border-l border-[#E6E6DF] flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-6 border-b border-[#E6E6DF] pb-4">
              <button
                type="button"
                onClick={() => setAuthModalMode('signup')}
                className={`px-3.5 py-2 rounded-[4px] text-[13px] font-bold transition-colors cursor-pointer ${
                  isSignup
                    ? 'bg-[#141414] text-white'
                    : 'bg-[#F5F5F0] text-[#5A5A53] hover:text-[#141414]'
                }`}
              >
                Create account (18+)
              </button>
              <button
                type="button"
                onClick={() => setAuthModalMode('login')}
                className={`px-3.5 py-2 rounded-[4px] text-[13px] font-bold transition-colors cursor-pointer ${
                  !isSignup
                    ? 'bg-[#141414] text-white'
                    : 'bg-[#F5F5F0] text-[#5A5A53] hover:text-[#141414]'
                }`}
              >
                Log in / Switch role
              </button>
            </div>

            {isSignup ? (
              <form onSubmit={handleSignupSubmit} className="space-y-4">
                <div>
                  <h2 className="font-display text-[26px] font-bold tracking-[-0.02em] text-[#141414]">
                    Create your account
                  </h2>
                  <p className="text-[13.5px] text-[#5A5A53] mt-1">
                    Join free as a student aged 18 or older.
                  </p>
                </div>

                <div>
                  <label className="block text-[12px] font-bold text-[#141414] mb-1.5">
                    Full name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Nneka Okafor"
                    className="w-full h-11 px-3.5 rounded-[4px] border border-[#E6E6DF] focus:border-[#141414] bg-white text-[14px] text-[#141414] focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-bold text-[#141414] mb-1.5">
                    University email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@university.edu.ng"
                    className="w-full h-11 px-3.5 rounded-[4px] border border-[#E6E6DF] focus:border-[#141414] bg-white text-[14px] text-[#141414] focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-bold text-[#141414] mb-1.5">
                    University
                  </label>
                  <select
                    value={university}
                    onChange={(e) => setUniversity(e.target.value)}
                    className="w-full h-11 px-3 rounded-[4px] border border-[#E6E6DF] focus:border-[#141414] bg-white text-[14px] text-[#141414] focus:outline-none"
                  >
                    {NIGERIAN_UNIVERSITIES.map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[12px] font-bold text-[#141414] mb-1.5">
                      MEP field of interest
                    </label>
                    <select
                      value={field}
                      onChange={(e) => setField(e.target.value as MepField)}
                      className="w-full h-11 px-3 rounded-[4px] border border-[#E6E6DF] focus:border-[#141414] bg-white text-[14px] text-[#141414] focus:outline-none"
                    >
                      <option value="Mechanical">Mechanical</option>
                      <option value="Electrical">Electrical</option>
                      <option value="Plumbing">Plumbing</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[12px] font-bold text-[#141414] mb-1.5">
                      Academic level
                    </label>
                    <select
                      value={level}
                      onChange={(e) => setLevel(e.target.value as AcademicLevel)}
                      className="w-full h-11 px-3 rounded-[4px] border border-[#E6E6DF] focus:border-[#141414] bg-white text-[14px] text-[#141414] focus:outline-none"
                    >
                      {LEVELS.map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 18+ Mandatory Checkbox */}
                <label className="flex items-start gap-2.5 pt-1 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={isAdult}
                    onChange={(e) => {
                      setIsAdult(e.target.checked);
                      setFormError(null);
                    }}
                    className="mt-0.5 w-4 h-4 accent-[#141414] rounded-[2px]"
                  />
                  <span className="text-[12.5px] leading-snug text-[#45453E]">
                    I confirm I am 18 years or older and agree to The Circuit’s community
                    guidelines.
                  </span>
                </label>

                {formError && (
                  <p className="text-[12.5px] font-semibold text-[#9B675C] bg-[#F6ECE9] px-3 py-2 rounded-[4px]">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full h-12 bg-[#FFD52B] hover:bg-[#F0C419] text-[#141414] font-bold text-[14.5px] rounded-[4px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  Create student account
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="text-center text-[13px] text-[#5A5A53] pt-1">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setAuthModalMode('login')}
                    className="font-bold text-[#141414] underline cursor-pointer"
                  >
                    Log in
                  </button>
                </p>
              </form>
            ) : (
              <div className="space-y-4">
                <div>
                  <h2 className="font-display text-[26px] font-bold tracking-[-0.02em] text-[#141414]">
                    Log in to your workspace
                  </h2>
                  <p className="text-[13.5px] text-[#5A5A53] mt-1">
                    Pick a live pilot persona to explore every guarded flow in this preview.
                  </p>
                </div>

                <div className="space-y-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => quickLogin('student')}
                    className="w-full flex items-center justify-between p-4 rounded-[4px] border border-[#E6E6DF] hover:border-[#141414] bg-[#FAFAF7] text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-[4px] bg-[#FFD52B] flex items-center justify-center text-[#141414]">
                        <Users className="w-5 h-5" />
                      </span>
                      <div>
                        <p className="font-display font-bold text-[15px] text-[#141414]">
                          {student.name} (Student)
                        </p>
                        <p className="text-[12.5px] text-[#5A5A53]">
                          {student.university} · {student.academicLevel}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#141414]" />
                  </button>

                  <button
                    type="button"
                    onClick={() => quickLogin('mentor')}
                    className="w-full flex items-center justify-between p-4 rounded-[4px] border border-[#E6E6DF] hover:border-[#141414] bg-[#FAFAF7] text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-[4px] bg-[#141414] flex items-center justify-center text-[#FFD52B]">
                        <UserCheck className="w-5 h-5" />
                      </span>
                      <div>
                        <p className="font-display font-bold text-[15px] text-[#141414]">
                          Amara Eze (Verified Mentor)
                        </p>
                        <p className="text-[12.5px] text-[#5A5A53]">
                          Arup · Incoming requests & capacity controls
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#141414]" />
                  </button>

                  <button
                    type="button"
                    onClick={() => quickLogin('admin')}
                    className="w-full flex items-center justify-between p-4 rounded-[4px] border border-[#E6E6DF] hover:border-[#141414] bg-[#FAFAF7] text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-[4px] bg-[#EDF3EB] flex items-center justify-center text-[#54744E]">
                        <ShieldCheck className="w-5 h-5" />
                      </span>
                      <div>
                        <p className="font-display font-bold text-[15px] text-[#141414]">
                          Admin Verification & Safety Console
                        </p>
                        <p className="text-[12.5px] text-[#5A5A53]">
                          Approve pending mentors & review chat reports
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#141414]" />
                  </button>
                </div>

                <div className="pt-2 flex items-center gap-2 text-[12px] text-[#54744E]">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>No passwords required in this interactive pilot preview.</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
