import type {
  Employee, PayrollRecord, AttendanceRecord, LeaveRequest,
  PerformanceReview, KPI, Department, Notification, Activity,
  DashboardStats, SalaryBreakdown, AttendanceSummary,
  LeaveBalance, TeamMember, Report, Document
} from '@/types'

export const currentUser = {
  id: 'emp-001',
  firstName: 'Sarah',
  lastName: 'Al-Rashed',
  email: 'sarah.alrashed@hrmanage.com',
  phone: '+1 (555) 123-4567',
  position: 'HR Manager',
  department: 'Human Resources',
  role: 'admin' as const,
  avatar: '',
}

export const departments: Department[] = [
  { id: 'dept-1', name: 'Engineering', head: 'Ahmed Hassan', employeeCount: 45, budget: 4500000, description: 'Software development and infrastructure' },
  { id: 'dept-2', name: 'Marketing', head: 'Layla Ibrahim', employeeCount: 22, budget: 1800000, description: 'Brand strategy and campaigns' },
  { id: 'dept-3', name: 'Sales', head: 'Omar Farouk', employeeCount: 30, budget: 3200000, description: 'Revenue generation and accounts' },
  { id: 'dept-4', name: 'Human Resources', head: 'Sarah Al-Rashed', employeeCount: 12, budget: 800000, description: 'Talent management and culture' },
  { id: 'dept-5', name: 'Finance', head: 'Nora Al-Saud', employeeCount: 15, budget: 1200000, description: 'Financial planning and analysis' },
  { id: 'dept-6', name: 'Design', head: 'Khalid Al-Otaibi', employeeCount: 18, budget: 1500000, description: 'UI/UX and visual design' },
  { id: 'dept-7', name: 'Operations', head: 'Faisal Al-Qahtani', employeeCount: 25, budget: 2000000, description: 'Logistics and operations' },
  { id: 'dept-8', name: 'Legal', head: 'Maha Al-Abdullah', employeeCount: 8, budget: 600000, description: 'Legal compliance and contracts' },
]

