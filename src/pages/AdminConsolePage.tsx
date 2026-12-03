import React from 'react';
import { Check, ExternalLink, ShieldCheck, XCircle } from 'lucide-react';
import { useCircuit } from '../context/CircuitContext';

export const AdminConsolePage: React.FC = () => {
  const {
    mentors,
    requests,
    reports,
    reviewMentorApplication,
    resolveSafetyReport,
    setRoute,
  } = useCircuit();

  const pendingMentors = mentors.filter((m) => m.status === 'pending');
  const approvedMentors = mentors.filter((m) => m.status === 'approved');
  const acceptedCount = requests.filter((r) => r.status === 'Accepted').length;
  const openReports = reports.filter((r) => r.status === 'Open');

  return (
    <div className="bg-[#FAFAF7] min-h-[75vh] pb-16">
      <section className="bg-[#141414] text-white pt-8 pb-12">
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
            <span className="text-[#D8D8D0]">Admin Console</span>
          </p>

          <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#FFD52B] mt-5">
            VERIFICATION & SAFEGUARDING
          </p>
          <h1 className="font-display text-[36px] sm:text-[44px] font-bold tracking-[-0.03em] mt-1.5">
            Admin Console.
          </h1>
          <p className="text-[15px] text-[#A9A9A0] mt-2">
            Verify MEP practitioners before they appear in Explore mentors and review flagged 1:1
            chats.
          </p>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 -mt-6 space-y-8">
        {/* Pilot KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'APPROVED MENTORS', value: approvedMentors.length, tone: 'text-[#141414]' },
            { label: 'PENDING APPROVALS', value: pendingMentors.length, tone: 'text-[#715900]' },
            { label: 'ACTIVE MENTORSHIPS', value: acceptedCount, tone: 'text-[#52764E]' },
            { label: 'OPEN SAFETY REPORTS', value: openReports.length, tone: 'text-[#9B675C]' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white border border-[#E6E6DF] rounded-[4px] p-5 shadow-sm"
            >
              <p className="text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#72726A]">
                {stat.label}
              </p>
              <p className={`font-display text-[30px] font-bold mt-1 ${stat.tone}`}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Pending Mentor Verification Queue */}
        <div className="bg-white border border-[#E6E6DF] rounded-[4px] overflow-hidden">
          <div className="bg-[#141414] text-white px-6 py-4 flex items-center justify-between">
            <h2 className="font-display text-[17px] font-bold flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#FFD52B]" />
              Mentor Verification Queue ({pendingMentors.length} pending)
            </h2>
            <span className="text-[12px] text-[#A9A9A0]">
              Hidden from students until approved
            </span>
          </div>

          {pendingMentors.length === 0 ? (
            <div className="p-8 text-center text-[14px] text-[#5A5A53]">
              All submitted mentor profiles have been reviewed.
            </div>
          ) : (
            <div className="divide-y divide-[#ECECE5]">
              {pendingMentors.map((mentor) => (
                <div
                  key={mentor.id}
                  className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                >
                  <div className="flex items-start gap-4">
                    <img
                      src={mentor.photoUrl}
                      alt={mentor.name}
                      style={{ objectPosition: mentor.photoFocus || '50% 20%' }}
                      className="w-16 h-16 rounded-[4px] object-cover shrink-0"
                    />
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-[17px] font-bold text-[#141414]">
                          {mentor.name}
                        </h3>
                        <span className="bg-[#FFF4BD] text-[#725900] text-[10.5px] font-bold px-2 py-0.5 rounded-[2px] uppercase">
                          {mentor.field}
                        </span>
                        <span className="bg-[#F2F2EC] text-[#45453E] text-[11px] font-semibold px-2 py-0.5 rounded-[2px]">
                          {mentor.registrationId}
                        </span>
                      </div>
                      <p className="text-[13.5px] font-semibold text-[#45453E]">
                        {mentor.role} · {mentor.employer} · {mentor.city} ({mentor.yearsExperience}{' '}
                        yrs)
                      </p>
                      <p className="text-[13px] text-[#5A5A53] max-w-[660px]">{mentor.bio}</p>
                      <a
                        href={mentor.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#715900] hover:underline pt-1"
                      >
                        Verify LinkedIn profile
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => reviewMentorApplication(mentor.id, 'approved')}
                      className="inline-flex items-center gap-1.5 bg-[#FFD52B] hover:bg-[#F0C419] text-[#141414] font-bold text-[13px] px-4 py-2.5 rounded-[4px] cursor-pointer"
                    >
                      <Check className="w-4 h-4" />
                      Approve & Publish
                    </button>
                    <button
                      type="button"
                      onClick={() => reviewMentorApplication(mentor.id, 'rejected')}
                      className="inline-flex items-center gap-1.5 border border-[#E6E6DF] hover:bg-[#F6ECE9] text-[#9B675C] font-bold text-[13px] px-4 py-2.5 rounded-[4px] cursor-pointer"
                    >
                      <XCircle className="w-4 h-4" />
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Safeguarding Reports Queue */}
        <div className="bg-white border border-[#E6E6DF] rounded-[4px] overflow-hidden">
          <div className="px-6 py-4 border-b border-[#ECECE5] flex items-center justify-between">
            <h2 className="font-display text-[17px] font-bold text-[#141414]">
              Safety & Chat Reports ({reports.length})
            </h2>
            <span className="text-[12px] text-[#72726A]">18+ cohort moderation log</span>
          </div>

          <div className="divide-y divide-[#ECECE5]">
            {reports.map((rep) => (
              <div
                key={rep.id}
                className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-[10.5px] font-bold uppercase px-2.5 py-1 rounded-[2px] ${
                        rep.status === 'Open'
                          ? 'bg-[#F6ECE9] text-[#9B675C]'
                          : 'bg-[#EDF3EB] text-[#54744E]'
                      }`}
                    >
                      {rep.status}
                    </span>
                    <span className="font-display font-bold text-[15px] text-[#141414]">
                      {rep.reason}
                    </span>
                    <span className="text-[12px] text-[#72726A]">· {rep.createdAt}</span>
                  </div>
                  <p className="text-[13px] text-[#45453E]">
                    Reported by <span className="font-semibold">{rep.reporterName}</span> against{' '}
                    <span className="font-semibold">{rep.reportedUserName}</span>
                  </p>
                  <p className="text-[13px] text-[#5A5A53]">{rep.notes}</p>
                  <div className="bg-[#FAFAF7] border border-[#F0F0EA] rounded-[3px] p-3 text-[12px] text-[#5A5A53] space-y-1">
                    {rep.chatExcerpt.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                </div>

                {rep.status === 'Open' && (
                  <button
                    type="button"
                    onClick={() => resolveSafetyReport(rep.id)}
                    className="self-start lg:self-center bg-[#141414] text-white font-bold text-[13px] px-4 py-2.5 rounded-[4px] shrink-0 cursor-pointer"
                  >
                    Mark reviewed
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
