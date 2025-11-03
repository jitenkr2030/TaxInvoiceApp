"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, Star, ArrowRight, FileText, Users, Zap, Shield } from "lucide-react"
import Link from "next/link"

export default function PricingPage() {
  const pricingPlans = [
    {
      name: "Starter",
      price: "₹499",
      period: "month",
      description: "Perfect for small businesses and freelancers",
      features: [
        "50 invoices/month",
        "Basic GST calculations",
        "Email support",
        "Mobile app access",
        "Standard templates",
        "Data export",
        "Basic reports"
      ],
      notIncluded: [
        "Advanced GST filing",
        "API access",
        "Priority support",
        "Custom reports",
        "Multi-business support"
      ],
      cta: "Get Started",
      popular: false,
      highlight: "Best for beginners"
    },
    {
      name: "Professional",
      price: "₹999",
      period: "month",
      description: "For growing businesses with higher volume",
      features: [
        "200 invoices/month",
        "Advanced GST filing",
        "Priority support",
        "API access",
        "Custom reports",
        "Advanced analytics",
        "Team collaboration",
        "Auto-backup",
        "Multi-format export"
      ],
      notIncluded: [
        "Multi-business support",
        "White-labeling",
        "Custom integrations",
        "24/7 phone support"
      ],
      cta: "Most Popular",
      popular: true,
      highlight: "Most popular choice"
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For large organizations with complex needs",
      features: [
        "Unlimited invoices",
        "Multi-business support",
        "24/7 phone support",
        "White-labeling",
        "Custom integrations",
        "Dedicated account manager",
        "Advanced security",
        "Custom workflows",
        "SLA guarantee",
        "Training sessions"
      ],
      notIncluded: [],
      cta: "Contact Sales",
      popular: false,
      highlight: "For large teams"
    }
  ]

  const features = [
    {
      title: "Smart Invoice Generation",
      description: "Create professional GST-compliant invoices automatically",
      icon: <FileText className="h-6 w-6 text-blue-600" />
    },
    {
      title: "Multi-User Collaboration",
      description: "Work together with your team seamlessly",
      icon: <Users className="h-6 w-6 text-green-600" />
    },
    {
      title: "Lightning Fast",
      description: "Optimized performance for quick operations",
      icon: <Zap className="h-6 w-6 text-yellow-600" />
    },
    {
      title: "Secure & Compliant",
      description: "Bank-level security with GST compliance",
      icon: <Shield className="h-6 w-6 text-purple-600" />
    }
  ]

  const faqs = [
    {
      question: "Can I change my plan later?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the next billing cycle."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, debit cards, UPI, and net banking. For enterprise plans, we also accept wire transfers."
    },
    {
      question: "Is there a free trial available?",
      answer: "Yes, we offer a 14-day free trial for all paid plans. No credit card required to start your trial."
    },
    {
      question: "Do you offer discounts for annual billing?",
      answer: "Yes, we offer 20% discount when you choose annual billing instead of monthly."
    },
    {
      question: "What is your refund policy?",
      answer: "We offer a 30-day money-back guarantee. If you're not satisfied with our service, contact us for a full refund."
    },
    {
      question: "Can I cancel my subscription anytime?",
      answer: "Yes, you can cancel your subscription at any time. Your access will continue until the end of your billing period."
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
              <Link href="/product/features" className="text-gray-600 hover:text-gray-900">Features</Link>
              <Link href="/product/pricing" className="text-blue-600 font-medium">Pricing</Link>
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
            💰 Transparent Pricing
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Simple, Transparent
            <span className="text-blue-600"> Pricing</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Choose the perfect plan for your business. No hidden fees, no surprises - 
            just straightforward pricing for powerful GST compliance tools.
          </p>
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-lg shadow-sm border p-4 inline-flex items-center space-x-4">
              <span className="text-gray-600">Monthly</span>
              <div className="w-12 h-6 bg-blue-600 rounded-full relative">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
              <span className="text-gray-400">Annual (Save 20%)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <Card key={index} className={`relative ${plan.popular ? 'border-blue-500 border-2' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-blue-600">Most Popular</Badge>
                  </div>
                )}
                <CardHeader className="text-center">
                  <Badge variant="outline" className="w-fit mx-auto mb-2">{plan.highlight}</Badge>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="mt-4">
                    {plan.price === "Custom" ? (
                      <span className="text-3xl font-bold">Custom</span>
                    ) : (
                      <>
                        <span className="text-4xl font-bold">{plan.price}</span>
                        <span className="text-gray-600">/{plan.period}</span>
                      </>
                    )}
                  </div>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                    {plan.notIncluded.map((feature, i) => (
                      <li key={i} className="flex items-center text-gray-400">
                        <div className="h-4 w-4 mr-2 flex items-center justify-center">
                          <div className="h-0.5 w-3 bg-gray-400"></div>
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full ${plan.popular ? 'bg-blue-600 hover:bg-blue-700' : ''}`}
                    variant={plan.popular ? "default" : "outline"}
                  >
                    {plan.cta}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What You Get in Every Plan
            </h2>
            <p className="text-xl text-gray-600">
              Core features available across all pricing plans
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about our pricing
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

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Choose your plan and start simplifying your GST compliance today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup">
              <Button size="lg" variant="secondary">
                Start Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Contact Sales
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}