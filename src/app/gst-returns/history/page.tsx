"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { 
  FileText, 
  Download, 
  Eye, 
  Search,
  Filter,
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  TrendingUp,
  BarChart3
} from "lucide-react"
import { GstReturnType, GstReturnStatus, GstFilingStatus } from "@/types"

interface FilingHistoryItem {
  id: string
  returnPeriod: string
  returnType: GstReturnType
  status: GstReturnStatus
  filingDate?: Date
  acknowledgementNumber?: string
  taxAmount: number
  businessName: string
  gstin: string
  filingLogs: FilingLog[]
}

interface FilingLog {
  id: string
  action: string
  status: GstFilingStatus
  timestamp: Date
  error?: string
  request?: any
  response?: any
}

interface PaymentRecord {
  id: string
  challanNumber: string
  amount: number
  status: string
  paymentDate: Date
  cpin?: string
  bankName?: string
}

// Mock data for demonstration
const mockHistory: FilingHistoryItem[] = [
  {
    id: "1",
    returnPeriod: "2024-01",
    returnType: GstReturnType.GSTR1,
    status: GstReturnStatus.FILED,
    filingDate: new Date("2024-02-15T10:30:00"),
    acknowledgementNumber: "ARN123456789",
    taxAmount: 18500,
    businessName: "ABC Enterprises",
    gstin: "27ABCDE1234F1Z5",
    filingLogs: [
      {
        id: "log1",
        action: "PREPARE_RETURN",
        status: GstFilingStatus.COMPLETED,
        timestamp: new Date("2024-02-15T09:00:00")
      },
      {
        id: "log2",
        action: "VALIDATE_RETURN",
        status: GstFilingStatus.COMPLETED,
        timestamp: new Date("2024-02-15T09:15:00")
      },
      {
        id: "log3",
        action: "FILE_RETURN",
        status: GstFilingStatus.COMPLETED,
        timestamp: new Date("2024-02-15T10:30:00"),
        response: {
          acknowledgementNumber: "ARN123456789",
          success: true
        }
      }
    ]
  },
  {
    id: "2",
    returnPeriod: "2024-01",
    returnType: GstReturnType.GSTR3B,
    status: GstReturnStatus.FILED,
    filingDate: new Date("2024-02-15T11:00:00"),
    acknowledgementNumber: "ARN987654321",
    taxAmount: 18500,
    businessName: "ABC Enterprises",
    gstin: "27ABCDE1234F1Z5",
    filingLogs: [
      {
        id: "log4",
        action: "PREPARE_RETURN",
        status: GstFilingStatus.COMPLETED,
        timestamp: new Date("2024-02-15T10:00:00")
      },
      {
        id: "log5",
        action: "FILE_RETURN",
        status: GstFilingStatus.COMPLETED,
        timestamp: new Date("2024-02-15T11:00:00"),
        response: {
          acknowledgementNumber: "ARN987654321",
          success: true
        }
      }
    ]
  },
  {
    id: "3",
    returnPeriod: "2024-02",
    returnType: GstReturnType.GSTR1,
    status: GstReturnStatus.READY_TO_FILE,
    taxAmount: 22000,
    businessName: "ABC Enterprises",
    gstin: "27ABCDE1234F1Z5",
    filingLogs: [
      {
        id: "log6",
        action: "PREPARE_RETURN",
        status: GstFilingStatus.COMPLETED,
        timestamp: new Date("2024-03-01T14:00:00")
      }
    ]
  }
]

const mockPayments: PaymentRecord[] = [
  {
    id: "pay1",
    challanNumber: "CHAL202401001",
    amount: 18500,
    status: "PAID",
    paymentDate: new Date("2024-02-15T10:00:00"),
    cpin: "CPIN123456789",
    bankName: "State Bank of India"
  },
  {
    id: "pay2",
    challanNumber: "CHAL202401002",
    amount: 18500,
    status: "PAID",
    paymentDate: new Date("2024-02-15T11:00:00"),
    cpin: "CPIN987654321",
    bankName: "State Bank of India"
  }
]

