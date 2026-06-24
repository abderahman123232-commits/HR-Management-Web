import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Settings, Bell, Shield, Palette, Globe, User,
  ChevronRight, Monitor, Moon, Sun, Save
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useTheme } from '@/contexts/theme'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

export function SettingsPage() {
  const { dark, toggle } = useTheme()

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground text-sm">Manage your account and application preferences.</p>
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList>
          <TabsTrigger value="general"><Settings className="mr-2 h-4 w-4" /> General</TabsTrigger>
          <TabsTrigger value="notifications"><Bell className="mr-2 h-4 w-4" /> Notifications</TabsTrigger>
          <TabsTrigger value="security"><Shield className="mr-2 h-4 w-4" /> Security</TabsTrigger>
          <TabsTrigger value="appearance"><Palette className="mr-2 h-4 w-4" /> Appearance</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4">
          <motion.div variants={item}>
            <Card>
              <CardHeader><CardTitle className="text-base">Profile Information</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">First Name</label>
                    <Input defaultValue="Sarah" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Last Name</label>
                    <Input defaultValue="Al-Rashed" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <Input defaultValue="sarah.alrashed@hrmanage.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Phone</label>
                    <Input defaultValue="+1 (555) 123-4567" />
                  </div>
                </div>
                <Button size="sm"><Save className="mr-2 h-4 w-4" /> Save Changes</Button>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <motion.div variants={item}>
            <Card>
              <CardHeader><CardTitle className="text-base">Notification Preferences</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                {[
                  { label: 'Email Notifications', desc: 'Receive notifications via email' },
                  { label: 'Leave Requests', desc: 'Get notified when leave requests are submitted' },
                  { label: 'Payroll Updates', desc: 'Receive payroll processing updates' },
                  { label: 'Performance Reviews', desc: 'Notifications for pending reviews' },
                  { label: 'System Announcements', desc: 'Product updates and maintenance notices' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-2">
                    <div>
                      <p className="text-sm font-medium">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-9 h-5 bg-muted rounded-full peer peer-checked:bg-primary transition-colors after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full" />
                    </label>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <motion.div variants={item}>
            <Card>
              <CardHeader><CardTitle className="text-base">Security Settings</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Current Password</label>
                  <Input type="password" placeholder="Enter current password" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">New Password</label>
                    <Input type="password" placeholder="Enter new password" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Confirm Password</label>
                    <Input type="password" placeholder="Confirm new password" />
                  </div>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-sm font-medium">Two-Factor Authentication</p>
                    <p className="text-xs text-muted-foreground">Add an extra layer of security</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-9 h-5 bg-muted rounded-full peer peer-checked:bg-primary transition-colors after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full" />
                  </label>
                </div>
                <Button size="sm"><Save className="mr-2 h-4 w-4" /> Update Password</Button>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-4">
          <motion.div variants={item}>
            <Card>
              <CardHeader><CardTitle className="text-base">Theme Preferences</CardTitle></CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-3 gap-4">
                  <button
                    onClick={() => !dark && toggle()}
                    className={`flex flex-col items-center gap-3 rounded-xl border-2 p-6 transition-all ${!dark ? 'border-primary bg-primary/5' : 'border-input hover:border-muted-foreground'}`}
                  >
                    <Sun className="h-8 w-8 text-amber-500" />
                    <span className="font-medium">Light</span>
                    {!dark && <span className="text-xs text-primary">Active</span>}
                  </button>
                  <button
                    onClick={() => dark && toggle()}
                    className={`flex flex-col items-center gap-3 rounded-xl border-2 p-6 transition-all ${dark ? 'border-primary bg-primary/5' : 'border-input hover:border-muted-foreground'}`}
                  >
                    <Moon className="h-8 w-8 text-blue-500" />
                    <span className="font-medium">Dark</span>
                    {dark && <span className="text-xs text-primary">Active</span>}
                  </button>
                  <button className="flex flex-col items-center gap-3 rounded-xl border-2 border-input p-6 hover:border-muted-foreground transition-all opacity-50 cursor-not-allowed">
                    <Monitor className="h-8 w-8 text-muted-foreground" />
                    <span className="font-medium">System</span>
                    <span className="text-xs text-muted-foreground">Coming soon</span>
                  </button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </motion.div>
  )
}
