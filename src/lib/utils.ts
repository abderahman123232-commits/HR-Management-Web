import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount)
}

export function formatDate(date: string | Date, options?: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options,
  }).format(new Date(date))
}

export function formatTime(date: string | Date): string {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date))
}

export function getInitials(firstName: string, lastName: string): string {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    active: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800',
    inactive: 'bg-gray-100 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700',
    pending: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800',
    approved: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800',
    rejected: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800',
    'on leave': 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800',
    terminated: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800',
    paid: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800',
    unpaid: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800',
    overdue: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800',
    completed: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800',
    'in progress': 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800',
    cancelled: 'bg-gray-100 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700',
  }
  return colors[status.toLowerCase()] || colors.pending
}

export function getDepartmentColor(dept: string): string {
  const colors: Record<string, string> = {
    engineering: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    marketing: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
    sales: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    hr: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
    finance: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    design: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
    operations: 'bg-orange-500/10 text-orange-600 dark:text-orange-400',
    legal: 'bg-slate-500/10 text-slate-600 dark:text-slate-400',
  }
  return colors[dept.toLowerCase()] || 'bg-gray-100 text-gray-600 dark:text-gray-400'
}

export function getPerformanceColor(score: number): string {
  if (score >= 90) return 'text-emerald-500'
  if (score >= 75) return 'text-blue-500'
  if (score >= 60) return 'text-amber-500'
  return 'text-red-500'
}

export function getPerformanceLabel(score: number): string {
  if (score >= 90) return 'Excellent'
  if (score >= 75) return 'Good'
  if (score >= 60) return 'Average'
  return 'Needs Improvement'
}

export function calculateProgress(value: number, total: number): number {
  if (total === 0) return 0
  return Math.round((value / total) * 100)
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9)
}

export function getGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}
