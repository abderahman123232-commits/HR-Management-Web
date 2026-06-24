export interface Employee {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  position: string
  department: string
  status: 'active' | 'inactive' | 'on leave' | 'terminated'
  employeeId: string
  joinDate: string
  avatar?: string
  salary: number
  address: string
  emergencyContact: string
  skills: string[]
  documents: Document[]
}

export interface Document {
  id: string
  name: string
  type: string
  size: string
  uploadedAt: string
  url: string
}

export interface PayrollRecord {
  id: string
  employeeId: string
  employeeName: string
  department: string
  baseSalary: number
  bonuses: number
  deductions: number
  netPay: number
  payDate: string
  status: 'paid' | 'pending' | 'overdue'
  paymentMethod: string
}

export interface AttendanceRecord {
  id: string
  employeeId: string
  employeeName: string
  department: string
  date: string
  checkIn: string
  checkOut: string
  status: 'present' | 'late' | 'absent' | 'half-day'
  hoursWorked: number
  overtime: number
}

export interface LeaveRequest {
  id: string
  employeeId: string
  employeeName: string
  department: string
  type: 'annual' | 'sick' | 'personal' | 'maternity' | 'paternity' | 'unpaid'
  startDate: string
  endDate: string
  days: number
  reason: string
  status: 'pending' | 'approved' | 'rejected'
  approvedBy?: string
  comments?: string
  submittedAt: string
}

export interface PerformanceReview {
  id: string
  employeeId: string
  employeeName: string
  department: string
  reviewer: string
  reviewDate: string
  overallScore: number
  categories: PerformanceCategory[]
  strengths: string[]
  improvements: string[]
  notes: string
  status: 'completed' | 'in progress' | 'pending'
}

export interface PerformanceCategory {
  name: string
  score: number
  maxScore: number
}

export interface KPI {
  id: string
  employeeId: string
  metric: string
  target: number
  actual: number
  period: string
  status: 'on track' | 'behind' | 'completed'
}

export interface Department {
  id: string
  name: string
  head: string
  employeeCount: number
  budget: number
  description: string
}

export interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  read: boolean
  createdAt: string
  link?: string
}

export interface Activity {
  id: string
  user: string
  action: string
  target: string
  timestamp: string
  avatar?: string
}

export interface DashboardStats {
  totalEmployees: number
  activeEmployees: number
  onLeave: number
  newHires: number
  totalPayroll: number
  pendingLeave: number
  attendanceRate: number
  performanceAvg: number
}

export interface SalaryBreakdown {
  label: string
  amount: number
  color: string
}

export interface AttendanceSummary {
  present: number
  absent: number
  late: number
  halfDay: number
}

export interface LeaveBalance {
  type: string
  total: number
  used: number
  remaining: number
}

export interface TeamMember {
  id: string
  name: string
  role: string
  avatar?: string
  status: 'online' | 'offline' | 'away' | 'busy'
}

export interface Report {
  id: string
  title: string
  description: string
  type: string
  lastGenerated: string
  format: string
}