export const employees: Employee[] = [
  {
    id: 'emp-001', firstName: 'Ahmed', lastName: 'Hassan', email: 'ahmed.hassan@hrmanage.com',
    phone: '+1 (555) 111-2233', position: 'Engineering Director', department: 'Engineering',
    status: 'active', employeeId: 'EMP-2024-001', joinDate: '2020-03-15', salary: 185000,
    address: '123 Tech Street, San Francisco, CA', emergencyContact: '+1 (555) 911-2233',
    skills: ['Leadership', 'System Architecture', 'React', 'Node.js', 'Cloud Infrastructure'],
    documents: [],
  },
  {
    id: 'emp-002', firstName: 'Layla', lastName: 'Ibrahim', email: 'layla.ibrahim@hrmanage.com',
    phone: '+1 (555) 222-3344', position: 'Marketing Director', department: 'Marketing',
    status: 'active', employeeId: 'EMP-2024-002', joinDate: '2021-01-10', salary: 165000,
    address: '456 Brand Ave, New York, NY', emergencyContact: '+1 (555) 922-3344',
    skills: ['Marketing Strategy', 'Brand Management', 'Content Strategy', 'Analytics', 'Team Leadership'],
    documents: [],
  },
  {
    id: 'emp-003', firstName: 'Omar', lastName: 'Farouk', email: 'omar.farouk@hrmanage.com',
    phone: '+1 (555) 333-4455', position: 'Sales Manager', department: 'Sales',
    status: 'active', employeeId: 'EMP-2024-003', joinDate: '2022-06-20', salary: 145000,
    address: '789 Revenue Rd, Chicago, IL', emergencyContact: '+1 (555) 933-4455',
    skills: ['Sales Strategy', 'CRM', 'Negotiation', 'Account Management', 'Team Building'],
    documents: [],
  },
  {
    id: 'emp-004', firstName: 'Nora', lastName: 'Al-Saud', email: 'nora.alsaud@hrmanage.com',
    phone: '+1 (555) 444-5566', position: 'Finance Director', department: 'Finance',
    status: 'active', employeeId: 'EMP-2024-004', joinDate: '2019-11-01', salary: 175000,
    address: '321 Money Lane, Boston, MA', emergencyContact: '+1 (555) 944-5566',
    skills: ['Financial Planning', 'Risk Management', 'Auditing', 'Forecasting', 'ERP Systems'],
    documents: [],
  },
  {
    id: 'emp-005', firstName: 'Khalid', lastName: 'Al-Otaibi', email: 'khalid.alotaibi@hrmanage.com',
    phone: '+1 (555) 555-6677', position: 'Design Lead', department: 'Design',
    status: 'active', employeeId: 'EMP-2024-005', joinDate: '2021-08-15', salary: 155000,
    address: '654 Creative Blvd, Los Angeles, CA', emergencyContact: '+1 (555) 955-6677',
    skills: ['UI/UX Design', 'Figma', 'Design Systems', 'Prototyping', 'User Research'],
    documents: [],
  },
  {
    id: 'emp-006', firstName: 'Faisal', lastName: 'Al-Qahtani', email: 'faisal.alqahtani@hrmanage.com',
    phone: '+1 (555) 666-7788', position: 'Operations Head', department: 'Operations',
    status: 'active', employeeId: 'EMP-2024-006', joinDate: '2020-05-10', salary: 160000,
    address: '987 Logistics Dr, Houston, TX', emergencyContact: '+1 (555) 966-7788',
    skills: ['Operations Management', 'Supply Chain', 'Process Optimization', 'Logistics', 'Project Management'],
    documents: [],
  },
  {
    id: 'emp-007', firstName: 'Maha', lastName: 'Al-Abdullah', email: 'maha.alabdullah@hrmanage.com',
    phone: '+1 (555) 777-8899', position: 'Legal Counsel', department: 'Legal',
    status: 'active', employeeId: 'EMP-2024-007', joinDate: '2022-02-28', salary: 170000,
    address: '147 Justice Ct, Washington DC', emergencyContact: '+1 (555) 977-8899',
    skills: ['Corporate Law', 'Contract Negotiation', 'Compliance', 'Risk Assessment', 'IP Law'],
    documents: [],
  },
  {
    id: 'emp-008', firstName: 'Nadia', lastName: 'Youssef', email: 'nadia.youssef@hrmanage.com',
    phone: '+1 (555) 888-9900', position: 'Senior Developer', department: 'Engineering',
    status: 'active', employeeId: 'EMP-2024-008', joinDate: '2023-04-01', salary: 135000,
    address: '258 Code St, Seattle, WA', emergencyContact: '+1 (555) 988-9900',
    skills: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'AWS'],
    documents: [],
  },
  {
    id: 'emp-009', firstName: 'Saeed', lastName: 'Al-Ghamdi', email: 'saeed.alghamdi@hrmanage.com',
    phone: '+1 (555) 999-0011', position: 'Marketing Specialist', department: 'Marketing',
    status: 'on leave', employeeId: 'EMP-2024-009', joinDate: '2023-09-15', salary: 85000,
    address: '369 Campaign Way, Miami, FL', emergencyContact: '+1 (555) 999-1011',
    skills: ['SEO', 'Content Marketing', 'Social Media', 'Analytics', 'Email Marketing'],
    documents: [],
  },
  {
    id: 'emp-010', firstName: 'Hind', lastName: 'Al-Zahrani', email: 'hind.alzahrani@hrmanage.com',
    phone: '+1 (555) 000-1122', position: 'HR Coordinator', department: 'Human Resources',
    status: 'active', employeeId: 'EMP-2024-010', joinDate: '2023-06-01', salary: 72000,
    address: '741 People Dr, Denver, CO', emergencyContact: '+1 (555) 000-2122',
    skills: ['Recruiting', 'Onboarding', 'Employee Relations', 'HRIS', 'Payroll'],
    documents: [],
  },
  {
    id: 'emp-011', firstName: 'Yousef', lastName: 'Al-Khalid', email: 'yousef.alkhalid@hrmanage.com',
    phone: '+1 (555) 111-2234', position: 'Data Analyst', department: 'Engineering',
    status: 'active', employeeId: 'EMP-2024-011', joinDate: '2024-01-10', salary: 95000,
    address: '852 Data Ln, Austin, TX', emergencyContact: '+1 (555) 111-3234',
    skills: ['Python', 'SQL', 'Tableau', 'Machine Learning', 'Statistics'],
    documents: [],
  },
  {
    id: 'emp-012', firstName: 'Lama', lastName: 'Al-Rashid', email: 'lama.alrashid@hrmanage.com',
    phone: '+1 (555) 222-3345', position: 'Accountant', department: 'Finance',
    status: 'active', employeeId: 'EMP-2024-012', joinDate: '2022-10-01', salary: 78000,
    address: '963 Number Crunch Ave, Atlanta, GA', emergencyContact: '+1 (555) 222-4345',
    skills: ['Bookkeeping', 'QuickBooks', 'Financial Reporting', 'Excel', 'Tax Preparation'],
    documents: [],
  },
]

