import React, { useState } from 'react';
import { ArrowRight, Check, Lock, X } from 'lucide-react';
import { useCircuit } from '../context/CircuitContext';

const STARTER_NOTES = [
  'I’m curious about your path into MEP design and what software to learn next.',
  'I’d love advice on preparing my SIWES or final-year project for building services.',
  'Could you share what early-career engineers should expect on Nigerian construction sites?',
];

export const MentorProfileModal: React.FC = () => {
  const {
    selectedMentorForModal,
    setSelectedMentorForModal,
    requests,
    student,
    sendMentorshipRequest,
    setRoute,
    setActiveChatRequestId,
  } = useCircuit();

  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!selectedMentorForModal) return null;

  const mentor = selectedMentorForModal;
  const existing = requests.find(
    (r) => r.studentId === student.id && r.mentorId === mentor.id
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = sendMentorshipRequest(mentor.id, note);
    if (!res.ok) {
      setError(res.error || 'Could not send request.');
      return;
    }
    setNote('');
    setError(null);
    setSelectedMentorForModal(null);
    setRoute('dashboard');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-[2px]"
      onClick={() => {
        setError(null);
        setSelectedMentorForModal(null);
      }}
    >
      <div
        className="w-full max-w-[540px] bg-[#FAFAF7] border border-[#E6E6DF] rounded-[6px] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Dark Banner */}
        <div className="bg-[#141414] px-6 py-4 flex items-center justify-between">
          <div>
            <p className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#FFD52B]">
              START A CONVERSATION
            </p>
            <h2 className="font-display text-[19px] font-bold text-white mt-0.5">
              Request intro with {mentor.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setError(null);
              setSelectedMentorForModal(null);
            }}
            className="text-[#A0A098] hover:text-white p-1.5 rounded-[4px] cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Mini Mentor Row */}
          <div className="flex items-center gap-3.5 bg-white border border-[#E6E6DF] p-3.5 rounded-[4px]">
            <img
              src={mentor.photoUrl}
              alt={mentor.name}
              style={{ objectPosition: mentor.photoFocus || '50% 20%' }}
              className="w-12 h-12 rounded-[4px] object-cover shrink-0"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-display font-bold text-[15px] text-[#141414]">
                  {mentor.name}
                </span>
                <span className="inline-flex items-center gap-1 bg-[#FFD52B] text-[#141414] text-[9.5px] font-bold px-1.5 py-0.5 rounded-[2px]">
                  <Check className="w-2.5 h-2.5 stroke-[2.8]" />
                  VERIFIED
                </span>
              </div>
              <p className="text-[12.5px] text-[#5A5A53] truncate">
                {mentor.role} · {mentor.employer}
              </p>
            </div>
            <span className="hidden sm:inline-block bg-[#F2F2EC] text-[#45453E] text-[10px] font-bold uppercase tracking-[0.08em] px-2 py-1 rounded-[2px]">
              {mentor.field}
            </span>
          </div>

          {existing?.status === 'Accepted' ? (
            <div className="bg-[#EDF3EB] border border-[#C8DEC3] rounded-[4px] p-4 space-y-3">
              <p className="text-[13.5px] font-semibold text-[#54744E]">
                Your mentorship request with {mentor.name} is already accepted.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedMentorForModal(null);
                  setActiveChatRequestId(existing.id);
                  setRoute('chat');
                }}
                className="inline-flex items-center gap-2 bg-[#141414] text-white text-[13px] font-bold px-4 py-2.5 rounded-[4px] cursor-pointer"
              >
                Open 1:1 conversation
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : existing?.status === 'Pending' ? (
            <div className="bg-[#FFF4BD] border border-[#E6D68A] rounded-[4px] p-4 space-y-2">
              <p className="text-[13.5px] font-bold text-[#725900]">
                Request pending with {mentor.name}
              </p>
              <p className="text-[12.5px] text-[#725900]/90">
                You already have an open intro note: “{existing.message}”. You can track its
                status in My requests.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[12.5px] font-bold text-[#141414]">
                    Short intro note
                  </label>
                  <span className="text-[11px] text-[#72726A]">
                    From {student.name} · {student.academicLevel}
                  </span>
                </div>
                <textarea
                  rows={4}
                  value={note}
                  onChange={(e) => {
                    setNote(e.target.value);
                    setError(null);
                  }}
                  placeholder={`Hi ${mentor.name.split(' ')[0]}, I'm a ${student.academicLevel} student at ${student.university}. I'd love advice on...`}
                  className="w-full bg-white border border-[#E6E6DF] focus:border-[#141414] rounded-[4px] p-3 text-[13.5px] text-[#141414] placeholder:text-[#9A9A92] focus:outline-none"
                  required
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {STARTER_NOTES.map((sample, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setNote(sample)}
                      className="text-[11px] bg-[#F2F2EC] hover:bg-[#FFF8D1] text-[#45453E] px-2.5 py-1 rounded-[2px] transition-colors cursor-pointer"
                    >
                      + Use prompt {idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <p className="text-[12.5px] font-semibold text-[#9B675C] bg-[#F6ECE9] px-3 py-2 rounded-[4px]">
                  {error}
                </p>
              )}

              <div className="bg-[#F5F5F0] rounded-[4px] px-3.5 py-2.5 flex items-center gap-2 text-[11.5px] text-[#5A5A53]">
                <Lock className="w-3.5 h-3.5 text-[#72726A] shrink-0" />
                Private 1:1 text chat unlocks only after {mentor.name.split(' ')[0]} accepts your
                request.
              </div>

              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setSelectedMentorForModal(null)}
                  className="px-4 py-2.5 text-[13px] font-semibold text-[#5A5A53] hover:text-[#141414] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#FFD52B] hover:bg-[#F0C419] text-[#141414] font-bold text-[13.5px] px-5 py-2.5 rounded-[4px] transition-colors cursor-pointer"
                >
                  Send request
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
