import React, { useMemo, useState } from 'react';
import {
  Ban,
  Check,
  Flag,
  Lock,
  MoreHorizontal,
  Send,
  ShieldAlert,
  X,
} from 'lucide-react';
import { useCircuit } from '../context/CircuitContext';

export const ChatPage: React.FC = () => {
  const {
    requests,
    mentors,
    messages,
    student,
    persona,
    activeMentorId,
    activeChatRequestId,
    setActiveChatRequestId,
    sendChatMessage,
    blockConversation,
    submitSafetyReport,
    setRoute,
  } = useCircuit();

  const [draft, setDraft] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState('Unprofessional or unsafe behaviour');
  const [reportNotes, setReportNotes] = useState('');
  const [includeContext, setIncludeContext] = useState(true);

  const acceptedThreads = useMemo(() => {
    if (persona === 'mentor') {
      return requests.filter(
        (r) => r.mentorId === activeMentorId && r.status === 'Accepted'
      );
    }
    return requests.filter(
      (r) => r.studentId === student.id && r.status === 'Accepted'
    );
  }, [requests, persona, activeMentorId, student.id]);

  const activeThread =
    acceptedThreads.find((t) => t.id === activeChatRequestId) ||
    acceptedThreads[0] ||
    null;

  const threadPartner = useMemo(() => {
    if (!activeThread) return null;
    if (persona === 'mentor') {
      return {
        name: activeThread.studentName,
        sub: `${activeThread.studentUniversity} · ${activeThread.studentLevel}`,
        photoUrl: student.photoUrl,
        photoFocus: '50% 20%',
        verified: false,
      };
    }
    const m = mentors.find((item) => item.id === activeThread.mentorId);
    if (!m) return null;
    return {
      name: m.name,
      sub: `${m.role} · ${m.employer}`,
      photoUrl: m.photoUrl,
      photoFocus: m.photoFocus || '50% 20%',
      verified: true,
    };
  }, [activeThread, persona, mentors, student.photoUrl]);

  const threadMessages = useMemo(() => {
    if (!activeThread) return [];
    return messages.filter((m) => m.requestId === activeThread.id);
  }, [messages, activeThread]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThread || !draft.trim() || activeThread.blockedBy) return;
    sendChatMessage(activeThread.id, draft);
    setDraft('');
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThread || !threadPartner) return;
    submitSafetyReport({
      requestId: activeThread.id,
      reportedUserName: threadPartner.name,
      reason: reportReason,
      notes: reportNotes,
      includeChatContext: includeContext,
    });
    setReportNotes('');
    setReportOpen(false);
  };

  return (
    <div className="bg-[#FAFAF7] min-h-[78vh] pb-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-7">
        {/* Header matching desktop-messages.svg */}
        <p className="text-[13px] text-[#72726A]">
          <button
            type="button"
            onClick={() => setRoute('discover')}
            className="hover:text-[#141414] cursor-pointer"
          >
            Home
          </button>
          <span className="mx-2">›</span>
          <span className="text-[#141414] font-semibold">Messages</span>
        </p>

        <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#715900] mt-5">
          THE CONVERSATION STARTS HERE
        </p>
        <h1 className="font-display text-[36px] sm:text-[44px] font-bold tracking-[-0.03em] text-[#141414] mt-1">
          Your messages.
        </h1>

        {/* Main Split Container */}
        <div className="mt-6 bg-white border border-[#E6E6DF] rounded-[4px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[540px]">
          {/* Left Thread Sidebar */}
          <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#E6E6DF] flex flex-col justify-between">
            <div>
              <div className="px-5 py-4 border-b border-[#ECECE5] flex items-center justify-between">
                <span className="font-display text-[15px] font-bold text-[#141414]">
                  Messages
                </span>
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#FFD52B] text-[#141414] text-[12px] font-extrabold">
                  {acceptedThreads.length}
                </span>
              </div>

              {acceptedThreads.length === 0 ? (
                <div className="p-6 text-[13.5px] text-[#5A5A53] space-y-3">
                  <p className="font-semibold text-[#141414]">No unlocked chats yet.</p>
                  <p>
                    1:1 chat unlocks only after a mentorship request is accepted.
                  </p>
                  <button
                    type="button"
                    onClick={() => setRoute('mentors')}
                    className="inline-flex items-center bg-[#FFD52B] text-[#141414] text-[12.5px] font-bold px-3.5 py-2 rounded-[4px] cursor-pointer"
                  >
                    Explore mentors
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-[#F0F0EA]">
                  {acceptedThreads.map((t) => {
                    const m = mentors.find((item) => item.id === t.mentorId);
                    const name = persona === 'mentor' ? t.studentName : m?.name || 'Mentor';
                    const sub =
                      persona === 'mentor'
                        ? `${t.studentLevel} · ${t.studentField}`
                        : `${m?.role} · ${m?.employer}`;
                    const photo = persona === 'mentor' ? student.photoUrl : m?.photoUrl;
                    const focus = persona === 'mentor' ? '50% 20%' : m?.photoFocus || '50% 20%';
                    const threadMsgs = messages.filter((msg) => msg.requestId === t.id);
                    const lastMsg = threadMsgs[threadMsgs.length - 1];
                    const selected = activeThread?.id === t.id;

                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setActiveChatRequestId(t.id)}
                        className={`w-full text-left p-4 flex items-start gap-3 transition-colors cursor-pointer ${
                          selected ? 'bg-[#FFF8D1]' : 'hover:bg-[#FAFAF7]'
                        }`}
                      >
                        <img
                          src={photo}
                          alt={name}
                          style={{ objectPosition: focus }}
                          className="w-11 h-11 rounded-[4px] object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-display text-[14.5px] font-bold text-[#141414] truncate">
                              {name}
                            </p>
                            <span className="text-[11px] text-[#72726A] shrink-0">
                              {lastMsg?.timestamp || t.updatedAt}
                            </span>
                          </div>
                          <p className="text-[11.5px] text-[#72726A] truncate">{sub}</p>
                          <p className="text-[12.5px] text-[#45453E] truncate mt-1">
                            {lastMsg?.text || t.message}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="px-5 py-3.5 border-t border-[#ECECE5] bg-[#FAFAF7]">
              <p className="text-[12px] text-[#72726A]">Your chats unlock after acceptance.</p>
            </div>
          </aside>

          {/* Right Conversation Pane */}
          <section className="lg:col-span-8 flex flex-col justify-between bg-white">
            {!activeThread || !threadPartner ? (
              <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
                <Lock className="w-8 h-8 text-[#72726A] mb-3" />
                <h2 className="font-display text-[20px] font-bold text-[#141414]">
                  Chat is locked until accepted
                </h2>
                <p className="text-[14px] text-[#5A5A53] mt-1 max-w-[400px]">
                  Send an intro request to a verified mentor first. Once they accept, your
                  private 1:1 thread appears here.
                </p>
              </div>
            ) : (
              <>
                {/* Partner Header */}
                <div className="px-5 sm:px-6 py-4 border-b border-[#ECECE5] flex items-center justify-between gap-4 relative">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src={threadPartner.photoUrl}
                      alt={threadPartner.name}
                      style={{ objectPosition: threadPartner.photoFocus }}
                      className="w-11 h-11 rounded-[4px] object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h2 className="font-display text-[16px] font-bold text-[#141414] truncate">
                          {threadPartner.name}
                        </h2>
                        {threadPartner.verified && (
                          <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#FFD52B] text-[#141414]">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                        )}
                      </div>
                      <p className="text-[12px] text-[#52764E] font-medium truncate">
                        ● Active recently ·{' '}
                        <span className="text-[#72726A] font-normal">{threadPartner.sub}</span>
                      </p>
                    </div>
                  </div>

                  {/* Safety Overflow Menu */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setMenuOpen((v) => !v)}
                      aria-label="Conversation safety options"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-[4px] border border-[#E6E6DF] hover:border-[#141414] text-[#45453E] cursor-pointer"
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </button>

                    {menuOpen && (
                      <div className="absolute right-0 mt-2 w-56 bg-white border border-[#E6E6DF] rounded-[4px] shadow-lg p-1.5 z-20">
                        <button
                          type="button"
                          onClick={() => {
                            setMenuOpen(false);
                            setReportOpen(true);
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 text-[13px] font-semibold text-[#141414] hover:bg-[#FFF8D1] rounded-[3px] cursor-pointer"
                        >
                          <Flag className="w-4 h-4 text-[#715900]" />
                          Report conversation
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setMenuOpen(false);
                            blockConversation(activeThread.id);
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 text-[13px] font-semibold text-[#9B675C] hover:bg-[#F6ECE9] rounded-[3px] cursor-pointer"
                        >
                          <Ban className="w-4 h-4" />
                          Block user
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Messages Feed */}
                <div className="flex-1 p-5 sm:p-6 space-y-4 overflow-y-auto max-h-[380px] bg-white">
                  <div className="flex justify-center">
                    <span className="bg-[#F2F2EC] text-[#72726A] text-[10px] font-bold tracking-[0.12em] uppercase px-3 py-1 rounded-[2px]">
                      TODAY
                    </span>
                  </div>

                  {threadMessages.map((msg) => {
                    const isMine =
                      (persona === 'mentor' && msg.senderRole === 'mentor') ||
                      (persona !== 'mentor' && msg.senderRole === 'student');

                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}
                      >
                        <div
                          className={`max-w-[82%] sm:max-w-[70%] px-4 py-3 rounded-[4px] text-[14px] leading-relaxed ${
                            isMine
                              ? 'bg-[#FFF0A1] text-[#141414]'
                              : 'bg-[#F0F0EC] text-[#141414]'
                          }`}
                        >
                          {msg.text}
                        </div>
                        <span className="text-[11px] text-[#888880] mt-1">
                          {msg.senderName.split(' ')[0]} · {msg.timestamp}
                        </span>
                      </div>
                    );
                  })}

                  {activeThread.blockedBy && (
                    <div className="bg-[#F6ECE9] border border-[#E3C6BF] rounded-[4px] p-3.5 flex items-center gap-2.5 text-[13px] text-[#9B675C] font-semibold">
                      <ShieldAlert className="w-4 h-4 shrink-0" />
                      This conversation has been blocked. No further messages can be sent.
                    </div>
                  )}
                </div>

                {/* Composer */}
                <div className="p-4 sm:p-5 border-t border-[#ECECE5] bg-[#FAFAF7]">
                  <form onSubmit={handleSend} className="flex items-center gap-2.5">
                    <input
                      type="text"
                      value={draft}
                      disabled={Boolean(activeThread.blockedBy)}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder={
                        activeThread.blockedBy ? 'Messaging disabled' : 'Write a message…'
                      }
                      className="flex-1 h-11 px-4 rounded-[4px] bg-white border border-[#E6E6DF] focus:border-[#141414] text-[14px] text-[#141414] placeholder:text-[#888880] focus:outline-none disabled:bg-[#F2F2EC]"
                    />
                    <button
                      type="submit"
                      disabled={Boolean(activeThread.blockedBy) || !draft.trim()}
                      aria-label="Send message"
                      className="h-11 px-4 bg-[#141414] hover:bg-[#2A2A2A] disabled:bg-[#D8D8D0] text-[#FFD52B] disabled:text-[#72726A] rounded-[4px] inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>

                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[#72726A]">
                    <span className="inline-flex items-center gap-1.5">
                      <Lock className="w-3 h-3" />
                      Private one-to-one chat
                    </span>
                    <button
                      type="button"
                      onClick={() => setReportOpen(true)}
                      className="hover:text-[#141414] underline cursor-pointer"
                    >
                      Report safety concern
                    </button>
                  </div>
                </div>
              </>
            )}
          </section>
        </div>
      </div>

      {/* Safety Report Modal */}
      {reportOpen && activeThread && threadPartner && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setReportOpen(false)}
        >
          <div
            className="w-full max-w-[480px] bg-white border border-[#E6E6DF] rounded-[6px] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#141414] px-5 py-4 flex items-center justify-between text-white">
              <div>
                <p className="text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#FFD52B]">
                  SAFEGUARDING & MODERATION
                </p>
                <h3 className="font-display text-[18px] font-bold">
                  Report conversation with {threadPartner.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setReportOpen(false)}
                className="text-[#A0A098] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleReportSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-[12px] font-bold text-[#141414] mb-1.5">
                  Reason
                </label>
                <select
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  className="w-full h-10 px-3 border border-[#E6E6DF] rounded-[4px] text-[13.5px] bg-white"
                >
                  <option>Unprofessional or unsafe behaviour</option>
                  <option>Off-platform solicitation or spam</option>
                  <option>Misleading professional credentials</option>
                  <option>Other safeguarding concern</option>
                </select>
              </div>

              <div>
                <label className="block text-[12px] font-bold text-[#141414] mb-1.5">
                  Additional context for Admin
                </label>
                <textarea
                  rows={3}
                  value={reportNotes}
                  onChange={(e) => setReportNotes(e.target.value)}
                  placeholder="Briefly describe what happened..."
                  className="w-full p-3 border border-[#E6E6DF] rounded-[4px] text-[13.5px]"
                />
              </div>

              <label className="flex items-center gap-2 text-[12.5px] text-[#45453E] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeContext}
                  onChange={(e) => setIncludeContext(e.target.checked)}
                  className="accent-[#141414]"
                />
                Include recent message excerpt for Admin review
              </label>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setReportOpen(false)}
                  className="px-4 py-2 text-[13px] font-semibold text-[#5A5A53] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#141414] text-[#FFD52B] font-bold text-[13px] rounded-[4px] cursor-pointer"
                >
                  Submit report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
