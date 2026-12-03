import React, { createContext, useContext, useState } from 'react';
import {
  AcademicLevel,
  AppRoute,
  ChatMessage,
  Mentor,
  MentorshipRequest,
  MepField,
  PersonaRole,
  SafetyReport,
  StudentProfile,
} from '../types/circuit';
import {
  INITIAL_MENTORS,
  INITIAL_MESSAGES,
  INITIAL_REPORTS,
  INITIAL_REQUESTS,
  INITIAL_STUDENT,
} from '../data/mockData';

interface ToastItem {
  id: string;
  title: string;
  description?: string;
  tone: 'yellow' | 'green' | 'red';
}

interface CircuitContextValue {
  route: AppRoute;
  setRoute: (route: AppRoute) => void;
  persona: PersonaRole;
  setPersona: (persona: PersonaRole) => void;
  student: StudentProfile;
  mentors: Mentor[];
  activeMentorId: string;
  setActiveMentorId: (id: string) => void;
  activeProfileMentorId: string;
  setActiveProfileMentorId: (id: string) => void;
  openMentorProfile: (mentorId: string) => void;
  savedMentorIds: string[];
  toggleSaveMentor: (mentorId: string) => void;
  requests: MentorshipRequest[];
  messages: ChatMessage[];
  reports: SafetyReport[];
  selectedFieldFilter: MepField | 'All';
  setSelectedFieldFilter: (field: MepField | 'All') => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedMentorForModal: Mentor | null;
  setSelectedMentorForModal: (mentor: Mentor | null) => void;
  authModalMode: 'signup' | 'login' | null;
  setAuthModalMode: (mode: 'signup' | 'login' | null) => void;
  activeChatRequestId: string | null;
  setActiveChatRequestId: (id: string | null) => void;
  toasts: ToastItem[];
  pushToast: (title: string, description?: string, tone?: 'yellow' | 'green' | 'red') => void;
  completeStudentOnboarding: (payload: {
    name: string;
    email: string;
    university: string;
    fieldOfInterest: MepField;
    academicLevel: AcademicLevel;
    isAdultConfirmed: boolean;
  }) => void;
  submitNewMentorApplication: (payload: {
    name: string;
    role: string;
    employer: string;
    city: string;
    field: MepField;
    yearsExperience: number;
    bio: string;
    maxStudents: number;
    linkedinUrl: string;
    registrationId: string;
  }) => void;
  sendMentorshipRequest: (mentorId: string, message: string) => { ok: boolean; error?: string };
  respondToRequest: (requestId: string, decision: 'Accepted' | 'Declined') => { ok: boolean; error?: string };
  sendChatMessage: (requestId: string, text: string) => void;
  blockConversation: (requestId: string) => void;
  submitSafetyReport: (payload: {
    requestId: string;
    reportedUserName: string;
    reason: string;
    notes: string;
    includeChatContext: boolean;
  }) => void;
  reviewMentorApplication: (mentorId: string, decision: 'approved' | 'rejected') => void;
  resolveSafetyReport: (reportId: string) => void;
  updateActiveMentorLimit: (mentorId: string, maxStudents: number) => void;
  resetDemoState: () => void;
}

const CircuitContext = createContext<CircuitContextValue | null>(null);

