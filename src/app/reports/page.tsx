"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, TrendingUp, TrendingDown, DollarSign, FileText, Download, Calendar, BarChart3, PieChart, Activity } from "lucide-react"
import { Invoice, InvoiceStatus } from "@/types"
import Link from "next/link"

// Mock data for reports
const monthlyRevenue = [
  { month: "Jan", revenue: 150000, invoices: 15, growth: 12 },
  { month: "Feb", revenue: 180000, invoices: 18, growth: 20 },
  { month: "Mar", revenue: 165000, invoices: 16, growth: -8 },
  { month: "Apr", revenue: 195000, invoices: 20, growth: 18 },
  { month: "May", revenue: 210000, invoices: 22, growth: 8 },
  { month: "Jun", revenue: 225000, invoices: 24, growth: 7 }
]

const taxBreakdown = [
  { category: "CGST", amount: 45000, percentage: 45 },
  { category: "SGST", amount: 45000, percentage: 45 },
  { category: "IGST", amount: 8000, percentage: 8 },
  { category: "Cess", amount: 2000, percentage: 2 }
]

const topCustomers = [
  { name: "ABC Enterprises", invoices: 8, revenue: 180000, lastInvoice: "2024-06-15" },
  { name: "XYZ Solutions", invoices: 6, revenue: 150000, lastInvoice: "2024-06-18" },
  { name: "PQR Industries", invoices: 5, revenue: 120000, lastInvoice: "2024-06-20" },
  { name: "LMN Services", invoices: 4, revenue: 95000, lastInvoice: "2024-06-22" }
]

const agingReport = [
  { period: "0-30 Days", count: 12, amount: 285000, percentage: 65 },
  { period: "31-60 Days", count: 4, amount: 95000, percentage: 22 },
  { period: "61-90 Days", count: 2, amount: 45000, percentage: 10 },
  { period: "90+ Days", count: 1, amount: 12000, percentage: 3 }
]

const gstReturns = [
  { month: "Jun 2024", gstr1: "Filed", gstr3b: "Filed", status: "Compliant", dueDate: "2024-07-20" },
  { month: "May 2024", gstr1: "Filed", gstr3b: "Filed", status: "Compliant", dueDate: "2024-06-20" },
  { month: "Apr 2024", gstr1: "Filed", gstr3b: "Filed", status: "Compliant", dueDate: "2024-05-20" }
]

