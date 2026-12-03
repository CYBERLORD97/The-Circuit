import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Compass,
  GraduationCap,
  Search,
  Shield,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useCircuit } from '../context/CircuitContext';
import { MentorCard } from '../components/MentorCard';
import { MepField } from '../types/circuit';

export const LandingPage: React.FC = () => {
  const {
    mentors,
    setRoute,
    setSearchQuery,
    setSelectedFieldFilter,
    setPersona,
    setAuthModalMode,
    openMentorProfile,
  } = useCircuit();

  const [heroQuery, setHeroQuery] = useState('');
  const [heroField, setHeroField] = useState<'All' | MepField>('All');

  const approvedMentors = mentors.filter((m) => m.status === 'approved');
  const previewMentors = approvedMentors.slice(0, 3);
  const amara = approvedMentors.find((m) => m.id === 'men-02') || approvedMentors[0];
  const chika = approvedMentors.find((m) => m.id === 'men-01') || approvedMentors[1];

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(heroQuery);
    setSelectedFieldFilter(heroField);
    setRoute('mentors');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#FAFAF7]">
      {/* 1. HERO SECTION */}
      <section className="bg-[#141414] hero-dots text-white pt-10 pb-14 lg:pt-14 lg:pb-16 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy & Search */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FFD52B] text-[#141414]">
                  <Sparkles className="w-4 h-4" />
                </span>
                <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#F0EFE9]">
                  MEET YOUR NEXT MEP MENTOR
                </span>
              </div>

              <h1 className="font-display text-[44px] sm:text-[56px] lg:text-[62px] font-bold leading-[1.03] tracking-[-0.03em] text-white">
                Good advice
                <br />
                changes
                <br />
                <span className="inline-block bg-[#FFD52B] text-[#141414] px-2.5 py-0.5 mt-1">
                  everything.
                </span>
              </h1>

              <p className="text-[16px] sm:text-[17px] leading-[1.6] text-[#B8B8AF] max-w-[490px]">
                Find experienced engineers who can help you choose a path, build practical
                skills, and feel ready for what&apos;s next.
              </p>

              {/* Search Bar */}
              <form
                onSubmit={handleHeroSearch}
                className="bg-white rounded-[4px] p-1.5 flex items-center gap-1 shadow-xl max-w-[560px]"
              >
                <div className="flex items-center gap-2.5 flex-1 pl-3">
                  <Search className="w-4 h-4 text-[#888880] shrink-0" />
                  <input
                    type="text"
                    value={heroQuery}
                    onChange={(e) => setHeroQuery(e.target.value)}
                    placeholder="What do you want help with?"
                    className="w-full py-2.5 text-[14px] text-[#141414] placeholder:text-[#888880] focus:outline-none bg-transparent"
                  />
                </div>

                <div className="hidden sm:flex items-center border-l border-[#E6E6DF] pl-3 pr-1 relative">
                  <select
                    value={heroField}
                    onChange={(e) => setHeroField(e.target.value as 'All' | MepField)}
                    aria-label="Filter discipline"
                    className="appearance-none bg-transparent text-[13px] font-semibold text-[#141414] pr-5 py-2 focus:outline-none cursor-pointer"
                  >
                    <option value="All">All fields</option>
                    <option value="Mechanical">Mechanical</option>
                    <option value="Electrical">Electrical</option>
                    <option value="Plumbing">Plumbing</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-[#5A5A53] pointer-events-none -ml-4" />
                </div>

                <button
                  type="submit"
                  aria-label="Search mentors"
                  className="bg-[#FFD52B] hover:bg-[#F0C419] text-[#141414] w-11 h-11 rounded-[4px] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <p className="flex items-center gap-2 text-[12.5px] text-[#A2A29A] pt-1">
                <Shield className="w-4 h-4 text-[#FFD52B] shrink-0" />
                <span>Free to join</span>
                <span className="text-[#5A5A53]">|</span>
                <span>For university students aged 18+</span>
              </p>
            </div>

            {/* Right Geometric Portrait Collage */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-end pt-4 lg:pt-0">
              <div className="relative w-full max-w-[500px] h-[390px] sm:h-[430px]">
                {/* Yellow Circle Backdrop */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[340px] sm:h-[340px] rounded-full bg-[#FFD52B]" />

                {/* Amara Card (Left-Back) */}
                {amara && (
                  <button
                    type="button"
                    onClick={() => openMentorProfile(amara.id)}
                    className="absolute left-2 sm:left-6 top-6 w-[210px] sm:w-[235px] h-[290px] sm:h-[310px] rounded-[4px] border-[4px] border-white overflow-hidden shadow-2xl -rotate-3 hover:rotate-0 transition-transform duration-300 cursor-pointer text-left"
                  >
                    <img
                      src={amara.photoUrl}
                      alt={amara.name}
                      style={{ objectPosition: amara.photoFocus || '50% 18%' }}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-3.5 pt-10">
                      <span className="inline-flex items-center gap-1 text-[9.5px] font-bold tracking-[0.08em] uppercase text-[#FFD52B]">
                        <ShieldCheck className="w-3 h-3" />
                        VERIFIED MENTOR
                      </span>
                      <p className="font-display text-[17px] font-bold text-white leading-tight mt-0.5">
                        {amara.name}
                      </p>
                      <p className="text-[11px] text-[#E0E0D8]">
                        Electrical Design · {amara.employer}
                      </p>
                    </div>
                  </button>
                )}

                {/* Chika Card (Right-Front) */}
                {chika && (
                  <button
                    type="button"
                    onClick={() => openMentorProfile(chika.id)}
                    className="absolute right-2 sm:right-6 top-16 w-[205px] sm:w-[225px] h-[270px] sm:h-[290px] rounded-[4px] border-[4px] border-white overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-300 cursor-pointer text-left"
                  >
                    <img
                      src={chika.photoUrl}
                      alt={chika.name}
                      style={{ objectPosition: chika.photoFocus || '50% 18%' }}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-3.5 pt-10">
                      <p className="font-display text-[16px] font-bold text-white leading-tight">
                        {chika.name}
                      </p>
                      <p className="text-[11px] text-[#E0E0D8]">
                        {chika.field} · {chika.yearsExperience} years
                      </p>
                    </div>
                  </button>
                )}

                {/* Floating Yellow Tag */}
                <div className="absolute right-3 sm:right-8 top-0 bg-[#FFD52B] text-[#141414] px-3.5 py-2.5 rounded-[4px] shadow-xl rotate-2 flex items-center gap-2 border border-[#141414]/15">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <div className="text-[11px] font-bold leading-tight">
                    Good people.
                    <br />
                    Real perspective.
                  </div>
                </div>

                {/* Floating White Circle Badge */}
                <button
                  type="button"
                  onClick={() => setRoute('mentors')}
                  className="absolute left-0 sm:left-2 bottom-10 w-[86px] h-[86px] rounded-full bg-white text-[#141414] shadow-xl flex flex-col items-center justify-center text-center p-2 border-2 border-[#141414] hover:scale-105 transition-transform cursor-pointer"
                >
                  <span className="text-[8.5px] font-extrabold tracking-[0.08em] uppercase leading-tight">
                    BUILT FOR YOUR NEXT CHAPTER
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#715900] mt-1" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-center lg:justify-end">
            <span className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#FFD52B]">
              01 <span className="text-[#6E6E66] ml-1">THE NEXT GEN / MEP</span>
            </span>
          </div>
        </div>
      </section>

      {/* 2. SIGNAL YELLOW DISCIPLINE STRIP */}
      <section className="bg-[#FFD52B] text-[#141414] py-6 border-b border-[#E5BE22]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2.5">
          <p className="text-[10.5px] font-bold tracking-[0.18em] uppercase text-[#5E4A00]">
            MEET PROFESSIONALS IN
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] font-extrabold tracking-[0.1em] uppercase">
            {(['Mechanical', 'Electrical', 'Plumbing'] as MepField[]).map((d, i) => (
              <React.Fragment key={d}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFieldFilter(d);
                    setRoute('mentors');
                  }}
                  className="hover:underline cursor-pointer"
                >
                  {d}
                </button>
                {i < 2 && <span className="text-[#715900]">×</span>}
              </React.Fragment>
            ))}
            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium normal-case tracking-normal text-[#3E3511] pl-2">
              <ShieldCheck className="w-4 h-4" />
              Mentor profiles are reviewed
            </span>
          </div>
        </div>
      </section>

      {/* 3. MENTORSHIP THAT MOVES YOU FORWARD (01 / 02 / 03 Stacked Cards) */}
      <section className="py-14 lg:py-16 max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#715900]">
          MENTORSHIP THAT MOVES YOU FORWARD
        </p>
        <h2 className="font-display text-[32px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.03em] text-[#141414] mt-2">
          Make your next move
          <br />
          with <span className="yellow-underline">someone in your corner.</span>
        </h2>
        <p className="text-[15.5px] text-[#5A5A53] mt-3 max-w-[540px]">
          Real engineers. Real experience. A direct line from where you are to where you want to
          go.
        </p>

        <div className="mt-8 space-y-5">
          {/* Card 01 */}
          <div className="relative bg-[#141414] text-white rounded-[4px] p-7 sm:p-9 overflow-hidden flex flex-col justify-between min-h-[190px]">
            <div className="flex items-start justify-between gap-4">
              <span className="text-[12px] font-bold text-[#FFD52B]">01</span>
              <span className="w-10 h-10 rounded-full border border-[#FFD52B]/40 flex items-center justify-center text-[#FFD52B]">
                <Compass className="w-5 h-5" />
              </span>
            </div>
            <div className="flex items-end justify-between gap-4 mt-4">
              <div>
                <h3 className="font-display text-[24px] font-bold">Find your direction</h3>
                <p className="text-[14px] text-[#B8B8AF] mt-1.5 max-w-[480px]">
                  Mechanical, electrical, or plumbing? Get honest context before choosing your path.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRoute('mentors')}
                aria-label="Explore mentors"
                className="w-10 h-10 rounded-full bg-[#FFD52B] text-[#141414] flex items-center justify-center shrink-0 hover:scale-105 transition-transform cursor-pointer"
              >
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Card 02 */}
          <div className="relative bg-[#FFD52B] text-[#141414] rounded-[4px] p-7 sm:p-9 overflow-hidden flex flex-col justify-between min-h-[190px]">
            <div className="flex items-start justify-between gap-4">
              <span className="text-[12px] font-bold text-[#141414]">02</span>
              <GraduationCap className="w-6 h-6 text-[#141414]" />
            </div>
            <div className="flex items-end justify-between gap-4 mt-4">
              <div>
                <h3 className="font-display text-[24px] font-bold">Build skills that matter</h3>
                <p className="text-[14px] text-[#3E3511] mt-1.5 max-w-[480px]">
                  Ask what to learn, what tools to know, and what employers look for in the real
                  world.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRoute('mentors')}
                aria-label="Explore mentors"
                className="w-10 h-10 rounded-full bg-[#141414] text-[#FFD52B] flex items-center justify-center shrink-0 hover:scale-105 transition-transform cursor-pointer"
              >
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Card 03 */}
          <div className="relative bg-[#FAFAF7] text-[#141414] rounded-[4px] border border-[#E6E6DF] shadow-[6px_6px_0_#141414] p-7 sm:p-9 flex flex-col justify-between min-h-[190px]">
            <div className="flex items-start justify-between gap-4">
              <span className="text-[12px] font-bold text-[#141414]">03</span>
              <Shield className="w-6 h-6 text-[#72726A]" />
            </div>
            <div className="flex items-end justify-between gap-4 mt-4">
              <div>
                <h3 className="font-display text-[24px] font-bold">Get the real picture</h3>
                <p className="text-[14px] text-[#5A5A53] mt-1.5 max-w-[480px]">
                  Learn what project teams, site work, and your first years in MEP are really like.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRoute('mentors')}
                aria-label="Explore mentors"
                className="w-10 h-10 rounded-full bg-white border border-[#E6E6DF] text-[#141414] flex items-center justify-center shrink-0 hover:border-[#141414] transition-colors cursor-pointer"
              >
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MEET YOUR MENTORS (Dark #141414 Section) */}
      <section className="bg-[#141414] text-white py-14 lg:py-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div>
              <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#C9C9C0]">
                A FEW PEOPLE TO START WITH
              </p>
              <h2 className="font-display text-[34px] sm:text-[42px] font-bold tracking-[-0.03em] mt-2">
                Meet your <span className="yellow-underline">mentors.</span>
              </h2>
              <p className="text-[15px] text-[#A9A9A0] mt-2">
                Practising MEP professionals, ready to share what they&apos;ve learned.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setRoute('mentors')}
              className="self-start sm:self-auto inline-flex items-center gap-2 bg-[#FFD52B] hover:bg-[#F0C419] text-[#141414] font-bold text-[13.5px] px-5 py-3 rounded-[4px] transition-colors cursor-pointer"
            >
              Explore all mentors
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {previewMentors.map((mentor) => (
              <MentorCard key={mentor.id} mentor={mentor} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. FOR EXPERIENCED MEP PROFESSIONALS (Signal Yellow Section) */}
      <section className="bg-[#FFD52B] text-[#141414] py-14 lg:py-16 overflow-hidden">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
          <div className="max-w-[540px] space-y-4">
            <p className="text-[11px] font-extrabold tracking-[0.16em] uppercase text-[#5E4A00]">
              FOR EXPERIENCED MEP PROFESSIONALS
            </p>
            <h2 className="font-display text-[34px] sm:text-[42px] font-bold leading-[1.08] tracking-[-0.03em]">
              You&apos;ve learned a lot.
              <br />
              Pass it <span className="underline decoration-[#141414] decoration-[4px] underline-offset-4">forward.</span>
            </h2>
            <p className="text-[15.5px] text-[#3E3511]">
              One conversation can make a student&apos;s path feel possible.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setPersona('mentor');
                  setRoute('mentor-portal');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 bg-[#141414] hover:bg-[#2A2A2A] text-white font-bold text-[14px] px-6 py-3.5 rounded-[4px] shadow-[4px_4px_0_#FFFFFF] transition-colors cursor-pointer"
              >
                Become a mentor
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Subtle Starburst Graphic */}
          <div className="hidden md:flex items-center justify-center pr-8 opacity-20 select-none">
            <svg width="160" height="160" viewBox="0 0 160 160" fill="none">
              <path
                d="M80 8V152M8 80H152M29 29L131 131M131 29L29 131"
                stroke="#141414"
                strokeWidth="10"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* 6. SIMPLE BY DESIGN (01 / 02 / 03 Rows) */}
      <section id="how-it-works" className="py-14 lg:py-16 max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#72726A]">
          SIMPLE BY DESIGN
        </p>
        <h2 className="font-display text-[32px] sm:text-[40px] font-bold leading-[1.1] tracking-[-0.03em] text-[#141414] mt-2">
          Start with a question.
          <br />
          <span className="yellow-underline">Leave with a next step.</span>
        </h2>

        <div className="mt-5">
          <button
            type="button"
            onClick={() => setAuthModalMode('signup')}
            className="inline-flex items-center gap-2 bg-[#141414] hover:bg-[#2A2A2A] text-white font-bold text-[13.5px] px-5 py-3 rounded-[4px] transition-colors cursor-pointer"
          >
            Get started
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-8 border-t-2 border-[#141414] divide-y divide-[#E6E6DF]">
          {[
            {
              num: '01',
              title: 'Find someone who gets your field',
              body: 'Browse verified mentors across mechanical, electrical, and plumbing.',
            },
            {
              num: '02',
              title: 'Tell them what’s on your mind',
              body: 'Send a short note. There are no awkward forms or big commitments.',
            },
            {
              num: '03',
              title: 'Start a real conversation',
              body: 'Once they accept, your private chat is ready. Your next move is yours.',
            },
          ].map((step) => (
            <div key={step.num} className="py-6 space-y-2.5">
              <span className="inline-flex items-center justify-center w-9 h-9 bg-[#FFD52B] text-[#141414] font-display text-[13px] font-bold rounded-[3px]">
                {step.num}
              </span>
              <h3 className="font-display text-[20px] font-bold text-[#141414]">
                {step.title}
              </h3>
              <p className="text-[14px] text-[#5A5A53]">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. READY TO FIND YOUR PERSON IN THE INDUSTRY? */}
      <section className="bg-[#141414] text-white py-16 lg:py-20 text-center relative overflow-hidden">
        {/* Subtle circular arc & top-right starburst matching image-10.png */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="w-[420px] h-[420px] rounded-full border-[28px] border-white/[0.03]" />
        </div>
        <div className="pointer-events-none absolute right-6 top-6 text-[#FFD52B]/80">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path
              d="M16 2V30M2 16H30M6 6L26 26M26 6L6 26"
              stroke="currentColor"
              strokeWidth="2.5"
            />
          </svg>
        </div>
        <div className="max-w-[700px] mx-auto px-4 relative z-10 space-y-4">
          <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#FFD52B]">
            YOUR NEXT CHAPTER IS A CONVERSATION AWAY
          </p>
          <h2 className="font-display text-[36px] sm:text-[46px] font-bold leading-[1.08] tracking-[-0.03em]">
            Ready to find your
            <br />
            person in the industry?
          </h2>
          <p className="text-[15px] text-[#A9A9A0]">
            Start with one question. See where it takes you.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setRoute('mentors');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 bg-[#FFD52B] hover:bg-[#F0C419] text-[#141414] font-bold text-[14px] px-6 py-3.5 rounded-[4px] transition-colors cursor-pointer"
            >
              Find a mentor
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