export const CircuitProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<AppRoute>('discover');
  const [persona, setPersona] = useState<PersonaRole>('student');
  const [student, setStudent] = useState<StudentProfile>(INITIAL_STUDENT);
  const [mentors, setMentors] = useState<Mentor[]>(INITIAL_MENTORS);
  const [activeMentorId, setActiveMentorId] = useState<string>('men-02');
  const [activeProfileMentorId, setActiveProfileMentorId] = useState<string>('men-02');
  const [savedMentorIds, setSavedMentorIds] = useState<string[]>([]);
  const [requests, setRequests] = useState<MentorshipRequest[]>(INITIAL_REQUESTS);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [reports, setReports] = useState<SafetyReport[]>(INITIAL_REPORTS);
  const [selectedFieldFilter, setSelectedFieldFilter] = useState<MepField | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedMentorForModal, setSelectedMentorForModal] = useState<Mentor | null>(null);
  const [authModalMode, setAuthModalMode] = useState<'signup' | 'login' | null>(null);
  const [activeChatRequestId, setActiveChatRequestId] = useState<string | null>('req-01');
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const pushToast = (
    title: string,
    description?: string,
    tone: 'yellow' | 'green' | 'red' = 'yellow'
  ) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, title, description, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4200);
  };

  const openMentorProfile = (mentorId: string) => {
    setActiveProfileMentorId(mentorId);
    setRoute('profile');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleSaveMentor = (mentorId: string) => {
    setSavedMentorIds((prev) => {
      const exists = prev.includes(mentorId);
      const next = exists ? prev.filter((id) => id !== mentorId) : [...prev, mentorId];
      pushToast(
        exists ? 'Removed from saved' : 'Profile saved',
        exists ? 'Mentor removed from your shortlist.' : 'Mentor added to your saved list.',
        'yellow'
      );
      return next;
    });
  };

  const completeStudentOnboarding: CircuitContextValue['completeStudentOnboarding'] = (payload) => {
    setStudent((prev) => ({
      ...prev,
      ...payload,
      onboarded: true,
      lastActive: 'Active recently',
    }));
    setPersona('student');
    setAuthModalMode(null);
    setSelectedFieldFilter(payload.fieldOfInterest);
    setRoute('mentors');
    pushToast(
      'Account created (18+ verified)',
      `Welcome, ${payload.name.split(' ')[0]}! Showing ${payload.fieldOfInterest} mentors first.`,
      'green'
    );
  };

  const submitNewMentorApplication: CircuitContextValue['submitNewMentorApplication'] = (payload) => {
    const initials = payload.name
      .replace(/^Engr\.\s*/i, '')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase() || '')
      .join('');

    const newMentor: Mentor = {
      id: `men-${Date.now().toString().slice(-4)}`,
      name: payload.name,
      role: payload.role,
      employer: payload.employer,
      city: payload.city || 'Lagos',
      field: payload.field,
      yearsExperience: payload.yearsExperience,
      bio: payload.bio,
      careerHighlight: `${payload.yearsExperience}+ yrs practising ${payload.field} MEP delivery`,
      specialties: [payload.field + ' design', 'Site coordination', 'Career advice'],
      maxStudents: payload.maxStudents,
      activeStudents: 0,
      status: 'pending',
      linkedinUrl: payload.linkedinUrl,
      registrationId: payload.registrationId,
      responseSla: 'Replies within 72h',
      lastActive: 'Submitted just now',
      isOnline: true,
      photoUrl: '/images/mentors/tunde-adebayo.jpg',
      photoFocus: '50% 18%',
      initials: initials || 'ME',
      sessionsCompleted: 0,
    };

    setMentors((prev) => [newMentor, ...prev]);
    setActiveMentorId(newMentor.id);
    setPersona('mentor');
    setRoute('mentor-portal');
    pushToast(
      'Application received — Hidden until verified',
      'Profiles are reviewed by our team before they go live in the student directory.',
      'yellow'
    );
  };

  const sendMentorshipRequest: CircuitContextValue['sendMentorshipRequest'] = (mentorId, message) => {
    const mentor = mentors.find((m) => m.id === mentorId);
    if (!mentor) return { ok: false, error: 'Mentor not found.' };
    if (mentor.activeStudents >= mentor.maxStudents) {
      return { ok: false, error: 'This mentor has reached their monthly mentee capacity.' };
    }
    const existingPending = requests.find(
      (r) => r.studentId === student.id && r.mentorId === mentorId && r.status === 'Pending'
    );
    if (existingPending) {
      return {
        ok: false,
        error: 'You already have a pending request with this mentor. Please wait for their response.',
      };
    }

    const newReq: MentorshipRequest = {
      id: `req-${Date.now().toString().slice(-5)}`,
      studentId: student.id,
      studentName: student.name,
      studentUniversity: student.university,
      studentLevel: student.academicLevel,
      studentField: student.fieldOfInterest,
      studentLastActive: 'Active recently',
      mentorId,
      message:
        message.trim() ||
        `Hi ${mentor.name}, I would appreciate your mentorship in ${mentor.field} engineering.`,
      status: 'Pending',
      createdAt: 'Just now',
      updatedAt: 'Just now',
      unreadCount: 0,
      blockedBy: null,
    };

    setRequests((prev) => [newReq, ...prev]);
    pushToast(
      'Intro request sent',
      `${mentor.name} will reply within 72h. Private chat unlocks after acceptance.`,
      'yellow'
    );
    return { ok: true };
  };

  const respondToRequest: CircuitContextValue['respondToRequest'] = (requestId, decision) => {
    const target = requests.find((r) => r.id === requestId);
    if (!target) return { ok: false, error: 'Request not found.' };

    const mentor = mentors.find((m) => m.id === target.mentorId);
    if (!mentor) return { ok: false, error: 'Mentor not found.' };

    if (decision === 'Accepted' && mentor.activeStudents >= mentor.maxStudents) {
      pushToast(
        'Cannot accept — Capacity full',
        `You have reached your monthly cap of ${mentor.maxStudents} active mentees.`,
        'red'
      );
      return { ok: false, error: 'Capacity full.' };
    }

    setRequests((prev) =>
      prev.map((req) =>
        req.id === requestId
          ? {
              ...req,
              status: decision,
              updatedAt: 'Today',
              unreadCount: decision === 'Accepted' ? 1 : 0,
            }
          : req
      )
    );

    if (decision === 'Accepted') {
      setMentors((prev) =>
        prev.map((m) =>
          m.id === target.mentorId ? { ...m, activeStudents: m.activeStudents + 1 } : m
        )
      );
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-${Date.now()}`,
          requestId,
          senderRole: 'mentor',
          senderName: mentor.name,
          text: `Hi ${target.studentName.split(' ')[0]}, glad to connect! What are you currently exploring in ${mentor.field} engineering?`,
          timestamp: 'Just now',
        },
      ]);
      pushToast(
        'Request accepted · Chat unlocked',
        `1:1 conversation with ${target.studentName} is now active.`,
        'green'
      );
    } else {
      pushToast('Request declined', `${target.studentName} will see the update in My requests.`, 'yellow');
    }

    return { ok: true };
  };

  const sendChatMessage: CircuitContextValue['sendChatMessage'] = (requestId, text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const req = requests.find((r) => r.id === requestId);
    if (!req || req.status !== 'Accepted' || req.blockedBy) return;

    const senderRole: 'student' | 'mentor' = persona === 'mentor' ? 'mentor' : 'student';
    const mentor = mentors.find((m) => m.id === req.mentorId);
    const senderName = senderRole === 'mentor' ? mentor?.name || 'Mentor' : req.studentName;

    setMessages((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}`,
        requestId,
        senderRole,
        senderName,
        text: trimmed,
        timestamp: 'Just now',
      },
    ]);

    setRequests((prev) =>
      prev.map((r) =>
        r.id === requestId ? { ...r, updatedAt: 'Just now', unreadCount: 0 } : r
      )
    );
  };

  const blockConversation: CircuitContextValue['blockConversation'] = (requestId) => {
    const role: 'student' | 'mentor' = persona === 'mentor' ? 'mentor' : 'student';
    setRequests((prev) =>
      prev.map((r) => (r.id === requestId ? { ...r, blockedBy: role } : r))
    );
    pushToast('Conversation blocked', 'No further messages can be sent in this thread.', 'red');
  };

  const submitSafetyReport: CircuitContextValue['submitSafetyReport'] = ({
    requestId,
    reportedUserName,
    reason,
    notes,
    includeChatContext,
  }) => {
    const req = requests.find((r) => r.id === requestId);
    const threadMsgs = messages.filter((m) => m.requestId === requestId);
    const excerpt = includeChatContext
      ? threadMsgs.slice(-3).map((m) => `${m.senderName}: ${m.text}`)
      : ['Chat context omitted by reporter'];

    const reporterRole: 'student' | 'mentor' = persona === 'mentor' ? 'mentor' : 'student';
    const reporterName =
      reporterRole === 'mentor'
        ? mentors.find((m) => m.id === req?.mentorId)?.name || 'Mentor'
        : `${student.name} (Student · ${student.academicLevel})`;

    const newReport: SafetyReport = {
      id: `rep-${Date.now().toString().slice(-4)}`,
      requestId,
      reporterName,
      reporterRole,
      reportedUserName,
      reason,
      notes: notes || 'Submitted from private 1:1 chat moderation tools.',
      chatExcerpt: excerpt,
      createdAt: 'Just now',
      status: 'Open',
    };

    setReports((prev) => [newReport, ...prev]);
    pushToast('Report received by Admin', 'Moderation review logged with context.', 'yellow');
  };

  const reviewMentorApplication: CircuitContextValue['reviewMentorApplication'] = (
    mentorId,
    decision
  ) => {
    const target = mentors.find((m) => m.id === mentorId);
    setMentors((prev) =>
      prev.map((m) => (m.id === mentorId ? { ...m, status: decision } : m))
    );
    if (target) {
      pushToast(
        decision === 'approved' ? 'Mentor approved & live' : 'Application rejected',
        decision === 'approved'
          ? `${target.name} is now visible in Explore mentors.`
          : `${target.name} stays hidden from students.`,
        decision === 'approved' ? 'green' : 'red'
      );
    }
  };

  const resolveSafetyReport: CircuitContextValue['resolveSafetyReport'] = (reportId) => {
    setReports((prev) =>
      prev.map((r) => (r.id === reportId ? { ...r, status: 'Reviewed' } : r))
    );
    pushToast('Report marked reviewed', 'Safety queue updated.', 'green');
  };

  const updateActiveMentorLimit: CircuitContextValue['updateActiveMentorLimit'] = (
    mentorId,
    maxStudents
  ) => {
    setMentors((prev) =>
      prev.map((m) => (m.id === mentorId ? { ...m, maxStudents } : m))
    );
    pushToast('Monthly capacity updated', `Set to ${maxStudents} active mentees.`, 'yellow');
  };

  const resetDemoState = () => {
    setStudent(INITIAL_STUDENT);
    setMentors(INITIAL_MENTORS);
    setActiveMentorId('men-02');
    setActiveProfileMentorId('men-02');
    setSavedMentorIds([]);
    setRequests(INITIAL_REQUESTS);
    setMessages(INITIAL_MESSAGES);
    setReports(INITIAL_REPORTS);
    setSelectedFieldFilter('All');
    setSearchQuery('');
    setActiveChatRequestId('req-01');
    pushToast('Demo state reset', 'Initial Nigeria MEP pilot dataset restored.', 'yellow');
  };

  return (
    <CircuitContext.Provider
      value={{
        route,
        setRoute,
        persona,
        setPersona,
        student,
        mentors,
        activeMentorId,
        setActiveMentorId,
        activeProfileMentorId,
        setActiveProfileMentorId,
        openMentorProfile,
        savedMentorIds,
        toggleSaveMentor,
        requests,
        messages,
        reports,
        selectedFieldFilter,
        setSelectedFieldFilter,
        searchQuery,
        setSearchQuery,
        selectedMentorForModal,
        setSelectedMentorForModal,
        authModalMode,
        setAuthModalMode,
        activeChatRequestId,
        setActiveChatRequestId,
        toasts,
        pushToast,
        completeStudentOnboarding,
        submitNewMentorApplication,
        sendMentorshipRequest,
        respondToRequest,
        sendChatMessage,
        blockConversation,
        submitSafetyReport,
        reviewMentorApplication,
        resolveSafetyReport,
        updateActiveMentorLimit,
        resetDemoState,
      }}
    >
      {children}
    </CircuitContext.Provider>
  );
};

export function useCircuit(): CircuitContextValue {
  const ctx = useContext(CircuitContext);
  if (!ctx) throw new Error('useCircuit must be used within CircuitProvider');
  return ctx;
}