export const attendanceRecords: AttendanceRecord[] = [
  { id: 'att-001', employeeId: 'emp-001', employeeName: 'Ahmed Hassan', department: 'Engineering', date: '2024-06-24', checkIn: '08:45', checkOut: '17:30', status: 'present', hoursWorked: 8.75, overtime: 0.75 },
  { id: 'att-002', employeeId: 'emp-002', employeeName: 'Layla Ibrahim', department: 'Marketing', date: '2024-06-24', checkIn: '09:00', checkOut: '17:15', status: 'present', hoursWorked: 8.25, overtime: 0 },
  { id: 'att-003', employeeId: 'emp-003', employeeName: 'Omar Farouk', department: 'Sales', date: '2024-06-24', checkIn: '09:30', checkOut: '18:00', status: 'late', hoursWorked: 8.5, overtime: 1 },
  { id: 'att-004', employeeId: 'emp-004', employeeName: 'Nora Al-Saud', department: 'Finance', date: '2024-06-24', checkIn: '08:30', checkOut: '16:45', status: 'present', hoursWorked: 8.25, overtime: 0 },
  { id: 'att-005', employeeId: 'emp-005', employeeName: 'Khalid Al-Otaibi', department: 'Design', date: '2024-06-24', checkIn: '09:15', checkOut: '17:00', status: 'present', hoursWorked: 7.75, overtime: 0 },
  { id: 'att-006', employeeId: 'emp-008', employeeName: 'Nadia Youssef', department: 'Engineering', date: '2024-06-24', checkIn: '08:50', checkOut: '17:45', status: 'present', hoursWorked: 8.92, overtime: 0.92 },
  { id: 'att-007', employeeId: 'emp-010', employeeName: 'Hind Al-Zahrani', department: 'Human Resources', date: '2024-06-24', checkIn: '08:55', checkOut: '17:10', status: 'present', hoursWorked: 8.25, overtime: 0 },
  { id: 'att-008', employeeId: 'emp-011', employeeName: 'Yousef Al-Khalid', department: 'Engineering', date: '2024-06-24', checkIn: '09:05', checkOut: '17:30', status: 'present', hoursWorked: 8.42, overtime: 0 },
  { id: 'att-009', employeeId: 'emp-009', employeeName: 'Saeed Al-Ghamdi', department: 'Marketing', date: '2024-06-24', checkIn: '00:00', checkOut: '00:00', status: 'absent', hoursWorked: 0, overtime: 0 },
  { id: 'att-010', employeeId: 'emp-012', employeeName: 'Lama Al-Rashid', department: 'Finance', date: '2024-06-24', checkIn: '08:40', checkOut: '16:30', status: 'present', hoursWorked: 7.83, overtime: 0 },
  { id: 'att-011', employeeId: 'emp-006', employeeName: 'Faisal Al-Qahtani', department: 'Operations', date: '2024-06-24', checkIn: '08:20', checkOut: '17:00', status: 'present', hoursWorked: 8.67, overtime: 0 },
  { id: 'att-012', employeeId: 'emp-007', employeeName: 'Maha Al-Abdullah', department: 'Legal', date: '2024-06-24', checkIn: '09:10', checkOut: '17:20', status: 'present', hoursWorked: 8.17, overtime: 0 },
]

