"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  FileText, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Clock, 
  Server,
  Database,
  Globe,
  Shield,
  Zap,
  Smartphone,
  Cloud,
  BarChart3,
  Calculator,
  Upload,
  Download,
  Users,
  MessageSquare,
  Bell,
  RefreshCw,
  ExternalLink,
  Activity,
  Wifi,
  WifiOff,
  Power,
  PowerOff,
  TrendingUp,
  TrendingDown,
  Minus,
  Calendar,
  MapPin,
  Phone,
  Mail
} from "lucide-react"
import Link from "next/link"

export default function StatusPage() {
  const systemStatus = {
    overall: "Operational",
    lastUpdated: "2024-01-15 14:30:00 IST",
    uptime: "99.98%",
    responseTime: "145ms"
  }

  const services = [
    {
      name: "Web Application",
      status: "Operational",
      description: "Main web application and dashboard",
      uptime: "99.99%",
      responseTime: "120ms",
      lastIncident: "None in past 90 days",
      icon: <Globe className="h-8 w-8 text-green-600" />
    },
    {
      name: "API Services",
      status: "Operational",
      description: "REST API and GraphQL endpoints",
      uptime: "99.97%",
      responseTime: "95ms",
      lastIncident: "None in past 60 days",
      icon: <Server className="h-8 w-8 text-green-600" />
    },
    {
      name: "Database",
      status: "Operational",
      description: "Primary database and replication",
      uptime: "99.99%",
      responseTime: "15ms",
      lastIncident: "None in past 120 days",
      icon: <Database className="h-8 w-8 text-green-600" />
    },
    {
      name: "Mobile Apps",
      status: "Operational",
      description: "iOS and Android mobile applications",
      uptime: "99.95%",
      responseTime: "180ms",
      lastIncident: "None in past 30 days",
      icon: <Smartphone className="h-8 w-8 text-green-600" />
    },
    {
      name: "File Storage",
      status: "Operational",
      description: "Document and file storage services",
      uptime: "99.98%",
      responseTime: "85ms",
      lastIncident: "None in past 90 days",
      icon: <Cloud className="h-8 w-8 text-green-600" />
    },
    {
      name: "Email Services",
      status: "Operational",
      description: "Email notifications and delivery",
      uptime: "99.96%",
      responseTime: "220ms",
      lastIncident: "None in past 45 days",
      icon: <Mail className="h-8 w-8 text-green-600" />
    },
    {
      name: "Payment Processing",
      status: "Operational",
      description: "Payment gateway and billing",
      uptime: "99.99%",
      responseTime: "350ms",
      lastIncident: "None in past 180 days",
      icon: <Calculator className="h-8 w-8 text-green-600" />
    },
    {
      name: "Backup Services",
      status: "Operational",
      description: "Automated backup and recovery",
      uptime: "100%",
      responseTime: "N/A",
      lastIncident: "None in past 365 days",
      icon: <Shield className="h-8 w-8 text-green-600" />
    }
  ]

  const recentIncidents = [
    {
      id: 1,
      title: "Brief API Latency Spike",
      description: "Experienced increased latency in API responses for approximately 15 minutes",
      status: "Resolved",
      severity: "Minor",
      startTime: "2024-01-10 14:15:00 IST",
      endTime: "2024-01-10 14:30:00 IST",
      duration: "15 minutes",
      affectedServices: ["API Services"],
      resolution: "Issue was identified and resolved by scaling up API servers"
    },
    {
      id: 2,
      title: "Scheduled Maintenance",
      description: "Planned database maintenance for performance optimization",
      status: "Completed",
      severity: "Maintenance",
      startTime: "2024-01-05 02:00:00 IST",
      endTime: "2024-01-05 04:00:00 IST",
      duration: "2 hours",
      affectedServices: ["Database"],
      resolution: "Maintenance completed successfully with improved performance"
    },
    {
      id: 3,
      title: "Mobile App Sync Issues",
      description: "Some users experienced synchronization issues with mobile apps",
      status: "Resolved",
      severity: "Minor",
      startTime: "2023-12-28 10:30:00 IST",
      endTime: "2023-12-28 11:45:00 IST",
      duration: "1 hour 15 minutes",
      affectedServices: ["Mobile Apps"],
      resolution: "Sync server issues resolved and all data synchronized"
    }
  ]

  const upcomingMaintenance = [
    {
      title: "Database Performance Optimization",
      date: "2024-01-20",
      time: "02:00 AM - 04:00 AM IST",
      duration: "2 hours",
      description: "Scheduled database maintenance for performance improvements",
      impact: "Brief interruptions to database services",
      services: ["Database"]
    },
    {
      title: "API Version Upgrade",
      date: "2024-02-01",
      time: "11:00 PM - 01:00 AM IST",
      duration: "2 hours",
      description: "Upgrade to API v2.0 with enhanced features",
      impact: "API services will be temporarily unavailable",
      services: ["API Services"]
    }
  ]

  const performanceMetrics = [
    {
      name: "Response Time",
      current: "145ms",
      average: "138ms",
      trend: "stable",
      icon: <Clock className="h-6 w-6 text-blue-600" />
    },
    {
      name: "Uptime",
      current: "99.98%",
      average: "99.97%",
      trend: "improving",
      icon: <Activity className="h-6 w-6 text-green-600" />
    },
    {
      name: "Error Rate",
      current: "0.02%",
      average: "0.03%",
      trend: "improving",
      icon: <TrendingDown className="h-6 w-6 text-red-600" />
    },
    {
      name: "Throughput",
      current: "1,250 req/s",
      average: "1,180 req/s",
      trend: "stable",
      icon: <BarChart3 className="h-6 w-6 text-purple-600" />
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Operational": return "bg-green-100 text-green-800"
      case "Degraded": return "bg-yellow-100 text-yellow-800"
      case "Outage": return "bg-red-100 text-red-800"
      case "Maintenance": return "bg-blue-100 text-blue-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Operational": return <CheckCircle className="h-5 w-5 text-green-600" />
      case "Degraded": return <AlertCircle className="h-5 w-5 text-yellow-600" />
      case "Outage": return <XCircle className="h-5 w-5 text-red-600" />
      case "Maintenance": return <Clock className="h-5 w-5 text-blue-600" />
      default: return <Minus className="h-5 w-5 text-gray-600" />
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "improving": return <TrendingUp className="h-4 w-4 text-green-600" />
      case "declining": return <TrendingDown className="h-4 w-4 text-red-600" />
      case "stable": return <Minus className="h-4 w-4 text-gray-600" />
      default: return <Minus className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center">
                <FileText className="h-8 w-8 text-blue-600 mr-3" />
                <span className="text-xl font-bold text-gray-900">GST Invoice Manager</span>
              </Link>
            </div>
            <nav className="flex space-x-8">
              <Link href="/support/help-center" className="text-gray-600 hover:text-gray-900">Help Center</Link>
              <Link href="/support/documentation" className="text-gray-600 hover:text-gray-900">Documentation</Link>
              <Link href="/support/community" className="text-gray-600 hover:text-gray-900">Community</Link>
              <Link href="/support/status" className="text-blue-600 font-medium">Status</Link>
            </nav>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-800">
            📊 System Status
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            All Systems
            <span className="text-green-600"> Operational</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Monitor the real-time status of all GST Invoice Manager services and components. 
            We're committed to maintaining 99.9% uptime and reliability.
          </p>
          <div className="flex items-center justify-center space-x-8 text-lg">
            <div className="flex items-center">
              <CheckCircle className="h-6 w-6 text-green-600 mr-2" />
              <span className="font-semibold">99.98% Uptime</span>
            </div>
            <div className="flex items-center">
              <Clock className="h-6 w-6 text-blue-600 mr-2" />
              <span className="font-semibold">145ms Response</span>
            </div>
            <div className="flex items-center">
              <RefreshCw className="h-6 w-6 text-purple-600 mr-2" />
              <span className="font-semibold">Last Updated: {systemStatus.lastUpdated}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Service Status */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Service Status
            </h2>
            <p className="text-xl text-gray-600">
              Current status of all our services and components
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    {service.icon}
                    <Badge className={getStatusColor(service.status)}>
                      {service.status}
                    </Badge>
                  </div>
                  <h3 className="font-semibold mb-2">{service.name}</h3>
                  <p className="text-sm text-gray-600 mb-4">{service.description}</p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Uptime:</span>
                      <span className="font-medium">{service.uptime}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Response:</span>
                      <span className="font-medium">{service.responseTime}</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-2">
                      {service.lastIncident}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Performance Metrics
            </h2>
            <p className="text-xl text-gray-600">
              Real-time performance indicators and trends
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {performanceMetrics.map((metric, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {metric.icon}
                  </div>
                  <h3 className="font-semibold mb-2">{metric.name}</h3>
                  <div className="text-2xl font-bold text-blue-600 mb-2">{metric.current}</div>
                  <div className="flex items-center justify-center text-sm text-gray-500">
                    <span>Avg: {metric.average}</span>
                    {getTrendIcon(metric.trend)}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Incidents */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Recent Incidents
            </h2>
            <p className="text-xl text-gray-600">
              Recent service incidents and their resolutions
            </p>
          </div>
          <div className="space-y-6">
            {recentIncidents.map((incident) => (
              <Card key={incident.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-lg font-semibold">{incident.title}</h3>
                        <Badge className={getStatusColor(incident.status)}>
                          {incident.status}
                        </Badge>
                        <Badge variant="outline" className="text-xs">{incident.severity}</Badge>
                      </div>
                      <p className="text-gray-600 mb-4">{incident.description}</p>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Started:</span>
                          <div className="text-gray-600">{incident.startTime}</div>
                        </div>
                        <div>
                          <span className="font-medium">Duration:</span>
                          <div className="text-gray-600">{incident.duration}</div>
                        </div>
                        <div>
                          <span className="font-medium">Affected:</span>
                          <div className="text-gray-600">{incident.affectedServices.join(", ")}</div>
                        </div>
                      </div>
                      <div className="mt-4">
                        <span className="font-medium">Resolution:</span>
                        <p className="text-gray-600 text-sm mt-1">{incident.resolution}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Maintenance */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Upcoming Maintenance
            </h2>
            <p className="text-xl text-gray-600">
              Scheduled maintenance windows and service updates
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {upcomingMaintenance.map((maintenance, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-center mb-4">
                    <Calendar className="h-6 w-6 text-blue-600 mr-3" />
                    <div>
                      <h3 className="font-semibold">{maintenance.title}</h3>
                      <p className="text-sm text-gray-600">{maintenance.date} • {maintenance.time}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">{maintenance.description}</p>
                  <div className="space-y-2">
                    <div className="text-sm">
                      <span className="font-medium">Duration:</span>
                      <span className="ml-2">{maintenance.duration}</span>
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Impact:</span>
                      <span className="ml-2">{maintenance.impact}</span>
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Services:</span>
                      <span className="ml-2">{maintenance.services.join(", ")}</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="mt-4">
                    Set Reminder
                    <Bell className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Experiencing Issues?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            If you're experiencing any issues not reflected on this status page, 
            please contact our support team for immediate assistance.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6">
                <MessageSquare className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Live Chat</h3>
                <p className="text-sm text-gray-600 mb-4">Chat with our support team in real-time</p>
                <Button variant="outline" size="sm" className="w-full">
                  Start Chat
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <Mail className="h-8 w-8 text-green-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Email Support</h3>
                <p className="text-sm text-gray-600 mb-4">Send us an email for detailed issues</p>
                <Button variant="outline" size="sm" className="w-full">
                  Send Email
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <Phone className="h-8 w-8 text-purple-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Phone Support</h3>
                <p className="text-sm text-gray-600 mb-4">Speak with a support agent directly</p>
                <Button variant="outline" size="sm" className="w-full">
                  Call Now
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Status Page Info */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              About This Status Page
            </h2>
            <p className="text-xl text-gray-600">
              How we monitor and maintain our services
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <Activity className="h-6 w-6 text-blue-600 mr-3" />
                  <h3 className="font-semibold">Real-time Monitoring</h3>
                </div>
                <p className="text-sm text-gray-600">
                  We monitor all services 24/7 with multiple monitoring stations 
                  around the world to ensure accurate status reporting.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <Bell className="h-6 w-6 text-green-600 mr-3" />
                  <h3 className="font-semibold">Instant Notifications</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Get notified about service status changes through email, SMS, 
                  or webhook integrations with your monitoring tools.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <Calendar className="h-6 w-6 text-purple-600 mr-3" />
                  <h3 className="font-semibold">Historical Data</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Access historical performance data and incident reports to 
                  understand service trends and reliability over time.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <ExternalLink className="h-6 w-6 text-orange-600 mr-3" />
                  <h3 className="font-semibold">API Access</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Integrate status data into your own applications using our 
                  REST API for custom monitoring and alerting.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}