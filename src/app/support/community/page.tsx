"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  FileText, 
  Users, 
  MessageSquare, 
  TrendingUp, 
  Calendar, 
  Search,
  CheckCircle,
  Clock,
  Star,
  ArrowRight,
  ExternalLink,
  User,
  Hash,
  Eye,
  ThumbsUp,
  MessageCircle as MessageIcon,
  Share2,
  Bookmark,
  Bell,
  Award,
  Gift,
  Lightbulb,
  HelpCircle,
  Code,
  Shield,
  Zap,
  Globe,
  Heart,
  Trophy,
  Target
} from "lucide-react"
import Link from "next/link"

export default function CommunityPage() {
  const communityStats = [
    {
      number: "15,000+",
      label: "Active Members",
      icon: <Users className="h-6 w-6 text-blue-600" />
    },
    {
      number: "50,000+",
      label: "Discussions",
      icon: <MessageSquare className="h-6 w-6 text-green-600" />
    },
    {
      number: "200+",
      label: "Expert Contributors",
      icon: <Award className="h-6 w-6 text-purple-600" />
    },
    {
      number: "99%",
      label: "Questions Answered",
      icon: <CheckCircle className="h-6 w-6 text-orange-600" />
    }
  ]

  const recentDiscussions = [
    {
      id: 1,
      title: "How to handle GST rate changes in existing invoices?",
      author: "Rajesh Kumar",
      category: "GST Compliance",
      replies: 23,
      views: 456,
      lastActivity: "2 hours ago",
      isHot: true,
      isSolved: false,
      tags: ["GST", "Rate Changes", "Invoices"]
    },
    {
      id: 2,
      title: "Best practices for GST return filing - sharing my experience",
      author: "Priya Sharma",
      category: "Best Practices",
      replies: 45,
      views: 892,
      lastActivity: "4 hours ago",
      isHot: true,
      isSolved: false,
      tags: ["GST Returns", "Best Practices", "Experience"]
    },
    {
      id: 3,
      title: "Integration with QuickBooks - step by step guide",
      author: "Amit Patel",
      category: "Integrations",
      replies: 12,
      views: 234,
      lastActivity: "6 hours ago",
      isHot: false,
      isSolved: true,
      tags: ["QuickBooks", "Integration", "API"]
    },
    {
      id: 4,
      title: "Error: GSTR-1 validation failed - need help",
      author: "Sneha Reddy",
      category: "Troubleshooting",
      replies: 18,
      views: 567,
      lastActivity: "8 hours ago",
      isHot: false,
      isSolved: true,
      tags: ["GSTR-1", "Validation", "Error"]
    },
    {
      id: 5,
      title: "New feature request: Bulk invoice upload with OCR",
      author: "Vikram Singh",
      category: "Feature Requests",
      replies: 34,
      views: 789,
      lastActivity: "1 day ago",
      isHot: true,
      isSolved: false,
      tags: ["Feature Request", "OCR", "Bulk Upload"]
    },
    {
      id: 6,
      title: "Monthly tax summary report not showing correct data",
      author: "Anita Desai",
      category: "Reports",
      replies: 8,
      views: 123,
      lastActivity: "1 day ago",
      isHot: false,
      isSolved: false,
      tags: ["Reports", "Tax Summary", "Data Issue"]
    }
  ]

  const popularCategories = [
    {
      name: "GST Compliance",
      description: "Discussions about GST regulations and compliance",
      topics: 1234,
      followers: 3456,
      icon: <Shield className="h-8 w-8 text-blue-600" />
    },
    {
      name: "Technical Support",
      description: "Get help with technical issues and troubleshooting",
      topics: 987,
      followers: 2345,
      icon: <HelpCircle className="h-8 w-8 text-green-600" />
    },
    {
      name: "Feature Requests",
      description: "Suggest and vote for new features",
      topics: 654,
      followers: 1876,
      icon: <Lightbulb className="h-8 w-8 text-purple-600" />
    },
    {
      name: "Best Practices",
      description: "Share and learn best practices for GST management",
      topics: 543,
      followers: 1654,
      icon: <Target className="h-8 w-8 text-orange-600" />
    },
    {
      name: "API & Integrations",
      description: "Discuss API usage and third-party integrations",
      topics: 432,
      followers: 1234,
      icon: <Code className="h-8 w-8 text-red-600" />
    },
    {
      name: "Product Updates",
      description: "Stay updated with the latest product changes",
      topics: 321,
      followers: 987,
      icon: <Zap className="h-8 w-8 text-cyan-600" />
    }
  ]

  const topContributors = [
    {
      name: "Rajesh Kumar",
      role: "GST Expert",
      contributions: 1250,
      helpfulAnswers: 1180,
      badges: ["Expert", "Helper", "Mentor"],
      avatar: <User className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center" />
    },
    {
      name: "Priya Sharma",
      role: "Accountant",
      contributions: 980,
      helpfulAnswers: 920,
      badges: ["Expert", "Helper"],
      avatar: <User className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center" />
    },
    {
      name: "Amit Patel",
      role: "Developer",
      contributions: 856,
      helpfulAnswers: 810,
      badges: ["Expert", "Developer"],
      avatar: <User className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center" />
    },
    {
      name: "Sneha Reddy",
      role: "Business Owner",
      contributions: 743,
      helpfulAnswers: 698,
      badges: ["Helper", "Community Leader"],
      avatar: <User className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center" />
    }
  ]

  const upcomingEvents = [
    {
      title: "GST Compliance Webinar",
      date: "2024-01-25",
      time: "3:00 PM IST",
      description: "Learn about the latest GST compliance requirements",
      attendees: 234,
      type: "Webinar"
    },
    {
      title: "Community Meetup - Bangalore",
      date: "2024-02-01",
      time: "6:00 PM IST",
      description: "In-person meetup for Bangalore users",
      attendees: 45,
      type: "Meetup"
    },
    {
      title: "API Workshop",
      date: "2024-02-08",
      time: "2:00 PM IST",
      description: "Hands-on workshop for API integration",
      attendees: 123,
      type: "Workshop"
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
              <Link href="/support/help-center" className="text-gray-600 hover:text-gray-900">Help Center</Link>
              <Link href="/support/documentation" className="text-gray-600 hover:text-gray-900">Documentation</Link>
              <Link href="/support/community" className="text-blue-600 font-medium">Community</Link>
              <Link href="/support/status" className="text-gray-600 hover:text-gray-900">Status</Link>
            </nav>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-800">
            👥 Community
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Join Our
            <span className="text-blue-600"> Thriving Community</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Connect with fellow GST professionals, share knowledge, and get help from 
            experts. Together, we're making GST compliance simpler for everyone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              Join the Community
              <Users className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline">
              Browse Discussions
              <MessageSquare className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Community Stats */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {communityStats.map((stat, index) => (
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

      {/* Recent Discussions */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Recent Discussions</h2>
            <Button variant="outline">View All Discussions</Button>
          </div>
          <div className="space-y-6">
            {recentDiscussions.map((discussion) => (
              <Card key={discussion.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge variant="outline" className="text-xs">{discussion.category}</Badge>
                        {discussion.isHot && (
                          <Badge className="bg-red-100 text-red-800 text-xs">🔥 Hot</Badge>
                        )}
                        {discussion.isSolved && (
                          <Badge className="bg-green-100 text-green-800 text-xs">✓ Solved</Badge>
                        )}
                      </div>
                      <h3 className="text-lg font-semibold mb-2 hover:text-blue-600 cursor-pointer">
                        {discussion.title}
                      </h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                        <div className="flex items-center">
                          <User className="h-4 w-4 mr-1" />
                          {discussion.author}
                        </div>
                        <div className="flex items-center">
                          <MessageIcon className="h-4 w-4 mr-1" />
                          {discussion.replies} replies
                        </div>
                        <div className="flex items-center">
                          <Eye className="h-4 w-4 mr-1" />
                          {discussion.views} views
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {discussion.lastActivity}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {discussion.tags.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="sm">
                        <Bookmark className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Bell className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 py-20">
          {/* Popular Categories */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Popular Categories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {popularCategories.map((category, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="pt-6">
                    <div className="flex items-center mb-4">
                      {category.icon}
                      <div className="ml-3">
                        <h3 className="font-semibold">{category.name}</h3>
                        <p className="text-sm text-gray-600">{category.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{category.topics} topics</span>
                      <span>{category.followers} followers</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Top Contributors */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Top Contributors</h2>
            <div className="space-y-4">
              {topContributors.map((contributor, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      {contributor.avatar}
                      <div className="flex-1">
                        <h3 className="font-semibold">{contributor.name}</h3>
                        <p className="text-sm text-gray-600">{contributor.role}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500 mt-1">
                          <span>{contributor.contributions} contributions</span>
                          <span>{contributor.helpfulAnswers} helpful</span>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {contributor.badges.map((badge, badgeIndex) => (
                            <Badge key={badgeIndex} variant="outline" className="text-xs">
                              {badge}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Events */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Upcoming Events
            </h2>
            <p className="text-xl text-gray-600">
              Join our events and connect with the community
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="outline">{event.type}</Badge>
                    <div className="flex items-center text-sm text-gray-500">
                      <Users className="h-4 w-4 mr-1" />
                      {event.attendees}
                    </div>
                  </div>
                  <h3 className="font-semibold mb-2">{event.title}</h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      {event.date}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      {event.time}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-3 mb-4">{event.description}</p>
                  <Button variant="outline" size="sm" className="w-full">
                    Register Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Community Guidelines */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Community Guidelines
            </h2>
            <p className="text-xl text-gray-600">
              Help us maintain a positive and helpful community
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <Heart className="h-6 w-6 text-red-600 mr-3" />
                  <h3 className="font-semibold">Be Respectful</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Treat everyone with respect and courtesy. We're all here to help and learn from each other.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <CheckCircle className="h-6 w-6 text-green-600 mr-3" />
                  <h3 className="font-semibold">Be Helpful</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Share your knowledge and experience to help others. Provide detailed and accurate information.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <Target className="h-6 w-6 text-blue-600 mr-3" />
                  <h3 className="font-semibold">Stay on Topic</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Keep discussions relevant to GST compliance and our platform. Create appropriate topics for different subjects.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <Shield className="h-6 w-6 text-purple-600 mr-3" />
                  <h3 className="font-semibold">No Spam</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Avoid promotional content, spam, or self-serving posts. Focus on providing value to the community.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Join the Community?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Connect with thousands of GST professionals and experts
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Sign Up Now
              <Users className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Learn More
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}