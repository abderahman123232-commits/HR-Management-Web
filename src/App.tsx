import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from '@/contexts/theme'
import { AppLayout } from '@/components/layout'
import { LandingPage } from '@/pages/landing'
import { DashboardPage } from '@/pages/dashboard'
import { EmployeeListPage } from '@/pages/employees'
import { EmployeeProfilePage } from '@/pages/employee-profile'
import { PayrollPage } from '@/pages/payroll'
import { AttendancePage } from '@/pages/attendance'
import { LeavePage } from '@/pages/leave'
import { PerformancePage } from '@/pages/performance'
import { ReportsPage } from '@/pages/reports'
import { SettingsPage } from '@/pages/settings'
import { NotificationsPage } from '@/pages/notifications'
import { HelpPage } from '@/pages/help'
import { NotFoundPage, ForbiddenPage, OfflinePage } from '@/pages/errors'

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/employees" element={<EmployeeListPage />} />
            <Route path="/employees/:id" element={<EmployeeProfilePage />} />
            <Route path="/payroll" element={<PayrollPage />} />
            <Route path="/attendance" element={<AttendancePage />} />
            <Route path="/leave" element={<LeavePage />} />
            <Route path="/performance" element={<PerformancePage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/help" element={<HelpPage />} />
            <Route path="/403" element={<ForbiddenPage />} />
            <Route path="/offline" element={<OfflinePage />} />
          </Route>
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
