"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Plus, FileText, Scan, Users, TrendingUp, DollarSign, Clock, Package, CreditCard, LogOut } from "lucide-react"
import { Invoice, InvoiceStatus } from "@/types"
import { UsageLimits } from "@/components/usage-limits"
import Link from "next/link"
import { useRouter } from "next/navigation"

// Mock data for demonstration
const mockInvoices: Invoice[] = [
  {
    id: "1",
    invoiceNumber: "INV-001",
    invoiceDate: new Date("2024-01-15"),
    dueDate: new Date("2024-01-30"),
    status: "PAID",
    type: "TAX_INVOICE",
    placeOfSupply: "Maharashtra",
    reverseCharge: false,
    subTotal: 10000,
    cgstAmount: 900,
    sgstAmount: 900,
    igstAmount: 0,
    cessAmount: 0,
    totalAmount: 11800,
    roundOff: 0,
    finalAmount: 11800,
    businessId: "1",
    customerId: "1",
    userId: "1",
    createdAt: new Date(),
    updatedAt: new Date(),
    customer: {
      id: "1",
      name: "ABC Enterprises",
      email: "abc@example.com",
      phone: "+91 9876543210",
      gstin: "27ABCDE1234F1Z5",
      address: "123 Business Park, Mumbai",
      state: "Maharashtra",
      userId: "1",
      createdAt: new Date(),
      updatedAt: new Date()
    },
    items: [],
    payments: []
  },
  {
    id: "2",
    invoiceNumber: "INV-002",
    invoiceDate: new Date("2024-01-20"),
    dueDate: new Date("2024-02-04"),
    status: "PARTIALLY_PAID",
    type: "TAX_INVOICE",
    placeOfSupply: "Karnataka",
    reverseCharge: false,
    subTotal: 15000,
    cgstAmount: 1350,
    sgstAmount: 1350,
    igstAmount: 0,
    cessAmount: 0,
    totalAmount: 17700,
    roundOff: 0,
    finalAmount: 17700,
    businessId: "1",
    customerId: "2",
    userId: "1",
    createdAt: new Date(),
    updatedAt: new Date(),
    customer: {
      id: "2",
      name: "XYZ Solutions",
      email: "xyz@example.com",
      phone: "+91 9876543211",
      gstin: "29FGHIJ5678K2L6",
      address: "456 Tech Park, Bangalore",
      state: "Karnataka",
      userId: "1",
      createdAt: new Date(),
      updatedAt: new Date()
    },
    items: [],
    payments: []
  },
  {
    id: "3",
    invoiceNumber: "INV-003",
    invoiceDate: new Date("2024-01-25"),
    dueDate: new Date("2024-02-09"),
    status: "OVERDUE",
    type: "TAX_INVOICE",
    placeOfSupply: "Delhi",
    reverseCharge: false,
    subTotal: 8000,
    cgstAmount: 720,
    sgstAmount: 720,
    igstAmount: 0,
    cessAmount: 0,
    totalAmount: 9440,
    roundOff: 0,
    finalAmount: 9440,
    businessId: "1",
    customerId: "3",
    userId: "1",
    createdAt: new Date(),
    updatedAt: new Date(),
    customer: {
      id: "3",
      name: "PQR Industries",
      email: "pqr@example.com",
      phone: "+91 9876543212",
      gstin: "07MNOPQ9012R3S7",
      address: "789 Industrial Area, Delhi",
      state: "Delhi",
      userId: "1",
      createdAt: new Date(),
      updatedAt: new Date()
    },
    items: [],
    payments: []
  }
]

