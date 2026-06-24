import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight, BarChart3, Users, DollarSign, CalendarCheck,
  Shield, TrendingUp, Layers, CheckCircle, Star, MessageSquare,
  ChevronRight, Menu, X, Building2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
}

const stagger = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.1 },
}

export function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-lg">
                <Building2 className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold">HR Manage</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              {['Features', 'Solutions', 'Pricing', 'About'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                  {item}
                </a>
              ))}
            </div>
            <div className="hidden md:flex items-center gap-3">
              <Link to="/dashboard">
                <Button variant="ghost" size="sm">Sign In</Button>
              </Link>
              <Link to="/dashboard">
                <Button size="sm" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md">
                  Get Started <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center max-w-4xl mx-auto" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 rounded-full border bg-muted/50 px-4 py-1.5 text-sm mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Trusted by 500+ companies
            </motion.div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
              Transform Your{' '}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
                Human Resources
              </span>{' '}
              Management
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              A modern, all-in-one HR platform to manage your workforce, streamline payroll,
              track performance, and build a thriving company culture.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/dashboard">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl text-base px-8">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="text-base px-8">
                Watch Demo
              </Button>
            </div>
            <div className="mt-12 flex items-center justify-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-emerald-500" /> No credit card</div>
              <div className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-emerald-500" /> 14-day free trial</div>
              <div className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-emerald-500" /> Cancel anytime</div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="py-20 border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" {...fadeUp}>
            <h2 className="text-3xl sm:text-4xl font-bold">Everything you need to manage your team</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Powerful tools to handle every aspect of HR management, from hiring to retirement.
            </p>
          </motion.div>
          <motion.div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" {...stagger}>
            {[
              { icon: Users, title: 'Employee Directory', desc: 'Centralized database with advanced search, filtering, and comprehensive employee profiles.' },
              { icon: DollarSign, title: 'Payroll Management', desc: 'Automated payroll processing with tax calculations, deductions, and direct deposit integration.' },
              { icon: CalendarCheck, title: 'Attendance Tracking', desc: 'Real-time attendance monitoring, timesheets, and overtime management with detailed reports.' },
              { icon: TrendingUp, title: 'Performance Reviews', desc: 'Structured performance evaluations with KPI tracking, goals management, and feedback systems.' },
              { icon: BarChart3, title: 'Analytics & Reports', desc: 'Interactive dashboards and customizable reports to gain actionable workforce insights.' },
              { icon: Shield, title: 'Leave Management', desc: 'Streamlined leave requests with automated approval workflows and balance tracking.' },
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="group relative rounded-2xl border bg-card p-6 hover:shadow-lg hover:border-primary/20 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/10 to-indigo-500/10 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 border-t bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" {...fadeUp}>
            <h2 className="text-3xl sm:text-4xl font-bold">Trusted by industry leaders</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Companies of all sizes rely on HR Manage to power their people operations.
            </p>
          </motion.div>
          <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center" {...stagger}>
            {['TechCorp', 'InnovateLab', 'CloudScale', 'DataFlow', 'NexGen', 'QuantumAI', 'StellarTech', 'BlueHorizon'].map((company) => (
              <motion.div key={company} className="text-2xl font-bold text-muted-foreground/30 hover:text-muted-foreground/60 transition-colors tracking-tight">
                {company}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeUp}>
              <div className="inline-flex items-center gap-2 rounded-full border bg-muted/50 px-4 py-1.5 text-sm mb-6">
                <Star className="h-4 w-4 text-amber-500" /> Powerful Analytics
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight mb-6">
                Make data-driven HR decisions with confidence
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Our analytics dashboard gives you real-time insights into every aspect of your workforce.
                Track headcount trends, monitor payroll costs, and identify performance gaps.
              </p>
              <div className="space-y-4">
                {[
                  'Real-time workforce analytics and reporting',
                  'Customizable dashboards for every role',
                  'Automated insights and trend detection',
                  'Export reports in PDF, Excel, and CSV formats',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-emerald-500 mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="aspect-[4/3] rounded-2xl border bg-gradient-to-br from-blue-500/5 to-indigo-500/5 p-6 flex items-center justify-center">
                <div className="w-full max-w-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="h-3 w-24 rounded-full bg-muted-foreground/20" />
                    <div className="h-3 w-16 rounded-full bg-emerald-500/30" />
                  </div>
                  <div className="h-32 rounded-xl bg-muted/50" />
                  <div className="grid grid-cols-3 gap-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="h-16 rounded-lg bg-muted/50" />
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-2xl border bg-card p-4 shadow-lg hidden lg:block">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-2 w-2 rounded-full bg-emerald-500" />
                  <div className="h-2 w-12 rounded-full bg-muted" />
                </div>
                <div className="text-2xl font-bold text-emerald-500">+24%</div>
                <div className="text-xs text-muted-foreground">Efficiency</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 border-t bg-gradient-to-br from-blue-600/5 to-indigo-600/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" {...fadeUp}>
            <h2 className="text-3xl sm:text-4xl font-bold">What our customers say</h2>
            <p className="mt-4 text-lg text-muted-foreground">Join thousands of satisfied HR professionals.</p>
          </motion.div>
          <motion.div className="grid md:grid-cols-3 gap-6" {...stagger}>
            {[
              { name: 'Sarah Johnson', role: 'HR Director, TechCorp', text: 'HR Manage transformed our entire HR operations. The automation saved us hundreds of hours per month.' },
              { name: 'Michael Chen', role: 'CEO, InnovateLab', text: 'The analytics and reporting capabilities are incredible. We finally have full visibility into our workforce metrics.' },
              { name: 'Emma Williams', role: 'People Ops, CloudScale', text: 'The employee experience is fantastic. Our team loves the self-service portal and mobile access.' },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                className="rounded-2xl border bg-card p-6 hover:shadow-lg transition-shadow duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-4 w-4 text-amber-500 fill-amber-500" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-sm font-bold text-white">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 border-t relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to transform your HR?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
              Join 500+ companies already using HR Manage to streamline their people operations.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/dashboard">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl text-base px-8">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="text-base px-8">
                Schedule a Demo
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Building2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <span className="font-bold">HR Manage</span>
              </div>
              <p className="text-sm text-muted-foreground">Modern HR management platform for forward-thinking companies.</p>
            </div>
            {[
              { title: 'Product', links: ['Features', 'Pricing', 'Integrations', 'Changelog'] },
              { title: 'Company', links: ['About', 'Blog', 'Careers', 'Contact'] },
              { title: 'Legal', links: ['Privacy', 'Terms', 'Security', 'Cookies'] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="font-semibold mb-4">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
            &copy; 2024 HR Manage. All rights reserved. Developed by{' '}
            <span className="font-semibold text-foreground">ALRDEV</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
