export type ComplaintStatus = 'New' | 'Verified' | 'Assigned' | 'In Progress' | 'Resolved' | 'Closed' | 'Routed' | 'Exception' | 'On Hold';
export type PriorityLevel = 'High' | 'Medium' | 'Low' | 'Critical';
export type PortalType = 'citizen' | 'call-center' | 'officer' | 'admin';

export interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  author: string;
  status: ComplaintStatus;
}

export interface Complaint {
  id: string; // e.g. GP2025-0001234 or CP2025-0001234
  title: string;
  category: string;
  department: string;
  priority: PriorityLevel;
  status: ComplaintStatus;
  submittedOn: string;
  updatedOn: string;
  location: string;
  description: string;
  callerName?: string;
  callerPhone?: string;
  aiConfidence?: number;
  sentiment?: 'Positive' | 'Neutral' | 'Negative';
  duplicateFound?: boolean;
  audioDuration?: string;
  attachments?: string[];
  timeline: TimelineEvent[];
  assignedOfficer?: {
    name: string;
    designation: string;
    contact?: string;
  };
  resolutionNotes?: string;
  feedback?: {
    rating: number;
    comment: string;
    submittedAt: string;
  };
}

export interface CallCenterCall {
  id: string;
  callId: string;
  callerName: string;
  phoneNumber: string;
  duration: string;
  status: 'Live' | 'Incoming' | 'Completed' | 'Failed';
  aiSummary: string;
  recommendedDepartment: string;
  aiConfidence: number;
  detectedIssue: string;
  detectedCategory: string;
  priority: PriorityLevel;
  sentiment: 'Positive' | 'Neutral' | 'Negative';
  duplicateStatus: string;
  routingStatus: string;
  routingTarget: string;
  transcript?: { speaker: string; text: string; time: string }[];
}

export interface CallCenterException {
  id: string;
  complaintId: string;
  type: 'Low Confidence' | 'Transcription Failed' | 'Conflicting Depts.' | 'Processing Failed' | 'Emergency Case';
  reason: string;
  caller: string;
  priority: PriorityLevel;
  aiConfidence: string;
  createdOn: string;
}

export interface NotificationItem {
  id: string;
  complaintId?: string;
  type: 'assigned' | 'status_change' | 'resolved' | 'reminder' | 'closed' | 'high_priority' | 'routed' | 'exception' | 'transcription_failed' | 'system_update' | 'sla_breach' | 'user_created' | 'dept_mapping' | 'maintenance';
  category?: 'System' | 'Complaints' | 'SLA & Escalations' | 'User Management' | 'Department Management';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
}

export interface AdminUserItem {
  id: string;
  name: string;
  contact: string;
  role: 'Citizen' | 'Call Center Exec.' | 'Officer' | 'Supervisor' | 'Administrator';
  department: string;
  status: 'Active' | 'Inactive';
  registeredOn: string;
  lastActive: string;
}

export interface AdminDepartmentItem {
  id: string;
  departmentName: string;
  deptCode: string;
  officers: number;
  supervisors: number;
  activeComplaints: number;
  slaPerformance: string;
  status: 'Active' | 'Inactive';
}

export interface AdminAuditLogItem {
  id: string;
  timestamp: string;
  user: string;
  role: string;
  action: string;
  details: string;
  ipAddress: string;
  status: 'Success' | 'Failed';
  performedBy?: string;
  entityAffected?: string;
  actionType?: 'Create' | 'Update' | 'Escalation' | 'Delete';
}

export interface AdminComplaintItem {
  id: string;
  citizenName: string;
  category: string;
  department: string;
  submittedOn: string;
  slaStatus: string;
  priority: 'Urgent' | 'High' | 'Medium' | 'Low';
  status: 'New' | 'In Progress' | 'Overdue' | 'Resolved';
}

export interface AdminSLAItem {
  id: string;
  department: string;
  targetSLA: string;
  complianceRate: string;
  activeBreaches: number;
  avgResolutionTime: string;
  escalationLevel: string;
}

export interface AdminExecutivePerformance {
  id: string;
  executiveName: string;
  callsHandled: number;
  complaintsCreated: number;
  avgHandlingTime: string;
  performance: string;
  status: 'Online' | 'Offline' | 'Away';
}

export interface AdminBreachedSLAItem {
  id: string;
  complaintId: string;
  issue: string;
  department: string;
  assignedOfficer: string;
  slaBreachedOn: string;
  overdueBy: string;
}

export interface UserProfile {
  fullName: string;
  email: string;
  mobileNumber: string;
  address: string;
  role: string;
  avatarInitials: string;
  joinedDate: string;
  status?: 'Available' | 'Busy' | 'On Call' | 'Offline' | 'Active';
  portalType?: PortalType;
}

export type PageRoute = 
  | 'landing' 
  | 'login' 
  | 'register' 
  | 'dashboard' 
  | 'raise-complaint' 
  | 'my-complaints' 
  | 'complaint-details' 
  | 'notifications' 
  | 'profile' 
  | 'services' 
  | 'about' 
  | 'help'
  | 'live-calls'
  | 'complaints'
  | 'exceptions'
  | 'user-management'
  | 'department-management'
  | 'call-center-management'
  | 'complaint-management'
  | 'sla-escalations'
  | 'audit-logs'
  | 'admin-notifications'
  | 'admin-profile'
  | 'my-assignments'
  | 'officer-complaint-details'
  | 'officer-notifications'
  | 'officer-profile';

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  complaintCard?: {
    id: string;
    title: string;
    status: ComplaintStatus;
    department: string;
    updatedOn: string;
  };
  actionChips?: string[];
}
