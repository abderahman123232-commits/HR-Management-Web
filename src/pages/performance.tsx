import { motion } from 'framer-motion'
import {
  TrendingUp, Award, Target, BarChart3, Star, CheckCircle2, AlertCircle
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { performanceReviews, kpis, performanceDistribution, dashboardStats } from '@/data/mock-data'
import { formatDate, getPerformanceColor, getPerformanceLabel, cn } from '@/lib/utils'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, PolarRadiusAxis } from 'recharts'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

export function PerformancePage() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Performance</h1>
          <p className="text-muted-foreground text-sm">Monitor employee performance and KPIs</p>
        </div>
        <Button size="sm"><Star className="mr-2 h-4 w-4" /> New Review</Button>
      </div>

      <motion.div variants={item} className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-5 space-y-2">
            <p className="text-sm text-muted-foreground">Average Score</p>
            <p className={cn('text-2xl font-bold', getPerformanceColor(dashboardStats.performanceAvg))}>{dashboardStats.performanceAvg}%</p>
            <p className="text-xs text-muted-foreground">Across all employees</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 space-y-2">
            <p className="text-sm text-muted-foreground">Completed Reviews</p>
            <p className="text-2xl font-bold">{performanceReviews.filter(r => r.status === 'completed').length}</p>
            <p className="text-xs text-emerald-500">This quarter</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 space-y-2">
            <p className="text-sm text-muted-foreground">In Progress</p>
            <p className="text-2xl font-bold">{performanceReviews.filter(r => r.status === 'in progress').length}</p>
            <p className="text-xs text-amber-500">Awaiting completion</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 space-y-2">
            <p className="text-sm text-muted-foreground">Pending</p>
            <p className="text-2xl font-bold">{performanceReviews.filter(r => r.status === 'pending').length}</p>
            <p className="text-xs text-muted-foreground">Not yet started</p>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div variants={item}>
          <Card>
            <CardHeader><CardTitle className="text-base">Performance Distribution</CardTitle></CardHeader>
            <CardContent>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={performanceDistribution}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="range" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '12px' }} />
                    <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div variants={item}>
          <Card>
            <CardHeader><CardTitle className="text-base">Active KPIs</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-4">
                {kpis.map((kpi) => (
                  <div key={kpi.id} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{kpi.metric}</span>
                      <span className="text-muted-foreground">{kpi.actual}/{kpi.target}</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className={cn(
                          'h-full rounded-full transition-all',
                          kpi.status === 'completed' && 'bg-emerald-500',
                          kpi.status === 'on track' && 'bg-blue-500',
                          kpi.status === 'behind' && 'bg-amber-500',
                        )}
                        style={{ width: `${Math.min((kpi.actual / kpi.target) * 100, 100)}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <Badge variant="outline" className={cn(
                        'text-xs',
                        kpi.status === 'completed' && 'border-emerald-500/30 text-emerald-500',
                        kpi.status === 'on track' && 'border-blue-500/30 text-blue-500',
                        kpi.status === 'behind' && 'border-amber-500/30 text-amber-500',
                      )}>{kpi.status}</Badge>
                      <span className="text-muted-foreground">{kpi.period}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div variants={item}>
        <Card>
          <CardHeader><CardTitle className="text-base">Recent Performance Reviews</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-4">
              {performanceReviews.filter(r => r.status !== 'pending').map((review) => (
                <div key={review.id} className="flex items-start gap-4 rounded-lg border p-4">
                  <div className={cn(
                    'p-2 rounded-lg',
                    review.overallScore >= 90 ? 'bg-emerald-500/10' : review.overallScore >= 75 ? 'bg-blue-500/10' : 'bg-amber-500/10'
                  )}>
                    <Award className={cn(
                      'h-5 w-5',
                      review.overallScore >= 90 ? 'text-emerald-500' : review.overallScore >= 75 ? 'text-blue-500' : 'text-amber-500'
                    )} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">{review.employeeName}</p>
                      <span className={cn('font-bold text-lg', getPerformanceColor(review.overallScore))}>
                        {review.overallScore}%
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{review.department} · Reviewed by {review.reviewer}</p>
                    <p className="text-xs text-muted-foreground mt-1">{formatDate(review.reviewDate)}</p>
                    {review.strengths.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {review.strengths.slice(0, 2).map((s) => (
                          <span key={s} className="inline-flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="h-3 w-3" /> {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
