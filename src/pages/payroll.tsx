import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  DollarSign, Download, Search, Filter, MoreHorizontal,
  ArrowUpRight, ArrowDownRight, Banknote, TrendingUp
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { TableSkeleton } from '@/components/ui/skeleton'
import { EmptyState } from '@/components/ui/empty-state'
import { payrollRecords, salaryBreakdown, monthlyPayrollData, dashboardStats } from '@/data/mock-data'
import { formatCurrency, formatDate, getStatusColor, cn } from '@/lib/utils'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

export function PayrollPage() {
  const [search, setSearch] = useState('')
  const [loading] = useState(false)

  const filtered = payrollRecords.filter(
    (p) => p.employeeName.toLowerCase().includes(search.toLowerCase()) || p.department.toLowerCase().includes(search.toLowerCase())
  )

  const totalPaid = payrollRecords.filter((p) => p.status === 'paid').reduce((sum, p) => sum + p.netPay, 0)
  const totalPending = payrollRecords.filter((p) => p.status === 'pending').reduce((sum, p) => sum + p.netPay, 0)

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Payroll</h1>
          <p className="text-muted-foreground text-sm">Manage employee compensation and payments</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" /> Export</Button>
          <Button size="sm"><DollarSign className="mr-2 h-4 w-4" /> Process Payroll</Button>
        </div>
      </div>

      <motion.div variants={item} className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-5 space-y-2">
            <div className="flex items-center justify-between"><span className="text-sm text-muted-foreground">Total Payroll</span><DollarSign className="h-4 w-4 text-blue-500" /></div>
            <p className="text-2xl font-bold">{formatCurrency(dashboardStats.totalPayroll)}</p>
            <p className="text-xs text-emerald-500 flex items-center gap-1"><ArrowUpRight className="h-3 w-3" /> +3.5% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 space-y-2">
            <div className="flex items-center justify-between"><span className="text-sm text-muted-foreground">Paid</span><Banknote className="h-4 w-4 text-emerald-500" /></div>
            <p className="text-2xl font-bold">{formatCurrency(totalPaid)}</p>
            <p className="text-xs text-muted-foreground">{payrollRecords.filter((p) => p.status === 'paid').length} employees</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 space-y-2">
            <div className="flex items-center justify-between"><span className="text-sm text-muted-foreground">Pending</span><TrendingUp className="h-4 w-4 text-amber-500" /></div>
            <p className="text-2xl font-bold">{formatCurrency(totalPending)}</p>
            <p className="text-xs text-amber-500">{payrollRecords.filter((p) => p.status === 'pending').length} awaiting payment</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 space-y-2">
            <div className="flex items-center justify-between"><span className="text-sm text-muted-foreground">Avg. Salary</span><DollarSign className="h-4 w-4 text-purple-500" /></div>
            <p className="text-2xl font-bold">{formatCurrency(Math.round(dashboardStats.totalPayroll / dashboardStats.totalEmployees))}</p>
            <p className="text-xs text-muted-foreground">Across all departments</p>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div variants={item}>
          <Card>
            <CardHeader><CardTitle className="text-base">Payroll Trend</CardTitle></CardHeader>
            <CardContent>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyPayrollData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} tickFormatter={(v: any) => `$${(Number(v) / 1000000).toFixed(1)}M`} />
                    <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '12px' }}
                      formatter={(v: any) => [formatCurrency(Number(v)), 'Payroll']} />
                    <Line type="monotone" dataKey="payroll" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6', r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div variants={item}>
          <Card>
            <CardHeader><CardTitle className="text-base">Salary Breakdown</CardTitle></CardHeader>
            <CardContent>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={salaryBreakdown} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="amount">
                      {salaryBreakdown.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '12px' }}
                      formatter={(v: any) => formatCurrency(Number(v))} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {salaryBreakdown.map((item) => (
                  <div key={item.label} className="flex items-center gap-2 text-xs">
                    <div className="h-2.5 w-2.5 rounded-full shrink-0" style={{ background: item.color }} />
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="ml-auto font-medium">{formatCurrency(item.amount)}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div variants={item}>
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <CardTitle className="text-base">Payroll Records</CardTitle>
              <div className="relative max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search payroll..." className="pl-9 h-9" value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? <TableSkeleton /> : filtered.length === 0 ? (
              <EmptyState title="No records found" description="Try a different search term." />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-left text-muted-foreground">
                      <th className="pb-3 font-medium">Employee</th>
                      <th className="pb-3 font-medium">Department</th>
                      <th className="pb-3 font-medium">Base Salary</th>
                      <th className="pb-3 font-medium">Bonuses</th>
                      <th className="pb-3 font-medium">Deductions</th>
                      <th className="pb-3 font-medium">Net Pay</th>
                      <th className="pb-3 font-medium">Date</th>
                      <th className="pb-3 font-medium">Status</th>
                      <th className="pb-3 font-medium"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((p) => (
                      <tr key={p.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                        <td className="py-3 font-medium">{p.employeeName}</td>
                        <td className="py-3 text-muted-foreground">{p.department}</td>
                        <td className="py-3">{formatCurrency(p.baseSalary)}</td>
                        <td className="py-3 text-emerald-500">+{formatCurrency(p.bonuses)}</td>
                        <td className="py-3 text-red-500">-{formatCurrency(p.deductions)}</td>
                        <td className="py-3 font-semibold">{formatCurrency(p.netPay)}</td>
                        <td className="py-3 text-muted-foreground">{formatDate(p.payDate)}</td>
                        <td className="py-3"><Badge variant="outline" className={cn('text-xs', getStatusColor(p.status))}>{p.status}</Badge></td>
                        <td className="py-3"><Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button></td>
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
