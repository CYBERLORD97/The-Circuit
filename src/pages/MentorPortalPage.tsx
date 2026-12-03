import React, { useState } from 'react';
import { ArrowRight, Check, Clock, ShieldCheck, Users } from 'lucide-react';
import { useCircuit } from '../context/CircuitContext';
import { MepField } from '../types/circuit';

export const MentorPortalPage: React.FC = () => {
  const {
    mentors,
    activeMentorId,
    setActiveMentorId,
    requests,
    respondToRequest,
    submitNewMentorApplication,
    updateActiveMentorLimit,
    setRoute,
    setActiveChatRequestId,
  } = useCircuit();

  const [tab, setTab] = useState<'apply' | 'inbox'>('inbox');

  // Application form state
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [employer, setEmployer] = useState('');
  const [city, setCity] = useState('Lagos');
  const [field, setField] = useState<MepField>('Mechanical');
  const [yearsExperience, setYearsExperience] = useState(6);
  const [registrationId, setRegistrationId] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [maxStudents, setMaxStudents] = useState(2);
  const [bio, setBio] = useState('');

  const activeMentor = mentors.find((m) => m.id === activeMentorId) || mentors[0];
  const mentorRequests = requests.filter((r) => r.mentorId === activeMentor.id);
  const tunde = mentors.find((m) => m.id === 'men-03') || mentors[2] || mentors[0];

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !role.trim() || !employer.trim() || !bio.trim()) return;
    submitNewMentorApplication({
      name: name.trim(),
      role: role.trim(),
      employer: employer.trim(),
      city: city.trim() || 'Lagos',
      field,
      yearsExperience,
      bio: bio.trim(),
      maxStudents,
      linkedinUrl: linkedinUrl.trim() || 'https://linkedin.com/in/mep-mentor',
      registrationId: registrationId.trim() || 'COREN Pending Check',
    });
    setName('');
    setRole('');
    setEmployer('');
    setRegistrationId('');
    setLinkedinUrl('');
    setBio('');
    setTab('inbox');
  };

  const scrollToWorkspace = (nextTab: 'apply' | 'inbox') => {
    setTab(nextTab);
    setTimeout(() => {
      document.getElementById('mentor-workspace')?.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  return (
    <div className="bg-[#FAFAF7] pb-16">
      {/* SIGNAL YELLOW HERO — Exact recreation of desktop-mentor.svg (with white-rect defect fixed & Tunde portrait restored!) */}
      <section className="bg-[#FFD52B] text-[#141414] pt-8 pb-14 lg:pb-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[13px] text-[#5E4A00]">
            <button
              type="button"
              onClick={() => setRoute('discover')}
              className="hover:text-[#141414] cursor-pointer"
            >
              Home
            </button>
            <span className="mx-2">›</span>
            <span className="font-semibold text-[#141414]">For mentors</span>
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mt-8">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-[11px] font-extrabold tracking-[0.16em] uppercase text-[#5E4A00]">
                PASS ON WHAT YOU’VE LEARNED
              </p>

              <h1 className="font-display text-[40px] sm:text-[52px] font-bold leading-[1.05] tracking-[-0.03em] text-[#141414]">
                Someone’s next step could start with you.
              </h1>

              <p className="text-[16px] sm:text-[17px] leading-[1.6] text-[#3E3511] max-w-[560px]">
                You don’t need all the answers. Just a little time, a real story, and a
                willingness to help.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToWorkspace('apply')}
                  className="inline-flex items-center gap-2 bg-[#141414] hover:bg-[#2A2A2A] text-white font-bold text-[14.5px] px-6 py-3.5 rounded-[4px] transition-colors cursor-pointer"
                >
                  Become a mentor
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToWorkspace('inbox')}
                  className="inline-flex items-center gap-2 bg-white/80 hover:bg-white text-[#141414] font-bold text-[14px] px-5 py-3.5 rounded-[4px] border border-[#141414]/20 transition-colors cursor-pointer"
                >
                  Open mentor inbox
                </button>
              </div>
            </div>

            {/* Right Portrait + Dark Floating Quote Box */}
            <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[400px]">
                <div className="rounded-[4px] overflow-hidden border-2 border-[#141414] bg-white shadow-xl">
                  <div className="h-[290px] w-full overflow-hidden">
                    <img
                      src={tunde.photoUrl}
                      alt={tunde.name}
                      style={{ objectPosition: tunde.photoFocus || '50% 18%' }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="bg-white px-4 py-3 flex items-center justify-between">
                    <div>
                      <p className="font-display text-[14px] font-bold text-[#141414]">
                        {tunde.name}
                      </p>
                      <p className="text-[12px] text-[#5A5A53]">
                        {tunde.role} · {tunde.employer}
                      </p>
                    </div>
                    <span className="bg-[#FFD52B] text-[#141414] text-[10px] font-bold px-2 py-0.5 rounded-[2px] uppercase">
                      Mentor
                    </span>
                  </div>
                </div>

                {/* Floating Dark Statement Box matching desktop-mentor.svg */}
                <div className="hidden sm:block absolute -left-8 bottom-12 bg-[#141414] text-white p-4 rounded-[4px] shadow-2xl border border-white/10 max-w-[230px]">
                  <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#FFD52B]">
                    ONE CONVERSATION
                  </p>
                  <p className="font-display text-[15px] font-bold leading-snug mt-1">
                    can open a whole door.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY MENTOR WITH US — 01 / 02 / 03 */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#715900]">
          WHY MENTOR WITH US
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-5">
          {[
            {
              num: '01',
              title: 'Give back, on your terms.',
              body: 'Cap your monthly student count (1–5) so mentoring stays sustainable alongside site and design deadlines.',
            },
            {
              num: '02',
              title: 'Keep it simple.',
              body: 'Review short student intro notes in one place. Chat unlocks only for the students you accept.',
            },
            {
              num: '03',
              title: 'Make your experience count.',
              body: 'Share real insight into HVAC, LV power, water systems, and career paths across Nigerian MEP firms.',
            },
          ].map((card) => (
            <div
              key={card.num}
              className="bg-white border border-[#E6E6DF] rounded-[4px] p-6"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 bg-[#FFD52B] text-[#141414] font-display text-[14px] font-bold rounded-[3px]">
                {card.num}
              </span>
              <h2 className="font-display text-[19px] font-bold text-[#141414] mt-4">
                {card.title}
              </h2>
              <p className="text-[14px] text-[#5A5A53] leading-[1.6] mt-2">{card.body}</p>
            </div>
          ))}
        </div>

        {/* Dark Preview Banner matching desktop-mentor.svg */}
        <div className="mt-8 bg-[#141414] text-white rounded-[4px] p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#FFD52B]">
              YOUR MENTOR HUB
            </p>
            <h3 className="font-display text-[22px] font-bold mt-1">
              A little help can go a long way.
            </h3>
          </div>
          <button
            type="button"
            onClick={() => scrollToWorkspace('apply')}
            className="inline-flex items-center gap-1.5 bg-[#FFD52B] hover:bg-[#F0C419] text-[#141414] font-bold text-[13.5px] px-5 py-3 rounded-[4px] whitespace-nowrap cursor-pointer"
          >
            Start your application
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* INTERACTIVE MENTOR WORKSPACE (Application + Request Inbox + Capacity Control) */}
      <section
        id="mentor-workspace"
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6E6DF] pb-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTab('inbox')}
              className={`px-4 py-2.5 rounded-[4px] text-[13.5px] font-bold transition-colors cursor-pointer ${
                tab === 'inbox'
                  ? 'bg-[#141414] text-white'
                  : 'bg-white border border-[#E6E6DF] text-[#45453E]'
              }`}
            >
              Mentor Request Inbox ({mentorRequests.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('apply')}
              className={`px-4 py-2.5 rounded-[4px] text-[13.5px] font-bold transition-colors cursor-pointer ${
                tab === 'apply'
                  ? 'bg-[#141414] text-white'
                  : 'bg-white border border-[#E6E6DF] text-[#45453E]'
              }`}
            >
              Apply as a New Mentor
            </button>
          </div>

          {tab === 'inbox' && (
            <div className="flex items-center gap-2 text-[13px]">
              <span className="text-[#72726A] font-medium">Previewing mentor:</span>
              <select
                value={activeMentor.id}
                onChange={(e) => setActiveMentorId(e.target.value)}
                className="bg-white border border-[#E6E6DF] rounded-[4px] px-3 py-1.5 font-semibold text-[#141414]"
              >
                {mentors.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.status})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {tab === 'inbox' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Mentor Status & Capacity Panel */}
            <div className="lg:col-span-4 bg-white border border-[#E6E6DF] rounded-[4px] p-6 space-y-5 h-fit">
              <div className="flex items-center gap-3.5">
                <img
                  src={activeMentor.photoUrl}
                  alt={activeMentor.name}
                  style={{ objectPosition: activeMentor.photoFocus || '50% 20%' }}
                  className="w-14 h-14 rounded-[4px] object-cover shrink-0"
                />
                <div>
                  <p className="font-display text-[17px] font-bold text-[#141414]">
                    {activeMentor.name}
                  </p>
                  <p className="text-[12.5px] text-[#5A5A53]">
                    {activeMentor.role} · {activeMentor.employer}
                  </p>
                </div>
              </div>

              {activeMentor.status === 'pending' ? (
                <div className="bg-[#FFF4BD] border border-[#E6D68A] rounded-[4px] p-3.5 text-[12.5px] text-[#725900] space-y-1">
                  <p className="font-bold flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    Pending Admin verification
                  </p>
                  <p>
                    Hidden from students until an Admin verifies your credentials in the Admin
                    Console.
                  </p>
                </div>
              ) : activeMentor.status === 'rejected' ? (
                <div className="bg-[#F6ECE9] rounded-[4px] p-3.5 text-[12.5px] text-[#9B675C] font-semibold">
                  Application declined by Admin review.
                </div>
              ) : (
                <div className="bg-[#EDF3EB] rounded-[4px] p-3.5 text-[12.5px] text-[#54744E] font-semibold flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  Verified & live in Explore mentors
                </div>
              )}

              <div className="border-t border-[#ECECE5] pt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#72726A]">
                    MONTHLY CAPACITY
                  </span>
                  <span className="font-display text-[16px] font-bold text-[#141414]">
                    {activeMentor.activeStudents} / {activeMentor.maxStudents} active
                  </span>
                </div>

                <label className="block text-[12.5px] text-[#5A5A53]">
                  Max active mentees this month:
                  <select
                    value={activeMentor.maxStudents}
                    onChange={(e) =>
                      updateActiveMentorLimit(activeMentor.id, Number(e.target.value))
                    }
                    className="mt-1.5 w-full h-10 px-3 bg-[#FAFAF7] border border-[#E6E6DF] rounded-[4px] text-[13.5px] font-semibold text-[#141414]"
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>
                        {n} student{n > 1 ? 's' : ''} max
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            {/* Incoming Student Requests */}
            <div className="lg:col-span-8 space-y-4">
              {mentorRequests.length === 0 ? (
                <div className="bg-white border border-[#E6E6DF] rounded-[4px] p-10 text-center">
                  <Users className="w-7 h-7 text-[#72726A] mx-auto mb-2" />
                  <p className="font-display text-[18px] font-bold text-[#141414]">
                    No student requests yet for {activeMentor.name}
                  </p>
                  <p className="text-[13.5px] text-[#5A5A53] mt-1">
                    Switch to Amara Eze or send a test request as a student to see requests arrive
                    here.
                  </p>
                </div>
              ) : (
                mentorRequests.map((req) => (
                  <div
                    key={req.id}
                    className="bg-white border border-[#E6E6DF] rounded-[4px] p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="font-display text-[16px] font-bold text-[#141414]">
                          {req.studentName}
                        </p>
                        <p className="text-[12.5px] text-[#5A5A53]">
                          {req.studentUniversity} · {req.studentLevel} · {req.studentField}
                        </p>
                      </div>

                      <span
                        className={`text-[10.5px] font-bold tracking-[0.08em] uppercase px-2.5 py-1 rounded-[3px] ${
                          req.status === 'Accepted'
                            ? 'bg-[#EDF3EB] text-[#54744E]'
                            : req.status === 'Declined'
                            ? 'bg-[#F6ECE9] text-[#9B675C]'
                            : 'bg-[#FFF4BD] text-[#725900]'
                        }`}
                      >
                        {req.status}
                      </span>
                    </div>

                    <p className="bg-[#FAFAF7] border border-[#F0F0EA] rounded-[4px] p-3.5 text-[13.5px] text-[#45453E]">
                      “{req.message}”
                    </p>

                    {req.status === 'Pending' ? (
                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => respondToRequest(req.id, 'Accepted')}
                          className="inline-flex items-center gap-1.5 bg-[#FFD52B] hover:bg-[#F0C419] text-[#141414] font-bold text-[13px] px-4 py-2 rounded-[4px] cursor-pointer"
                        >
                          <Check className="w-4 h-4" />
                          Accept & unlock 1:1 chat
                        </button>
                        <button
                          type="button"
                          onClick={() => respondToRequest(req.id, 'Declined')}
                          className="px-4 py-2 border border-[#E6E6DF] hover:border-[#141414] text-[#45453E] font-semibold text-[13px] rounded-[4px] cursor-pointer"
                        >
                          Decline
                        </button>
                      </div>
                    ) : req.status === 'Accepted' ? (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveChatRequestId(req.id);
                          setRoute('chat');
                        }}
                        className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#141414] hover:underline cursor-pointer"
                      >
                        Open 1:1 conversation
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : null}
                  </div>
                ))
              )}
            </div>
          </div>
        ) : (
          /* Mentor Verification Application Form */
          <form
            onSubmit={handleApply}
            className="bg-white border border-[#E6E6DF] rounded-[4px] p-6 sm:p-8 max-w-[780px] space-y-5"
          >
            <div>
              <h2 className="font-display text-[24px] font-bold text-[#141414]">
                Apply to become a verified MEP mentor
              </h2>
              <p className="text-[13.5px] text-[#5A5A53] mt-1">
                New mentor profiles remain hidden from students until reviewed and approved by an
                Admin.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[12px] font-bold text-[#141414] mb-1.5">
                  Full name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Engr. Adewale Bello"
                  className="w-full h-11 px-3.5 border border-[#E6E6DF] rounded-[4px] text-[14px]"
                  required
                />
              </div>
              <div>
                <label className="block text-[12px] font-bold text-[#141414] mb-1.5">
                  Current role / title
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Lead HVAC Engineer"
                  className="w-full h-11 px-3.5 border border-[#E6E6DF] rounded-[4px] text-[14px]"
                  required
                />
              </div>
              <div>
                <label className="block text-[12px] font-bold text-[#141414] mb-1.5">
                  Employer / firm
                </label>
                <input
                  type="text"
                  value={employer}
                  onChange={(e) => setEmployer(e.target.value)}
                  placeholder="e.g. Julius Berger Nigeria"
                  className="w-full h-11 px-3.5 border border-[#E6E6DF] rounded-[4px] text-[14px]"
                  required
                />
              </div>
              <div>
                <label className="block text-[12px] font-bold text-[#141414] mb-1.5">
                  City
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Lagos / Abuja / Port Harcourt"
                  className="w-full h-11 px-3.5 border border-[#E6E6DF] rounded-[4px] text-[14px]"
                />
              </div>
              <div>
                <label className="block text-[12px] font-bold text-[#141414] mb-1.5">
                  MEP discipline
                </label>
                <select
                  value={field}
                  onChange={(e) => setField(e.target.value as MepField)}
                  className="w-full h-11 px-3 border border-[#E6E6DF] rounded-[4px] text-[14px] bg-white"
                >
                  <option value="Mechanical">Mechanical</option>
                  <option value="Electrical">Electrical</option>
                  <option value="Plumbing">Plumbing</option>
                </select>
              </div>
              <div>
                <label className="block text-[12px] font-bold text-[#141414] mb-1.5">
                  Years of practice
                </label>
                <input
                  type="number"
                  min={1}
                  max={45}
                  value={yearsExperience}
                  onChange={(e) => setYearsExperience(Number(e.target.value))}
                  className="w-full h-11 px-3.5 border border-[#E6E6DF] rounded-[4px] text-[14px]"
                />
              </div>
              <div>
                <label className="block text-[12px] font-bold text-[#141414] mb-1.5">
                  COREN / NSE registration ID
                </label>
                <input
                  type="text"
                  value={registrationId}
                  onChange={(e) => setRegistrationId(e.target.value)}
                  placeholder="e.g. COREN R-41892"
                  className="w-full h-11 px-3.5 border border-[#E6E6DF] rounded-[4px] text-[14px]"
                />
              </div>
              <div>
                <label className="block text-[12px] font-bold text-[#141414] mb-1.5">
                  Monthly student cap
                </label>
                <select
                  value={maxStudents}
                  onChange={(e) => setMaxStudents(Number(e.target.value))}
                  className="w-full h-11 px-3 border border-[#E6E6DF] rounded-[4px] text-[14px] bg-white"
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n} student{n > 1 ? 's' : ''} per month
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-bold text-[#141414] mb-1.5">
                LinkedIn profile URL
              </label>
              <input
                type="url"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                placeholder="https://linkedin.com/in/your-profile"
                className="w-full h-11 px-3.5 border border-[#E6E6DF] rounded-[4px] text-[14px]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-bold text-[#141414] mb-1.5">
                A little about your work & what you can help with
              </label>
              <textarea
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Share your core MEP experience and what topics students can ask you about..."
                className="w-full p-3.5 border border-[#E6E6DF] rounded-[4px] text-[14px]"
                required
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-[#FFD52B] hover:bg-[#F0C419] text-[#141414] font-bold text-[14px] px-6 py-3 rounded-[4px] cursor-pointer"
            >
              Submit application for Admin review
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* Verification Reassurance Strip matching desktop-mentor.svg */}
        <div className="bg-white border border-[#E6E6DF] rounded-[4px] px-5 py-4 text-[13px] text-[#5A5A53]">
          <span className="font-bold text-[#141414] mr-2">Mentor approval ·</span>
          Profiles are reviewed by our team before they go live. Requests include a student’s
          study area and a short note. Chat is available only after acceptance.
        </div>
      </section>
    </div>
  );
};
