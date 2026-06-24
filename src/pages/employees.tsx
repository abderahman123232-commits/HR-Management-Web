import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  Search, SlidersHorizontal, Plus, MoreHorizontal, Mail, Phone,
  MapPin, Calendar, ChevronDown
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/ui/avatar'
import { TableSkeleton } from '@/components/ui/skeleton'
import { EmptyState } from '@/components/ui/empty-state'
import { employees, departments } from '@/data/mock-data'
import { getInitials, getStatusColor, getDepartmentColor, formatDate } from '@/lib/utils'
import { cn } from '@/lib/utils'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export function EmployeeListPage() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [deptFilter, setDeptFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [loading] = useState(false)

  const filtered = employees.filter((emp) => {
    const name = `${emp.firstName} ${emp.lastName}`.toLowerCase()
    const matchesSearch = name.includes(search.toLowerCase()) || emp.email.toLowerCase().includes(search.toLowerCase()) || emp.position.toLowerCase().includes(search.toLowerCase())
    const matchesDept = deptFilter === 'all' || emp.department.toLowerCase() === deptFilter.toLowerCase()
    const matchesStatus = statusFilter === 'all' || emp.status === statusFilter
    return matchesSearch && matchesDept && matchesStatus
  })

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Employees</h1>
          <p className="text-muted-foreground text-sm">Manage your workforce ({filtered.length} of {employees.length})</p>
        </div>
        <Button size="sm">
          <Plus className="mr-2 h-4 w-4" /> Add Employee
        </Button>
      </div>

      <motion.div variants={item} className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search by name, email, or position..." className="pl-9 h-10" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-2">
          <select
            className="h-10 rounded-lg border border-input bg-background px-3 text-sm text-muted-foreground"
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
          >
            <option value="all">All Departments</option>
            {departments.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
          </select>
          <select
            className="h-10 rounded-lg border border-input bg-background px-3 text-sm text-muted-foreground"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="on leave">On Leave</option>
            <option value="inactive">Inactive</option>
          </select>
          <Button variant="outline" size="icon" className="h-10 w-10">
            <SlidersHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </motion.div>

      {loading ? (
        <TableSkeleton rows={6} />
      ) : filtered.length === 0 ? (
        <Card>
          <EmptyState
            icon={<Search className="h-12 w-12" />}
            title="No employees found"
            description="Try adjusting your search or filter criteria."
            action={<Button variant="outline" onClick={() => { setSearch(''); setDeptFilter('all'); setStatusFilter('all') }}>Clear Filters</Button>}
          />
        </Card>
      ) : (
        <motion.div variants={item} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((emp, index) => (
            <motion.div
              key={emp.id}
              variants={item}
              custom={index}
              className="group cursor-pointer"
              onClick={() => navigate(`/employees/${emp.id}`)}
            >
              <Card className="h-full hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <Avatar fallback={getInitials(emp.firstName, emp.lastName)} className="h-12 w-12 text-base" />
                    <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => e.stopPropagation()}>
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                  <h3 className="font-semibold">{emp.firstName} {emp.lastName}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{emp.position}</p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge variant="outline" className={cn('text-xs', getDepartmentColor(emp.department))}>
                      {emp.department}
                    </Badge>
                    <Badge variant="outline" className={cn('text-xs', getStatusColor(emp.status))}>
                      {emp.status}
                    </Badge>
                  </div>
                  <div className="space-y-1.5 text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Mail className="h-3.5 w-3.5" />
                      <span className="truncate">{emp.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-3.5 w-3.5" />
                      <span>{emp.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Joined {formatDate(emp.joinDate)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  )
}
