import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft, Mail, Phone, MapPin, Calendar, Briefcase,
  DollarSign, Download, Edit, Award, Clock, BarChart3, FileText
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar } from '@/components/ui/avatar'
import { employees, payrollRecords, attendanceRecords, performanceReviews } from '@/data/mock-data'
import { getInitials, getStatusColor, getDepartmentColor, formatCurrency, formatDate, getPerformanceColor, getPerformanceLabel, cn } from '@/lib/utils'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, PolarRadiusAxis } from 'recharts'

export function EmployeeProfilePage() {
  const { id } = useParams()
  const employee = employees.find((e) => e.id === id)

  if (!employee) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <h2 className="text-2xl font-bold mb-2">Employee Not Found</h2>
        <p className="text-muted-foreground mb-6">The employee you're looking for doesn't exist.</p>
        <Link to="/employees"><Button variant="outline"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Employees</Button></Link>
      </div>
    )
  }

  const empPayroll = payrollRecords.filter((p) => p.employeeId === employee.id)
  const empAttendance = attendanceRecords.filter((a) => a.employeeId === employee.id)
  const perfReview = performanceReviews.find((p) => p.employeeId === employee.id)

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <Link to="/employees" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft className="h-4 w-4" /> Back to Employees
      </Link>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <Avatar fallback={getInitials(employee.firstName, employee.lastName)} className="h-20 w-20 text-2xl" />
            <div className="flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold">{employee.firstName} {employee.lastName}</h1>
                  <p className="text-muted-foreground">{employee.position}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm"><Edit className="mr-2 h-4 w-4" /> Edit</Button>
                  <Button size="sm"><Download className="mr-2 h-4 w-4" /> Export</Button>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                <Badge variant="outline" className={cn(getDepartmentColor(employee.department))}>{employee.department}</Badge>
                <Badge variant="outline" className={cn(getStatusColor(employee.status))}>{employee.status}</Badge>
                <Badge variant="outline">ID: {employee.employeeId}</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Mail, label: 'Email', value: employee.email },
          { icon: Phone, label: 'Phone', value: employee.phone },
          { icon: Calendar, label: 'Joined', value: formatDate(employee.joinDate) },
          { icon: DollarSign, label: 'Salary', value: formatCurrency(employee.salary) },
        ].map((info) => (
          <Card key={info.label}>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-muted"><info.icon className="h-4 w-4 text-muted-foreground" /></div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">{info.label}</p>
                <p className="text-sm font-medium truncate">{info.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview"><BarChart3 className="mr-2 h-4 w-4" /> Overview</TabsTrigger>
          <TabsTrigger value="payroll"><DollarSign className="mr-2 h-4 w-4" /> Payroll</TabsTrigger>
          <TabsTrigger value="attendance"><Clock className="mr-2 h-4 w-4" /> Attendance</TabsTrigger>
          <TabsTrigger value="performance"><Award className="mr-2 h-4 w-4" /> Performance</TabsTrigger>
          <TabsTrigger value="documents"><FileText className="mr-2 h-4 w-4" /> Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader><CardTitle className="text-base">Skills</CardTitle></CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {employee.skills.map((skill) => (
                    <Badge key={skill} variant="secondary">{skill}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="text-base">Performance Score</CardTitle></CardHeader>
              <CardContent>
                {perfReview ? (
                  <div className="flex items-center gap-4">
                    <div className={cn('text-4xl font-bold', getPerformanceColor(perfReview.overallScore))}>
                      {perfReview.overallScore}
                    </div>
                    <div>
                      <p className={cn('font-semibold', getPerformanceColor(perfReview.overallScore))}>
                        {getPerformanceLabel(perfReview.overallScore)}
                      </p>
                      <p className="text-sm text-muted-foreground">Overall Rating</p>
                    </div>
                  </div>
                ) : (
                  <p className="text-muted-foreground">No reviews yet</p>
                )}
              </CardContent>
            </Card>
          </div>
          {perfReview && (
            <Card>
              <CardHeader><CardTitle className="text-base">Performance Categories</CardTitle></CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={perfReview.categories}>
                      <PolarGrid className="stroke-muted" />
                      <PolarAngleAxis dataKey="name" tick={{ fontSize: 12 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                      <Radar dataKey="score" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="payroll" className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Payroll History</CardTitle></CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-left text-muted-foreground">
                      <th className="pb-3 font-medium">Date</th>
                      <th className="pb-3 font-medium">Base</th>
                      <th className="pb-3 font-medium">Bonuses</th>
                      <th className="pb-3 font-medium">Deductions</th>
                      <th className="pb-3 font-medium">Net Pay</th>
                      <th className="pb-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {empPayroll.map((p) => (
                      <tr key={p.id} className="border-b last:border-0">
                        <td className="py-3">{formatDate(p.payDate)}</td>
                        <td className="py-3">{formatCurrency(p.baseSalary)}</td>
                        <td className="py-3 text-emerald-500">+{formatCurrency(p.bonuses)}</td>
                        <td className="py-3 text-red-500">-{formatCurrency(p.deductions)}</td>
                        <td className="py-3 font-medium">{formatCurrency(p.netPay)}</td>
                        <td className="py-3"><Badge variant="outline" className={cn('text-xs', getStatusColor(p.status))}>{p.status}</Badge></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="attendance" className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Attendance Records</CardTitle></CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-left text-muted-foreground">
                      <th className="pb-3 font-medium">Date</th>
                      <th className="pb-3 font-medium">Check In</th>
                      <th className="pb-3 font-medium">Check Out</th>
                      <th className="pb-3 font-medium">Hours</th>
                      <th className="pb-3 font-medium">Overtime</th>
                      <th className="pb-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {empAttendance.length > 0 ? empAttendance.map((a) => (
                      <tr key={a.id} className="border-b last:border-0">
                        <td className="py-3">{formatDate(a.date)}</td>
                        <td className="py-3">{a.checkIn}</td>
                        <td className="py-3">{a.checkOut}</td>
                        <td className="py-3">{a.hoursWorked}h</td>
                        <td className="py-3">{a.overtime > 0 ? `${a.overtime}h` : '-'}</td>
                        <td className="py-3"><Badge variant="outline" className={cn('text-xs', getStatusColor(a.status))}>{a.status}</Badge></td>
                      </tr>
                    )) : (
                      <tr><td colSpan={6} className="py-6 text-center text-muted-foreground">No attendance records found.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          {perfReview ? (
            <>
              <Card>
                <CardHeader><CardTitle className="text-base">Review Summary</CardTitle></CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Reviewer</p>
                      <p className="font-medium">{perfReview.reviewer || 'Pending'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Review Date</p>
                      <p className="font-medium">{formatDate(perfReview.reviewDate)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Status</p>
                      <Badge variant="outline" className={cn('text-xs', getStatusColor(perfReview.status))}>{perfReview.status}</Badge>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Score</p>
                      <p className={cn('font-bold text-lg', getPerformanceColor(perfReview.overallScore))}>{perfReview.overallScore}/100</p>
                    </div>
                  </div>
                  {perfReview.strengths.length > 0 && (
                    <div className="mb-4">
                      <p className="text-sm font-medium mb-2 flex items-center gap-2"><Award className="h-4 w-4 text-emerald-500" /> Strengths</p>
                      <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                        {perfReview.strengths.map((s, i) => <li key={i}>{s}</li>)}
                      </ul>
                    </div>
                  )}
                  {perfReview.improvements.length > 0 && (
                    <div>
                      <p className="text-sm font-medium mb-2 flex items-center gap-2"><BarChart3 className="h-4 w-4 text-amber-500" /> Areas for Improvement</p>
                      <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                        {perfReview.improvements.map((s, i) => <li key={i}>{s}</li>)}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle className="text-base">Category Scores</CardTitle></CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={perfReview.categories} layout="vertical" barSize={20}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" horizontal={false} />
                        <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12 }} />
                        <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} width={100} />
                        <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '12px' }} />
                        <Bar dataKey="score" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card>
              <CardContent className="py-12 text-center text-muted-foreground">No performance reviews available.</CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="documents" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">Documents</CardTitle>
              <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" /> Upload</Button>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No documents uploaded yet.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  )
}
