"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  FileText, 
  Calculator, 
  Upload, 
  Download, 
  CheckCircle, 
  Star,
  Users,
  TrendingUp,
  Shield,
  Zap,
  ArrowRight,
  BarChart3,
  Clock,
  IndianRupee,
  Smartphone,
  Database,
  Cloud,
  Lock,
  Bell,
  Settings,
  Globe
} from "lucide-react"
import Link from "next/link"

export default function FeaturesPage() {
  const features = [
    {
      icon: <FileText className="h-8 w-8 text-blue-600" />,
      title: "Smart Invoice Generation",
      description: "Create professional GST-compliant invoices in seconds with automatic tax calculations.",
      details: [
        "Automatic GST calculation",
        "Multiple invoice templates",
        "Custom branding options",
        "Batch invoice creation"
      ]
    },
    {
      icon: <Calculator className="h-8 w-8 text-green-600" />,
      title: "GST Return Filing",
      description: "File GSTR-1, GSTR-3B, and GSTR-9 returns with our intelligent calculation engine.",
      details: [
        "One-click return filing",
        "Auto-reconciliation",
        "Error detection & correction",
        "Due date reminders"
      ]
    },
    {
      icon: <Upload className="h-8 w-8 text-purple-600" />,
      title: "Invoice Scanning",
      description: "Scan and extract data from paper invoices using advanced OCR technology.",
      details: [
        "AI-powered OCR",
        "Multi-format support",
        "Data validation",
        "Cloud storage"
      ]
    },
    {
      icon: <Download className="h-8 w-8 text-orange-600" />,
      title: "Comprehensive Reports",
      description: "Generate detailed financial reports and analytics for better business insights.",
      details: [
        "Real-time analytics",
        "Custom reports",
        "Export to multiple formats",
        "Visual dashboards"
      ]
    },
    {
      icon: <Smartphone className="h-8 w-8 text-indigo-600" />,
      title: "Mobile App",
      description: "Manage your invoices on the go with our native mobile applications.",
      details: [
        "iOS & Android apps",
        "Offline mode",
        "Push notifications",
        "Mobile scanning"
      ]
    },
    {
      icon: <Database className="h-8 w-8 text-red-600" />,
      title: "Data Management",
      description: "Securely manage all your business data with advanced backup and sync features.",
      details: [
        "Auto-backup",
        "Data encryption",
        "Import/Export tools",
        "Data recovery"
      ]
    },
    {
      icon: <Cloud className="h-8 w-8 text-cyan-600" />,
      title: "Cloud Integration",
      description: "Seamlessly integrate with popular cloud services and accounting software.",
      details: [
        "Google Drive sync",
        "Dropbox integration",
        "QuickBooks sync",
        "API access"
      ]
    },
    {
      icon: <Lock className="h-8 w-8 text-gray-600" />,
      title: "Security & Compliance",
      description: "Enterprise-grade security with full GST compliance and data protection.",
      details: [
        "256-bit encryption",
        "GST compliant",
        "Audit trails",
        "Role-based access"
      ]
    },
    {
      icon: <Bell className="h-8 w-8 text-yellow-600" />,
      title: "Smart Notifications",
      description: "Stay informed with intelligent notifications for important events and deadlines.",
      details: [
        "GST deadline alerts",
        "Payment reminders",
        "Report notifications",
        "Custom alerts"
      ]
    },
    {
      icon: <Settings className="h-8 w-8 text-pink-600" />,
      title: "Customization",
      description: "Tailor the app to your business needs with extensive customization options.",
      details: [
        "Custom fields",
        "Workflow automation",
        "Template builder",
        "API customization"
      ]
    },
    {
      icon: <Globe className="h-8 w-8 text-teal-600" />,
      title: "Multi-Location Support",
      description: "Manage multiple business locations from a single dashboard.",
      details: [
        "Location tracking",
        "Consolidated reporting",
        "Location-specific settings",
        "Multi-currency support"
      ]
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-emerald-600" />,
      title: "Business Intelligence",
      description: "Get actionable insights with advanced analytics and forecasting tools.",
      details: [
        "Sales forecasting",
        "Trend analysis",
        "Performance metrics",
        "Growth insights"
      ]
    }
  ]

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
              <Link href="/product/features" className="text-blue-600 font-medium">Features</Link>
              <Link href="/product/pricing" className="text-gray-600 hover:text-gray-900">Pricing</Link>
              <Link href="/product/security" className="text-gray-600 hover:text-gray-900">Security</Link>
              <Link href="/product/updates" className="text-gray-600 hover:text-gray-900">Updates</Link>
            </nav>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-800">
            🚀 Complete Feature Set
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Powerful Features for
            <span className="text-blue-600"> GST Compliance</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Everything you need to manage invoices, file GST returns, and stay compliant - 
            all in one powerful platform designed for Indian businesses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Start Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline">
              View Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              All Features You Need for GST Success
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive tools designed to make GST compliance simple, accurate, and efficient
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center mb-4">
                    {feature.icon}
                    <CardTitle className="text-lg ml-3">{feature.title}</CardTitle>
                  </div>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {feature.details.map((detail, i) => (
                      <li key={i} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Experience All Features?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of businesses who trust us with their GST compliance
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup">
              <Button size="lg" variant="secondary">
                Start Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}