export const payrollRecords: PayrollRecord[] = [
  { id: 'pay-001', employeeId: 'emp-001', employeeName: 'Ahmed Hassan', department: 'Engineering', baseSalary: 185000, bonuses: 15000, deductions: 8500, netPay: 191500, payDate: '2024-06-30', status: 'paid', paymentMethod: 'Bank Transfer' },
  { id: 'pay-002', employeeId: 'emp-002', employeeName: 'Layla Ibrahim', department: 'Marketing', baseSalary: 165000, bonuses: 12000, deductions: 7500, netPay: 169500, payDate: '2024-06-30', status: 'paid', paymentMethod: 'Bank Transfer' },
  { id: 'pay-003', employeeId: 'emp-003', employeeName: 'Omar Farouk', department: 'Sales', baseSalary: 145000, bonuses: 25000, deductions: 7000, netPay: 163000, payDate: '2024-06-30', status: 'pending', paymentMethod: 'Direct Deposit' },
  { id: 'pay-004', employeeId: 'emp-004', employeeName: 'Nora Al-Saud', department: 'Finance', baseSalary: 175000, bonuses: 10000, deductions: 8000, netPay: 177000, payDate: '2024-06-30', status: 'paid', paymentMethod: 'Bank Transfer' },
  { id: 'pay-005', employeeId: 'emp-005', employeeName: 'Khalid Al-Otaibi', department: 'Design', baseSalary: 155000, bonuses: 8000, deductions: 7200, netPay: 155800, payDate: '2024-06-30', status: 'pending', paymentMethod: 'Direct Deposit' },
  { id: 'pay-006', employeeId: 'emp-006', employeeName: 'Faisal Al-Qahtani', department: 'Operations', baseSalary: 160000, bonuses: 9000, deductions: 7400, netPay: 161600, payDate: '2024-06-30', status: 'paid', paymentMethod: 'Bank Transfer' },
  { id: 'pay-007', employeeId: 'emp-007', employeeName: 'Maha Al-Abdullah', department: 'Legal', baseSalary: 170000, bonuses: 7000, deductions: 7800, netPay: 169200, payDate: '2024-06-30', status: 'paid', paymentMethod: 'Bank Transfer' },
  { id: 'pay-008', employeeId: 'emp-008', employeeName: 'Nadia Youssef', department: 'Engineering', baseSalary: 135000, bonuses: 6000, deductions: 6200, netPay: 134800, payDate: '2024-06-30', status: 'pending', paymentMethod: 'Direct Deposit' },
  { id: 'pay-009', employeeId: 'emp-009', employeeName: 'Saeed Al-Ghamdi', department: 'Marketing', baseSalary: 85000, bonuses: 3000, deductions: 4200, netPay: 83800, payDate: '2024-06-30', status: 'overdue', paymentMethod: 'Check' },
  { id: 'pay-010', employeeId: 'emp-010', employeeName: 'Hind Al-Zahrani', department: 'Human Resources', baseSalary: 72000, bonuses: 4000, deductions: 3600, netPay: 72400, payDate: '2024-06-30', status: 'paid', paymentMethod: 'Bank Transfer' },
]