const getStatusColor = (status: InvoiceStatus) => {
  switch (status) {
    case InvoiceStatus.PAID:
      return "bg-green-100 text-green-800"
    case InvoiceStatus.PARTIALLY_PAID:
      return "bg-yellow-100 text-yellow-800"
    case InvoiceStatus.OVERDUE:
      return "bg-red-100 text-red-800"
    case InvoiceStatus.DRAFT:
      return "bg-gray-100 text-gray-800"
    case InvoiceStatus.SENT:
      return "bg-blue-100 text-blue-800"
    case InvoiceStatus.CANCELLED:
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export default function Dashboard() {
  const router = useRouter()
  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices)

  // Calculate metrics
  const totalInvoices = invoices.length
  const paidInvoices = invoices.filter(inv => inv.status === InvoiceStatus.PAID).length
  const overdueInvoices = invoices.filter(inv => inv.status === InvoiceStatus.OVERDUE).length
  const totalRevenue = invoices.reduce((sum, inv) => sum + inv.finalAmount, 0)
  const pendingAmount = invoices
    .filter(inv => inv.status !== InvoiceStatus.PAID)
    .reduce((sum, inv) => sum + inv.finalAmount, 0)

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated")
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <FileText className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">GST Invoice Manager</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/customers">
                <Button variant="outline" size="sm">
                  <Users className="h-4 w-4 mr-2" />
                  Customers
                </Button>
              </Link>
              <Link href="/products">
                <Button variant="outline" size="sm">
                  <Package className="h-4 w-4 mr-2" />
                  Products
                </Button>
              </Link>
              <Link href="/gst-returns">
                <Button variant="outline" size="sm">
                  <FileText className="h-4 w-4 mr-2" />
                  GST Returns
                </Button>
              </Link>
              <Link href="/billing">
                <Button variant="outline" size="sm">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Billing
                </Button>
              </Link>
              <Link href="/reports">
                <Button variant="outline" size="sm">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Reports
                </Button>
              </Link>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Actions */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-4">
            <Link href="/invoices/create">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Create Invoice
              </Button>
            </Link>
            <Link href="/gst-returns">
              <Button variant="outline">
                <FileText className="h-4 w-4 mr-2" />
                File GST Return
              </Button>
            </Link>
            <Link href="/scan">
              <Button variant="outline">
                <Scan className="h-4 w-4 mr-2" />
                Scan Invoice
              </Button>
            </Link>
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              New Estimate
            </Button>
          </div>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Invoices</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalInvoices}</div>
              <p className="text-xs text-muted-foreground">
                {paidInvoices} paid, {overdueInvoices} overdue
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{totalRevenue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                All time revenue
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Amount</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">₹{pendingAmount.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Awaiting payment
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">GST Collected</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{invoices.reduce((sum, inv) => sum + inv.cgstAmount + inv.sgstAmount + inv.igstAmount, 0).toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Total tax collected
              </p>
            </CardContent>
          </Card>

          {/* Usage Tracking Card */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Usage</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">23/50</div>
              <p className="text-xs text-muted-foreground">
                Invoices this month
              </p>
              <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '46%' }} />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Usage Limits Widget */}
        <div className="mb-8">
          <UsageLimits 
            currentUsage={{
              invoiceCount: 23,
              scanCount: 15,
              planLimit: 50,
              daysRemaining: 12,
              currentPeriod: "January 2024"
            }}
            plans={[
              {
                id: "professional",
                name: "Professional",
                price: 299,
                invoiceLimit: 50,
                features: ["Invoice scanning", "Advanced reports", "Priority support", "API access"]
              },
              {
                id: "business",
                name: "Business", 
                price: 799,
                invoiceLimit: 200,
                features: ["Multi-business support", "White-labeling", "24/7 phone support", "Advanced analytics"]
              },
              {
                id: "enterprise",
                name: "Enterprise",
                price: 1999,
                invoiceLimit: -1,
                features: ["Unlimited everything", "Custom development", "SLA guarantee", "Dedicated support"]
              }
            ]}
            onUpgrade={(planId) => {
              alert(`Upgraded to ${planId} plan!`)
            }}
          />
        </div>

        {/* Tabs */}
        <Tabs defaultValue="invoices" className="space-y-4">
          <TabsList>
            <TabsTrigger value="invoices">Recent Invoices</TabsTrigger>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="invoices" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recent Invoices</CardTitle>
                <CardDescription>
                  Your latest invoices and their current status
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Invoice #</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {invoices.map((invoice) => (
                      <TableRow key={invoice.id}>
                        <TableCell className="font-medium">{invoice.invoiceNumber}</TableCell>
                        <TableCell>{invoice.customer?.name}</TableCell>
                        <TableCell>{invoice.invoiceDate.toLocaleDateString()}</TableCell>
                        <TableCell>{invoice.dueDate?.toLocaleDateString()}</TableCell>
                        <TableCell>₹{invoice.finalAmount.toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(invoice.status)}>
                            {invoice.status.replace('_', ' ')}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">View</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Quick Stats</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span>Total Customers:</span>
                      <span className="font-medium">3</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Average Invoice Value:</span>
                      <span className="font-medium">₹{(totalRevenue / totalInvoices).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Payment Rate:</span>
                      <span className="font-medium">{((paidInvoices / totalInvoices) * 100).toFixed(1)}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">Invoice INV-001 paid</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <span className="text-sm">Invoice INV-002 partially paid</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span className="text-sm">Invoice INV-003 is overdue</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm">New customer XYZ Solutions added</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-sm">GST return for January filed</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Revenue Trend</CardTitle>
                  <CardDescription>Monthly revenue for the last 6 months</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-gray-500">
                    <p>Revenue chart will be displayed here</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Invoice Status Distribution</CardTitle>
                  <CardDescription>Breakdown of invoice statuses</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-gray-500">
                    <p>Status distribution chart will be displayed here</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}