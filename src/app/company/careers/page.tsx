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
  TrendingUp,
  MapPin,
  Clock,
  DollarSign,
  Briefcase,
  GraduationCap,
  Coffee,
  Wifi,
  HeartHandshake
} from "lucide-react"
import Link from "next/link"

export default function CareersPage() {
  const jobOpenings = [
    {
      id: 1,
      title: "Senior Frontend Developer",
      department: "Engineering",
      location: "Bangalore",
      type: "Full-time",
      experience: "4-6 years",
      salary: "₹15-25 LPA",
      description: "We're looking for a talented Senior Frontend Developer to join our engineering team and help build the future of GST compliance.",
      requirements: [
        "4+ years of experience in React/Next.js development",
        "Strong proficiency in TypeScript and JavaScript",
        "Experience with modern CSS frameworks (Tailwind CSS)",
        "Knowledge of state management libraries (Redux, Zustand)",
        "Familiarity with testing frameworks (Jest, React Testing Library)",
        "Bachelor's degree in Computer Science or related field"
      ],
      responsibilities: [
        "Develop and maintain high-quality web applications",
        "Collaborate with cross-functional teams",
        "Write clean, maintainable, and testable code",
        "Participate in code reviews and technical discussions",
        "Mentor junior developers and share knowledge"
      ],
      benefits: [
        "Competitive salary and equity",
        "Flexible work arrangements",
        "Health insurance and wellness benefits",
        "Professional development budget",
        "Modern office space with amenities"
      ],
      posted: "2024-01-15",
      urgent: true
    },
    {
      id: 2,
      title: "Backend Developer",
      department: "Engineering",
      location: "Bangalore",
      type: "Full-time",
      experience: "2-4 years",
      salary: "₹10-18 LPA",
      description: "Join our backend team to build scalable and secure APIs that power our GST compliance platform.",
      requirements: [
        "2+ years of experience in Node.js/TypeScript development",
        "Strong understanding of databases (PostgreSQL, MongoDB)",
        "Experience with RESTful APIs and microservices",
        "Knowledge of cloud platforms (AWS, GCP)",
        "Familiarity with Docker and containerization",
        "Bachelor's degree in Computer Science or related field"
      ],
      responsibilities: [
        "Design and develop backend services and APIs",
        "Implement database schemas and optimize queries",
        "Ensure security and data protection",
        "Collaborate with frontend team on integration",
        "Participate in system architecture decisions"
      ],
      benefits: [
        "Competitive salary and equity",
        "Flexible work arrangements",
        "Health insurance and wellness benefits",
        "Professional development budget",
        "Modern office space with amenities"
      ],
      posted: "2024-01-12",
      urgent: false
    },
    {
      id: 3,
      title: "Product Manager",
      department: "Product",
      location: "Bangalore",
      type: "Full-time",
      experience: "3-5 years",
      salary: "₹18-30 LPA",
      description: "We're seeking a Product Manager to drive product strategy and development for our GST compliance platform.",
      requirements: [
        "3+ years of product management experience",
        "Strong understanding of SaaS products and B2B markets",
        "Experience with product development lifecycle",
        "Excellent analytical and problem-solving skills",
        "Strong communication and leadership abilities",
        "MBA or equivalent preferred"
      ],
      responsibilities: [
        "Define product vision and strategy",
        "Create and maintain product roadmap",
        "Work closely with engineering and design teams",
        "Conduct market research and user interviews",
        "Analyze product metrics and user feedback"
      ],
      benefits: [
        "Competitive salary and equity",
        "Flexible work arrangements",
        "Health insurance and wellness benefits",
        "Professional development budget",
        "Modern office space with amenities"
      ],
      posted: "2024-01-10",
      urgent: true
    },
    {
      id: 4,
      title: "UX/UI Designer",
      department: "Design",
      location: "Bangalore",
      type: "Full-time",
      experience: "2-4 years",
      salary: "₹12-20 LPA",
      description: "Join our design team to create intuitive and beautiful user experiences for our GST compliance platform.",
      requirements: [
        "2+ years of UX/UI design experience",
        "Proficiency in design tools (Figma, Sketch, Adobe XD)",
        "Strong understanding of user-centered design principles",
        "Experience with responsive web design",
        "Knowledge of design systems and component libraries",
        "Portfolio demonstrating design process and outcomes"
      ],
      responsibilities: [
        "Create wireframes, prototypes, and high-fidelity designs",
        "Conduct user research and usability testing",
        "Collaborate with product and engineering teams",
        "Maintain and evolve our design system",
        "Ensure design consistency across the platform"
      ],
      benefits: [
        "Competitive salary and equity",
        "Flexible work arrangements",
        "Health insurance and wellness benefits",
        "Professional development budget",
        "Modern office space with amenities"
      ],
      posted: "2024-01-08",
      urgent: false
    },
    {
      id: 5,
      title: "Customer Success Manager",
      department: "Customer Success",
      location: "Bangalore",
      type: "Full-time",
      experience: "2-4 years",
      salary: "₹8-15 LPA",
      description: "Help our customers succeed with our GST compliance platform through exceptional support and guidance.",
      requirements: [
        "2+ years of customer success or account management experience",
        "Strong understanding of SaaS products and customer lifecycle",
        "Excellent communication and interpersonal skills",
        "Experience with CRM systems and customer support tools",
        "Ability to analyze customer data and provide insights",
        "Bachelor's degree in Business or related field"
      ],
      responsibilities: [
        "Onboard new customers and ensure successful implementation",
        "Build strong relationships with key stakeholders",
        "Identify opportunities for customer growth and expansion",
        "Gather and communicate customer feedback to product team",
        "Monitor customer health and prevent churn"
      ],
      benefits: [
        "Competitive salary and equity",
        "Flexible work arrangements",
        "Health insurance and wellness benefits",
        "Professional development budget",
        "Modern office space with amenities"
      ],
      posted: "2024-01-05",
      urgent: false
    },
    {
      id: 6,
      title: "Marketing Manager",
      department: "Marketing",
      location: "Bangalore",
      type: "Full-time",
      experience: "3-5 years",
      salary: "₹15-25 LPA",
      description: "Lead our marketing efforts to drive brand awareness and customer acquisition for our GST compliance platform.",
      requirements: [
        "3+ years of marketing experience, preferably in SaaS",
        "Strong understanding of digital marketing channels",
        "Experience with content marketing and SEO",
        "Proficiency in marketing analytics and tools",
        "Excellent communication and project management skills",
        "MBA or equivalent preferred"
      ],
      responsibilities: [
        "Develop and execute marketing strategies",
        "Manage content creation and distribution",
        "Oversee digital marketing campaigns",
        "Analyze marketing metrics and ROI",
        "Collaborate with sales and product teams"
      ],
      benefits: [
        "Competitive salary and equity",
        "Flexible work arrangements",
        "Health insurance and wellness benefits",
        "Professional development budget",
        "Modern office space with amenities"
      ],
      posted: "2024-01-03",
      urgent: false
    }
  ]

  const benefits = [
    {
      title: "Competitive Compensation",
      description: "Industry-leading salary and equity packages",
      icon: <DollarSign className="h-8 w-8 text-green-600" />
    },
    {
      title: "Health & Wellness",
      description: "Comprehensive health insurance and wellness programs",
      icon: <Heart className="h-8 w-8 text-red-600" />
    },
    {
      title: "Flexible Work",
      description: "Remote work options and flexible hours",
      icon: <Clock className="h-8 w-8 text-blue-600" />
    },
    {
      title: "Professional Growth",
      description: "Learning budget and career development opportunities",
      icon: <GraduationCap className="h-8 w-8 text-purple-600" />
    },
    {
      title: "Modern Office",
      description: "State-of-the-art workspace with all amenities",
      icon: <Building className="h-8 w-8 text-orange-600" />
    },
    {
      title: "Team Culture",
      description: "Collaborative environment with regular team events",
      icon: <Users className="h-8 w-8 text-cyan-600" />
    }
  ]

  const cultureValues = [
    {
      title: "Innovation",
      description: "We encourage creative thinking and innovative solutions",
      icon: <Lightbulb className="h-6 w-6 text-yellow-600" />
    },
    {
      title: "Collaboration",
      description: "We work together to achieve common goals",
      icon: <HeartHandshake className="h-6 w-6 text-green-600" />
    },
    {
      title: "Excellence",
      description: "We strive for excellence in everything we do",
      icon: <Star className="h-6 w-6 text-purple-600" />
    },
    {
      title: "Growth",
      description: "We support personal and professional development",
      icon: <TrendingUp className="h-6 w-6 text-blue-600" />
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
              <Link href="/company/about" className="text-gray-600 hover:text-gray-900">About</Link>
              <Link href="/company/blog" className="text-gray-600 hover:text-gray-900">Blog</Link>
              <Link href="/company/careers" className="text-blue-600 font-medium">Careers</Link>
              <Link href="/company/contact" className="text-gray-600 hover:text-gray-900">Contact</Link>
            </nav>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-800">
            💼 Careers
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Join Our Team and
            <span className="text-blue-600"> Make a Difference</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            We're looking for passionate individuals who want to help simplify GST compliance 
            for Indian businesses through innovative technology and exceptional service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              View Open Positions
              <Briefcase className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline">
              Learn About Our Culture
              <Users className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Join GST Invoice Manager?
            </h2>
            <p className="text-xl text-gray-600">
              We offer more than just a job - we offer a career with purpose
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {benefit.icon}
                  </div>
                  <h3 className="font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-sm text-gray-600">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Culture */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Culture
            </h2>
            <p className="text-xl text-gray-600">
              The values that define who we are and how we work
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {cultureValues.map((value, index) => (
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

      {/* Job Openings */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Current Openings
            </h2>
            <p className="text-xl text-gray-600">
              We're always looking for talented people to join our team
            </p>
          </div>
          <div className="space-y-6">
            {jobOpenings.map((job) => (
              <Card key={job.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-semibold">{job.title}</h3>
                        {job.urgent && (
                          <Badge className="bg-red-100 text-red-800">Urgent</Badge>
                        )}
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center">
                          <Briefcase className="h-4 w-4 mr-1" />
                          {job.department}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {job.location}
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {job.type}
                        </div>
                        <div className="flex items-center">
                          <DollarSign className="h-4 w-4 mr-1" />
                          {job.salary}
                        </div>
                      </div>
                      <p className="text-gray-600 mb-4">{job.description}</p>
                      <div className="flex items-center space-x-4">
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          Apply Now
                        </Button>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500">
                        Posted {job.posted}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Perks & Benefits */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Perks & Benefits
            </h2>
            <p className="text-xl text-gray-600">
              We take care of our team so they can focus on doing their best work
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <Coffee className="h-6 w-6 text-brown-600 mr-3" />
                  <h3 className="font-semibold">Free Meals & Snacks</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Complimentary breakfast, lunch, and snacks in our modern cafeteria
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <Wifi className="h-6 w-6 text-blue-600 mr-3" />
                  <h3 className="font-semibold">High-Speed Internet</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Lightning-fast internet and IT infrastructure for seamless work
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <Shield className="h-6 w-6 text-green-600 mr-3" />
                  <h3 className="font-semibold">Insurance Coverage</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Comprehensive health, dental, and vision insurance for you and your family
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
            Ready to Join Our Team?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            We're looking for passionate individuals who want to make a difference
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Browse All Positions
              <Briefcase className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Connect with HR
              <Users className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}