export const leaveRequests: LeaveRequest[] = [
  { id: 'lv-001', employeeId: 'emp-009', employeeName: 'Saeed Al-Ghamdi', department: 'Marketing', type: 'annual', startDate: '2024-07-01', endDate: '2024-07-14', days: 14, reason: 'Annual vacation with family', status: 'approved', approvedBy: 'Layla Ibrahim', submittedAt: '2024-06-10' },
  { id: 'lv-002', employeeId: 'emp-003', employeeName: 'Omar Farouk', department: 'Sales', type: 'sick', startDate: '2024-06-25', endDate: '2024-06-26', days: 2, reason: 'Medical appointment', status: 'pending', submittedAt: '2024-06-24' },
  { id: 'lv-003', employeeId: 'emp-008', employeeName: 'Nadia Youssef', department: 'Engineering', type: 'personal', startDate: '2024-07-05', endDate: '2024-07-05', days: 1, reason: 'Personal errand', status: 'pending', submittedAt: '2024-06-23' },
  { id: 'lv-004', employeeId: 'emp-005', employeeName: 'Khalid Al-Otaibi', department: 'Design', type: 'annual', startDate: '2024-08-01', endDate: '2024-08-10', days: 10, reason: 'Summer vacation', status: 'approved', approvedBy: 'Sarah Al-Rashed', submittedAt: '2024-06-15' },
  { id: 'lv-005', employeeId: 'emp-012', employeeName: 'Lama Al-Rashid', department: 'Finance', type: 'sick', startDate: '2024-07-10', endDate: '2024-07-11', days: 2, reason: 'Doctor appointment', status: 'rejected', approvedBy: 'Nora Al-Saud', comments: 'Please reschedule during non-peak period', submittedAt: '2024-06-20' },
  { id: 'lv-006', employeeId: 'emp-010', employeeName: 'Hind Al-Zahrani', department: 'Human Resources', type: 'personal', startDate: '2024-07-15', endDate: '2024-07-16', days: 2, reason: 'Family event', status: 'pending', submittedAt: '2024-06-22' },
]

