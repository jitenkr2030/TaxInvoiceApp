"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  FileText, 
  Upload, 
  Download, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  TrendingUp,
  DollarSign,
  Calendar,
  Users
} from "lucide-react"
import { GstReturnType, GstReturnStatus } from "@/types"

// Mock data for demonstration
const mockGstReturns = [
  {
    id: "1",
    returnPeriod: "2024-01",
    returnType: GstReturnType.GSTR1,
    status: "FILED",
    filingDate: new Date("2024-02-15"),
    acknowledgementNumber: "ARN123456789",
    taxAmount: 18500,
    dueDate: new Date("2024-02-20"),
    businessName: "ABC Enterprises",
    gstin: "27ABCDE1234F1Z5"
  },
  {
    id: "2",
    returnPeriod: "2024-01",
    returnType: GstReturnType.GSTR3B,
    status: "FILED",
    filingDate: new Date("2024-02-15"),
    acknowledgementNumber: "ARN987654321",
    taxAmount: 18500,
    dueDate: new Date("2024-02-20"),
    businessName: "ABC Enterprises",
    gstin: "27ABCDE1234F1Z5"
  },
  {
    id: "3",
    returnPeriod: "2024-02",
    returnType: GstReturnType.GSTR1,
    status: "READY_TO_FILE",
    filingDate: null,
    acknowledgementNumber: null,
    taxAmount: 22000,
    dueDate: new Date("2024-03-20"),
    businessName: "ABC Enterprises",
    gstin: "27ABCDE1234F1Z5"
  },
  {
    id: "4",
    returnPeriod: "2024-02",
    returnType: GstReturnType.GSTR3B,
    status: "DRAFT",
    filingDate: null,
    acknowledgementNumber: null,
    taxAmount: 22000,
    dueDate: new Date("2024-03-20"),
    businessName: "ABC Enterprises",
    gstin: "27ABCDE1234F1Z5"
  }
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "FILED":
      return "bg-green-100 text-green-800"
    case "READY_TO_FILE":
      return "bg-blue-100 text-blue-800"
    case "DRAFT":
      return "bg-gray-100 text-gray-800"
    case "PROCESSED":
      return "bg-purple-100 text-purple-800"
    case "REJECTED":
      return "bg-red-100 text-red-800"
    case "ERROR":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getReturnTypeLabel = (returnType: GstReturnType) => {
  switch (returnType) {
    case GstReturnType.GSTR1:
      return "GSTR-1"
    case GstReturnType.GSTR3B:
      return "GSTR-3B"
    case GstReturnType.GSTR9:
      return "GSTR-9"
    case GstReturnType.GSTR9C:
      return "GSTR-9C"
    default:
      return returnType
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "FILED":
    case "PROCESSED":
      return <CheckCircle className="h-4 w-4 text-green-600" />
    case "READY_TO_FILE":
      return <Upload className="h-4 w-4 text-blue-600" />
    case "DRAFT":
      return <FileText className="h-4 w-4 text-gray-600" />
    case "REJECTED":
    case "ERROR":
      return <XCircle className="h-4 w-4 text-red-600" />
    default:
      return <AlertTriangle className="h-4 w-4 text-yellow-600" />
  }
}

export default function GstReturnsDashboard() {
  const [gstReturns, setGstReturns] = useState(mockGstReturns)
  const [loading, setLoading] = useState(false)

  // Calculate metrics
  const totalReturns = gstReturns.length
  const filedReturns = gstReturns.filter(ret => ret.status === "FILED").length
  const pendingReturns = gstReturns.filter(ret => 
    ret.status === "DRAFT" || ret.status === "READY_TO_FILE"
  ).length
  const totalTaxPaid = gstReturns
    .filter(ret => ret.status === "FILED")
    .reduce((sum, ret) => sum + ret.taxAmount, 0)

  // Get overdue returns
  const overdueReturns = gstReturns.filter(ret => {
    if (ret.status === "FILED") return false
    return new Date() > ret.dueDate
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <FileText className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">GST Returns Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Download Reports
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Upload className="h-4 w-4 mr-2" />
                File New Return
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Alert for overdue returns */}
        {overdueReturns.length > 0 && (
          <Alert className="mb-6 border-red-200 bg-red-50">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              You have {overdueReturns.length} overdue GST return(s). Please file them immediately to avoid penalties.
            </AlertDescription>
          </Alert>
        )}

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Returns</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalReturns}</div>
              <p className="text-xs text-muted-foreground">
                {filedReturns} filed, {pendingReturns} pending
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tax Paid</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{totalTaxPaid.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Total tax paid this year
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Returns</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{pendingReturns}</div>
              <p className="text-xs text-muted-foreground">
                {overdueReturns.length} overdue
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Compliance Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{((filedReturns / totalReturns) * 100).toFixed(1)}%</div>
              <p className="text-xs text-muted-foreground">
                On-time filing rate
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="gstr1">GSTR-1</TabsTrigger>
            <TabsTrigger value="gstr3b">GSTR-3B</TabsTrigger>
            <TabsTrigger value="gstr9">GSTR-9</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>All GST Returns</CardTitle>
                <CardDescription>
                  Overview of all your GST returns and their current status
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Return Type</TableHead>
                      <TableHead>Period</TableHead>
                      <TableHead>Business</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Tax Amount</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Filing Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {gstReturns.map((gstReturn) => (
                      <TableRow key={gstReturn.id}>
                        <TableCell className="font-medium">
                          {getReturnTypeLabel(gstReturn.returnType)}
                        </TableCell>
                        <TableCell>{gstReturn.returnPeriod}</TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{gstReturn.businessName}</div>
                            <div className="text-sm text-gray-500">{gstReturn.gstin}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(gstReturn.status)}
                            <Badge className={getStatusColor(gstReturn.status)}>
                              {gstReturn.status?.replace('_', ' ') || gstReturn.status}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell>₹{gstReturn.taxAmount.toLocaleString()}</TableCell>
                        <TableCell>{gstReturn.dueDate.toLocaleDateString()}</TableCell>
                        <TableCell>
                          {gstReturn.filingDate 
                            ? gstReturn.filingDate.toLocaleDateString() 
                            : '-'
                          }
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            {gstReturn.status === "READY_TO_FILE" && (
                              <Button variant="outline" size="sm">
                                File Return
                              </Button>
                            )}
                            {gstReturn.status === "FILED" && (
                              <Button variant="outline" size="sm">
                                <Download className="h-3 w-3 mr-1" />
                                ARN
                              </Button>
                            )}
                            <Button variant="ghost" size="sm">
                              View
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="gstr1" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>GSTR-1 Returns</CardTitle>
                <CardDescription>
                  Outward supplies details for each month
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Period</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Total Invoices</TableHead>
                      <TableHead>Taxable Value</TableHead>
                      <TableHead>Tax Amount</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {gstReturns
                      .filter(ret => ret.returnType === GstReturnType.GSTR1)
                      .map((gstReturn) => (
                        <TableRow key={gstReturn.id}>
                          <TableCell className="font-medium">{gstReturn.returnPeriod}</TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              {getStatusIcon(gstReturn.status)}
                              <Badge className={getStatusColor(gstReturn.status)}>
                                {gstReturn.status?.replace('_', ' ') || gstReturn.status}
                              </Badge>
                            </div>
                          </TableCell>
                          <TableCell>45</TableCell>
                          <TableCell>₹{(gstReturn.taxAmount * 5).toLocaleString()}</TableCell>
                          <TableCell>₹{gstReturn.taxAmount.toLocaleString()}</TableCell>
                          <TableCell>{gstReturn.dueDate.toLocaleDateString()}</TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              {gstReturn.status === "READY_TO_FILE" && (
                                <Button variant="outline" size="sm">
                                  File GSTR-1
                                </Button>
                              )}
                              <Button variant="ghost" size="sm">
                                View Details
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="gstr3b" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>GSTR-3B Returns</CardTitle>
                <CardDescription>
                  Summary return of inward and outward supplies
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Period</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Output Tax</TableHead>
                      <TableHead>ITC</TableHead>
                      <TableHead>Tax Payable</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {gstReturns
                      .filter(ret => ret.returnType === GstReturnType.GSTR3B)
                      .map((gstReturn) => (
                        <TableRow key={gstReturn.id}>
                          <TableCell className="font-medium">{gstReturn.returnPeriod}</TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              {getStatusIcon(gstReturn.status)}
                              <Badge className={getStatusColor(gstReturn.status)}>
                                {gstReturn.status?.replace('_', ' ') || gstReturn.status}
                              </Badge>
                            </div>
                          </TableCell>
                          <TableCell>₹{(gstReturn.taxAmount * 1.2).toLocaleString()}</TableCell>
                          <TableCell>₹{(gstReturn.taxAmount * 0.3).toLocaleString()}</TableCell>
                          <TableCell>₹{gstReturn.taxAmount.toLocaleString()}</TableCell>
                          <TableCell>{gstReturn.dueDate.toLocaleDateString()}</TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              {gstReturn.status === "READY_TO_FILE" && (
                                <Button variant="outline" size="sm">
                                  File GSTR-3B
                                </Button>
                              )}
                              <Button variant="ghost" size="sm">
                                View Details
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="gstr9" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>GSTR-9 Annual Return</CardTitle>
                <CardDescription>
                  Annual consolidated return for the financial year
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No GSTR-9 Filed Yet</h3>
                  <p className="text-gray-500 mb-4">
                    GSTR-9 is an annual return that needs to be filed by December 31st.
                  </p>
                  <Button variant="outline">
                    Prepare GSTR-9
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payments" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Tax Payments</CardTitle>
                <CardDescription>
                  Track all your GST tax payments and challans
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Challan No.</TableHead>
                      <TableHead>Return Type</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Payment Date</TableHead>
                      <TableHead>CPIN</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">CHAL202401001</TableCell>
                      <TableCell>GSTR-3B</TableCell>
                      <TableCell>₹18,500</TableCell>
                      <TableCell>
                        <Badge className="bg-green-100 text-green-800">Paid</Badge>
                      </TableCell>
                      <TableCell>Feb 15, 2024</TableCell>
                      <TableCell>CPIN123456789</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Download className="h-3 w-3 mr-1" />
                            Challan
                          </Button>
                          <Button variant="ghost" size="sm">
                            View
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">CHAL202402001</TableCell>
                      <TableCell>GSTR-3B</TableCell>
                      <TableCell>₹22,000</TableCell>
                      <TableCell>
                        <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
                      </TableCell>
                      <TableCell>-</TableCell>
                      <TableCell>-</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            Pay Now
                          </Button>
                          <Button variant="ghost" size="sm">
                            View
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}