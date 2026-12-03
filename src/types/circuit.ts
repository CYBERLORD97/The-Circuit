export type MepField = 'Mechanical' | 'Electrical' | 'Plumbing';

export type AcademicLevel =
  | '100 Level'
  | '200 Level'
  | '300 Level'
  | '400 Level'
  | '500 Level'
  | 'Recent Grad / NYSC';

export type VerificationStatus = 'pending' | 'approved' | 'rejected';

export type RequestStatus = 'Pending' | 'Accepted' | 'Declined';

export type AppRoute =
  | 'discover'
  | 'mentors'
  | 'profile'
  | 'dashboard'
  | 'chat'
  | 'mentor-portal'
  | 'admin';

export type PersonaRole = 'student' | 'mentor' | 'admin';

export interface Mentor {
  id: string;
  name: string;
  role: string;
  employer: string;
  city: string;
  field: MepField;
  yearsExperience: number;
  bio: string;
  careerHighlight: string;
  specialties: string[];
  maxStudents: number;
  activeStudents: number;
  status: VerificationStatus;
  linkedinUrl: string;
  registrationId: string;
  responseSla: string;
  lastActive: string;
  isOnline: boolean;
  photoUrl: string;
  photoFocus?: string;
  initials: string;
  sessionsCompleted: number;
}

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  university: string;
  academicLevel: AcademicLevel;
  fieldOfInterest: MepField;
  isAdultConfirmed: boolean;
  onboarded: boolean;
  lastActive: string;
  photoUrl: string;
}

export interface MentorshipRequest {
  id: string;
  studentId: string;
  studentName: string;
  studentUniversity: string;
  studentLevel: AcademicLevel;
  studentField: MepField;
  studentLastActive: string;
  mentorId: string;
  message: string;
  status: RequestStatus;
  createdAt: string;
  updatedAt: string;
  unreadCount: number;
  blockedBy: 'student' | 'mentor' | null;
}

export interface ChatMessage {
  id: string;
  requestId: string;
  senderRole: 'student' | 'mentor';
  senderName: string;
  text: string;
  timestamp: string;
}

export interface SafetyReport {
  id: string;
  requestId: string;
  reporterName: string;
  reporterRole: 'student' | 'mentor';
  reportedUserName: string;
  reason: string;
  notes: string;
  chatExcerpt: string[];
  createdAt: string;
  status: 'Open' | 'Reviewed';
}