export const performanceReviews: PerformanceReview[] = [
  {
    id: 'perf-001', employeeId: 'emp-001', employeeName: 'Ahmed Hassan', department: 'Engineering',
    reviewer: 'Sarah Al-Rashed', reviewDate: '2024-06-01', overallScore: 92,
    categories: [
      { name: 'Technical Skills', score: 95, maxScore: 100 },
      { name: 'Leadership', score: 90, maxScore: 100 },
      { name: 'Communication', score: 88, maxScore: 100 },
      { name: 'Problem Solving', score: 94, maxScore: 100 },
      { name: 'Team Collaboration', score: 91, maxScore: 100 },
    ],
    strengths: ['Excellent technical leadership', 'Mentors junior developers', 'Delivers on time'],
    improvements: ['Delegate more effectively', 'Improve documentation consistency'],
    notes: 'Ahmed continues to be an exceptional leader.',
    status: 'completed',
  },
  {
    id: 'perf-002', employeeId: 'emp-002', employeeName: 'Layla Ibrahim', department: 'Marketing',
    reviewer: 'Sarah Al-Rashed', reviewDate: '2024-06-01', overallScore: 88,
    categories: [
      { name: 'Technical Skills', score: 85, maxScore: 100 },
      { name: 'Leadership', score: 87, maxScore: 100 },
      { name: 'Communication', score: 92, maxScore: 100 },
      { name: 'Problem Solving', score: 86, maxScore: 100 },
      { name: 'Team Collaboration', score: 90, maxScore: 100 },
    ],
    strengths: ['Strong campaign results', 'Excellent team morale', 'Creative thinking'],
    improvements: ['Budget management', 'Cross-department collaboration'],
    notes: 'Layla has shown great growth this quarter.',
    status: 'completed',
  },
  {
    id: 'perf-003', employeeId: 'emp-008', employeeName: 'Nadia Youssef', department: 'Engineering',
    reviewer: 'Ahmed Hassan', reviewDate: '2024-06-15', overallScore: 78,
    categories: [
      { name: 'Technical Skills', score: 85, maxScore: 100 },
      { name: 'Leadership', score: 65, maxScore: 100 },
      { name: 'Communication', score: 75, maxScore: 100 },
      { name: 'Problem Solving', score: 82, maxScore: 100 },
      { name: 'Team Collaboration', score: 80, maxScore: 100 },
    ],
    strengths: ['Strong coding skills', 'Quick learner', 'Code quality'],
    improvements: ['Take more initiative', 'Improve presentation skills'],
    notes: 'Nadia is a solid developer with room to grow.',
    status: 'completed',
  },
  {
    id: 'perf-004', employeeId: 'emp-003', employeeName: 'Omar Farouk', department: 'Sales',
    reviewer: 'Sarah Al-Rashed', reviewDate: '2024-06-20', overallScore: 85,
    categories: [
      { name: 'Technical Skills', score: 80, maxScore: 100 },
      { name: 'Leadership', score: 82, maxScore: 100 },
      { name: 'Communication', score: 90, maxScore: 100 },
      { name: 'Problem Solving', score: 85, maxScore: 100 },
      { name: 'Team Collaboration', score: 88, maxScore: 100 },
    ],
    strengths: ['Exceeds sales targets', 'Client relationships', 'Team motivation'],
    improvements: ['Pipeline management', 'Documentation'],
    notes: '',
    status: 'in progress',
  },
  {
    id: 'perf-005', employeeId: 'emp-010', employeeName: 'Hind Al-Zahrani', department: 'Human Resources',
    reviewer: '', reviewDate: '2024-07-01', overallScore: 0,
    categories: [
      { name: 'Technical Skills', score: 0, maxScore: 100 },
      { name: 'Leadership', score: 0, maxScore: 100 },
      { name: 'Communication', score: 0, maxScore: 100 },
      { name: 'Problem Solving', score: 0, maxScore: 100 },
      { name: 'Team Collaboration', score: 0, maxScore: 100 },
    ],
    strengths: [], improvements: [],
    notes: '',
    status: 'pending',
  },
]

export const kpis: KPI[] = [
  { id: 'kpi-001', employeeId: 'emp-001', metric: 'Code Quality Score', target: 95, actual: 92, period: 'Q2 2024', status: 'on track' },
  { id: 'kpi-002', employeeId: 'emp-001', metric: 'Project Delivery Rate', target: 100, actual: 95, period: 'Q2 2024', status: 'on track' },
  { id: 'kpi-003', employeeId: 'emp-002', metric: 'Campaign ROI', target: 300, actual: 280, period: 'Q2 2024', status: 'on track' },
  { id: 'kpi-004', employeeId: 'emp-002', metric: 'Brand Reach Growth', target: 25, actual: 32, period: 'Q2 2024', status: 'completed' },
  { id: 'kpi-005', employeeId: 'emp-003', metric: 'Monthly Sales Target', target: 500000, actual: 450000, period: 'Q2 2024', status: 'behind' },
  { id: 'kpi-006', employeeId: 'emp-003', metric: 'Customer Acquisition', target: 50, actual: 48, period: 'Q2 2024', status: 'on track' },
]

