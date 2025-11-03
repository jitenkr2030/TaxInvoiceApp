"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Shield, 
  Lock, 
  Eye, 
  Server, 
  Database, 
  Cloud,
  FileText,
  CheckCircle,
  AlertTriangle,
  Award,
  Users,
  Key,
  Fingerprint
} from "lucide-react"
import Link from "next/link"

export default function SecurityPage() {
  const securityFeatures = [
    {
      icon: <Shield className="h-8 w-8 text-blue-600" />,
      title: "256-bit SSL Encryption",
      description: "All data transmitted between your browser and our servers is encrypted using industry-standard SSL technology.",
      details: [
        "AES-256 encryption",
        "TLS 1.3 protocol",
        "Perfect forward secrecy",
        "HSTS enabled"
      ]
    },
    {
      icon: <Lock className="h-8 w-8 text-green-600" />,
      title: "Data Encryption at Rest",
      description: "Your data is encrypted when stored on our servers, ensuring complete protection even in the unlikely event of a breach.",
      details: [
        "Database encryption",
        "File storage encryption",
        "Backup encryption",
        "Key management"
      ]
    },
    {
      icon: <Eye className="h-8 w-8 text-purple-600" />,
      title: "Access Control",
      description: "Granular access controls ensure that only authorized personnel can access sensitive data.",
      details: [
        "Role-based access",
        "Multi-factor authentication",
        "Session management",
        "IP restrictions"
      ]
    },
    {
      icon: <Server className="h-8 w-8 text-orange-600" />,
      title: "Secure Infrastructure",
      description: "Our infrastructure is built with security in mind, using the latest security technologies and best practices.",
      details: [
        "Firewall protection",
        "Intrusion detection",
        "DDoS protection",
        "Regular security updates"
      ]
    },
    {
      icon: <Database className="h-8 w-8 text-red-600" />,
      title: "Data Backup & Recovery",
      description: "Regular automated backups with disaster recovery plans ensure your data is always safe.",
      details: [
        "Daily backups",
        "Geographic redundancy",
        "Point-in-time recovery",
        "Backup integrity checks"
      ]
    },
    {
      icon: <Cloud className="h-8 w-8 text-cyan-600" />,
      title: "Cloud Security",
      description: "Enterprise-grade cloud security with continuous monitoring and threat detection.",
      details: [
        "Cloud security posture",
        "Vulnerability scanning",
        "Security monitoring",
        "Incident response"
      ]
    }
  ]

  const complianceStandards = [
    {
      name: "GST Compliance",
      description: "Fully compliant with GST regulations and requirements",
      icon: <Award className="h-6 w-6 text-blue-600" />,
      status: "Active"
    },
    {
      name: "Data Protection Act",
      description: "Complies with Indian data protection regulations",
      icon: <Fingerprint className="h-6 w-6 text-green-600" />,
      status: "Active"
    },
    {
      name: "ISO 27001",
      description: "Information Security Management System certified",
      icon: <Award className="h-6 w-6 text-purple-600" />,
      status: "In Progress"
    },
    {
      name: "SOC 2 Type II",
      description: "Service Organization Control reporting",
      icon: <CheckCircle className="h-6 w-6 text-orange-600" />,
      status: "Planned"
    }
  ]

  const securityPractices = [
    {
      title: "Regular Security Audits",
      description: "Third-party security audits conducted annually",
      icon: <Eye className="h-5 w-5 text-blue-600" />
    },
    {
      title: "Penetration Testing",
      description: "Regular penetration testing to identify vulnerabilities",
      icon: <Key className="h-5 w-5 text-green-600" />
    },
    {
      title: "Security Training",
      description: "Regular security training for all employees",
      icon: <Users className="h-5 w-5 text-purple-600" />
    },
    {
      title: "Incident Response",
      description: "24/7 incident response team ready to handle security events",
      icon: <AlertTriangle className="h-5 w-5 text-orange-600" />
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
              <Link href="/product/pricing" className="text-gray-600 hover:text-gray-900">Pricing</Link>
              <Link href="/product/security" className="text-blue-600 font-medium">Security</Link>
              <Link href="/product/updates" className="text-gray-600 hover:text-gray-900">Updates</Link>
            </nav>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-800">
            🔒 Enterprise-Grade Security
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Your Data Security is
            <span className="text-blue-600"> Our Priority</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            We implement industry-leading security measures to protect your sensitive business data 
            and ensure complete compliance with GST regulations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              View Security Report
            </Button>
            <Button size="lg" variant="outline">
              Contact Security Team
            </Button>
          </div>
        </div>
      </section>

      {/* Security Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Security Measures
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Multiple layers of security working together to protect your business data
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {securityFeatures.map((feature, index) => (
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

      {/* Compliance Standards */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Compliance & Certifications
            </h2>
            <p className="text-xl text-gray-600">
              We maintain strict compliance with industry standards and regulations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {complianceStandards.map((standard, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {standard.icon}
                  </div>
                  <h3 className="font-semibold mb-2">{standard.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">{standard.description}</p>
                  <Badge 
                    variant={standard.status === "Active" ? "default" : "outline"}
                    className={standard.status === "Active" ? "bg-green-600" : ""}
                  >
                    {standard.status}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Security Practices */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Security Practices
            </h2>
            <p className="text-xl text-gray-600">
              Proactive security measures to keep your data safe
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {securityPractices.map((practice, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {practice.icon}
                  </div>
                  <h3 className="font-semibold mb-2">{practice.title}</h3>
                  <p className="text-sm text-gray-600">{practice.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Security Pledge */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Our Security Pledge
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            We are committed to protecting your data with the highest security standards. 
            If we fail to maintain these standards, we'll make it right.
          </p>
          <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
            <p className="text-white text-lg">
              "We invest heavily in security infrastructure and continuously monitor for threats. 
              Your trust is our most valuable asset, and we'll never compromise on security."
            </p>
            <p className="text-blue-200 mt-4">- Security Team</p>
          </div>
        </div>
      </section>

      {/* Contact Security */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Questions About Security?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Our security team is here to help with any questions or concerns
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              Contact Security Team
            </Button>
            <Button size="lg" variant="outline">
              Download Security Whitepaper
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}