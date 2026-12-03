import React from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Heart } from 'lucide-react';
import { Mentor } from '../types/circuit';
import { useCircuit } from '../context/CircuitContext';

interface MentorCardProps {
  mentor: Mentor;
}

const getInitials = (employer: string) => {
  if (employer.includes('&')) {
    const parts = employer.split('&').map((p) => p.trim()[0]);
    return `${parts[0] || ''}&`;
  }
  const words = employer.trim().split(/\s+/);
  if (words.length >= 2) return `${words[0][0]}${words[1][0]}`.toUpperCase();
  return employer.slice(0, 2).toUpperCase();
};

export const MentorCard: React.FC<MentorCardProps> = ({ mentor }) => {
  const {
    requests,
    student,
    setSelectedMentorForModal,
    openMentorProfile,
    savedMentorIds,
    toggleSaveMentor,
    setRoute,
    setActiveChatRequestId,
  } = useCircuit();

  const existingRequest = requests.find(
    (r) => r.mentorId === mentor.id && r.studentId === student.id
  );
  const isAtCapacity = mentor.activeStudents >= mentor.maxStudents;
  const isSaved = savedMentorIds.includes(mentor.id);

  const fieldBadgeClasses =
    mentor.field === 'Electrical'
      ? 'bg-[#FFF5BF] text-[#715900]'
      : mentor.field === 'Plumbing'
      ? 'bg-[#EDF3EB] text-[#52764E]'
      : 'bg-[#F2F2EC] text-[#45453E]';

  return (
    <article className="group bg-white border border-[#E6E6DF] rounded-[4px] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg border-b-[6px] border-b-[#FFD52B]">
      <div>
        {/* Portrait */}
        <div
          onClick={() => openMentorProfile(mentor.id)}
          className="relative h-[220px] w-full overflow-hidden bg-[#ECECE5] cursor-pointer"
        >
          <img
            src={mentor.photoUrl}
            alt={mentor.name}
            style={{ objectPosition: mentor.photoFocus || '50% 20%' }}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />

          {/* Verified Pill */}
          <span className="absolute left-3.5 bottom-3.5 inline-flex items-center gap-1.5 bg-[#FFD52B] text-[#141414] text-[10.5px] font-extrabold tracking-[0.06em] uppercase px-2.5 py-1 rounded-[3px] shadow-sm">
            <CheckCircle2 className="w-3.5 h-3.5" />
            VERIFIED
          </span>

          {/* Save Heart */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleSaveMentor(mentor.id);
            }}
            aria-label={isSaved ? 'Remove from saved' : 'Save mentor'}
            className={`absolute right-3.5 top-3.5 w-8 h-8 rounded-[4px] flex items-center justify-center border transition-colors cursor-pointer ${
              isSaved
                ? 'bg-[#FFD52B] border-[#141414] text-[#141414]'
                : 'bg-white/95 border-[#E6E6DF] text-[#141414] hover:bg-white'
            }`}
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-[#141414]' : ''}`} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 pb-4">
          <div className="flex items-start justify-between gap-2">
            <button
              type="button"
              onClick={() => openMentorProfile(mentor.id)}
              className="text-left font-display text-[19px] font-bold text-[#141414] hover:underline cursor-pointer"
            >
              {mentor.name}
            </button>
            <ArrowUpRight className="w-4 h-4 text-[#888880] shrink-0 mt-1" />
          </div>

          <p className="text-[13.5px] text-[#5A5A53] mt-0.5">{mentor.role}</p>

          <div className="mt-3 flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-[3px] bg-[#F2F2EC] text-[#141414] text-[10.5px] font-bold shrink-0">
              {getInitials(mentor.employer)}
            </span>
            <span className="text-[12.5px] text-[#5A5A53]">
              {mentor.employer} · {mentor.yearsExperience} yrs
            </span>
          </div>

          {/* Discipline & Availability Row */}
          <div className="mt-4 pt-3.5 border-t border-[#ECECE5] flex items-center justify-between gap-2">
            <span
              className={`text-[11.5px] font-semibold px-2.5 py-1 rounded-[3px] ${fieldBadgeClasses}`}
            >
              {mentor.field}
            </span>

            {isAtCapacity ? (
              <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#72726A]">
                <span className="w-2 h-2 rounded-full bg-[#B8B8AE]" />
                Full this month
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#52764E]">
                <span className="w-2 h-2 rounded-full bg-[#52764E]" />
                Open to mentees
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-5 py-3.5 border-t border-[#ECECE5] flex items-center justify-between gap-2 bg-white">
        <button
          type="button"
          onClick={() => openMentorProfile(mentor.id)}
          className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#141414] hover:underline cursor-pointer"
        >
          View profile
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        {existingRequest?.status === 'Accepted' ? (
          <button
            type="button"
            onClick={() => {
              setActiveChatRequestId(existingRequest.id);
              setRoute('chat');
            }}
            className="px-3.5 py-1.5 rounded-[4px] bg-[#F2F2EC] border border-[#E6E6DF] text-[#72726A] text-[12.5px] font-bold cursor-pointer hover:text-[#141414]"
          >
            Connected
          </button>
        ) : existingRequest?.status === 'Pending' ? (
          <button
            type="button"
            onClick={() => setRoute('dashboard')}
            className="px-3.5 py-1.5 rounded-[4px] bg-[#FFF4BD] border border-[#E6D68A] text-[#725900] text-[12.5px] font-bold cursor-pointer"
          >
            Requested
          </button>
        ) : isAtCapacity ? (
          <span className="px-3.5 py-1.5 rounded-[4px] bg-[#F2F2EC] text-[#888880] text-[12.5px] font-semibold">
            Unavailable
          </span>
        ) : (
          <button
            type="button"
            onClick={() => setSelectedMentorForModal(mentor)}
            className="px-4 py-1.5 rounded-[4px] bg-[#FFD52B] hover:bg-[#F0C419] border border-[#141414] text-[#141414] text-[12.5px] font-bold transition-colors cursor-pointer"
          >
            Request
          </button>
        )}
      </div>
    </article>
  );
};
