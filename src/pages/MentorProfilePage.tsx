import React from 'react';
import { ArrowLeft, ArrowRight, Check, Heart } from 'lucide-react';
import { useCircuit } from '../context/CircuitContext';

export const MentorProfilePage: React.FC = () => {
  const {
    mentors,
    activeProfileMentorId,
    setRoute,
    savedMentorIds,
    toggleSaveMentor,
    setSelectedMentorForModal,
    requests,
    student,
    setActiveChatRequestId,
  } = useCircuit();

  const mentor =
    mentors.find((m) => m.id === activeProfileMentorId) ||
    mentors.find((m) => m.id === 'men-02') ||
    mentors[0];

  const isSaved = savedMentorIds.includes(mentor.id);
  const existingReq = requests.find(
    (r) => r.studentId === student.id && r.mentorId === mentor.id
  );
  const isAtCapacity = mentor.activeStudents >= mentor.maxStudents;
  const openSpots = Math.max(0, mentor.maxStudents - mentor.activeStudents);

  return (
    <div className="bg-[#FAFAF7] min-h-[75vh] pb-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-7">
        {/* Breadcrumb + Back */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <p className="text-[13px] text-[#72726A]">
            <button
              type="button"
              onClick={() => setRoute('discover')}
              className="hover:text-[#141414] cursor-pointer"
            >
              Home
            </button>
            <span className="mx-2">›</span>
            <button
              type="button"
              onClick={() => setRoute('mentors')}
              className="hover:text-[#141414] cursor-pointer"
            >
              Explore mentors
            </button>
            <span className="mx-2">›</span>
            <span className="text-[#141414] font-semibold">Profile</span>
          </p>

          <button
            type="button"
            onClick={() => setRoute('mentors')}
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#141414] hover:text-[#715900] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all mentors
          </button>
        </div>

        {/* Profile Split Container matching desktop-profile.svg & mobile-profile.svg */}
        <div className="bg-white border border-[#E6E6DF] rounded-[4px] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Portrait */}
          <div className="lg:col-span-5 relative bg-[#F2F2EC] min-h-[340px] lg:min-h-[590px]">
            <img
              src={mentor.photoUrl}
              alt={mentor.name}
              style={{ objectPosition: mentor.photoFocus || '50% 20%' }}
              className="w-full h-full object-cover absolute inset-0"
            />
            <span className="absolute top-4 left-4 inline-flex items-center gap-1 bg-[#FFD52B] text-[#141414] text-[10.5px] font-bold tracking-[0.06em] uppercase px-2.5 py-1 rounded-[2px]">
              <Check className="w-3 h-3 stroke-[2.8]" />
              VERIFIED
            </span>
          </div>

          {/* Right Info Pane */}
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#715900]">
                {mentor.field.toUpperCase()} MEP PROFESSIONAL · {mentor.city.toUpperCase()}, NIGERIA
              </p>

              <h1 className="font-display text-[32px] sm:text-[40px] font-bold tracking-[-0.03em] text-[#141414] mt-2 leading-tight">
                {mentor.name}
              </h1>

              <p className="text-[16px] text-[#5A5A53] mt-1.5">
                {mentor.role} ·{' '}
                <span className="font-semibold text-[#141414]">{mentor.employer}</span>
              </p>

              <div className="border-t border-[#ECECE5] my-6" />

              {/* Bio */}
              <div>
                <h2 className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#72726A]">
                  A LITTLE ABOUT ME
                </h2>
                <p className="text-[15px] leading-[1.65] text-[#45453E] mt-2.5">
                  {mentor.bio}
                </p>
              </div>

              {/* Areas I can help with */}
              <div className="mt-7">
                <h2 className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#72726A]">
                  AREAS I CAN HELP WITH
                </h2>
                <div className="flex flex-wrap gap-2 mt-3">
                  {mentor.specialties.map((skill) => (
                    <span
                      key={skill}
                      className="bg-[#F3F3EF] text-[#353530] text-[12.5px] font-medium px-3.5 py-1.5 rounded-[4px]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* 3-Column Stat Strip */}
              <div className="mt-8 bg-[#F5F5F0] rounded-[4px] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E6E6DF]">
                <div className="p-4 sm:p-5">
                  <p className="text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#72726A]">
                    YEARS IN INDUSTRY
                  </p>
                  <p className="font-display text-[22px] font-bold text-[#141414] mt-1">
                    {mentor.yearsExperience}+ yrs
                  </p>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#72726A]">
                    CAPACITY THIS MONTH
                  </p>
                  <p className="font-display text-[22px] font-bold text-[#141414] mt-1">
                    {openSpots} of {mentor.maxStudents} open
                  </p>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#72726A]">
                    AVAILABILITY
                  </p>
                  {isAtCapacity ? (
                    <p className="text-[16px] font-bold text-[#9B675C] mt-1.5 inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#9B675C]" />
                      At capacity
                    </p>
                  ) : (
                    <p className="text-[16px] font-bold text-[#52764E] mt-1.5 inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#52764E]" />
                      Open
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-8 pt-6 border-t border-[#ECECE5]">
              <div className="flex flex-wrap items-center gap-3">
                {existingReq?.status === 'Accepted' ? (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveChatRequestId(existingReq.id);
                      setRoute('chat');
                    }}
                    className="inline-flex items-center gap-2 bg-[#141414] hover:bg-[#2A2A2A] text-white font-bold text-[14.5px] px-6 py-3.5 rounded-[4px] cursor-pointer"
                  >
                    Open conversation
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : existingReq?.status === 'Pending' ? (
                  <button
                    type="button"
                    onClick={() => setRoute('dashboard')}
                    className="inline-flex items-center gap-2 bg-[#FFF4BD] text-[#725900] font-bold text-[14.5px] px-6 py-3.5 rounded-[4px] cursor-pointer"
                  >
                    Intro request pending · View in My requests
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={isAtCapacity}
                    onClick={() => setSelectedMentorForModal(mentor)}
                    className={`inline-flex items-center gap-2 font-bold text-[14.5px] px-6 py-3.5 rounded-[4px] transition-colors ${
                      isAtCapacity
                        ? 'bg-[#F2F2EC] text-[#72726A] cursor-not-allowed'
                        : 'bg-[#FFD52B] hover:bg-[#F0C419] text-[#141414] cursor-pointer'
                    }`}
                  >
                    {isAtCapacity ? 'Monthly capacity full' : 'Request a conversation'}
                    {!isAtCapacity && <ArrowRight className="w-4 h-4" />}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => toggleSaveMentor(mentor.id)}
                  className={`inline-flex items-center gap-2 px-5 py-3.5 rounded-[4px] border text-[14px] font-semibold transition-colors cursor-pointer ${
                    isSaved
                      ? 'border-[#141414] bg-[#FFF8D1] text-[#141414]'
                      : 'border-[#E6E6DF] bg-white text-[#141414] hover:bg-[#FAFAF7]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isSaved ? 'fill-[#141414]' : ''}`} />
                  {isSaved ? 'Saved' : 'Save profile'}
                </button>
              </div>

              <p className="text-[12.5px] text-[#72726A] mt-4">
                For university students aged 18+ · Private chat begins after acceptance ·{' '}
                <span className="font-semibold text-[#45453E]">{mentor.registrationId}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
