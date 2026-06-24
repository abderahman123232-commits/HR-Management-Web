import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  CalendarCheck, Clock, Search, MoreHorizontal,
  ArrowUpRight, ArrowDownRight, Users, AlertTriangle
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { TableSkeleton } from '@/components/ui/skeleton'
import { EmptyState } from '@/components/ui/empty-state'
import { attendanceRecords, attendanceSummary, attendanceChartData } from '@/data/mock-data'
import { formatDate, getStatusColor, cn } from '@/lib/utils'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

export function AttendancePage() {
  const [search, setSearch] = useState('')
  const [loading] = useState(false)

  const filtered = attendanceRecords.filter(
    (a) => a.employeeName.toLowerCase().includes(search.toLowerCase()) || a.department.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Attendance</h1>
          <p className="text-muted-foreground text-sm">Track employee attendance and working hours</p>
        </div>
        <Button size="sm"><CalendarCheck className="mr-2 h-4 w-4" /> Mark Attendance</Button>
      </div>

      <motion.div variants={item} className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-5 space-y-2">
            <p className="text-sm text-muted-foreground">Today Present</p>
            <p className="text-2xl font-bold">{attendanceSummary.present}</p>
            <p className="text-xs text-emerald-500 flex items-center gap-1"><ArrowUpRight className="h-3 w-3" /> 92% attendance rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 space-y-2">
            <p className="text-sm text-muted-foreground">Late Arrivals</p>
            <p className="text-2xl font-bold">{attendanceSummary.late}</p>
            <p className="text-xs text-amber-500 flex items-center gap-1"><ArrowDownRight className="h-3 w-3" /> Needs attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 space-y-2">
            <p className="text-sm text-muted-foreground">Absent Today</p>
            <p className="text-2xl font-bold">{attendanceSummary.absent}</p>
            <p className="text-xs text-red-500 flex items-center gap-1"><AlertTriangle className="h-3 w-3" /> Unnotified absences</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 space-y-2">
            <p className="text-sm text-muted-foreground">Half Day</p>
            <p className="text-2xl font-bold">{attendanceSummary.halfDay}</p>
            <p className="text-xs text-muted-foreground">Partial attendance</p>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={item}>
        <Card>
          <CardHeader><CardTitle className="text-base">Monthly Attendance Trend</CardTitle></CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={attendanceChartData} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '12px' }} />
                  <Bar dataKey="present" fill="#10b981" radius={[4, 4, 0, 0]} name="Present" />
                  <Bar dataKey="late" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Late" />
                  <Bar dataKey="absent" fill="#ef4444" radius={[4, 4, 0, 0]} name="Absent" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={item}>
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <CardTitle className="text-base">Today's Records</CardTitle>
              <div className="relative max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search..." className="pl-9 h-9" value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? <TableSkeleton /> : filtered.length === 0 ? (
              <EmptyState title="No records found" icon={<CalendarCheck className="h-12 w-12" />} />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-left text-muted-foreground">
                      <th className="pb-3 font-medium">Employee</th>
                      <th className="pb-3 font-medium">Department</th>
                      <th className="pb-3 font-medium">Date</th>
                      <th className="pb-3 font-medium">Check In</th>
                      <th className="pb-3 font-medium">Check Out</th>
                      <th className="pb-3 font-medium">Hours</th>
                      <th className="pb-3 font-medium">Overtime</th>
                      <th className="pb-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((a) => (
                      <tr key={a.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                        <td className="py-3 font-medium">{a.employeeName}</td>
                        <td className="py-3 text-muted-foreground">{a.department}</td>
                        <td className="py-3">{formatDate(a.date)}</td>
                        <td className="py-3">{a.checkIn}</td>
                        <td className="py-3">{a.checkOut}</td>
                        <td className="py-3">{a.hoursWorked}h</td>
                        <td className="py-3">{a.overtime > 0 ? `${a.overtime}h` : '-'}</td>
                        <td className="py-3"><Badge variant="outline" className={cn('text-xs', getStatusColor(a.status))}>{a.status}</Badge></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
