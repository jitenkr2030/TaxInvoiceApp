"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  FileText, 
  Search, 
  HelpCircle, 
  BookOpen, 
  Video, 
  Download,
  MessageCircle,
  Phone,
  Mail,
  ExternalLink,
  CheckCircle,
  AlertCircle,
  Clock,
  Users,
  Star,
  ArrowRight,
  Lightbulb,
  Settings,
  Calculator,
  Upload,
  TrendingUp,
  Calendar
} from "lucide-react"
import Link from "next/link"

export default function HelpCenterPage() {
  const helpCategories = [
    {
      title: "Getting Started",
      description: "Learn the basics and set up your account",
      icon: <BookOpen className="h-8 w-8 text-blue-600" />,
      articles: [
        "Account Setup Guide",
        "First Invoice Creation",
        "Dashboard Navigation",
        "Profile Configuration"
      ],
      color: "bg-blue-100 text-blue-800"
    },
    {
      title: "Invoice Management",
      description: "Create, edit, and manage your invoices",
      icon: <FileText className="h-8 w-8 text-green-600" />,
      articles: [
        "Creating GST Invoices",
        "Invoice Templates",
        "Bulk Invoice Operations",
        "Invoice History & Tracking"
      ],
      color: "bg-green-100 text-green-800"
    },
    {
      title: "GST Returns",
      description: "File and manage your GST returns",
      icon: <Calculator className="h-8 w-8 text-purple-600" />,
      articles: [
        "GSTR-1 Filing Guide",
        "GSTR-3B Preparation",
        "Return Status Tracking",
        "Error Correction"
      ],
      color: "bg-purple-100 text-purple-800"
    },
    {
      title: "Data Import/Export",
      description: "Import and export your business data",
      icon: <Upload className="h-8 w-8 text-orange-600" />,
      articles: [
        "Importing Customer Data",
        "Exporting Reports",
        "Data Migration Guide",
        "Backup & Restore"
      ],
      color: "bg-orange-100 text-orange-800"
    },
    {
      title: "Reports & Analytics",
      description: "Generate and analyze business reports",
      icon: <TrendingUp className="h-8 w-8 text-red-600" />,
      articles: [
        "Sales Reports",
        "Tax Summary Reports",
        "Custom Report Builder",
        "Data Visualization"
      ],
      color: "bg-red-100 text-red-800"
    },
    {
      title: "Account Settings",
      description: "Configure your account and preferences",
      icon: <Settings className="h-8 w-8 text-cyan-600" />,
      articles: [
        "User Management",
        "Security Settings",
        "Notification Preferences",
        "Billing Configuration"
      ],
      color: "bg-cyan-100 text-cyan-800"
    }
  ]

  const popularArticles = [
    {
      title: "How to Create Your First GST Invoice",
      description: "Step-by-step guide to creating your first GST-compliant invoice",
      category: "Getting Started",
      readTime: "5 min",
      views: 15420,
      helpful: 89
    },
    {
      title: "Understanding GST Return Filing Deadlines",
      description: "Learn about important GST return deadlines and how to stay compliant",
      category: "GST Returns",
      readTime: "8 min",
      views: 12350,
      helpful: 92
    },
    {
      title: "Troubleshooting Common Invoice Issues",
      description: "Solutions to common problems when creating and managing invoices",
      category: "Invoice Management",
      readTime: "6 min",
      views: 9870,
      helpful: 85
    },
    {
      title: "Setting Up Multi-User Access",
      description: "How to add team members and manage access permissions",
      category: "Account Settings",
      readTime: "7 min",
      views: 8650,
      helpful: 91
    },
    {
      title: "Exporting Data for Tax Filing",
      description: "Guide to exporting your data in the correct format for tax filing",
      category: "Data Import/Export",
      readTime: "4 min",
      views: 7430,
      helpful: 87
    },
    {
      title: "Understanding Your Tax Summary Report",
      description: "Learn how to read and interpret your tax summary reports",
      category: "Reports & Analytics",
      readTime: "9 min",
      views: 6780,
      helpful: 93
    }
  ]

  const quickActions = [
    {
      title: "Video Tutorials",
      description: "Watch step-by-step video guides",
      icon: <Video className="h-6 w-6 text-purple-600" />,
      action: "Watch Videos"
    },
    {
      title: "Download Guides",
      description: "PDF guides and cheat sheets",
      icon: <Download className="h-6 w-6 text-green-600" />,
      action: "Download"
    },
    {
      title: "Live Chat",
      description: "Chat with our support team",
      icon: <MessageCircle className="h-6 w-6 text-blue-600" />,
      action: "Start Chat"
    },
    {
      title: "Phone Support",
      description: "Speak with a support agent",
      icon: <Phone className="h-6 w-6 text-orange-600" />,
      action: "Call Now"
    }
  ]

  const recentUpdates = [
    {
      title: "New Feature: Bulk Invoice Upload",
      description: "Learn how to upload multiple invoices at once",
      date: "2024-01-15",
      type: "Feature"
    },
    {
      title: "Updated: GST Return Validation",
      description: "Enhanced validation for GSTR-1 and GSTR-3B",
      date: "2024-01-12",
      type: "Update"
    },
    {
      title: "Fixed: Invoice Template Issues",
      description: "Resolved issues with custom invoice templates",
      date: "2024-01-10",
      type: "Fix"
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
              <Link href="/support/help-center" className="text-blue-600 font-medium">Help Center</Link>
              <Link href="/support/documentation" className="text-gray-600 hover:text-gray-900">Documentation</Link>
              <Link href="/support/community" className="text-gray-600 hover:text-gray-900">Community</Link>
              <Link href="/support/status" className="text-gray-600 hover:text-gray-900">Status</Link>
            </nav>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-800">
            🆘 Help Center
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            How Can We
            <span className="text-blue-600"> Help You?</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Find answers, guides, and support for all your GST compliance needs. 
            Our comprehensive help center has everything you need to succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search for help articles..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">
              Search
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Quick Actions
            </h2>
            <p className="text-xl text-gray-600">
              Get immediate help with these quick support options
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {action.icon}
                  </div>
                  <h3 className="font-semibold mb-2">{action.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{action.description}</p>
                  <Button variant="outline" size="sm">
                    {action.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Help Categories */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Browse Help Categories
            </h2>
            <p className="text-xl text-gray-600">
              Find help by topic or category
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {helpCategories.map((category, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center mb-4">
                    {category.icon}
                    <Badge className={category.color}>{category.title}</Badge>
                  </div>
                  <CardDescription>{category.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {category.articles.map((article, i) => (
                      <li key={i} className="flex items-center text-sm text-gray-600 hover:text-blue-600 cursor-pointer">
                        <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                        {article}
                      </li>
                    ))}
                  </ul>
                  <Button variant="ghost" size="sm" className="mt-4">
                    View All Articles
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:col-span-3 gap-8 py-20">
          {/* Popular Articles */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Popular Articles</h2>
            <div className="space-y-6">
              {popularArticles.map((article, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge variant="outline" className="text-xs">{article.category}</Badge>
                          <div className="flex items-center text-xs text-gray-500">
                            <Clock className="h-3 w-3 mr-1" />
                            {article.readTime}
                          </div>
                        </div>
                        <h3 className="text-lg font-semibold mb-2">{article.title}</h3>
                        <p className="text-gray-600 mb-3">{article.description}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            {article.views} views
                          </div>
                          <div className="flex items-center">
                            <Star className="h-4 w-4 mr-1" />
                            {article.helpful}% helpful
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        Read
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Recent Updates */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <Lightbulb className="h-5 w-5 mr-2" />
                  Recent Updates
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentUpdates.map((update, index) => (
                    <div key={index} className="border-l-2 border-blue-200 pl-3">
                      <h4 className="font-medium text-sm">{update.title}</h4>
                      <p className="text-xs text-gray-600 mb-1">{update.description}</p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{update.date}</span>
                        <Badge variant="outline" className="text-xs">{update.type}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Contact Support */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <HelpCircle className="h-5 w-5 mr-2" />
                  Still Need Help?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Can't find what you're looking for? Our support team is here to help.
                </p>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Live Chat
                  </Button>
                  <Button variant="outline" size="sm" className="w-full">
                    <Mail className="h-4 w-4 mr-2" />
                    Email Support
                  </Button>
                  <Button variant="outline" size="sm" className="w-full">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Support
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Need More Personalized Help?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Our support team is available 24/7 to assist you with any questions or issues
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Contact Support Team
              <MessageCircle className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Schedule a Demo
              <Calendar className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}