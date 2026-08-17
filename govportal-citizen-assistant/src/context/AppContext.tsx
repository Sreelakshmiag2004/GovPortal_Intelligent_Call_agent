import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Complaint,
  NotificationItem,
  PageRoute,
  UserProfile,
  ChatMessage,
  PriorityLevel,
  PortalType,
  CallCenterCall,
  CallCenterException
} from '../types';
import { INITIAL_COMPLAINTS, INITIAL_NOTIFICATIONS, INITIAL_USER } from '../data/mockData';
import {
  CALL_CENTER_USER,
  CALL_CENTER_COMPLAINTS,
  CALL_CENTER_EXCEPTIONS,
  CALL_CENTER_LIVE_CALLS,
  CALL_CENTER_NOTIFICATIONS
} from '../data/callCenterData';
import {
  ADMIN_USER,
  ADMIN_NOTIFICATIONS_LIST
} from '../data/adminData';
import {
  OFFICER_USER,
  OFFICER_NOTIFICATIONS_LIST
} from '../data/officerData';

export interface ComplaintDraft {
  step:
    | 'method-selection'
    | 'voice-recording'
    | 'text-description'
    | 'record'
    | 'ai-processing'
    | 'review'
    | 'success';

  mode: 'voice' | 'text';
  recordingTime: number;
  isRecording: boolean;
  isPaused: boolean;
  audioBlobUrl?: string;

  issueTitle: string;
  category: string;
  department: string;
  priority: PriorityLevel;
  location: string;
  description: string;
  attachments: string[];

  submittedComplaintId?: string;
}

interface AppContextType {
  currentRoute: PageRoute;
  portalType: PortalType;

  selectedComplaintId: string | null;
  selectedCallId: string;
  selectedExceptionId: string | null;

  user: UserProfile | null;

  complaints: Complaint[];
  callCenterComplaints: Complaint[];
  liveCalls: CallCenterCall[];
  exceptions: CallCenterException[];

  notifications: NotificationItem[];
  callCenterNotifications: NotificationItem[];
  adminNotifications: NotificationItem[];
  officerNotifications: NotificationItem[];

  unreadNotificationCount: number;

  complaintDraft: ComplaintDraft;

  isChatOpen: boolean;
  isChatMinimized: boolean;
  chatMessages: ChatMessage[];

  isSidebarCollapsed: boolean;

  redirectTarget: {
    route: PageRoute;
    complaintId?: string;
  } | null;

  navigate: (route: PageRoute, complaintId?: string) => void;
  goBack: () => void;

  setPortalType: (portal: PortalType) => void;
  setSelectedComplaintId: (id: string | null) => void;
  setSelectedCallId: (id: string) => void;
  setSelectedExceptionId: (id: string | null) => void;

  setUser: (user: UserProfile | null) => void;

  setRedirectTarget: (
    target: {
      route: PageRoute;
      complaintId?: string;
    } | null
  ) => void;

  toggleSidebarCollapse: () => void;

  login: (credentials?: {
    emailOrPhone: string;
    password?: string;
    portalPreference?: PortalType;
  }) => void;

  logout: () => void;

  switchPortal: (targetPortal: PortalType) => void;

  setComplaintDraft: React.Dispatch<
    React.SetStateAction<ComplaintDraft>
  >;

  resetComplaintDraft: () => void;

  simulateAIProcessing: (cb?: () => void) => void;

  submitComplaint: () => string;

  addComplaintFeedback: (
    complaintId: string,
    rating: number,
    comment: string
  ) => void;

  markAllNotificationsRead: () => void;
  markNotificationAsRead: (id: string) => void;

  setIsChatOpen: (open: boolean) => void;
  setIsChatMinimized: (minimized: boolean) => void;

  toggleChat: () => void;

  sendChatMessage: (text: string) => void;

  handleChatAction: (actionText: string) => void;

