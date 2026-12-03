import React, { useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Compass,
  FileText,
  Home,
  Menu,
  MessageSquare,
  ShieldCheck,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { useCircuit } from '../context/CircuitContext';
import { AppRoute } from '../types/circuit';
import { BrandLogo } from './BrandLogo';

export const Navbar: React.FC = () => {
  const {
    route,
    setRoute,
    persona,
    setPersona,
    student,
    mentors,
    activeMentorId,
    requests,
    reports,
    setAuthModalMode,
    resetDemoState,
  } = useCircuit();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);

  const activeMentor = mentors.find((m) => m.id === activeMentorId) || mentors[0];
  const pendingMentorsCount = mentors.filter((m) => m.status === 'pending').length;
  const openReportsCount = reports.filter((r) => r.status === 'Open').length;

  const studentUnreadChats = requests.filter(
    (r) => r.studentId === student.id && r.status === 'Accepted'
  ).length;

  const mentorIncomingPending = requests.filter(
    (r) => r.mentorId === activeMentor.id && r.status === 'Pending'
  ).length;

  const go = (target: AppRoute) => {
    setRoute(target);
    setMobileMenuOpen(false);
    setRoleMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHowItWorks = () => {
    setRoute('discover');
    setMobileMenuOpen(false);
    setTimeout(() => {
      document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const navLinkCls = (active: boolean) =>
    `text-[13.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
      active
        ? 'text-[#141414] font-semibold underline decoration-[#FFD52B] decoration-2 underline-offset-[6px]'
        : 'text-[#5A5A53] hover:text-[#141414]'
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 w-full">
        {/* Announcement strip matching Figma screens */}
        <div className="bg-[#141414] text-[#D8D8D0] border-b border-[#252525]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-[11px] font-semibold tracking-[0.14em] uppercase">
            <span className="truncate">MEP MENTORSHIP, MADE FOR NIGERIA</span>
            <div className="hidden sm:flex items-center gap-4 text-[10.5px] tracking-[0.09em]">
              <button
                type="button"
                onClick={() => go('admin')}
                className="text-[#FFD52B] hover:underline cursor-pointer flex items-center gap-1.5"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Admin Console
                {pendingMentorsCount + openReportsCount > 0 && (
                  <span className="bg-[#FFD52B] text-[#141414] px-1.5 py-0.2 rounded-[2px] font-bold text-[10px]">
                    {pendingMentorsCount + openReportsCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Main White Navbar */}
        <div className="bg-white border-b border-[#E6E6DF]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-[68px] md:h-[74px] flex items-center justify-between gap-4">
            <BrandLogo onClick={() => go('discover')} />

            {/* Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
              <button
                type="button"
                onClick={() => go('mentors')}
                className={navLinkCls(route === 'mentors' || route === 'profile')}
              >
                Explore mentors
              </button>
              <button type="button" onClick={goHowItWorks} className={navLinkCls(false)}>
                How it works
              </button>
              <button
                type="button"
                onClick={() => {
                  setPersona('mentor');
                  go('mentor-portal');
                }}
                className={navLinkCls(route === 'mentor-portal')}
              >
                For mentors
                {mentorIncomingPending > 0 && (
                  <span className="ml-1.5 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#F2F2EC] text-[#141414] text-[10px] font-bold">
                    {mentorIncomingPending}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPersona('student');
                  go('dashboard');
                }}
                className={navLinkCls(route === 'dashboard')}
              >
                My requests
              </button>
              <button
                type="button"
                onClick={() => go('chat')}
                className={`${navLinkCls(route === 'chat')} inline-flex items-center gap-1.5`}
              >
                Messages
                {studentUnreadChats > 0 && (
                  <span className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full bg-[#FFD52B] text-[#141414] text-[10px] font-extrabold leading-none">
                    {studentUnreadChats}
                  </span>
                )}
              </button>
            </nav>

            {/* Right CTA Cluster */}
            <div className="hidden md:flex items-center gap-3 relative">
              {/* Persona Switcher / Log in */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setRoleMenuOpen((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-semibold text-[#141414] hover:bg-[#F5F5F0] rounded-[4px] transition-colors cursor-pointer"
                >
                  <span className="w-2 h-2 rounded-full bg-[#52764E]" />
                  <span>
                    {persona === 'student'
                      ? `${student.name.split(' ')[0]} · Student`
                      : persona === 'mentor'
                      ? `${activeMentor.name.split(' ')[0]} · Mentor`
                      : 'Admin Reviewer'}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#72726A]" />
                </button>

                {roleMenuOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white border border-[#E6E6DF] rounded-[4px] shadow-lg p-2 z-50">
                    <p className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#72726A]">
                      Switch Preview Persona
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setPersona('student');
                        go('dashboard');
                      }}
                      className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-[4px] text-left text-[13px] cursor-pointer ${
                        persona === 'student' ? 'bg-[#FFF8D1] font-semibold' : 'hover:bg-[#FAFAF7]'
                      }`}
                    >
                      <Users className="w-4 h-4 text-[#715900]" />
                      <div>
                        <div className="text-[#141414]">{student.name}</div>
                        <div className="text-[11px] text-[#72726A]">
                          Student · {student.academicLevel} · {student.fieldOfInterest}
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setPersona('mentor');
                        go('mentor-portal');
                      }}
                      className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-[4px] text-left text-[13px] cursor-pointer mt-1 ${
                        persona === 'mentor' ? 'bg-[#FFF8D1] font-semibold' : 'hover:bg-[#FAFAF7]'
                      }`}
                    >
                      <UserCheck className="w-4 h-4 text-[#715900]" />
                      <div>
                        <div className="text-[#141414]">{activeMentor.name}</div>
                        <div className="text-[11px] text-[#72726A]">
                          Verified Mentor · {activeMentor.employer}
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setPersona('admin');
                        go('admin');
                      }}
                      className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-[4px] text-left text-[13px] cursor-pointer mt-1 ${
                        persona === 'admin' ? 'bg-[#FFF8D1] font-semibold' : 'hover:bg-[#FAFAF7]'
                      }`}
                    >
                      <ShieldCheck className="w-4 h-4 text-[#715900]" />
                      <div>
                        <div className="text-[#141414]">Admin Console</div>
                        <div className="text-[11px] text-[#72726A]">
                          {pendingMentorsCount} pending · {openReportsCount} reports
                        </div>
                      </div>
                    </button>

                    <div className="border-t border-[#E6E6DF] mt-2 pt-2 flex items-center justify-between px-2">
                      <button
                        type="button"
                        onClick={() => {
                          setRoleMenuOpen(false);
                          setAuthModalMode('login');
                        }}
                        className="text-[12px] font-semibold text-[#141414] hover:underline cursor-pointer"
                      >
                        Log in screen
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setRoleMenuOpen(false);
                          resetDemoState();
                        }}
                        className="text-[11px] font-medium text-[#72726A] hover:text-[#141414] cursor-pointer"
                      >
                        Reset demo
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setAuthModalMode('login')}
                className="text-[13.5px] font-semibold text-[#141414] hover:text-[#5A5A53] px-2.5 py-2 cursor-pointer"
              >
                Log in
              </button>

              <button
                type="button"
                onClick={() => setAuthModalMode('signup')}
                className="inline-flex items-center gap-1.5 bg-[#FFD52B] hover:bg-[#F0C419] text-[#141414] font-semibold text-[13.5px] px-4 py-2.5 rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
              >
                Join the community
                <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
              </button>
            </div>

            {/* Mobile Header Right */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => setAuthModalMode('signup')}
                className="bg-[#FFD52B] text-[#141414] text-[12px] font-bold px-3 py-1.5 rounded-[4px] cursor-pointer"
              >
                Join
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle navigation menu"
                className="p-2 text-[#141414] hover:bg-[#F5F5F0] rounded-[4px] cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-[#E6E6DF] px-4 py-4 space-y-2 shadow-md">
            <button
              type="button"
              onClick={() => go('discover')}
              className="block w-full text-left px-3 py-2 text-[14px] font-semibold text-[#141414] rounded-[4px] hover:bg-[#FAFAF7]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => go('mentors')}
              className="block w-full text-left px-3 py-2 text-[14px] font-semibold text-[#141414] rounded-[4px] hover:bg-[#FAFAF7]"
            >
              Explore mentors
            </button>
            <button
              type="button"
              onClick={goHowItWorks}
              className="block w-full text-left px-3 py-2 text-[14px] font-semibold text-[#141414] rounded-[4px] hover:bg-[#FAFAF7]"
            >
              How it works
            </button>
            <button
              type="button"
              onClick={() => {
                setPersona('mentor');
                go('mentor-portal');
              }}
              className="block w-full text-left px-3 py-2 text-[14px] font-semibold text-[#141414] rounded-[4px] hover:bg-[#FAFAF7]"
            >
              For mentors (Mentor Hub)
            </button>
            <button
              type="button"
              onClick={() => {
                setPersona('student');
                go('dashboard');
              }}
              className="block w-full text-left px-3 py-2 text-[14px] font-semibold text-[#141414] rounded-[4px] hover:bg-[#FAFAF7]"
            >
              My requests
            </button>
            <button
              type="button"
              onClick={() => go('chat')}
              className="block w-full text-left px-3 py-2 text-[14px] font-semibold text-[#141414] rounded-[4px] hover:bg-[#FAFAF7]"
            >
              Messages
            </button>
            <button
              type="button"
              onClick={() => {
                setPersona('admin');
                go('admin');
              }}
              className="block w-full text-left px-3 py-2 text-[14px] font-semibold text-[#715900] bg-[#FFF8D1] rounded-[4px]"
            >
              Admin Console ({pendingMentorsCount} pending)
            </button>
            <div className="pt-2 border-t border-[#E6E6DF] flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAuthModalMode('login');
                }}
                className="flex-1 py-2.5 text-[13px] font-semibold border border-[#E6E6DF] rounded-[4px] text-[#141414]"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAuthModalMode('signup');
                }}
                className="flex-1 py-2.5 text-[13px] font-bold bg-[#FFD52B] rounded-[4px] text-[#141414]"
              >
                Create account
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Fixed Mobile Bottom Navigation Bar (Clean, never crushed) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#E6E6DF] px-2 py-1.5 grid grid-cols-4 gap-1"
      >
        <button
          type="button"
          onClick={() => go('discover')}
          className={`flex flex-col items-center justify-center py-1 rounded-[4px] text-[11px] ${
            route === 'discover' ? 'text-[#141414] font-bold bg-[#FFF8D1]' : 'text-[#72726A]'
          }`}
        >
          <Home className="w-4 h-4 mb-0.5" />
          Home
        </button>
        <button
          type="button"
          onClick={() => go('mentors')}
          className={`flex flex-col items-center justify-center py-1 rounded-[4px] text-[11px] ${
            route === 'mentors' || route === 'profile'
              ? 'text-[#141414] font-bold bg-[#FFF8D1]'
              : 'text-[#72726A]'
          }`}
        >
          <Compass className="w-4 h-4 mb-0.5" />
          Explore
        </button>
        <button
          type="button"
          onClick={() => {
            setPersona('student');
            go('dashboard');
          }}
          className={`flex flex-col items-center justify-center py-1 rounded-[4px] text-[11px] ${
            route === 'dashboard' ? 'text-[#141414] font-bold bg-[#FFF8D1]' : 'text-[#72726A]'
          }`}
        >
          <FileText className="w-4 h-4 mb-0.5" />
          Requests
        </button>
        <button
          type="button"
          onClick={() => go('chat')}
          className={`relative flex flex-col items-center justify-center py-1 rounded-[4px] text-[11px] ${
            route === 'chat' ? 'text-[#141414] font-bold bg-[#FFF8D1]' : 'text-[#72726A]'
          }`}
        >
          <MessageSquare className="w-4 h-4 mb-0.5" />
          Messages
          {studentUnreadChats > 0 && (
            <span className="absolute top-1 right-4 w-2 h-2 rounded-full bg-[#FFD52B] ring-2 ring-white" />
          )}
        </button>
      </nav>
    </>
  );
};
