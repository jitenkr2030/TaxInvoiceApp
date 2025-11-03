"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ArrowLeft, CreditCard, Crown, Zap, Shield, Check, Star, TrendingUp, Users, FileText, AlertCircle } from "lucide-react"
import { Plan, Subscription, Payment, Transaction } from "@/types"
import { ReceiptHistory } from "@/components/receipt-history"
import Link from "next/link"

// Mock data for billing plans
const mockPlans: Plan[] = [
  {
    id: "1",
    name: "Starter",
    description: "Perfect for small businesses just getting started",
    price: 0,
    currency: "INR",
    interval: "MONTHLY",
    invoiceLimit: 5,
    features: {
      invoices: "5 invoices per month",
      customers: "Up to 10 customers",
      products: "Up to 25 products",
      support: "Email support",
      features: ["Basic GST invoicing", "Customer management", "Product catalog", "Email support"]
    },
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: "2",
    name: "Professional",
    description: "Ideal for growing businesses with higher volume",
    price: 299,
    currency: "INR",
    interval: "MONTHLY",
    invoiceLimit: 50,
    features: {
      invoices: "50 invoices per month",
      customers: "Up to 100 customers",
      products: "Up to 500 products",
      support: "Priority support",
      features: ["Everything in Starter", "Invoice scanning", "Advanced reports", "Priority support", "API access"]
    },
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: "3",
    name: "Business",
    description: "For established businesses with high volume needs",
    price: 799,
    currency: "INR",
    interval: "MONTHLY",
    invoiceLimit: 200,
    features: {
      invoices: "200 invoices per month",
      customers: "Up to 500 customers",
      products: "Unlimited products",
      support: "24/7 phone support",
      features: ["Everything in Professional", "Multi-business support", "White-labeling", "24/7 phone support", "Advanced analytics"]
    },
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: "4",
    name: "Enterprise",
    description: "Custom solution for large organizations",
    price: 1999,
    currency: "INR",
    interval: "MONTHLY",
    invoiceLimit: -1, // Unlimited
    features: {
      invoices: "Unlimited invoices",
      customers: "Unlimited customers",
      products: "Unlimited products",
      support: "Dedicated account manager",
      features: ["Everything in Business", "Custom development", "SLA guarantee", "Dedicated account manager", "Custom integrations"]
    },
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  }
]

const mockSubscription: Subscription = {
  id: "1",
  userId: "1",
  planId: "2",
  status: "ACTIVE",
  currentPeriodStart: new Date("2024-01-01"),
  currentPeriodEnd: new Date("2024-02-01"),
  cancelAtPeriodEnd: false,
  stripeSubscriptionId: "sub_123456",
  stripeCustomerId: "cus_123456",
  createdAt: new Date(),
  updatedAt: new Date(),
  user: {} as any,
  plan: mockPlans[1],
  invoices: [],
  payments: []
}

const mockUsage = {
  currentPeriod: "Jan 2024",
  invoiceCount: 23,
  invoiceLimit: 50,
  scanCount: 15,
  daysRemaining: 12,
  usagePercentage: 46
}

const mockPayments: Payment[] = [
  {
    id: "1",
    userId: "1",
    subscriptionId: "1",
    amount: 299,
    currency: "INR",
    status: "COMPLETED",
    stripePaymentIntentId: "pi_123456",
    description: "Professional Plan - Monthly",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date(),
    user: {} as any,
    subscription: mockSubscription,
    invoice: undefined
  }
]

const mockTransactions: Transaction[] = [
  {
    id: "1",
    userId: "1",
    invoiceId: "inv_001",
    type: "INVOICE_GENERATION",
    amount: 10,
    currency: "INR",
    status: "COMPLETED",
    description: "Invoice generation fee",
    createdAt: new Date("2024-01-15"),
    user: {} as any,
    invoice: {} as any
  },
  {
    id: "2",
    userId: "1",
    invoiceId: "inv_002",
    type: "INVOICE_GENERATION",
    amount: 10,
    currency: "INR",
    status: "COMPLETED",
    description: "Invoice generation fee",
    createdAt: new Date("2024-01-16"),
    user: {} as any,
    invoice: {} as any
  }
]

const getPlanIcon = (planName: string) => {
  switch (planName) {
    case "Starter":
      return <Zap className="h-6 w-6" />
    case "Professional":
      return <TrendingUp className="h-6 w-6" />
    case "Business":
      return <Users className="h-6 w-6" />
    case "Enterprise":
      return <Crown className="h-6 w-6" />
    default:
      return <FileText className="h-6 w-6" />
  }
}