  endLiveCall: (callId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {

  const getInitialRoute = (): PageRoute => {
    if (
      typeof window !== 'undefined' &&
      window.location.hash
    ) {
      const hash = window.location.hash
        .replace(/^#/, '')
        .split('?')[0];

      if (
        [
          'landing',
          'login',
          'register',
          'dashboard',
          'raise-complaint',
          'my-complaints',
          'complaint-details',
          'notifications',
          'profile',
          'services',
          'about',
          'help',
          'live-calls',
          'complaints',
          'exceptions'
        ].includes(hash)
      ) {
        return hash as PageRoute;
      }
    }

    return 'landing';
  };

  const initialRoute = getInitialRoute();

  const [currentRoute, setCurrentRoute] =
    useState<PageRoute>(initialRoute);

  const [portalType, setPortalType] =
    useState<PortalType>('citizen');

  const [redirectTarget, setRedirectTarget] =
    useState<{
      route: PageRoute;
      complaintId?: string;
    } | null>(null);

  const [historyStack, setHistoryStack] =
    useState<
      {
        route: PageRoute;
        complaintId?: string;
      }[]
    >([
      {
        route: initialRoute
      }
    ]);

  const [selectedComplaintId, setSelectedComplaintId] =
    useState<string | null>('CP2025-0001234');

  const [selectedCallId, setSelectedCallId] =
    useState<string>('call-1');

  const [selectedExceptionId, setSelectedExceptionId] =
    useState<string | null>('exc-1');

  const [user, setUser] =
    useState<UserProfile | null>(null);

  const [isSidebarCollapsed, setIsSidebarCollapsed] =
    useState<boolean>(false);

  const [complaints, setComplaints] =
    useState<Complaint[]>(() => {
      const saved = localStorage.getItem(
        'govportal_complaints'
      );

      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          // Ignore invalid stored data
        }
      }

      return INITIAL_COMPLAINTS;
    });

  const [callCenterComplaints, setCallCenterComplaints] =
    useState<Complaint[]>(
      CALL_CENTER_COMPLAINTS
    );

  const [liveCalls, setLiveCalls] =
    useState<CallCenterCall[]>(
      CALL_CENTER_LIVE_CALLS
    );

  const [exceptions, setExceptions] =
    useState<CallCenterException[]>(
      CALL_CENTER_EXCEPTIONS
    );

  const [notifications, setNotifications] =
    useState<NotificationItem[]>(
      INITIAL_NOTIFICATIONS
    );

  const [callCenterNotifications, setCallCenterNotifications] =
    useState<NotificationItem[]>(
      CALL_CENTER_NOTIFICATIONS
    );

  const [adminNotifications, setAdminNotifications] =
    useState<NotificationItem[]>(
      ADMIN_NOTIFICATIONS_LIST
    );

  const [officerNotifications, setOfficerNotifications] =
    useState<NotificationItem[]>(
      OFFICER_NOTIFICATIONS_LIST
    );

  /*
   * Complaint Draft State
   *
   * IMPORTANT:
   * Do not put demo complaint values here.
   * Voice/Text AI results will populate these fields.
   */
  const initialDraft: ComplaintDraft = {
    step: 'method-selection',
    mode: 'voice',
    recordingTime: 0,
    isRecording: false,
    isPaused: false,

    issueTitle: '',
    category: '',
    department: '',
    priority: 'Medium',
    location: '',
    description: '',
    attachments: []
  };

  const [complaintDraft, setComplaintDraft] =
    useState<ComplaintDraft>(initialDraft);

  /*
   * Chatbot State
   */
  const [isChatOpen, setIsChatOpen] =
    useState(false);

  const [isChatMinimized, setIsChatMinimized] =
    useState(false);

  const [chatMessages, setChatMessages] =
    useState<ChatMessage[]>([
      {
        id: 'm1',
        sender: 'bot',
        text:
          "Hello! 👋\nI'm your GovPortal Assistant. How can I help you today?",
        timestamp: 'Today, 10:00 AM',
        actionChips: [
          'Track my complaint',
          'Raise a new complaint',
          'How does the process work?',
          'Other queries'
        ]
      }
    ]);

  const isPublicRoute = (route: PageRoute) =>
    [
      'landing',
      'login',
      'register',
      'services',
      'about',
      'help'
    ].includes(route);

  /*
   * Browser History
   */
  useEffect(() => {
    if (
      !window.history.state ||
      !window.history.state.route
    ) {
      window.history.replaceState(
        {
          route: initialRoute
        },
        '',
        window.location.hash || '#landing'
      );
    }

    const handlePopState = (
      event: PopStateEvent
    ) => {
      const targetRoute =
        event.state &&
        event.state.route
          ? (event.state.route as PageRoute)
          : (
              (
                window.location.hash
                  .replace(/^#/, '')
                  .split('?')[0] as PageRoute
              ) || 'landing'
            );

      const isPublic =
        isPublicRoute(targetRoute);

      if (!user && !isPublic) {
        window.history.replaceState(
          {
            route: 'landing'
          },
          '',
          '#landing'
        );

        setCurrentRoute('landing');
        return;
      }

      if (
        event.state &&
        event.state.route
      ) {
        setCurrentRoute(
          event.state.route
        );

        if (event.state.complaintId) {
          setSelectedComplaintId(
            event.state.complaintId
          );
        }
      } else {
        setCurrentRoute(
          targetRoute || 'landing'
        );
      }
    };

    window.addEventListener(
      'popstate',
      handlePopState
    );

    return () =>
      window.removeEventListener(
        'popstate',
        handlePopState
      );
  }, [user]);

  /*
   * Navigation
   */
  const navigate = (
    route: PageRoute,
    complaintId?: string
  ) => {
    if (
      !user &&
      !isPublicRoute(route)
    ) {
      setRedirectTarget({
        route,
        complaintId
      });

      setCurrentRoute('login');

      setHistoryStack(prev => [
        ...prev,
        {
          route: 'login'
        }
      ]);

      window.history.pushState(
        {
          route: 'login'
        },
        '',
        '#login'
      );

      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });

      return;
    }

    if (complaintId) {
      setSelectedComplaintId(
        complaintId
      );
    }

    setCurrentRoute(route);

    setHistoryStack(prev => [
      ...prev,
      {
        route,
        complaintId
      }
    ]);

    window.history.pushState(
      {
        route,
        complaintId
      },
      '',
      `#${route}${
        complaintId
          ? `?id=${complaintId}`
          : ''
      }`
    );

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  /*
   * Back Navigation
   */
  const goBack = () => {
    if (historyStack.length > 1) {
      const nextStack = [
        ...historyStack
      ];

      nextStack.pop();

      const prev =
        nextStack[
          nextStack.length - 1
        ];

      setHistoryStack(
        nextStack
      );

      if (
        !user &&
        !isPublicRoute(prev.route)
      ) {
        setCurrentRoute(
          'landing'
        );

        window.history.replaceState(
          {
            route: 'landing'
          },
          '',
          '#landing'
        );
      } else {
        setCurrentRoute(
          prev.route
        );

        if (prev.complaintId) {
          setSelectedComplaintId(
            prev.complaintId
          );
        }

        window.history.back();
      }
    } else {
      navigate('landing');
    }
  };

  /*
   * Login identification logic
   */
  const login = (
    credentials?: {
      emailOrPhone: string;
      password?: string;
      portalPreference?: PortalType;
    }
  ) => {
    const rawInput =
      (
        credentials?.emailOrPhone ||
        ''
      )
        .trim()
        .toLowerCase();

    const cleanDigits =
      rawInput.replace(
        /\D/g,
        ''
      );

    /*
     * Officer credentials
     */
    const isOfficerCandidate =
      credentials?.portalPreference ===
        'officer' ||
      rawInput.includes('officer') ||
      rawInput.includes('pwd') ||
      rawInput.includes(
        'priya.sharma@pwd.gov.in'
      ) ||
      rawInput.includes(
        'pwd.gov.in'
      ) ||
      rawInput.includes(
        'pwd-eng'
      ) ||
      rawInput.includes(
        'engineer'
      );

    /*
     * Admin credentials
     */
    const isAdminCandidate =
      credentials?.portalPreference ===
        'admin' ||
      rawInput.includes('admin') ||
      rawInput.includes('raj') ||
      rawInput.includes(
        'raj.kumar'
      ) ||
      rawInput.includes(
        'administrator'
      ) ||
      rawInput ===
        'raj.kumar@gov.in' ||
      cleanDigits ===
        '9811122334';

    /*
     * Call Center credentials
     */
    const isCallCenterCandidate =
      credentials?.portalPreference ===
        'call-center' ||
      rawInput.includes(
        'callcenter'
      ) ||
      rawInput.includes(
        'call-center'
      ) ||
      rawInput.includes(
        'executive'
      ) ||
      rawInput.includes(
        'agent'
      ) ||
      rawInput.includes(
        'intake'
      ) ||
      rawInput ===
        'callcenter@gov.in';

    let targetPortal: PortalType =
      'citizen';

    let targetUser: UserProfile =
      INITIAL_USER;

    let defaultComplaintId =
      'GP2025-0001234';

    if (isOfficerCandidate) {
      targetPortal =
        'officer';

      targetUser =
        OFFICER_USER;

      defaultComplaintId =
        'CP2025-0001234';

    } else if (isAdminCandidate) {
      targetPortal =
        'admin';

      targetUser =
        ADMIN_USER;

      defaultComplaintId =
        'GP2025-0001234';

    } else if (
      isCallCenterCandidate
    ) {
      targetPortal =
        'call-center';

      targetUser =
        CALL_CENTER_USER;

      defaultComplaintId =
        'CP2025-0001234';

    } else {
      targetPortal =
        'citizen';

      targetUser =
        INITIAL_USER;

      defaultComplaintId =
        'GP2025-0001234';
    }

    setPortalType(
      targetPortal
    );

    setUser(
      targetUser
    );

    setSelectedComplaintId(
      defaultComplaintId
    );

    const dest =
      redirectTarget;

    setRedirectTarget(
      null
    );

    if (
      dest &&
      dest.route &&
      ![
        'landing',
        'login',
        'register'
      ].includes(dest.route)
    ) {
      if (dest.complaintId) {
        setSelectedComplaintId(
          dest.complaintId
        );
      }

      setCurrentRoute(
        dest.route
      );

      setHistoryStack([
        {
          route: 'landing'
        },
        {
          route: dest.route,
          complaintId:
            dest.complaintId
        }
      ]);

      window.history.replaceState(
        {
          route:
            dest.route,
          complaintId:
            dest.complaintId
        },
        '',
        `#${dest.route}${
          dest.complaintId
            ? `?id=${dest.complaintId}`
            : ''
        }`
      );

      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });

    } else {
      setCurrentRoute(
        'dashboard'
      );

      setHistoryStack([
        {
          route: 'landing'
        },
        {
          route: 'dashboard'
        }
      ]);

      window.history.replaceState(
        {
          route: 'dashboard'
        },
        '',
        '#dashboard'
      );

      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };

