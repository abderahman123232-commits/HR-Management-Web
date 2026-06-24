import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, ArrowLeft, AlertTriangle, ShieldOff, WifiOff } from 'lucide-react'
import { Button } from '@/components/ui/button'

function ErrorPage({ code, title, message, icon: Icon }: { code: string; title: string; message: string; icon: any }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-md"
      >
        <div className="flex justify-center mb-6">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-500/10 to-indigo-500/10">
            <Icon className="h-16 w-16 text-blue-600 dark:text-blue-400" />
          </div>
        </div>
        <h1 className="text-6xl font-bold tracking-tight mb-2">{code}</h1>
        <h2 className="text-xl font-semibold mb-2">{title}</h2>
        <p className="text-muted-foreground mb-8">{message}</p>
        <div className="flex items-center justify-center gap-3">
          <Button variant="outline" onClick={() => window.history.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Go Back
          </Button>
          <Link to="/dashboard">
            <Button>
              <Home className="mr-2 h-4 w-4" /> Dashboard
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

export function NotFoundPage() {
  return (
    <ErrorPage
      code="404"
      title="Page Not Found"
      message="The page you're looking for doesn't exist or has been moved."
      icon={AlertTriangle}
    />
  )
}

export function ForbiddenPage() {
  return (
    <ErrorPage
      code="403"
      title="Access Denied"
      message="You don't have permission to access this resource."
      icon={ShieldOff}
    />
  )
}

export function OfflinePage() {
  return (
    <ErrorPage
      code="---"
      title="No Connection"
      message="Please check your internet connection and try again."
      icon={WifiOff}
    />
  )
}
