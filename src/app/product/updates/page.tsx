"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  FileText, 
  Calendar, 
  Star, 
  Zap, 
  Shield, 
  Upload,
  Download,
  CheckCircle,
  AlertCircle,
  Info,
  TrendingUp,
  Smartphone,
  Database,
  Cloud,
  Bell,
  Settings,
  Globe,
  ArrowRight,
  Clock
} from "lucide-react"
import Link from "next/link"

export default function UpdatesPage() {
  const updates = [
    {
      date: "2024-01-15",
      version: "v2.5.0",
      title: "AI-Powered GST Return Filing",
      description: "Revolutionary AI engine that automatically detects and corrects GST return errors before filing.",
      type: "Major Update",
      features: [
        "AI-powered error detection",
        "Automated return validation",
        "Smart tax optimization",
        "Predictive compliance scoring"
      ],
      impact: "High",
      icon: <Zap className="h-8 w-8 text-blue-600" />
    },
    {
      date: "2024-01-10",
      version: "v2.4.2",
      title: "Enhanced Mobile App Experience",
      description: "Completely redesigned mobile interface with faster performance and new features.",
      type: "Feature Update",
      features: [
        "Redesigned mobile UI",
        "Offline mode support",
        "Push notifications",
        "Improved invoice scanning"
      ],
      impact: "Medium",
      icon: <Smartphone className="h-8 w-8 text-green-600" />
    },
    {
      date: "2024-01-05",
      version: "v2.4.1",
      title: "Security Enhancement Release",
      description: "Critical security patches and enhanced data protection measures.",
      type: "Security Update",
      features: [
        "Enhanced encryption",
        "Security vulnerability fixes",
        "Improved access controls",
        "Audit trail improvements"
      ],
      impact: "Critical",
      icon: <Shield className="h-8 w-8 text-red-600" />
    },
    {
      date: "2023-12-28",
      version: "v2.4.0",
      title: "Advanced Analytics Dashboard",
      description: "New comprehensive analytics dashboard with real-time insights and forecasting.",
      type: "Major Update",
      features: [
        "Real-time analytics",
        "Sales forecasting",
        "Custom reports",
        "Data visualization"
      ],
      impact: "High",
      icon: <TrendingUp className="h-8 w-8 text-purple-600" />
    },
    {
      date: "2023-12-20",
      version: "v2.3.5",
      title: "Cloud Integration Improvements",
      description: "Enhanced cloud storage and synchronization with popular services.",
      type: "Feature Update",
      features: [
        "Google Drive sync",
        "Dropbox integration",
        "Faster cloud uploads",
        "Improved sync reliability"
      ],
      impact: "Medium",
      icon: <Cloud className="h-8 w-8 text-cyan-600" />
    },
    {
      date: "2023-12-15",
      version: "v2.3.4",
      title: "Performance Optimization",
      description: "Significant performance improvements across all platform features.",
      type: "Performance Update",
      features: [
        "50% faster loading",
        "Reduced memory usage",
        "Optimized database queries",
        "Improved caching"
      ],
      impact: "Medium",
      icon: <Zap className="h-8 w-8 text-yellow-600" />
    }
  ]

  const upcomingFeatures = [
    {
      title: "Multi-Currency Support",
      description: "Handle international transactions with automatic currency conversion",
      eta: "Q1 2024",
      status: "Development",
      icon: <Globe className="h-6 w-6 text-blue-600" />
    },
    {
      title: "Advanced OCR Engine",
      description: "Next-generation OCR with 99.9% accuracy for invoice scanning",
      eta: "Q1 2024",
      status: "Testing",
      icon: <Upload className="h-6 w-6 text-green-600" />
    },
    {
      title: "API v2.0",
      description: "Completely redesigned API with better performance and more endpoints",
      eta: "Q2 2024",
      status: "Planning",
      icon: <Database className="h-6 w-6 text-purple-600" />
    },
    {
      title: "AI Assistant",
      description: "Intelligent AI assistant to help with GST compliance and tax optimization",
      eta: "Q2 2024",
      status: "Research",
      icon: <Bell className="h-6 w-6 text-orange-600" />
    }
  ]

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "Critical": return "bg-red-100 text-red-800"
      case "High": return "bg-orange-100 text-orange-800"
      case "Medium": return "bg-yellow-100 text-yellow-800"
      case "Low": return "bg-green-100 text-green-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Major Update": return "bg-blue-100 text-blue-800"
      case "Feature Update": return "bg-green-100 text-green-800"
      case "Security Update": return "bg-red-100 text-red-800"
      case "Performance Update": return "bg-purple-100 text-purple-800"
      case "Bug Fix": return "bg-gray-100 text-gray-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Development": return "bg-blue-100 text-blue-800"
      case "Testing": return "bg-yellow-100 text-yellow-800"
      case "Planning": return "bg-purple-100 text-purple-800"
      case "Research": return "bg-gray-100 text-gray-800"
      default: return "bg-gray-100 text-gray-800"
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
              <Link href="/product/features" className="text-gray-600 hover:text-gray-900">Features</Link>
              <Link href="/product/pricing" className="text-gray-600 hover:text-gray-900">Pricing</Link>
              <Link href="/product/security" className="text-gray-600 hover:text-gray-900">Security</Link>
              <Link href="/product/updates" className="text-blue-600 font-medium">Updates</Link>
            </nav>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-800">
            🚀 Product Updates
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Stay Updated with
            <span className="text-blue-600"> Latest Features</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            We're constantly improving our platform with new features, security updates, 
            and performance enhancements to provide you with the best GST compliance experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              Subscribe to Updates
              <Bell className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline">
              View Roadmap
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Recent Updates */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Recent Updates
            </h2>
            <p className="text-xl text-gray-600">
              Latest improvements and new features added to our platform
            </p>
          </div>

          <div className="space-y-8">
            {updates.map((update, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-4">
                      {update.icon}
                      <div>
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge className={getTypeColor(update.type)}>
                            {update.type}
                          </Badge>
                          <Badge className={getImpactColor(update.impact)}>
                            {update.impact} Impact
                          </Badge>
                        </div>
                        <CardTitle className="text-xl">{update.title}</CardTitle>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {update.date}
                          </div>
                          <div className="flex items-center">
                            <Star className="h-4 w-4 mr-1" />
                            {update.version}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <CardDescription className="text-base">{update.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div>
                    <h4 className="font-semibold mb-3">What's New:</h4>
                    <ul className="space-y-2">
                      {update.features.map((feature, i) => (
                        <li key={i} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Coming Soon
            </h2>
            <p className="text-xl text-gray-600">
              Exciting features we're working on for future releases
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {upcomingFeatures.map((feature, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{feature.description}</p>
                  <div className="space-y-2">
                    <Badge className={getStatusColor(feature.status)}>
                      {feature.status}
                    </Badge>
                    <div className="flex items-center justify-center text-sm text-gray-500">
                      <Clock className="h-3 w-3 mr-1" />
                      {feature.eta}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Update Statistics */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Update Statistics
            </h2>
            <p className="text-xl text-gray-600">
              Our commitment to continuous improvement
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">150+</div>
              <div className="text-gray-600">Features Released</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">99.9%</div>
              <div className="text-gray-600">Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">24/7</div>
              <div className="text-gray-600">Monitoring</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">2x</div>
              <div className="text-gray-600">Faster Performance</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Stay in the Loop
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Subscribe to our newsletter and be the first to know about new features and updates
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Subscribe to Updates
              <Bell className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Follow Release Notes
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}