export const notifications: Notification[] = [
  { id: 'notif-001', title: 'Leave Request Pending', message: 'Nadia Youssef has requested 1 day of personal leave on July 5th.', type: 'info', read: false, createdAt: '2024-06-24T09:30:00', link: '/leave' },
  { id: 'notif-002', title: 'Payroll Processing', message: 'June payroll is being processed. 4 payments are still pending.', type: 'warning', read: false, createdAt: '2024-06-24T08:00:00', link: '/payroll' },
  { id: 'notif-003', title: 'Performance Review Reminder', message: '3 performance reviews are due for completion this week.', type: 'info', read: false, createdAt: '2024-06-23T14:00:00', link: '/performance' },
  { id: 'notif-004', title: 'New Employee Onboarding', message: '2 new hires are scheduled to start next Monday.', type: 'success', read: true, createdAt: '2024-06-22T10:00:00', link: '/employees' },
  { id: 'notif-005', title: 'Overtime Approval Needed', message: 'Omar Farouk has submitted 8 hours of overtime for approval.', type: 'warning', read: false, createdAt: '2024-06-22T09:00:00', link: '/attendance' },
  { id: 'notif-006', title: 'Document Expiry Alert', message: '3 employee contracts are expiring within 30 days.', type: 'error', read: false, createdAt: '2024-06-21T16:00:00', link: '/employees' },
  { id: 'notif-007', title: 'System Update', message: 'HR Manage v3.2 will be deployed tonight at 2 AM.', type: 'info', read: true, createdAt: '2024-06-21T15:00:00' },
]

export const activities: Activity[] = [
  { id: 'act-001', user: 'Sarah Al-Rashed', action: 'approved', target: 'leave request for Khalid Al-Otaibi', timestamp: '2024-06-24T10:30:00' },
  { id: 'act-002', user: 'Nadia Youssef', action: 'submitted', target: 'a new leave request', timestamp: '2024-06-24T09:15:00' },
  { id: 'act-003', user: 'Ahmed Hassan', action: 'completed', target: 'performance review for Nadia Youssef', timestamp: '2024-06-24T08:45:00' },
  { id: 'act-004', user: 'System', action: 'processed', target: 'payroll for 6 employees', timestamp: '2024-06-24T08:00:00' },
  { id: 'act-005', user: 'Hind Al-Zahrani', action: 'updated', target: 'employee records for new hires', timestamp: '2024-06-23T16:20:00' },
  { id: 'act-006', user: 'Omar Farouk', action: 'submitted', target: 'sick leave request', timestamp: '2024-06-23T14:00:00' },
  { id: 'act-007', user: 'Nora Al-Saud', action: 'generated', target: 'monthly financial report', timestamp: '2024-06-23T11:30:00' },
  { id: 'act-008', user: 'Layla Ibrahim', action: 'launched', target: 'Q3 marketing campaign', timestamp: '2024-06-23T10:00:00' },
]

export const teamMembers: TeamMember[] = [
  { id: 'tm-001', name: 'Ahmed Hassan', role: 'Engineering Director', status: 'online' },
  { id: 'tm-002', name: 'Layla Ibrahim', role: 'Marketing Director', status: 'online' },
  { id: 'tm-003', name: 'Nora Al-Saud', role: 'Finance Director', status: 'away' },
  { id: 'tm-004', name: 'Khalid Al-Otaibi', role: 'Design Lead', status: 'online' },
  { id: 'tm-005', name: 'Faisal Al-Qahtani', role: 'Operations Head', status: 'busy' },
  { id: 'tm-006', name: 'Maha Al-Abdullah', role: 'Legal Counsel', status: 'offline' },
  { id: 'tm-007', name: 'Nadia Youssef', role: 'Senior Developer', status: 'online' },
  { id: 'tm-008', name: 'Hind Al-Zahrani', role: 'HR Coordinator', status: 'online' },
]

