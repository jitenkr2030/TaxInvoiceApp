"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  FileText, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Users,
  Building,
  MessageCircle,
  Send,
  CheckCircle,
  AlertCircle,
  ExternalLink,
  Calendar,
  Headphones,
  HelpCircle,
  Star
} from "lucide-react"
import Link from "next/link"

export default function ContactPage() {
  const contactInfo = [
    {
      title: "Head Office",
      address: "123 GST Tower, Electronics City Phase 1, Bangalore - 560100",
      phone: "+91 80 1234 5678",
      email: "info@gstinvoicemanager.com",
      hours: "Mon - Fri: 9:00 AM - 6:00 PM",
      map: "https://maps.google.com/?q=Electronics+City+Bangalore"
    },
    {
      title: "Mumbai Office",
      address: "456 Business Hub, Bandra Kurla Complex, Mumbai - 400051",
      phone: "+91 22 2345 6789",
      email: "mumbai@gstinvoicemanager.com",
      hours: "Mon - Fri: 9:30 AM - 6:30 PM",
      map: "https://maps.google.com/?q=Bandra+Kurla+Complex+Mumbai"
    },
    {
      title: "Delhi Office",
      address: "789 Tax Center, Connaught Place, New Delhi - 110001",
      phone: "+91 11 3456 7890",
      email: "delhi@gstinvoicemanager.com",
      hours: "Mon - Fri: 9:00 AM - 6:00 PM",
      map: "https://maps.google.com/?q=Connaught+Place+Delhi"
    }
  ]

  const departments = [
    {
      name: "Sales",
      email: "sales@gstinvoicemanager.com",
      phone: "+91 80 1234 5678",
      description: "For product demos, pricing, and sales inquiries",
      icon: <Star className="h-6 w-6 text-blue-600" />
    },
    {
      name: "Support",
      email: "support@gstinvoicemanager.com",
      phone: "+91 80 2345 6789",
      description: "For technical support and troubleshooting",
      icon: <Headphones className="h-6 w-6 text-green-600" />
    },
    {
      name: "Billing",
      email: "billing@gstinvoicemanager.com",
      phone: "+91 80 3456 7890",
      description: "For billing, payments, and subscription inquiries",
      icon: <Calendar className="h-6 w-6 text-purple-600" />
    },
    {
      name: "Partnerships",
      email: "partners@gstinvoicemanager.com",
      phone: "+91 80 4567 8901",
      description: "For business partnerships and collaborations",
      icon: <Users className="h-6 w-6 text-orange-600" />
    }
  ]

  const supportChannels = [
    {
      title: "Live Chat",
      description: "Chat with our support team in real-time",
      availability: "24/7",
      responseTime: "Instant",
      icon: <MessageCircle className="h-8 w-8 text-blue-600" />
    },
    {
      title: "Email Support",
      description: "Send us an email and we'll get back to you",
      availability: "24/7",
      responseTime: "Within 2 hours",
      icon: <Mail className="h-8 w-8 text-green-600" />
    },
    {
      title: "Phone Support",
      description: "Speak directly with our support team",
      availability: "Mon-Fri 9AM-6PM",
      responseTime: "Under 5 minutes",
      icon: <Phone className="h-8 w-8 text-purple-600" />
    },
    {
      title: "Help Center",
      description: "Self-service knowledge base and FAQs",
      availability: "24/7",
      responseTime: "Instant",
      icon: <HelpCircle className="h-8 w-8 text-orange-600" />
    }
  ]

  const faqs = [
    {
      question: "How quickly do you respond to support inquiries?",
      answer: "We typically respond to all support inquiries within 2 hours during business days. For urgent issues, our phone support is available with under 5-minute response time."
    },
    {
      question: "Do you offer on-site support?",
      answer: "Yes, we offer on-site support for our enterprise customers. Please contact our sales team to discuss on-site support options and pricing."
    },
    {
      question: "What are your support hours?",
      answer: "Our live chat and email support are available 24/7. Phone support is available Monday through Friday, 9 AM to 6 PM IST."
    },
    {
      question: "How can I schedule a product demo?",
      answer: "You can schedule a product demo by contacting our sales team at sales@gstinvoicemanager.com or calling +91 80 1234 5678. You can also fill out the demo request form on our website."
    },
    {
      question: "Do you provide training for new customers?",
      answer: "Yes, we provide comprehensive onboarding and training for all new customers. This includes video tutorials, documentation, and live training sessions."
    },
    {
      question: "How do I report a bug or technical issue?",
      answer: "You can report bugs or technical issues through our support portal, by emailing support@gstinvoicemanager.com, or by calling our support team. Please include as much detail as possible to help us resolve the issue quickly."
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
              <Link href="/company/careers" className="text-gray-600 hover:text-gray-900">Careers</Link>
              <Link href="/company/contact" className="text-blue-600 font-medium">Contact</Link>
            </nav>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-800">
            📞 Contact Us
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Get in Touch with
            <span className="text-blue-600"> Our Team</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            We're here to help you with any questions about our GST compliance platform. 
            Reach out to us through any of the channels below and we'll get back to you promptly.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Offices
            </h2>
            <p className="text-xl text-gray-600">
              Visit us at any of our locations across India
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactInfo.map((office, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Building className="h-5 w-5 mr-2" />
                    {office.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <MapPin className="h-4 w-4 mr-2 mt-1 text-gray-500" />
                      <span className="text-sm">{office.address}</span>
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 mr-2 text-gray-500" />
                      <span className="text-sm">{office.phone}</span>
                    </div>
                    <div className="flex items-center">
                      <Mail className="h-4 w-4 mr-2 text-gray-500" />
                      <span className="text-sm">{office.email}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2 text-gray-500" />
                      <span className="text-sm">{office.hours}</span>
                    </div>
                    <Button variant="outline" size="sm" className="w-full mt-4">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View on Map
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Contact by Department
            </h2>
            <p className="text-xl text-gray-600">
              Reach out to the right team for faster assistance
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {departments.map((dept, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {dept.icon}
                  </div>
                  <h3 className="font-semibold mb-2">{dept.name}</h3>
                  <p className="text-sm text-gray-600 mb-4">{dept.description}</p>
                  <div className="space-y-2">
                    <div className="text-sm">
                      <div className="font-medium">{dept.email}</div>
                    </div>
                    <div className="text-sm text-gray-600">
                      {dept.phone}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Support Channels */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Support Channels
            </h2>
            <p className="text-xl text-gray-600">
              Multiple ways to get the help you need
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {supportChannels.map((channel, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {channel.icon}
                  </div>
                  <h3 className="font-semibold mb-2">{channel.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{channel.description}</p>
                  <div className="space-y-2">
                    <div className="text-xs text-gray-500">
                      <div className="font-medium">Availability</div>
                      <div>{channel.availability}</div>
                    </div>
                    <div className="text-xs text-gray-500">
                      <div className="font-medium">Response Time</div>
                      <div>{channel.responseTime}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Quick answers to common questions
            </p>
          </div>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-2">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Still Have Questions?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Our team is ready to help you with any inquiries about our GST compliance platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Send us a Message
              <Send className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Schedule a Call
              <Calendar className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}