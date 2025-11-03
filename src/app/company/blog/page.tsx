"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  FileText, 
  Calendar, 
  User, 
  Tag, 
  Search,
  Clock,
  TrendingUp,
  BookOpen,
  Lightbulb,
  ArrowRight,
  Star,
  Eye
} from "lucide-react"
import Link from "next/link"

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: "Understanding GST Changes in 2024: What Businesses Need to Know",
      excerpt: "A comprehensive guide to the latest GST regulations and how they impact your business operations.",
      content: "The Goods and Services Tax (GST) landscape in India continues to evolve, with 2024 bringing several significant changes that businesses need to understand and adapt to. From revised tax rates to new compliance requirements, staying informed is crucial for maintaining compliance and optimizing your tax strategy.",
      author: "Rajesh Kumar",
      date: "2024-01-15",
      readTime: "8 min read",
      category: "GST Updates",
      tags: ["GST", "Tax Changes", "Compliance", "2024"],
      featured: true,
      image: "/api/placeholder/800/400",
      views: 1250,
      likes: 45
    },
    {
      id: 2,
      title: "5 Common GST Mistakes That Cost Businesses Money",
      excerpt: "Learn about the most frequent GST filing errors and how to avoid them to save money and stay compliant.",
      content: "GST compliance can be complex, and even small mistakes can lead to significant financial penalties. In this article, we'll explore the five most common GST mistakes that businesses make and provide practical tips on how to avoid them.",
      author: "Priya Sharma",
      date: "2024-01-12",
      readTime: "6 min read",
      category: "Best Practices",
      tags: ["GST", "Mistakes", "Compliance", "Money Saving"],
      featured: false,
      image: "/api/placeholder/800/400",
      views: 890,
      likes: 32
    },
    {
      id: 3,
      title: "How Technology is Transforming GST Compliance in India",
      excerpt: "Explore the latest technological innovations making GST compliance easier and more efficient for businesses.",
      content: "Technology is revolutionizing how businesses handle GST compliance in India. From AI-powered tax calculation to automated return filing, discover how modern tools are simplifying the complex world of GST compliance.",
      author: "Amit Patel",
      date: "2024-01-10",
      readTime: "10 min read",
      category: "Technology",
      tags: ["Technology", "AI", "Automation", "GST"],
      featured: true,
      image: "/api/placeholder/800/400",
      views: 2100,
      likes: 78
    },
    {
      id: 4,
      title: "The Ultimate Guide to GST Invoice Management",
      excerpt: "Everything you need to know about creating, managing, and tracking GST-compliant invoices.",
      content: "Effective invoice management is at the heart of GST compliance. This comprehensive guide covers everything from creating GST-compliant invoices to tracking payments and managing your invoice workflow efficiently.",
      author: "Sneha Reddy",
      date: "2024-01-08",
      readTime: "12 min read",
      category: "Guides",
      tags: ["Invoices", "GST", "Management", "Guide"],
      featured: false,
      image: "/api/placeholder/800/400",
      views: 1560,
      likes: 56
    },
    {
      id: 5,
      title: "GST Return Filing: A Step-by-Step Guide for Beginners",
      excerpt: "New to GST returns? This beginner-friendly guide walks you through the entire filing process.",
      content: "Filing GST returns can seem daunting for beginners, but with the right guidance, it becomes manageable. This step-by-step guide will walk you through the entire process of filing your GST returns accurately and on time.",
      author: "Rajesh Kumar",
      date: "2024-01-05",
      readTime: "9 min read",
      category: "Tutorials",
      tags: ["GST Returns", "Beginners", "Step-by-Step", "Filing"],
      featured: false,
      image: "/api/placeholder/800/400",
      views: 3200,
      likes: 112
    },
    {
      id: 6,
      title: "The Future of GST: Trends and Predictions for 2024",
      excerpt: "Industry experts share their predictions on how GST regulations and technology will evolve in the coming year.",
      content: "As we move through 2024, the GST landscape continues to evolve. Industry experts share their insights on upcoming trends, regulatory changes, and technological advancements that will shape the future of GST compliance in India.",
      author: "Priya Sharma",
      date: "2024-01-03",
      readTime: "7 min read",
      category: "Industry Insights",
      tags: ["Future", "Trends", "Predictions", "2024"],
      featured: true,
      image: "/api/placeholder/800/400",
      views: 1890,
      likes: 67
    }
  ]

  const categories = [
    { name: "GST Updates", count: 15, color: "bg-blue-100 text-blue-800" },
    { name: "Best Practices", count: 12, color: "bg-green-100 text-green-800" },
    { name: "Technology", count: 8, color: "bg-purple-100 text-purple-800" },
    { name: "Guides", count: 10, color: "bg-orange-100 text-orange-800" },
    { name: "Tutorials", count: 6, color: "bg-yellow-100 text-yellow-800" },
    { name: "Industry Insights", count: 9, color: "bg-red-100 text-red-800" }
  ]

  const popularTags = [
    "GST", "Compliance", "Tax Changes", "Technology", "Automation", 
    "Invoices", "Returns", "Business", "Finance", "2024"
  ]

  const featuredPosts = blogPosts.filter(post => post.featured)
  const regularPosts = blogPosts.filter(post => !post.featured)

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
              <Link href="/company/about" className="text-gray-600 hover:text-gray-900">About</Link>
              <Link href="/company/blog" className="text-blue-600 font-medium">Blog</Link>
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
            📝 Blog
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Insights & Updates on
            <span className="text-blue-600"> GST Compliance</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Stay informed with the latest GST news, expert tips, and best practices 
            to help your business thrive in the Indian tax landscape.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">
              Search
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Featured Articles</h2>
            <Button variant="outline">View All</Button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredPosts.map((post) => (
              <Card key={post.id} className="hover:shadow-lg transition-shadow overflow-hidden">
                <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600"></div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-blue-100 text-blue-800">{post.category}</Badge>
                    <div className="flex items-center text-sm text-gray-500">
                      <Star className="h-4 w-4 mr-1" />
                      {post.likes}
                    </div>
                  </div>
                  <CardTitle className="text-xl line-clamp-2">{post.title}</CardTitle>
                  <CardDescription className="line-clamp-3">{post.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-1" />
                        {post.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {post.date}
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 py-20">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Latest Articles</h2>
            <div className="space-y-6">
              {regularPosts.map((post) => (
                <Card key={post.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex-shrink-0"></div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge variant="outline" className="text-xs">{post.category}</Badge>
                          <div className="flex items-center text-xs text-gray-500">
                            <Clock className="h-3 w-3 mr-1" />
                            {post.readTime}
                          </div>
                        </div>
                        <h3 className="text-lg font-semibold mb-2 line-clamp-2">{post.title}</h3>
                        <p className="text-gray-600 mb-3 line-clamp-2">{post.excerpt}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <div className="flex items-center">
                              <User className="h-4 w-4 mr-1" />
                              {post.author}
                            </div>
                            <div className="flex items-center">
                              <Calendar className="h-4 w-4 mr-1" />
                              {post.date}
                            </div>
                            <div className="flex items-center">
                              <Eye className="h-4 w-4 mr-1" />
                              {post.views}
                            </div>
                          </div>
                          <Button variant="ghost" size="sm">
                            Read
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Categories */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <Tag className="h-5 w-5 mr-2" />
                  Categories
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {categories.map((category, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <Link href="#" className="text-sm hover:text-blue-600">
                        {category.name}
                      </Link>
                      <Badge variant="secondary" className="text-xs">
                        {category.count}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Popular Tags */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  Popular Tags
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {popularTags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Newsletter */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <BookOpen className="h-5 w-5 mr-2" />
                  Newsletter
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Get the latest GST insights delivered to your inbox
                </p>
                <div className="space-y-2">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                  />
                  <Button className="w-full bg-blue-600 hover:bg-blue-700" size="sm">
                    Subscribe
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
            Stay Updated with GST Insights
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Subscribe to our newsletter and never miss important GST updates
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900"
            />
            <Button size="lg" variant="secondary">
              Subscribe
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}