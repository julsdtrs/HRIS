/**
 * Menu & permission types – aligned with backend (Laravel) role/permission structure.
 * Menus are stored in DB; each item has permission key(s) for role-based visibility.
 */

/**
 * @typedef {Object} MenuItem
 * @property {string} id - Unique key (e.g. 'dashboard', 'employee-master')
 * @property {string} label - Display name
 * @property {string} [icon] - Emoji or icon class name
 * @property {string} [route] - Vue route name (for top-level or direct link)
 * @property {string[]} [permissions] - Required permission keys (any one grants access)
 * @property {MenuItem[]} [children] - Submenu items
 */

/** @type {import('vue-router').RouteRecordRaw[]} */
export const ROUTE_NAMES = {
  LOGIN: 'login',
  DASHBOARD: 'dashboard',
  // Employee Management
  EMPLOYEE_MASTER: 'employee-master',
  EMPLOYEE_ADD_EDIT: 'employee-add-edit',
  EMPLOYEE_PROFILE: 'employee-profile',
  EMPLOYMENT_HISTORY: 'employment-history',
  CONTRACT_DETAILS: 'contract-details',
  JOB_ASSIGNMENTS: 'job-assignments',
  EMPLOYEE_DOCUMENTS: 'employee-documents',
  EMPLOYEE_STATUS: 'employee-status',
  ORG_COMPANY: 'org-company',
  ORG_BRANCHES: 'org-branches',
  ORG_DEPARTMENTS: 'org-departments',
  ORG_DIVISIONS: 'org-divisions',
  ORG_POSITIONS: 'org-positions',
  ORG_REPORTING: 'org-reporting',
  ORG_CHART: 'org-chart',
  // Time & Attendance
  DTR: 'dtr',
  CLOCK_IN_OUT: 'clock-in-out',
  SHIFT_SCHEDULING: 'shift-scheduling',
  REST_DAY: 'rest-day',
  OVERTIME_REQUESTS: 'overtime-requests',
  UNDERTIME_LOGS: 'undertime-logs',
  NIGHT_DIFF: 'night-diff',
  HOLIDAY_WORK: 'holiday-work',
  ATTENDANCE_ADJUSTMENTS: 'attendance-adjustments',
  ATTENDANCE_REPORTS: 'attendance-reports',
  // Leave
  LEAVE_TYPES: 'leave-types',
  LEAVE_CREDITS: 'leave-credits',
  LEAVE_APPLICATION: 'leave-application',
  LEAVE_APPROVAL: 'leave-approval',
  LEAVE_CALENDAR: 'leave-calendar',
  LEAVE_CONVERSION: 'leave-conversion',
  LEAVE_BALANCE_REPORTS: 'leave-balance-reports',
  // Payroll
  PAYROLL_PERIOD: 'payroll-period',
  SALARY_STRUCTURE: 'salary-structure',
  EARNINGS_ALLOWANCES: 'earnings-allowances',
  DEDUCTIONS: 'deductions',
  OVERTIME_COMP: 'overtime-comp',
  NIGHT_DIFF_COMP: 'night-diff-comp',
  PAYROLL_GENERATION: 'payroll-generation',
  PAYROLL_APPROVAL: 'payroll-approval',
  PAYSLIP_GENERATION: 'payslip-generation',
  SSS: 'sss',
  PHILHEALTH: 'philhealth',
  PAGIBIG: 'pagibig',
  WHT: 'wht',
  THIRTEENTH_MONTH: '13th-month',
  FINAL_PAY: 'final-pay',
  PAYROLL_REGISTER: 'payroll-register',
  PAYSLIP_REPORTS: 'payslip-reports',
  CONTRIBUTION_REPORTS: 'contribution-reports',
  BANK_FILES: 'bank-files',
  BIR_ALPHALIST: 'bir-alphalist',
  // Performance
  KPI_SETUP: 'kpi-setup',
  PERF_FORMS: 'perf-forms',
  SELF_ASSESSMENT: 'self-assessment',
  MANAGER_REVIEW: 'manager-review',
  FEEDBACK_360: 'feedback-360',
  PERF_RATING: 'perf-rating',
  PERF_HISTORY: 'perf-history',
  PROMOTION_REC: 'promotion-rec',
  // Training
  TRAINING_PROGRAMS: 'training-programs',
  TRAINING_CALENDAR: 'training-calendar',
  TRAINING_REQUESTS: 'training-requests',
  TRAINING_ATTENDANCE: 'training-attendance',
  TRAINING_EVAL: 'training-eval',
  CERTIFICATIONS: 'certifications',
  SKILLS_MATRIX: 'skills-matrix',
  // Recruitment
  JOB_POSTING: 'job-posting',
  APPLICANT_TRACKING: 'applicant-tracking',
  INTERVIEW_SCHEDULING: 'interview-scheduling',
  APPLICANT_EVAL: 'applicant-eval',
  JOB_OFFERS: 'job-offers',
  PRE_EMPLOYMENT: 'pre-employment',
  DOCUMENT_SUBMISSION: 'document-submission',
  ORIENTATION: 'orientation',
  PROBATION: 'probation',
  // Discipline
  INCIDENT_REPORTS: 'incident-reports',
  DISCIPLINARY_ACTIONS: 'disciplinary-actions',
  WRITTEN_WARNINGS: 'written-warnings',
  SUSPENSION: 'suspension',
  TERMINATION: 'termination',
  CASE_HISTORY: 'case-history',
  GRIEVANCE: 'grievance',
  // Health & Safety
  MEDICAL_RECORDS: 'medical-records',
  COMPANY_CLINICS: 'company-clinics',
  ACCIDENT_REPORTS: 'accident-reports',
  SAFETY_TRAINING: 'safety-training',
  COVID_DECLARATIONS: 'covid-declarations',
  INSURANCE: 'insurance',
  // Documents
  EMPLOYEE_FILES: 'employee-files',
  COMPANY_POLICIES: 'company-policies',
  CONTRACTS_AGREEMENTS: 'contracts-agreements',
  TEMPLATES: 'templates',
  VERSION_CONTROL: 'version-control',
  ACCESS_PERMISSIONS: 'access-permissions',
  // User & Access
  USER_ACCOUNTS: 'user-accounts',
  ROLE_MANAGEMENT: 'role-management',
  PERMISSION_MATRIX: 'permission-matrix',
  AUDIT_LOGS: 'audit-logs',
  LOGIN_HISTORY: 'login-history',
  SESSION_MANAGEMENT: 'session-management',
  // System Config
  COMPANY_PROFILE: 'company-profile',
  WORK_SCHEDULES: 'work-schedules',
  HOLIDAY_SETUP: 'holiday-setup',
  SALARY_GRADES: 'salary-grades',
  APPROVAL_WORKFLOWS: 'approval-workflows',
  NOTIFICATION_SETTINGS: 'notification-settings',
  EMAIL_SMS: 'email-sms',
  // Reports
  HR_ANALYTICS: 'hr-analytics',
  CUSTOM_REPORT: 'custom-report',
  EXPORT_REPORTS: 'export-reports',
  SCHEDULED_REPORTS: 'scheduled-reports',
  COMPLIANCE_REPORTS: 'compliance-reports',
  // Integrations
  BIOMETRIC: 'biometric',
  ACCOUNTING: 'accounting',
  GOV_PORTALS: 'gov-portals',
  BANK_APIS: 'bank-apis',
  EMAIL_SMS_GATEWAYS: 'email-sms-gateways',
  // ESS
  ESS_PROFILE: 'ess-profile',
  ESS_PERSONAL_INFO: 'ess-personal-info',
  ESS_PAYSLIPS: 'ess-payslips',
  ESS_LEAVE_OT: 'ess-leave-ot',
  ESS_ATTENDANCE: 'ess-attendance',
  ESS_CERTIFICATES: 'ess-certificates',
  ESS_REQUESTS: 'ess-requests',
  // Help
  KNOWLEDGE_BASE: 'knowledge-base',
  FAQ: 'faq',
  TICKETING: 'ticketing',
  ANNOUNCEMENTS: 'announcements',
  USER_GUIDE: 'user-guide',
  // Audit & Compliance
  DATA_PRIVACY: 'data-privacy',
  CHANGE_LOGS: 'change-logs',
  ACTIVITY_TRACKING: 'activity-tracking',
  DATA_RETENTION: 'data-retention',
  ACCESS_REVIEWS: 'access-reviews',
}

export default {}