export const reports: Report[] = [
  { id: 'rpt-001', title: 'Monthly HR Summary', description: 'Comprehensive overview of HR activities for the month', type: 'HR', lastGenerated: '2024-06-24', format: 'PDF' },
  { id: 'rpt-002', title: 'Payroll Summary', description: 'Detailed payroll breakdown by department', type: 'Finance', lastGenerated: '2024-06-23', format: 'PDF' },
  { id: 'rpt-003', title: 'Attendance Report', description: 'Employee attendance and punctuality analysis', type: 'HR', lastGenerated: '2024-06-22', format: 'Excel' },
  { id: 'rpt-004', title: 'Performance Overview', description: 'Quarterly performance review summary', type: 'HR', lastGenerated: '2024-06-21', format: 'PDF' },
  { id: 'rpt-005', title: 'Leave Analysis', description: 'Leave usage trends and patterns', type: 'HR', lastGenerated: '2024-06-20', format: 'Excel' },
  { id: 'rpt-006', title: 'Headcount Report', description: 'Employee count by department and status', type: 'HR', lastGenerated: '2024-06-19', format: 'PDF' },
  { id: 'rpt-007', title: 'Salary Analysis', description: 'Salary distribution and budget utilization', type: 'Finance', lastGenerated: '2024-06-18', format: 'Excel' },
  { id: 'rpt-008', title: 'Turnover Report', description: 'Employee turnover and retention metrics', type: 'HR', lastGenerated: '2024-06-17', format: 'PDF' },
]

export const dashboardStats: DashboardStats = {
  totalEmployees: 125,
  activeEmployees: 118,
  onLeave: 4,
  newHires: 3,
  totalPayroll: 1862500,
  pendingLeave: 3,
  attendanceRate: 94.5,
  performanceAvg: 84.3,
}

export const salaryBreakdown: SalaryBreakdown[] = [
  { label: 'Base Salaries', amount: 1647000, color: '#3b82f6' },
  { label: 'Bonuses', amount: 99000, color: '#10b981' },
  { label: 'Deductions', amount: 66000, color: '#ef4444' },
  { label: 'Benefits', amount: 85000, color: '#8b5cf6' },
]

export const attendanceSummary: AttendanceSummary = {
  present: 85,
  absent: 5,
  late: 8,
  halfDay: 2,
}

export const leaveBalances: LeaveBalance[] = [
  { type: 'Annual Leave', total: 30, used: 18, remaining: 12 },
  { type: 'Sick Leave', total: 15, used: 5, remaining: 10 },
  { type: 'Personal Leave', total: 5, used: 2, remaining: 3 },
  { type: 'Maternity Leave', total: 90, used: 0, remaining: 90 },
]

export const attendanceChartData = [
  { month: 'Jan', present: 92, absent: 3, late: 5 },
  { month: 'Feb', present: 90, absent: 4, late: 6 },
  { month: 'Mar', present: 94, absent: 2, late: 4 },
  { month: 'Apr', present: 91, absent: 5, late: 4 },
  { month: 'May', present: 93, absent: 3, late: 4 },
  { month: 'Jun', present: 95, absent: 2, late: 3 },
]

export const departmentHeadcount = [
  { name: 'Engineering', value: 45, color: '#3b82f6' },
  { name: 'Sales', value: 30, color: '#10b981' },
  { name: 'Marketing', value: 22, color: '#8b5cf6' },
  { name: 'Design', value: 18, color: '#f59e0b' },
  { name: 'Finance', value: 15, color: '#ef4444' },
  { name: 'HR', value: 12, color: '#ec4899' },
  { name: 'Operations', value: 25, color: '#14b8a6' },
  { name: 'Legal', value: 8, color: '#64748b' },
]

export const monthlyPayrollData = [
  { month: 'Jan', payroll: 1750000 },
  { month: 'Feb', payroll: 1780000 },
  { month: 'Mar', payroll: 1820000 },
  { month: 'Apr', payroll: 1800000 },
  { month: 'May', payroll: 1840000 },
  { month: 'Jun', payroll: 1862500 },
]

export const performanceDistribution = [
  { range: '90-100', count: 15 },
  { range: '75-89', count: 42 },
  { range: '60-74', count: 28 },
  { range: 'Below 60', count: 8 },
]
