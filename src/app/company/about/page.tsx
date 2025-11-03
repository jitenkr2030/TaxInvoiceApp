"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  FileText, 
  Users, 
  Target, 
  Award, 
  Globe, 
  Heart,
  CheckCircle,
  Star,
  ArrowRight,
  Building,
  Lightbulb,
  Shield,
  TrendingUp
} from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const mission = {
    title: "Our Mission",
    description: "To simplify GST compliance for every Indian business through innovative technology and exceptional service.",
    icon: <Target className="h-8 w-8 text-blue-600" />
  }

  const vision = {
    title: "Our Vision",
    description: "To become the most trusted GST compliance platform in India, empowering businesses to focus on growth while we handle the complexity.",
    icon: <Lightbulb className="h-8 w-8 text-green-600" />
  }

  const values = [
    {
      title: "Customer First",
      description: "We prioritize our customers' needs and success above everything else.",
      icon: <Heart className="h-6 w-6 text-red-600" />
    },
    {
      title: "Innovation",
      description: "We continuously innovate to provide cutting-edge solutions for GST compliance.",
      icon: <Lightbulb className="h-6 w-6 text-yellow-600" />
    },
    {
      title: "Integrity",
      description: "We operate with transparency, honesty, and ethical business practices.",
      icon: <Shield className="h-6 w-6 text-purple-600" />
    },
    {
      title: "Excellence",
      description: "We strive for excellence in everything we do, from product development to customer support.",
      icon: <Star className="h-6 w-6 text-orange-600" />
    }
  ]

  const stats = [
    {
      number: "10,000+",
      label: "Businesses Trust Us",
      icon: <Building className="h-6 w-6 text-blue-600" />
    },
    {
      number: "50,000+",
      label: "Invoices Processed Monthly",
      icon: <FileText className="h-6 w-6 text-green-600" />
    },
    {
      number: "99.9%",
      label: "Customer Satisfaction",
      icon: <Star className="h-6 w-6 text-yellow-600" />
    },
    {
      number: "24/7",
      label: "Support Available",
      icon: <Users className="h-6 w-6 text-purple-600" />
    }
  ]

  const story = {
    title: "Our Story",
    content: [
      "Founded in 2020 by a team of passionate entrepreneurs and tax experts, GST Invoice Manager was born out of a simple realization: GST compliance was too complex and time-consuming for Indian businesses.",
      "Our founders experienced firsthand the challenges of managing GST compliance while running their own businesses. Late nights spent on calculations, confusing tax rules, and the constant fear of making costly mistakes - these were the daily struggles that inspired our solution.",
      "Today, we're proud to serve thousands of businesses across India, from small startups to large enterprises. Our platform has processed millions of invoices and helped businesses save countless hours on GST compliance.",
      "But our journey doesn't end here. We're constantly innovating, adding new features, and improving our platform to make GST compliance even simpler and more efficient for every business in India."
    ]
  }

  const team = [
    {
      name: "Rajesh Kumar",
      role: "CEO & Co-founder",
      bio: "Former tax consultant with 15+ years of experience in GST and taxation.",
      icon: <Users className="h-6 w-6 text-blue-600" />
    },
    {
      name: "Priya Sharma",
      role: "CTO & Co-founder",
      bio: "Technology expert with a passion for solving complex business problems.",
      icon: <Users className="h-6 w-6 text-green-600" />
    },
    {
      name: "Amit Patel",
      role: "Head of Product",
      bio: "Product visionary focused on user experience and customer success.",
      icon: <Users className="h-6 w-6 text-purple-600" />
    },
    {
      name: "Sneha Reddy",
      role: "Head of Customer Success",
      bio: "Dedicated to ensuring every customer gets the most out of our platform.",
      icon: <Users className="h-6 w-6 text-orange-600" />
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
              <Link href="/company/about" className="text-blue-600 font-medium">About</Link>
              <Link href="/company/blog" className="text-gray-600 hover:text-gray-900">Blog</Link>
              <Link href="/company/careers" className="text-gray-600 hover:text-gray-900">Careers</Link>
              <Link href="/company/contact" className="text-gray-600 hover:text-gray-900">Contact</Link>
            </nav>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-800">
            🏢 About Us
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Simplifying GST Compliance for
            <span className="text-blue-600"> Indian Businesses</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            We're on a mission to make GST compliance simple, accurate, and stress-free 
            for every business in India through innovative technology and exceptional service.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <Card className="text-center">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  {mission.icon}
                </div>
                <CardTitle className="text-2xl">{mission.title}</CardTitle>
                <CardDescription className="text-lg">{mission.description}</CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  {vision.icon}
                </div>
                <CardTitle className="text-2xl">{vision.title}</CardTitle>
                <CardDescription className="text-lg">{vision.description}</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {story.title}
            </h2>
          </div>
          <div className="space-y-6">
            {story.content.map((paragraph, index) => (
              <p key={index} className="text-lg text-gray-600 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {value.icon}
                  </div>
                  <h3 className="font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Leadership Team
            </h2>
            <p className="text-xl text-gray-600">
              Meet the people leading our mission
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                      {member.icon}
                    </div>
                  </div>
                  <h3 className="font-semibold mb-1">{member.name}</h3>
                  <p className="text-sm text-blue-600 mb-2">{member.role}</p>
                  <p className="text-sm text-gray-600">{member.bio}</p>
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
            Join Our Journey
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Be part of the mission to simplify GST compliance for Indian businesses
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup">
              <Button size="lg" variant="secondary">
                Get Started Today
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/company/careers">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                Join Our Team
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}