  /*
   * Switch Portal
   */
  const switchPortal = (
    targetPortal: PortalType
  ) => {
    setPortalType(
      targetPortal
    );

    if (
      targetPortal ===
      'officer'
    ) {
      setUser(
        OFFICER_USER
      );

      setSelectedComplaintId(
        'CP2025-0001234'
      );

    } else if (
      targetPortal ===
      'admin'
    ) {
      setUser(
        ADMIN_USER
      );

      setSelectedComplaintId(
        'GP2025-0001234'
      );

    } else if (
      targetPortal ===
      'call-center'
    ) {
      setUser(
        CALL_CENTER_USER
      );

      setSelectedComplaintId(
        'CP2025-0001234'
      );

    } else {
      setUser(
        INITIAL_USER
      );

      setSelectedComplaintId(
        'GP2025-0001234'
      );
    }

    navigate(
      'dashboard'
    );
  };

  /*
   * Logout
   */
  const logout = () => {
    setUser(null);

    setRedirectTarget(null);

    setHistoryStack([
      {
        route: 'landing'
      }
    ]);

    setCurrentRoute(
      'landing'
    );

    window.history.replaceState(
      {
        route: 'landing'
      },
      '',
      '#landing'
    );

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  /*
   * Sidebar
   */
  const toggleSidebarCollapse =
    () => {
      setIsSidebarCollapsed(
        prev => !prev
      );
    };

  /*
   * Reset Complaint Draft
   */
  const resetComplaintDraft =
    () => {
      setComplaintDraft({
        step:
          'method-selection',

        mode:
          'voice',

        recordingTime:
          0,

        isRecording:
          false,

        isPaused:
          false,

        issueTitle:
          '',

        category:
          '',

        department:
          '',

        priority:
          'Medium',

        location:
          '',

        description:
          '',

        attachments:
          []
      });
    };

  /*
   * AI Processing
   *
   * IMPORTANT:
   * This does NOT inject fake complaint data.
   *
   * The actual AI/backend integration populates
   * issueTitle/category/department/priority/location/
   * description before moving to review.
   */
  const simulateAIProcessing = (
    onComplete?: () => void
  ) => {
    setComplaintDraft(
      prev => ({
        ...prev,
        step:
          'ai-processing'
      })
    );

    setTimeout(() => {
      setComplaintDraft(
        prev => ({
          ...prev,
          step:
            'review'
        })
      );

      if (onComplete) {
        onComplete();
      }
    }, 2800);
  };

  /*
   * Submit Complaint
   */
  const submitComplaint =
    (): string => {
      const newIdNumber =
        Math.floor(
          1000 +
            Math.random() *
              9000
        );

      const newId =
        `GP2025-000${newIdNumber}`;

      const now =
        new Date();

      const formattedDate =
        `${now.getDate()} ${now.toLocaleString(
          'default',
          {
            month: 'short'
          }
        )} ${now.getFullYear()}, ${now.toLocaleTimeString(
          [],
          {
            hour: '2-digit',
            minute: '2-digit'
          }
        )}`;

      const newComplaint:
        Complaint = {
          id: newId,

          title:
            complaintDraft.issueTitle ||
            'Citizen Complaint',

          category:
            complaintDraft.category ||
            'Unclassified',

          department:
            complaintDraft.department ||
            'Central Intake',

          priority:
            complaintDraft.priority ||
            'Medium',

          status:
            'New',

          submittedOn:
            formattedDate,

          updatedOn:
            formattedDate,

          location:
            complaintDraft.location ||
            '',

          description:
            complaintDraft.description ||
            'No description provided.',

          audioDuration:
            complaintDraft.mode ===
            'voice'
              ? '00:25'
              : undefined,

          attachments:
            complaintDraft.attachments,

          timeline: [
            {
              id:
                `t-${Date.now()}`,

              title:
                'Complaint registered successfully.',

              description:
                'Submitted via GovPortal Web.',

              timestamp:
                formattedDate,

              author:
                'GovPortal System',

              status:
                'New'
            }
          ],

          assignedOfficer: {
            name:
              'Desk Officer Assigned',

            designation:
              'Central Intake Desk'
          }
        };

      const updatedComplaints =
        [
          newComplaint,
          ...complaints
        ];

      setComplaints(
        updatedComplaints
      );

      localStorage.setItem(
        'govportal_complaints',
        JSON.stringify(
          updatedComplaints
        )
      );

      const newNotification:
        NotificationItem = {
          id:
            `n-${Date.now()}`,

          complaintId:
            newId,

          type:
            'assigned',

          title:
            'Complaint Registered',

          message:
            `Your complaint ${newId} has been submitted successfully and is queued for verification.`,

          timestamp:
            'Just now',

          isRead:
            false
        };

      setNotifications(
        prev => [
          newNotification,
          ...prev
        ]
      );

      setComplaintDraft(
        prev => ({
          ...prev,

          step:
            'success',

          submittedComplaintId:
            newId
        })
      );

      return newId;
    };

  /*
   * Complaint Feedback
   */
  const addComplaintFeedback =
    (
      complaintId: string,
      rating: number,
      comment: string
    ) => {
      const now =
        new Date();

      const formatted =
        `${now.getDate()} ${now.toLocaleString(
          'default',
          {
            month: 'short'
          }
        )} ${now.getFullYear()}, ${now.toLocaleTimeString(
          [],
          {
            hour: '2-digit',
            minute: '2-digit'
          }
        )}`;

      setComplaints(
        prev =>
          prev.map(c => {
            if (
              c.id ===
              complaintId
            ) {
              return {
                ...c,

                feedback: {
                  rating,
                  comment,
                  submittedAt:
                    formatted
                }
              };
            }

            return c;
          })
      );
    };

  /*
   * End Live Call
   */
  const endLiveCall =
    (callId: string) => {
      setLiveCalls(
        prev =>
          prev.map(c =>
            c.id === callId
              ? {
                  ...c,
                  status:
                    'Completed'
                }
              : c
          )
      );
    };

  /*
   * Notification Count
   */
  const unreadNotificationCount =
    portalType ===
    'officer'
      ? officerNotifications.filter(
          n => !n.isRead
        ).length
      : portalType ===
        'admin'
      ? adminNotifications.filter(
          n => !n.isRead
        ).length
      : portalType ===
        'call-center'
      ? callCenterNotifications.filter(
          n => !n.isRead
        ).length
      : notifications.filter(
          n => !n.isRead
        ).length;

  /*
   * Mark All Notifications Read
   */
  const markAllNotificationsRead =
    () => {
      if (
        portalType ===
        'officer'
      ) {
        setOfficerNotifications(
          prev =>
            prev.map(
              n => ({
                ...n,
                isRead:
                  true
              })
            )
        );

      } else if (
        portalType ===
        'admin'
      ) {
        setAdminNotifications(
          prev =>
            prev.map(
              n => ({
                ...n,
                isRead:
                  true
              })
            )
        );

      } else if (
        portalType ===
        'call-center'
      ) {
        setCallCenterNotifications(
          prev =>
            prev.map(
              n => ({
                ...n,
                isRead:
                  true
              })
            )
        );

      } else {
        setNotifications(
          prev =>
            prev.map(
              n => ({
                ...n,
                isRead:
                  true
              })
            )
        );
      }
    };

  /*
   * Mark Single Notification Read
   */
  const markNotificationAsRead =
    (id: string) => {
      if (
        portalType ===
        'officer'
      ) {
        setOfficerNotifications(
          prev =>
            prev.map(
              n =>
                n.id === id
                  ? {
                      ...n,
                      isRead:
                        true
                    }
                  : n
            )
        );

      } else if (
        portalType ===
        'admin'
      ) {
        setAdminNotifications(
          prev =>
            prev.map(
              n =>
                n.id === id
                  ? {
                      ...n,
                      isRead:
                        true
                    }
                  : n
            )
        );

      } else if (
        portalType ===
        'call-center'
      ) {
        setCallCenterNotifications(
          prev =>
            prev.map(
              n =>
                n.id === id
                  ? {
                      ...n,
                      isRead:
                        true
                    }
                  : n
            )
        );

      } else {
        setNotifications(
          prev =>
            prev.map(
              n =>
                n.id === id
                  ? {
                      ...n,
                      isRead:
                        true
                    }
                  : n
            )
        );
      }
    };

  /*
   * Chat
   */
  const toggleChat =
    () => {
      setIsChatOpen(
        prev => !prev
      );

      setIsChatMinimized(
        false
      );
    };

  const sendChatMessage =
    (text: string) => {
      if (
        !text.trim()
      ) {
        return;
      }

      const userMsg:
        ChatMessage = {
          id:
            `msg-${Date.now()}`,

          sender:
            'user',

          text:
            text.trim(),

          timestamp:
            new Date().toLocaleTimeString(
              [],
              {
                hour:
                  '2-digit',

                minute:
                  '2-digit'
              }
            )
        };

      setChatMessages(
        prev => [
          ...prev,
          userMsg
        ]
      );

      setTimeout(() => {
        handleBotResponse(
          text.trim()
        );
      }, 600);
    };

  const handleChatAction =
    (actionText: string) => {
      sendChatMessage(
        actionText
      );
    };

  const handleBotResponse =
    (userText: string) => {
      const lower =
        userText.toLowerCase();

      const timeStr =
        new Date().toLocaleTimeString(
          [],
          {
            hour:
              '2-digit',

            minute:
              '2-digit'
          }
        );

      if (
        lower.includes(
          'track'
        ) ||
        lower.includes(
          'gp2025-0001234'
        ) ||
        lower.includes(
          'cp2025-0001234'
        ) ||
        lower.includes(
          'status'
        )
      ) {
        const targetComplaint =
          portalType ===
          'call-center'
            ? callCenterComplaints[0]
            : (
                complaints.find(
                  c =>
                    lower.includes(
                      c.id.toLowerCase()
                    )
                ) ||
                complaints[0]
              );

        const botMsg:
          ChatMessage = {
            id:
              `msg-${Date.now()}`,

            sender:
              'bot',

            text:
              `Here is the current status of complaint ${targetComplaint.id}`,

            timestamp:
              timeStr,

            complaintCard: {
              id:
                targetComplaint.id,

              title:
                targetComplaint.title,

              status:
                targetComplaint.status,

              department:
                targetComplaint.department,

              updatedOn:
                targetComplaint.updatedOn
            }
          };

        setChatMessages(
          prev => [
            ...prev,
            botMsg
          ]
        );

      } else if (
        lower.includes(
          'raise'
        ) ||
        lower.includes(
          'new complaint'
        )
      ) {
        const botMsg:
          ChatMessage = {
            id:
              `msg-${Date.now()}`,

            sender:
              'bot',

            text:
              'You can raise a complaint using AI Voice Recording or Text Input. Would you like to launch the complaint submission form?',

            timestamp:
              timeStr,

            actionChips: [
              'Launch Raise Complaint',
              'How does Voice AI work?'
            ]
          };

        setChatMessages(
          prev => [
            ...prev,
            botMsg
          ]
        );

      } else if (
        lower.includes(
          'launch raise complaint'
        )
      ) {
        setIsChatOpen(
          false
        );

        resetComplaintDraft();

        navigate(
          'raise-complaint'
        );

      } else if (
        lower.includes(
          'how does the process work'
        ) ||
        lower.includes(
          'process'
        )
      ) {
        const botMsg:
          ChatMessage = {
            id:
              `msg-${Date.now()}`,

            sender:
              'bot',

            text:
              "The GovPortal resolution lifecycle has 6 stages:\n1. 📝 New (Submission)\n2. 🔍 Verified (Central Intake verification)\n3. 🏢 Assigned (Routed to specific department)\n4. 🛠️ In Progress (Field action & technicians)\n5. ✅ Resolved (Resolution work verified)\n6. 🔒 Closed (Citizen feedback completed)",

            timestamp:
              timeStr,

            actionChips: [
              'Track my complaint',
              'Raise a new complaint'
            ]
          };

        setChatMessages(
          prev => [
            ...prev,
            botMsg
          ]
        );

      } else {
        const botMsg:
          ChatMessage = {
            id:
              `msg-${Date.now()}`,

            sender:
              'bot',

            text:
              'I can help you raise complaints, track ongoing requests, check department contacts, or clarify civic procedures. What would you like to do?',

            timestamp:
              timeStr,

            actionChips: [
              'Track my complaint',
              'Raise a new complaint',
              'Contact Helpdesk'
            ]
          };

        setChatMessages(
          prev => [
            ...prev,
            botMsg
          ]
        );
      }
    };

  return (
    <AppContext.Provider
      value={{
        currentRoute,
        portalType,

        selectedComplaintId,
        selectedCallId,
        selectedExceptionId,

        user,

        complaints,
        callCenterComplaints,
        liveCalls,
        exceptions,

        notifications,
        callCenterNotifications,
        adminNotifications,
        officerNotifications,

        unreadNotificationCount,

        complaintDraft,

        isChatOpen,
        isChatMinimized,
        chatMessages,

        isSidebarCollapsed,

        navigate,
        goBack,

        setPortalType,

        setSelectedComplaintId,
        setSelectedCallId,
        setSelectedExceptionId,

        setUser,

        redirectTarget,
        setRedirectTarget,

        toggleSidebarCollapse,

        login,
        logout,
        switchPortal,

        setComplaintDraft,
        resetComplaintDraft,
        simulateAIProcessing,
        submitComplaint,
        addComplaintFeedback,

        markAllNotificationsRead,
        markNotificationAsRead,

        setIsChatOpen,
        setIsChatMinimized,

        toggleChat,
        sendChatMessage,
        handleChatAction,

        endLiveCall
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context =
    useContext(
      AppContext
    );

  if (!context) {
    throw new Error(
      'useApp must be used within an AppProvider'
    );
  }

  return context;
};