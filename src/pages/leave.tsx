import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  CalendarRange, Search, Plus, CheckCircle2, XCircle,
  Clock, MoreHorizontal
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { EmptyState } from '@/components/ui/empty-state'
import { leaveRequests, leaveBalances } from '@/data/mock-data'
import { formatDate, getStatusColor, cn } from '@/lib/utils'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

export function LeavePage() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  const filtered = leaveRequests.filter((l) => {
    const matchesSearch = l.employeeName.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = filter === 'all' || l.status === filter
    return matchesSearch && matchesFilter
  })

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Leave Management</h1>
          <p className="text-muted-foreground text-sm">Manage employee leave requests and balances</p>
        </div>
        <Button size="sm"><Plus className="mr-2 h-4 w-4" /> New Request</Button>
      </div>

      <motion.div variants={item} className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        {leaveBalances.map((lb) => (
          <Card key={lb.type}>
            <CardContent className="p-5 space-y-2">
              <p className="text-sm text-muted-foreground">{lb.type}</p>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold">{lb.remaining}</span>
                <span className="text-sm text-muted-foreground">/ {lb.total} days</span>
              </div>
              <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all"
                  style={{ width: `${(lb.used / lb.total) * 100}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground">{lb.used} days used</p>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      <motion.div variants={item}>
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <CardTitle className="text-base">Leave Requests</CardTitle>
              <div className="flex gap-2">
                <div className="relative max-w-xs">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search..." className="pl-9 h-9" value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>
                <select className="h-9 rounded-lg border border-input bg-background px-3 text-sm" value={filter} onChange={(e) => setFilter(e.target.value)}>
                  <option value="all">All</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {filtered.length === 0 ? (
              <EmptyState title="No leave requests" icon={<CalendarRange className="h-12 w-12" />} />
            ) : (
              <div className="space-y-3">
                {filtered.map((l) => (
                  <div key={l.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-lg border p-4 hover:shadow-sm transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className={cn(
                        'p-2 rounded-lg',
                        l.type === 'sick' && 'bg-red-500/10',
                        l.type === 'annual' && 'bg-blue-500/10',
                        l.type === 'personal' && 'bg-amber-500/10',
                        (l.type === 'maternity' || l.type === 'paternity') && 'bg-purple-500/10',
                        l.type === 'unpaid' && 'bg-gray-500/10',
                      )}>
                        <CalendarRange className={cn(
                          'h-5 w-5',
                          l.type === 'sick' && 'text-red-500',
                          l.type === 'annual' && 'text-blue-500',
                          l.type === 'personal' && 'text-amber-500',
                          (l.type === 'maternity' || l.type === 'paternity') && 'text-purple-500',
                          l.type === 'unpaid' && 'text-gray-500',
                        )} />
                      </div>
                      <div>
                        <p className="font-medium">{l.employeeName}</p>
                        <p className="text-sm text-muted-foreground capitalize">{l.type} leave</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                          <span>{formatDate(l.startDate)} - {formatDate(l.endDate)}</span>
                          <span>({l.days} days)</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">{l.reason}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <Badge variant="outline" className={cn('text-xs', getStatusColor(l.status))}>{l.status}</Badge>
                      {l.status === 'pending' && (
                        <div className="flex gap-1">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-emerald-500"><CheckCircle2 className="h-4 w-4" /></Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500"><XCircle className="h-4 w-4" /></Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
