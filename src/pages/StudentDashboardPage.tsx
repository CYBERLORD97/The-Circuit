import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useCircuit } from '../context/CircuitContext';
import { RequestStatus } from '../types/circuit';

const statusBadge = (status: RequestStatus) => {
  if (status === 'Accepted') {
    return (
      <span className="inline-block bg-[#EDF3EB] text-[#54744E] text-[10.5px] font-bold tracking-[0.08em] uppercase px-3 py-1.5 rounded-[3px]">
        ACCEPTED
      </span>
    );
  }
  if (status === 'Declined') {
    return (
      <span className="inline-block bg-[#F6ECE9] text-[#9B675C] text-[10.5px] font-bold tracking-[0.08em] uppercase px-3 py-1.5 rounded-[3px]">
        DECLINED
      </span>
    );
  }
  return (
    <span className="inline-block bg-[#FFF4BD] text-[#725900] text-[10.5px] font-bold tracking-[0.08em] uppercase px-3 py-1.5 rounded-[3px]">
      PENDING
    </span>
  );
};

export const StudentDashboardPage: React.FC = () => {
  const {
    requests,
    mentors,
    student,
    setRoute,
    setActiveChatRequestId,
    openMentorProfile,
  } = useCircuit();

  const myRequests = requests.filter((r) => r.studentId === student.id);

  return (
    <div className="bg-[#FAFAF7] min-h-[75vh] pb-16">
      {/* Dark Header matching desktop-requests.svg */}
      <section className="bg-[#141414] text-white pt-8 pb-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[13px] text-[#9A9A92]">
            <button
              type="button"
              onClick={() => setRoute('discover')}
              className="hover:text-white cursor-pointer"
            >
              Home
            </button>
            <span className="mx-2">›</span>
            <span className="text-[#D8D8D0]">My requests</span>
          </p>

          <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#FFD52B] mt-6">
            YOUR MENTORSHIP JOURNEY
          </p>

          <h1 className="font-display text-[38px] sm:text-[48px] font-bold tracking-[-0.03em] text-white mt-2 leading-tight">
            My <span className="yellow-underline text-white">requests.</span>
          </h1>

          <p className="text-[15.5px] sm:text-[16.5px] text-[#A9A9A0] mt-3 max-w-[600px]">
            Every good conversation starts with one honest question.
          </p>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 -mt-6 space-y-6">
        {/* Desktop Table matching desktop-requests.svg */}
        <div className="hidden md:block bg-white border border-[#E6E6DF] rounded-[4px] overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#141414] text-white text-[10.5px] font-bold tracking-[0.12em] uppercase">
                <th className="py-3.5 px-6">MENTOR</th>
                <th className="py-3.5 px-6">YOUR NOTE</th>
                <th className="py-3.5 px-6">STATUS</th>
                <th className="py-3.5 px-6 text-right">NEXT STEP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECECE5]">
              {myRequests.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-12 px-6 text-center text-[14px] text-[#5A5A53]">
                    You haven’t sent any intro requests yet. Browse verified mentors to send your
                    first note.
                  </td>
                </tr>
              ) : (
                myRequests.map((req) => {
                  const mentor = mentors.find((m) => m.id === req.mentorId);
                  if (!mentor) return null;

                  return (
                    <tr key={req.id} className="hover:bg-[#FAFAF7] transition-colors">
                      <td className="py-5 px-6">
                        <button
                          type="button"
                          onClick={() => openMentorProfile(mentor.id)}
                          className="flex items-center gap-3.5 text-left cursor-pointer group"
                        >
                          <img
                            src={mentor.photoUrl}
                            alt={mentor.name}
                            style={{ objectPosition: mentor.photoFocus || '50% 20%' }}
                            className="w-11 h-11 rounded-[4px] object-cover shrink-0"
                          />
                          <div>
                            <p className="font-display text-[15px] font-bold text-[#141414] group-hover:underline">
                              {mentor.name}
                            </p>
                            <p className="text-[12.5px] text-[#72726A]">
                              {mentor.field} · {mentor.employer}
                            </p>
                          </div>
                        </button>
                      </td>

                      <td className="py-5 px-6 max-w-[380px]">
                        <p className="text-[13.5px] text-[#45453E] leading-relaxed">
                          “{req.message}”
                        </p>
                      </td>

                      <td className="py-5 px-6">{statusBadge(req.status)}</td>

                      <td className="py-5 px-6 text-right">
                        {req.status === 'Accepted' && (
                          <button
                            type="button"
                            onClick={() => {
                              setActiveChatRequestId(req.id);
                              setRoute('chat');
                            }}
                            className="inline-flex items-center gap-1 text-[13.5px] font-bold text-[#141414] hover:text-[#715900] cursor-pointer"
                          >
                            Open conversation
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        )}
                        {req.status === 'Pending' && (
                          <span className="text-[13px] text-[#72726A]">
                            Awaiting reply ({mentor.responseSla})
                          </span>
                        )}
                        {req.status === 'Declined' && (
                          <button
                            type="button"
                            onClick={() => setRoute('mentors')}
                            className="text-[13.5px] font-bold text-[#45453E] hover:text-[#141414] underline cursor-pointer"
                          >
                            Browse other mentors
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards matching mobile-requests.svg */}
        <div className="md:hidden space-y-3">
          {myRequests.map((req) => {
            const mentor = mentors.find((m) => m.id === req.mentorId);
            if (!mentor) return null;

            return (
              <div
                key={req.id}
                className="bg-white border border-[#E6E6DF] rounded-[4px] p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={mentor.photoUrl}
                      alt={mentor.name}
                      style={{ objectPosition: mentor.photoFocus || '50% 20%' }}
                      className="w-11 h-11 rounded-[4px] object-cover shrink-0"
                    />
                    <div>
                      <p className="font-display text-[15px] font-bold text-[#141414]">
                        {mentor.name}
                      </p>
                      <p className="text-[12px] text-[#72726A]">
                        {mentor.field} · {mentor.employer}
                      </p>
                    </div>
                  </div>
                  {statusBadge(req.status)}
                </div>

                <p className="text-[13px] text-[#45453E] bg-[#FAFAF7] p-3 rounded-[3px]">
                  “{req.message}”
                </p>

                <div className="pt-1">
                  {req.status === 'Accepted' && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveChatRequestId(req.id);
                        setRoute('chat');
                      }}
                      className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#141414] cursor-pointer"
                    >
                      Open conversation
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                  {req.status === 'Pending' && (
                    <span className="text-[12.5px] text-[#72726A]">Awaiting mentor response</span>
                  )}
                  {req.status === 'Declined' && (
                    <button
                      type="button"
                      onClick={() => setRoute('mentors')}
                      className="text-[13px] font-bold text-[#45453E] underline cursor-pointer"
                    >
                      Browse other mentors
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Signal Yellow CTA Callout matching desktop-requests.svg */}
        <div className="bg-[#FFD52B] rounded-[4px] p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-[20px] sm:text-[22px] font-bold text-[#141414]">
              A good first message can be simple.
            </h2>
            <p className="text-[14px] text-[#45453E] mt-1">
              Introduce what you’re studying and ask one genuine question about their work.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setRoute('mentors')}
            className="inline-flex items-center gap-1.5 bg-[#141414] hover:bg-[#2A2A2A] text-white font-bold text-[13.5px] px-5 py-3 rounded-[4px] whitespace-nowrap cursor-pointer"
          >
            Explore more mentors
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Privacy Note */}
        <div className="bg-white border border-[#E6E6DF] rounded-[4px] px-5 py-4 text-[13px] text-[#5A5A53]">
          <span className="font-bold text-[#141414] tracking-[0.06em] uppercase text-[11px] mr-2">
            YOUR CONNECTIONS ARE PRIVATE ·
          </span>
          Chat is unlocked only after a mentor accepts your request.
        </div>
      </div>
    </div>
  );
};