const getStatusColor = (status: GstReturnStatus) => {
  switch (status) {
    case GstReturnStatus.FILED:
    case GstReturnStatus.PROCESSED:
      return "bg-green-100 text-green-800"
    case GstReturnStatus.READY_TO_FILE:
      return "bg-blue-100 text-blue-800"
    case GstReturnStatus.DRAFT:
      return "bg-gray-100 text-gray-800"
    case GstReturnStatus.REJECTED:
    case GstReturnStatus.ERROR:
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getFilingStatusColor = (status: GstFilingStatus) => {
  switch (status) {
    case GstFilingStatus.COMPLETED:
      return "bg-green-100 text-green-800"
    case GstFilingStatus.IN_PROGRESS:
      return "bg-blue-100 text-blue-800"
    case GstFilingStatus.FAILED:
      return "bg-red-100 text-red-800"
    case GstFilingStatus.PENDING:
      return "bg-yellow-100 text-yellow-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getFilingStatusIcon = (status: GstFilingStatus) => {
  switch (status) {
    case GstFilingStatus.COMPLETED:
      return <CheckCircle className="h-4 w-4 text-green-600" />
    case GstFilingStatus.IN_PROGRESS:
      return <Clock className="h-4 w-4 text-blue-600" />
    case GstFilingStatus.FAILED:
      return <XCircle className="h-4 w-4 text-red-600" />
    case GstFilingStatus.PENDING:
      return <AlertTriangle className="h-4 w-4 text-yellow-600" />
    default:
      return <Clock className="h-4 w-4 text-gray-600" />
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

export default function GstReturnsHistoryPage() {
  const [history, setHistory] = useState<FilingHistoryItem[]>(mockHistory)
  const [payments, setPayments] = useState<PaymentRecord[]>(mockPayments)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedReturn, setSelectedReturn] = useState<FilingHistoryItem | null>(null)

  // Filter history based on search term
  const filteredHistory = history.filter(item =>
    item.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.gstin.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.returnPeriod.includes(searchTerm) ||
    getReturnTypeLabel(item.returnType).toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Calculate statistics
  const totalReturns = history.length
  const filedReturns = history.filter(item => item.status === GstReturnStatus.FILED).length
  const totalTaxPaid = history
    .filter(item => item.status === GstReturnStatus.FILED)
    .reduce((sum, item) => sum + item.taxAmount, 0)
  const avgProcessingTime = history
    .filter(item => item.filingLogs.length > 0)
    .reduce((sum, item) => {
      const logs = item.filingLogs
      if (logs.length >= 2) {
        const start = logs[0].timestamp
        const end = logs[logs.length - 1].timestamp
        return sum + (end.getTime() - start.getTime())
      }
      return sum
    }, 0) / history.filter(item => item.filingLogs.length > 0).length / (1000 * 60) // Convert to minutes

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <FileText className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">GST Returns History</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export History
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <FileText className="h-4 w-4 mr-2" />
                File New Return
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Returns</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalReturns}</div>
              <p className="text-xs text-muted-foreground">
                {filedReturns} successfully filed
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Tax Paid</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{totalTaxPaid.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Across all returns
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Processing Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{avgProcessingTime.toFixed(1)} min</div>
              <p className="text-xs text-muted-foreground">
                From preparation to filing
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{((filedReturns / totalReturns) * 100).toFixed(1)}%</div>
              <p className="text-xs text-muted-foreground">
                Filing success rate
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex items-center space-x-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by business name, GSTIN, or return type..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="returns" className="space-y-4">
          <TabsList>
            <TabsTrigger value="returns">Returns</TabsTrigger>
            <TabsTrigger value="logs">Filing Logs</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="returns" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Filing History</CardTitle>
                <CardDescription>
                  Complete history of your GST return filings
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
                      <TableHead>Filing Date</TableHead>
                      <TableHead>ARN</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredHistory.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium">
                          {getReturnTypeLabel(item.returnType)}
                        </TableCell>
                        <TableCell>{item.returnPeriod}</TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{item.businessName}</div>
                            <div className="text-sm text-gray-500">{item.gstin}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(item.status)}>
                            {String(item.status).replace('_', ' ')}
                          </Badge>
                        </TableCell>
                        <TableCell>₹{item.taxAmount.toLocaleString()}</TableCell>
                        <TableCell>
                          {item.filingDate 
                            ? item.filingDate.toLocaleDateString() 
                            : '-'
                          }
                        </TableCell>
                        <TableCell>
                          {item.acknowledgementNumber || '-'}
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => setSelectedReturn(item)}
                            >
                              <Eye className="h-3 w-3" />
                            </Button>
                            {item.acknowledgementNumber && (
                              <Button variant="outline" size="sm">
                                <Download className="h-3 w-3 mr-1" />
                                ARN
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="logs" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Filing Logs</CardTitle>
                <CardDescription>
                  Detailed logs of all filing activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {history.flatMap(item => 
                    item.filingLogs.map(log => (
                      <div key={log.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            {getFilingStatusIcon(log.status)}
                            <span className="font-medium">{log.action.replace('_', ' ')}</span>
                            <Badge className={getFilingStatusColor(log.status)}>
                              {String(log.status).replace('_', ' ')}
                            </Badge>
                          </div>
                          <span className="text-sm text-gray-500">
                            {log.timestamp.toLocaleString()}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600">
                          Return: {getReturnTypeLabel(item.returnType)} - {item.returnPeriod}
                        </div>
                        {log.error && (
                          <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-sm text-red-700">
                            {log.error}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payments" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Payment History</CardTitle>
                <CardDescription>
                  Track all your GST tax payments
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Challan No.</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Payment Date</TableHead>
                      <TableHead>CPIN</TableHead>
                      <TableHead>Bank</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {payments.map((payment) => (
                      <TableRow key={payment.id}>
                        <TableCell className="font-medium">{payment.challanNumber}</TableCell>
                        <TableCell>₹{payment.amount.toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge className={
                            payment.status === 'PAID' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-yellow-100 text-yellow-800'
                          }>
                            {payment.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{payment.paymentDate.toLocaleDateString()}</TableCell>
                        <TableCell>{payment.cpin || '-'}</TableCell>
                        <TableCell>{payment.bankName || '-'}</TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                              <Download className="h-3 w-3 mr-1" />
                              Challan
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Eye className="h-3 w-3" />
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

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Filing Trends</CardTitle>
                  <CardDescription>
                    Monthly filing patterns
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">Filing trends chart would be displayed here</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Tax Payment Trends</CardTitle>
                  <CardDescription>
                    Monthly tax payment patterns
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">Tax payment trends chart would be displayed here</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Return Detail Modal */}
        {selectedReturn && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-bold">
                    {getReturnTypeLabel(selectedReturn.returnType)} - {selectedReturn.returnPeriod}
                  </h2>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setSelectedReturn(null)}
                  >
                    ×
                  </Button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium mb-2">Business Details</h3>
                    <div className="bg-gray-50 p-3 rounded">
                      <p><strong>Name:</strong> {selectedReturn.businessName}</p>
                      <p><strong>GSTIN:</strong> {selectedReturn.gstin}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium mb-2">Return Status</h3>
                    <div className="bg-gray-50 p-3 rounded">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge className={getStatusColor(selectedReturn.status)}>
                          {String(selectedReturn.status).replace('_', ' ')}
                        </Badge>
                      </div>
                      {selectedReturn.filingDate && (
                        <p><strong>Filing Date:</strong> {selectedReturn.filingDate.toLocaleString()}</p>
                      )}
                      {selectedReturn.acknowledgementNumber && (
                        <p><strong>ARN:</strong> {selectedReturn.acknowledgementNumber}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium mb-2">Tax Details</h3>
                    <div className="bg-gray-50 p-3 rounded">
                      <p><strong>Tax Amount:</strong> ₹{selectedReturn.taxAmount.toLocaleString()}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium mb-2">Filing Timeline</h3>
                    <div className="space-y-2">
                      {selectedReturn.filingLogs.map((log, index) => (
                        <div key={log.id} className="flex items-center space-x-3 p-2 border rounded">
                          {getFilingStatusIcon(log.status)}
                          <div className="flex-1">
                            <p className="font-medium">{log.action.replace('_', ' ')}</p>
                            <p className="text-sm text-gray-500">{log.timestamp.toLocaleString()}</p>
                          </div>
                          <Badge className={getFilingStatusColor(log.status)}>
                            {String(log.status).replace('_', ' ')}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}