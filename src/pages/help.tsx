import { motion } from 'framer-motion'
import {
  HelpCircle, Search, BookOpen, MessageCircle, Mail,
  ArrowRight, ChevronRight, FileText, Video, ExternalLink,
  Users, DollarSign, CalendarCheck, TrendingUp, BarChart3
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const helpCategories = [
  { icon: BookOpen, title: 'Getting Started', desc: 'Learn the basics of HR Manage', articles: 12 },
  { icon: Users, title: 'Employee Management', desc: 'Managing employee records and profiles', articles: 8 },
  { icon: DollarSign, title: 'Payroll & Benefits', desc: 'Payroll processing and benefits administration', articles: 15 },
  { icon: CalendarCheck, title: 'Attendance & Leave', desc: 'Tracking attendance and managing leave', articles: 10 },
  { icon: TrendingUp, title: 'Performance Reviews', desc: 'Conducting performance evaluations', articles: 6 },
  { icon: BarChart3, title: 'Reports & Analytics', desc: 'Generating reports and insights', articles: 9 },
]

export function HelpPage() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <div className="max-w-2xl">
        <h1 className="text-2xl font-bold tracking-tight">Help Center</h1>
        <p className="text-muted-foreground text-sm mb-6">How can we help you today?</p>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search articles, guides, tutorials..." className="pl-12 h-12 text-base rounded-xl" />
        </div>
      </div>

      <motion.div variants={item} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {helpCategories.map((cat) => (
          <Card key={cat.title} className="hover:shadow-md hover:border-primary/20 transition-all duration-300 cursor-pointer group">
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-lg bg-gradient-to-br from-blue-500/10 to-indigo-500/10 text-blue-600 dark:text-blue-400">
                  <cat.icon className="h-5 w-5" />
                </div>
                <Badge variant="outline" className="text-xs">{cat.articles} articles</Badge>
              </div>
              <h3 className="font-semibold mb-1">{cat.title}</h3>
              <p className="text-sm text-muted-foreground">{cat.desc}</p>
              <div className="flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                Browse articles <ChevronRight className="h-4 w-4" />
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      <motion.div variants={item} className="grid md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-blue-600/5 to-indigo-600/5 border-blue-500/20">
          <CardContent className="p-5 flex items-start gap-4">
            <MessageCircle className="h-8 w-8 text-blue-600 dark:text-blue-400 shrink-0" />
            <div>
              <h3 className="font-semibold mb-1">Live Chat</h3>
              <p className="text-sm text-muted-foreground mb-3">Chat with our support team</p>
              <Button variant="outline" size="sm">Start Chat</Button>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-emerald-600/5 to-teal-600/5 border-emerald-500/20">
          <CardContent className="p-5 flex items-start gap-4">
            <Mail className="h-8 w-8 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <div>
              <h3 className="font-semibold mb-1">Email Support</h3>
              <p className="text-sm text-muted-foreground mb-3">We'll respond within 24h</p>
              <Button variant="outline" size="sm">Send Email</Button>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-amber-600/5 to-orange-600/5 border-amber-500/20">
          <CardContent className="p-5 flex items-start gap-4">
            <Video className="h-8 w-8 text-amber-600 dark:text-amber-400 shrink-0" />
            <div>
              <h3 className="font-semibold mb-1">Video Tutorials</h3>
              <p className="text-sm text-muted-foreground mb-3">Watch guided walkthroughs</p>
              <Button variant="outline" size="sm">Browse Tutorials</Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={item}>
        <Card>
          <CardContent className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-lg">Still need help?</h3>
              <p className="text-sm text-muted-foreground">Our support team is available 24/7 to assist you.</p>
            </div>
            <Button className="shrink-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
              Contact Support <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