export default function ReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("6months")
  const [selectedReport, setSelectedReport] = useState("overview")

  const totalRevenue = monthlyRevenue.reduce((sum, month) => sum + month.revenue, 0)
  const avgMonthlyRevenue = totalRevenue / monthlyRevenue.length
  const totalInvoices = monthlyRevenue.reduce((sum, month) => sum + month.invoices, 0)
  const totalTax = taxBreakdown.reduce((sum, tax) => sum + tax.amount, 0)

  const getGrowthColor = (growth: number) => {
    return growth >= 0 ? "text-green-600" : "text-red-600"
  }

  const getGrowthIcon = (growth: number) => {
    return growth >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />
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
              <h1 className="text-xl font-semibold text-gray-900">Financial Reports & Analytics</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Period Selector */}
        <div className="mb-6 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1month">Last 1 Month</SelectItem>
                <SelectItem value="3months">Last 3 Months</SelectItem>
                <SelectItem value="6months">Last 6 Months</SelectItem>
                <SelectItem value="1year">Last 1 Year</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Custom Date
            </Button>
          </div>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{totalRevenue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Avg: ₹{avgMonthlyRevenue.toLocaleString()}/month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Invoices</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalInvoices}</div>
              <p className="text-xs text-muted-foreground">
                Avg: {(totalInvoices / monthlyRevenue.length).toFixed(0)}/month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">GST Collected</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{totalTax.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                {((totalTax / totalRevenue) * 100).toFixed(1)}% of revenue
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Outstanding</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">₹152,000</div>
              <p className="text-xs text-muted-foreground">
                7 invoices pending
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Reports Tabs */}
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="revenue">Revenue</TabsTrigger>
            <TabsTrigger value="tax">Tax Analysis</TabsTrigger>
            <TabsTrigger value="customers">Customers</TabsTrigger>
            <TabsTrigger value="aging">Aging</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Monthly Revenue Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Revenue Trend</CardTitle>
                  <CardDescription>Revenue and growth over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {monthlyRevenue.map((month, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-16 text-sm font-medium">{month.month}</div>
                          <div className="flex-1">
                            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-blue-600 rounded-full"
                                style={{ width: `${(month.revenue / 250000) * 100}%` }}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-sm">
                            <div className="font-medium">₹{month.revenue.toLocaleString()}</div>
                            <div className={`text-xs flex items-center ${getGrowthColor(month.growth)}`}>
                              {getGrowthIcon(month.growth)}
                              {Math.abs(month.growth)}%
                            </div>
                          </div>
                          <div className="text-xs text-gray-500">
                            {month.invoices} inv
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Tax Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle>Tax Breakdown</CardTitle>
                  <CardDescription>Distribution of tax collected</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {taxBreakdown.map((tax, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between">
                          <span className="font-medium">{tax.category}</span>
                          <span>₹{tax.amount.toLocaleString()}</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-green-600 rounded-full"
                            style={{ width: `${tax.percentage}%` }}
                          />
                        </div>
                        <div className="text-xs text-gray-500">{tax.percentage}% of total tax</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Payment Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Paid:</span>
                      <Badge className="bg-green-100 text-green-800">68%</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Partial:</span>
                      <Badge className="bg-yellow-100 text-yellow-800">22%</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Overdue:</span>
                      <Badge className="bg-red-100 text-red-800">10%</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Invoice Types</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Tax Invoice:</span>
                      <span className="font-medium">85%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Bill of Supply:</span>
                      <span className="font-medium">12%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Export:</span>
                      <span className="font-medium">3%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>GST Compliance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Returns Filed:</span>
                      <Badge className="bg-green-100 text-green-800">100%</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>E-Invoicing:</span>
                      <Badge className="bg-green-100 text-green-800">95%</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>E-Way Bills:</span>
                      <Badge className="bg-yellow-100 text-yellow-800">88%</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="revenue" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Analysis</CardTitle>
                <CardDescription>Detailed revenue breakdown and trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Revenue charts and analytics would be displayed here</p>
                  <p className="text-sm text-gray-400 mt-2">Including monthly trends, customer-wise revenue, and product-wise analysis</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tax" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>GST Returns Status</CardTitle>
                  <CardDescription>Filing status for GST returns</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Month</TableHead>
                        <TableHead>GSTR-1</TableHead>
                        <TableHead>GSTR-3B</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {gstReturns.map((ret, index) => (
                        <TableRow key={index}>
                          <TableCell>{ret.month}</TableCell>
                          <TableCell>
                            <Badge className="bg-green-100 text-green-800">{ret.gstr1}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge className="bg-green-100 text-green-800">{ret.gstr3b}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge className="bg-green-100 text-green-800">{ret.status}</Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Tax Liability</CardTitle>
                  <CardDescription>Current and upcoming tax liabilities</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Current Month Liability</span>
                        <span className="text-lg font-bold">₹45,000</span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">Due by 20th July 2024</p>
                    </div>
                    <div className="p-4 bg-yellow-50 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Next Month Estimate</span>
                        <span className="text-lg font-bold">₹48,000</span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">Based on current trends</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">ITC Available</span>
                        <span className="text-lg font-bold">₹12,000</span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">Input Tax Credit balance</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="customers" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Top Customers</CardTitle>
                <CardDescription>Your most valuable customers by revenue</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Invoices</TableHead>
                      <TableHead>Revenue</TableHead>
                      <TableHead>Last Invoice</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {topCustomers.map((customer, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{customer.name}</TableCell>
                        <TableCell>{customer.invoices}</TableCell>
                        <TableCell>₹{customer.revenue.toLocaleString()}</TableCell>
                        <TableCell>{customer.lastInvoice}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="aging" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Accounts Receivable Aging</CardTitle>
                  <CardDescription>Outstanding invoices by age</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {agingReport.map((item, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between">
                          <span className="font-medium">{item.period}</span>
                          <span>₹{item.amount.toLocaleString()}</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              item.period === "0-30 Days" ? "bg-green-600" :
                              item.period === "31-60 Days" ? "bg-yellow-600" :
                              item.period === "61-90 Days" ? "bg-orange-600" : "bg-red-600"
                            }`}
                            style={{ width: `${item.percentage}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>{item.count} invoices</span>
                          <span>{item.percentage}% of total</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Cash Flow Analysis</CardTitle>
                  <CardDescription>Payment trends and forecasts</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Expected Collections (30 days)</span>
                        <span className="text-lg font-bold text-green-600">₹285,000</span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">From current receivables</p>
                    </div>
                    <div className="p-4 bg-red-50 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Overdue Amount</span>
                        <span className="text-lg font-bold text-red-600">₹57,000</span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">Requires immediate attention</p>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Collection Rate</span>
                        <span className="text-lg font-bold text-blue-600">78%</span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">On-time payments</p>
                    </div>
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