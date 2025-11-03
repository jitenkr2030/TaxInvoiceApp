"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  FileText, 
  BookOpen, 
  Code, 
  Download, 
  ExternalLink, 
  Search,
  CheckCircle,
  Clock,
  Users,
  Star,
  ArrowRight
} from "lucide-react"
import Link from "next/link"

export default function DocumentationPage() {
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
              <Link href="/support/documentation" className="text-blue-600 font-medium">Documentation</Link>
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
            📚 Documentation
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Comprehensive
            <span className="text-blue-600"> Documentation</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Detailed guides, API references, and integration documentation to help you 
            make the most of our GST compliance platform.
          </p>
        </div>
      </section>

      {/* Simple Content */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Documentation Categories
            </h2>
            <p className="text-xl text-gray-600">
              Browse documentation by topic and category
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="pt-6">
                <BookOpen className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Getting Started</h3>
                <p className="text-sm text-gray-600">Quick start guides and basic concepts</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <Code className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">API Reference</h3>
                <p className="text-sm text-gray-600">Complete API documentation and examples</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <Download className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Resources</h3>
                <p className="text-sm text-gray-600">SDKs, libraries, and downloads</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}