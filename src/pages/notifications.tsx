import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Bell, CheckCircle2, AlertCircle, AlertTriangle, Info,
  X, ArrowRight, Calendar
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { EmptyState } from '@/components/ui/empty-state'
import { notifications } from '@/data/mock-data'
import { formatDate, formatTime, cn } from '@/lib/utils'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const typeConfig = {
  info: { icon: Info, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  success: { icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  warning: { icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-500/10' },
  error: { icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-500/10' },
}

export function NotificationsPage() {
  const [filter, setFilter] = useState<'all' | 'read' | 'unread'>('all')

  const filtered = filter === 'all' ? notifications : notifications.filter((n) => filter === 'read' ? n.read : !n.read)
  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Notifications</h1>
          <p className="text-muted-foreground text-sm">
            {unreadCount > 0 ? `You have ${unreadCount} unread notifications` : 'No unread notifications'}
          </p>
        </div>
        <div className="flex gap-2">
          {(['all', 'unread', 'read'] as const).map((f) => (
            <Button key={f} variant={filter === f ? 'default' : 'outline'} size="sm" className="capitalize" onClick={() => setFilter(f)}>
              {f}
            </Button>
          ))}
        </div>
      </div>

      <motion.div variants={item}>
        <Card>
          <CardContent className="p-0">
            {filtered.length === 0 ? (
              <div className="py-12">
                <EmptyState
                  icon={<Bell className="h-12 w-12" />}
                  title="No notifications"
                  description="You're all caught up!"
                />
              </div>
            ) : (
              <div className="divide-y">
                {filtered.map((n) => {
                  const config = typeConfig[n.type]
                  const Icon = config.icon
                  return (
                    <div
                      key={n.id}
                      className={cn(
                        'flex items-start gap-4 p-4 transition-colors hover:bg-muted/30',
                        !n.read && 'bg-primary/5'
                      )}
                    >
                      <div className={cn('p-2 rounded-lg shrink-0', config.bg)}>
                        <Icon className={cn('h-5 w-5', config.color)} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-semibold">{n.title}</p>
                          <div className="flex items-center gap-2 shrink-0">
                            {!n.read && <span className="h-2 w-2 rounded-full bg-blue-500" />}
                            <span className="text-xs text-muted-foreground">{formatDate(n.createdAt)}</span>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{n.message}</p>
                        {n.link && (
                          <Button variant="link" size="sm" className="h-auto p-0 text-xs mt-1">
                            View Details <ArrowRight className="ml-1 h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