const getPlanColor = (planName: string) => {
  switch (planName) {
    case "Starter":
      return "border-gray-200"
    case "Professional":
      return "border-blue-200"
    case "Business":
      return "border-purple-200"
    case "Enterprise":
      return "border-yellow-200"
    default:
      return "border-gray-200"
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "ACTIVE":
      return "bg-green-100 text-green-800"
    case "PENDING":
      return "bg-yellow-100 text-yellow-800"
    case "COMPLETED":
      return "bg-green-100 text-green-800"
    case "FAILED":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export default function BillingPage() {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null)
  const [isUpgradeDialogOpen, setIsUpgradeDialogOpen] = useState(false)

  const handleUpgrade = (plan: Plan) => {
    setSelectedPlan(plan)
    setIsUpgradeDialogOpen(true)
  }

  const getUsageColor = (percentage: number) => {
    if (percentage >= 90) return "text-red-600"
    if (percentage >= 70) return "text-yellow-600"
    return "text-green-600"
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center text-gray-600 hover:text-gray-900">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Dashboard
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-semibold text-gray-900">Billing & Subscription</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="plans">Plans</TabsTrigger>
            <TabsTrigger value="usage">Usage</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="receipts">Receipts</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Current Subscription */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="h-5 w-5 mr-2" />
                  Current Subscription
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium">{mockSubscription.plan.name}</h3>
                      <Badge className={getStatusColor(mockSubscription.status)}>
                        {mockSubscription.status}
                      </Badge>
                    </div>
                    <p className="text-2xl font-bold">₹{mockSubscription.plan.price}/month</p>
                    <p className="text-sm text-gray-600 mt-1">
                      {mockSubscription.plan.invoiceLimit === -1 ? "Unlimited" : mockSubscription.plan.invoiceLimit} invoices/month
                    </p>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <h3 className="font-medium mb-2">Billing Period</h3>
                    <p className="text-sm">
                      {mockSubscription.currentPeriodStart.toLocaleDateString()} - {mockSubscription.currentPeriodEnd.toLocaleDateString()}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      {mockSubscription.cancelAtPeriodEnd ? "Cancels at period end" : "Renews automatically"}
                    </p>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <h3 className="font-medium mb-2">Next Payment</h3>
                    <p className="text-lg font-semibold">₹{mockSubscription.plan.price}</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Due on {mockSubscription.currentPeriodEnd.toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="text-sm font-medium">Upgrade Plan</p>
                      <p className="text-xs text-gray-600">Get more features</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <CreditCard className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="text-sm font-medium">Payment Method</p>
                      <p className="text-xs text-gray-600">Update card</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-purple-600" />
                    <div>
                      <p className="text-sm font-medium">Invoices</p>
                      <p className="text-xs text-gray-600">View history</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <Shield className="h-5 w-5 text-orange-600" />
                    <div>
                      <p className="text-sm font-medium">Cancel Plan</p>
                      <p className="text-xs text-gray-600">End subscription</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="plans" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Choose Your Plan</h2>
              <p className="text-gray-600 mt-2">Select the perfect plan for your business needs</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {mockPlans.map((plan) => (
                <Card key={plan.id} className={`relative ${getPlanColor(plan.name)} ${plan.name === mockSubscription.plan.name ? 'ring-2 ring-blue-500' : ''}`}>
                  {plan.name === "Enterprise" && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-yellow-500 text-white">
                        <Star className="h-3 w-3 mr-1" />
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  
                  <CardHeader className="text-center">
                    <div className="flex justify-center mb-2">
                      {getPlanIcon(plan.name)}
                    </div>
                    <CardTitle className="text-xl">{plan.name}</CardTitle>
                    <CardDescription>{plan.description}</CardDescription>
                    <div className="mt-4">
                      <span className="text-3xl font-bold">₹{plan.price}</span>
                      <span className="text-gray-600">/month</span>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="text-sm">
                      <div className="flex items-center mb-2">
                        <Check className="h-4 w-4 text-green-600 mr-2" />
                        <span>{plan.features.invoices}</span>
                      </div>
                      <div className="flex items-center mb-2">
                        <Check className="h-4 w-4 text-green-600 mr-2" />
                        <span>{plan.features.customers}</span>
                      </div>
                      <div className="flex items-center mb-2">
                        <Check className="h-4 w-4 text-green-600 mr-2" />
                        <span>{plan.features.products}</span>
                      </div>
                      <div className="flex items-center">
                        <Check className="h-4 w-4 text-green-600 mr-2" />
                        <span>{plan.features.support}</span>
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full" 
                      variant={plan.name === mockSubscription.plan.name ? "outline" : "default"}
                      onClick={() => handleUpgrade(plan)}
                    >
                      {plan.name === mockSubscription.plan.name ? "Current Plan" : "Upgrade"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="usage" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Usage Overview */}
              <Card>
                <CardHeader>
                  <CardTitle>Current Usage</CardTitle>
                  <CardDescription>
                    {mockUsage.currentPeriod} • {mockUsage.daysRemaining} days remaining
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Invoices Generated</span>
                      <span className={`text-sm ${getUsageColor(mockUsage.usagePercentage)}`}>
                        {mockUsage.invoiceCount} / {mockUsage.invoiceLimit}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${getUsageColor(mockUsage.usagePercentage).replace('text-', 'bg-')}`}
                        style={{ width: `${mockUsage.usagePercentage}%` }}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Scans Performed</span>
                      <span className="text-sm text-gray-600">
                        {mockUsage.scanCount} scans
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="h-2 rounded-full bg-blue-600" style={{ width: '30%' }} />
                    </div>
                  </div>
                  
                  {mockUsage.usagePercentage >= 80 && (
                    <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="flex items-center">
                        <AlertCircle className="h-4 w-4 text-yellow-600 mr-2" />
                        <span className="text-sm text-yellow-800">
                          You're approaching your limit. Consider upgrading your plan.
                        </span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Per-Invoice Charges */}
              <Card>
                <CardHeader>
                  <CardTitle>Per-Invoice Charges</CardTitle>
                  <CardDescription>
                    Additional charges beyond your plan limit
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-medium">Additional Invoice</h4>
                        <p className="text-sm text-gray-600">Beyond plan limit</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold">₹10</div>
                        <div className="text-xs text-gray-500">per invoice</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-medium">Invoice Scanning</h4>
                        <p className="text-sm text-gray-600">OCR processing</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold">₹5</div>
                        <div className="text-xs text-gray-500">per scan</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-sm text-gray-600">
                    <p>• Charges apply only after reaching your plan limit</p>
                    <p>• Billed at the end of each billing period</p>
                    <p>• Upgrade anytime to avoid additional charges</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="transactions" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Payments */}
              <Card>
                <CardHeader>
                  <CardTitle>Payment History</CardTitle>
                  <CardDescription>Your subscription payments</CardDescription>
                </CardHeader>
                <CardContent>
                  {mockPayments.length === 0 ? (
                    <p className="text-center text-gray-500 py-4">No payments found</p>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Date</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {mockPayments.map((payment) => (
                          <TableRow key={payment.id}>
                            <TableCell>{payment.createdAt.toLocaleDateString()}</TableCell>
                            <TableCell>₹{payment.amount}</TableCell>
                            <TableCell>
                              <Badge className={getStatusColor(payment.status)}>
                                {payment.status}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </CardContent>
              </Card>

              {/* Transactions */}
              <Card>
                <CardHeader>
                  <CardTitle>Transaction History</CardTitle>
                  <CardDescription>Per-invoice charges and credits</CardDescription>
                </CardHeader>
                <CardContent>
                  {mockTransactions.length === 0 ? (
                    <p className="text-center text-gray-500 py-4">No transactions found</p>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Date</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Amount</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {mockTransactions.map((transaction) => (
                          <TableRow key={transaction.id}>
                            <TableCell>{transaction.createdAt.toLocaleDateString()}</TableCell>
                            <TableCell>
                              <Badge variant="outline">{transaction.type.replace('_', ' ')}</Badge>
                            </TableCell>
                            <TableCell>₹{transaction.amount}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="receipts" className="space-y-6">
            <ReceiptHistory 
              payments={mockPayments}
              transactions={mockTransactions}
              onDownloadReceipt={(paymentId) => {
                alert(`Downloading receipt for payment ${paymentId}`)
              }}
              onViewDetails={(paymentId) => {
                alert(`Viewing details for payment ${paymentId}`)
              }}
            />
          </TabsContent>
        </Tabs>
      </main>

      {/* Upgrade Dialog */}
      <Dialog open={isUpgradeDialogOpen} onOpenChange={setIsUpgradeDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upgrade to {selectedPlan?.name}</DialogTitle>
            <DialogDescription>
              You're about to upgrade your subscription to the {selectedPlan?.name} plan.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-medium">{selectedPlan?.name}</h4>
                  <p className="text-sm text-gray-600">{selectedPlan?.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold">₹{selectedPlan?.price}/month</div>
                  <div className="text-xs text-gray-500">
                    {selectedPlan?.invoiceLimit === -1 ? "Unlimited" : selectedPlan?.invoiceLimit} invoices
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm font-medium">What happens next:</p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• You'll be charged ₹{selectedPlan?.price} immediately</li>
                <li>• Your new billing cycle starts today</li>
                <li>• You'll have access to all {selectedPlan?.name} features</li>
                <li>• You can cancel anytime</li>
              </ul>
            </div>
            
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsUpgradeDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                // In a real app, this would process the payment
                alert(`Upgraded to ${selectedPlan?.name} plan!`)
                setIsUpgradeDialogOpen(false)
              }}>
                Confirm Upgrade
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}