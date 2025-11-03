"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { 
  Download, 
  Eye, 
  Receipt, 
  CreditCard, 
  FileText, 
  Calendar,
  CheckCircle,
  Clock,
  XCircle,
  Search,
  Filter
} from "lucide-react"
import { Payment, Transaction } from "@/types"

interface ReceiptHistoryProps {
  payments: Payment[]
  transactions: Transaction[]
  onDownloadReceipt?: (paymentId: string) => void
  onViewDetails?: (paymentId: string) => void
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
    description: "Professional Plan - Monthly Subscription",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date(),
    user: {} as any,
    subscription: {} as any,
    invoice: undefined
  },
  {
    id: "2",
    userId: "1",
    subscriptionId: "1",
    amount: 299,
    currency: "INR",
    status: "COMPLETED",
    stripePaymentIntentId: "pi_123457",
    description: "Professional Plan - Monthly Subscription",
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date(),
    user: {} as any,
    subscription: {} as any,
    invoice: undefined
  },
  {
    id: "3",
    userId: "1",
    invoiceId: "inv_001",
    amount: 10,
    currency: "INR",
    status: "COMPLETED",
    stripePaymentIntentId: "pi_123458",
    description: "Additional Invoice Generation Fee",
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date(),
    user: {} as any,
    subscription: undefined,
    invoice: {} as any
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
    description: "Invoice generation fee - INV-001",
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
    description: "Invoice generation fee - INV-002",
    createdAt: new Date("2024-01-16"),
    user: {} as any,
    invoice: {} as any
  },
  {
    id: "3",
    userId: "1",
    invoiceId: "inv_003",
    type: "SCAN_INVOICE",
    amount: 5,
    currency: "INR",
    status: "COMPLETED",
    description: "Invoice scanning fee - SCAN-001",
    createdAt: new Date("2024-01-17"),
    user: {} as any,
    invoice: {} as any
  }
]

export function ReceiptHistory({ 
  payments = mockPayments, 
  transactions = mockTransactions,
  onDownloadReceipt,
  onViewDetails 
}: ReceiptHistoryProps) {
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState("payments")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return "bg-green-100 text-green-800"
      case "PENDING":
        return "bg-yellow-100 text-yellow-800"
      case "FAILED":
        return "bg-red-100 text-red-800"
      case "CANCELLED":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return <CheckCircle className="h-4 w-4" />
      case "PENDING":
        return <Clock className="h-4 w-4" />
      case "FAILED":
        return <XCircle className="h-4 w-4" />
      case "CANCELLED":
        return <XCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const filteredPayments = payments.filter(payment =>
    payment.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const filteredTransactions = transactions.filter(transaction =>
    transaction.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    transaction.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const formatCurrency = (amount: number, currency = "INR") => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      minimumFractionDigits: 2
    }).format(amount)
  }

  const ReceiptDetails = ({ payment }: { payment: Payment }) => (
    <div className="space-y-4">
      <div className="border-b pb-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-semibold">Payment Receipt</h3>
            <p className="text-sm text-gray-600">Receipt #{payment.id}</p>
          </div>
          <Badge className={getStatusColor(payment.status)}>
            {getStatusIcon(payment.status)}
            <span className="ml-1">{payment.status}</span>
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label className="text-sm font-medium text-gray-600">Date</Label>
          <p className="text-sm">{payment.createdAt.toLocaleDateString()}</p>
        </div>
        <div>
          <Label className="text-sm font-medium text-gray-600">Amount</Label>
          <p className="text-sm font-medium">{formatCurrency(payment.amount, payment.currency)}</p>
        </div>
        <div>
          <Label className="text-sm font-medium text-gray-600">Payment Method</Label>
          <p className="text-sm">Credit Card •••• 4242</p>
        </div>
        <div>
          <Label className="text-sm font-medium text-gray-600">Transaction ID</Label>
          <p className="text-sm font-mono">{payment.stripePaymentIntentId}</p>
        </div>
      </div>

      <div>
        <Label className="text-sm font-medium text-gray-600">Description</Label>
        <p className="text-sm">{payment.description}</p>
      </div>

      <div className="flex space-x-2 pt-4">
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => onDownloadReceipt?.(payment.id)}
        >
          <Download className="h-4 w-4 mr-2" />
          Download
        </Button>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => window.print()}
        >
          <FileText className="h-4 w-4 mr-2" />
          Print
        </Button>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Receipt & Transaction History</h2>
          <p className="text-gray-600">Track all your payments and transactions</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search receipts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Paid</p>
                <p className="text-2xl font-bold">
                  {formatCurrency(payments.reduce((sum, p) => sum + p.amount, 0))}
                </p>
              </div>
              <CreditCard className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">This Month</p>
                <p className="text-2xl font-bold">
                  {formatCurrency(payments
                    .filter(p => new Date(p.createdAt).getMonth() === new Date().getMonth())
                    .reduce((sum, p) => sum + p.amount, 0)
                  )}
                </p>
              </div>
              <Calendar className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Transactions</p>
                <p className="text-2xl font-bold">{transactions.length}</p>
              </div>
              <Receipt className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
        </TabsList>

        <TabsContent value="payments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Payment History</CardTitle>
              <CardDescription>Your subscription and additional charges</CardDescription>
            </CardHeader>
            <CardContent>
              {filteredPayments.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  No payments found
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPayments.map((payment) => (
                      <TableRow key={payment.id}>
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="font-medium">{payment.createdAt.toLocaleDateString()}</span>
                            <span className="text-xs text-gray-500">{payment.createdAt.toLocaleTimeString()}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{payment.description}</div>
                            <div className="text-xs text-gray-500">{payment.stripePaymentIntentId}</div>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">
                          {formatCurrency(payment.amount, payment.currency)}
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(payment.status)}>
                            {getStatusIcon(payment.status)}
                            <span className="ml-1">{payment.status}</span>
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button 
                                  variant="ghost" 
                                  size="sm"
                                  onClick={() => setSelectedPayment(payment)}
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>Payment Receipt</DialogTitle>
                                </DialogHeader>
                                {selectedPayment && <ReceiptDetails payment={selectedPayment} />}
                              </DialogContent>
                            </Dialog>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => onDownloadReceipt?.(payment.id)}
                            >
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
              <CardDescription>Detailed transaction records</CardDescription>
            </CardHeader>
            <CardContent>
              {filteredTransactions.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  No transactions found
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTransactions.map((transaction) => (
                      <TableRow key={transaction.id}>
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="font-medium">{transaction.createdAt.toLocaleDateString()}</span>
                            <span className="text-xs text-gray-500">{transaction.createdAt.toLocaleTimeString()}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            {transaction.type.replace('_', ' ')}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">{transaction.description}</div>
                          <div className="text-xs text-gray-500">{transaction.invoiceId}</div>
                        </TableCell>
                        <TableCell className="font-medium">
                          {formatCurrency(transaction.amount, transaction.currency)}
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(transaction.status)}>
                            {getStatusIcon(transaction.status)}
                            <span className="ml-1">{transaction.status}</span>
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}