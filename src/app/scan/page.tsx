"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Upload, Camera, Scan, CheckCircle, XCircle, Clock, FileText } from "lucide-react"
import { ScannedInvoice, ScanStatus } from "@/types"
import Link from "next/link"

interface ScannedInvoiceData {
  fileName: string
  fileUrl: string
  extractedData?: {
    vendorName?: string
    vendorGstin?: string
    invoiceNumber?: string
    invoiceDate?: string
    dueDate?: string
    items?: Array<{
      description: string
      quantity: number
      rate: number
      amount: number
    }>
    totalAmount?: number
    cgstAmount?: number
    sgstAmount?: number
    igstAmount?: number
  }
  status: ScanStatus
  confidence?: number
  createdAt: Date
}

const mockScannedInvoices: ScannedInvoiceData[] = [
  {
    fileName: "invoice_001.pdf",
    fileUrl: "/files/invoice_001.pdf",
    extractedData: {
      vendorName: "ABC Supplies",
      vendorGstin: "27ABCDE1234F1Z5",
      invoiceNumber: "INV-2024-001",
      invoiceDate: "2024-01-15",
      dueDate: "2024-01-30",
      items: [
        { description: "Office Supplies", quantity: 10, rate: 500, amount: 5000 },
        { description: "Stationery", quantity: 5, rate: 200, amount: 1000 }
      ],
      totalAmount: 7020,
      cgstAmount: 450,
      sgstAmount: 450,
      igstAmount: 0
    },
    status: ScanStatus.COMPLETED,
    confidence: 0.95,
    createdAt: new Date("2024-01-20T10:30:00")
  },
  {
    fileName: "bill_002.jpg",
    fileUrl: "/files/bill_002.jpg",
    extractedData: {
      vendorName: "XYZ Electronics",
      vendorGstin: "29FGHIJ5678K2L6",
      invoiceNumber: "BILL-002",
      invoiceDate: "2024-01-18",
      items: [
        { description: "Laptop", quantity: 1, rate: 45000, amount: 45000 }
      ],
      totalAmount: 53100,
      cgstAmount: 4050,
      sgstAmount: 4050,
      igstAmount: 0
    },
    status: ScanStatus.COMPLETED,
    confidence: 0.88,
    createdAt: new Date("2024-01-21T14:15:00")
  },
  {
    fileName: "receipt_003.png",
    fileUrl: "/files/receipt_003.png",
    status: ScanStatus.PROCESSING,
    createdAt: new Date("2024-01-22T09:00:00")
  }
]

const getStatusColor = (status: ScanStatus) => {
  switch (status) {
    case ScanStatus.COMPLETED:
      return "bg-green-100 text-green-800"
    case ScanStatus.PROCESSING:
      return "bg-blue-100 text-blue-800"
    case ScanStatus.FAILED:
      return "bg-red-100 text-red-800"
    case ScanStatus.PENDING:
      return "bg-yellow-100 text-yellow-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getStatusIcon = (status: ScanStatus) => {
  switch (status) {
    case ScanStatus.COMPLETED:
      return <CheckCircle className="h-4 w-4" />
    case ScanStatus.PROCESSING:
      return <Clock className="h-4 w-4" />
    case ScanStatus.FAILED:
      return <XCircle className="h-4 w-4" />
    case ScanStatus.PENDING:
      return <Clock className="h-4 w-4" />
    default:
      return <Clock className="h-4 w-4" />
  }
}

export default function ScanInvoice() {
  const [scannedInvoices, setScannedInvoices] = useState<ScannedInvoiceData[]>(mockScannedInvoices)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isScanning, setIsScanning] = useState(false)
  const [scanProgress, setScanProgress] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setSelectedFile(file)
    }
  }

  const handleCameraCapture = () => {
    // In a real implementation, this would open the camera
    alert("Camera capture would be implemented here")
  }

  const handleScan = async () => {
    if (!selectedFile) return

    setIsScanning(true)
    setScanProgress(0)

    // Simulate scanning process
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsScanning(false)
          
          // Add new scanned invoice to the list
          const newScannedInvoice: ScannedInvoiceData = {
            fileName: selectedFile.name,
            fileUrl: URL.createObjectURL(selectedFile),
            status: ScanStatus.PROCESSING,
            createdAt: new Date()
          }
          
          setScannedInvoices(prev => [newScannedInvoice, ...prev])
          setSelectedFile(null)
          
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const handleCreateInvoice = (scannedInvoice: ScannedInvoiceData) => {
    if (scannedInvoice.extractedData) {
      // In a real implementation, this would navigate to the invoice creation page
      // with the extracted data pre-filled
      alert(`Creating invoice from ${scannedInvoice.fileName}`)
    }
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
              <h1 className="text-xl font-semibold text-gray-900">Invoice Scanner</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Scanner */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upload Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Scan className="h-5 w-5 mr-2" />
                  Scan Invoice
                </CardTitle>
                <CardDescription>
                  Upload an invoice image or PDF to extract data using OCR
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                  
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  
                  {selectedFile ? (
                    <div className="space-y-2">
                      <p className="text-sm font-medium">{selectedFile.name}</p>
                      <p className="text-xs text-gray-500">
                        {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                      <Button onClick={() => setSelectedFile(null)} variant="outline" size="sm">
                        Remove File
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <p className="text-sm text-gray-600">
                        Drag and drop your invoice here, or click to browse
                      </p>
                      <div className="flex justify-center space-x-4">
                        <Button
                          onClick={() => fileInputRef.current?.click()}
                          variant="outline"
                        >
                          <Upload className="h-4 w-4 mr-2" />
                          Upload File
                        </Button>
                        <Button
                          onClick={handleCameraCapture}
                          variant="outline"
                        >
                          <Camera className="h-4 w-4 mr-2" />
                          Use Camera
                        </Button>
                      </div>
                    </div>
                  )}
                </div>

                {selectedFile && (
                  <div className="space-y-4">
                    <Button
                      onClick={handleScan}
                      disabled={isScanning}
                      className="w-full"
                    >
                      {isScanning ? "Scanning..." : "Start Scanning"}
                    </Button>
                    
                    {isScanning && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Scanning Progress</span>
                          <span>{scanProgress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full transition-all duration-200"
                            style={{ width: `${scanProgress}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Scanned Invoices */}
            <Card>
              <CardHeader>
                <CardTitle>Scanned Invoices</CardTitle>
                <CardDescription>
                  Recent invoice scans and their extraction status
                </CardDescription>
              </CardHeader>
              <CardContent>
                {scannedInvoices.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No invoices scanned yet. Upload an invoice to get started.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {scannedInvoices.map((invoice) => (
                      <div key={invoice.fileName} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="font-medium">{invoice.fileName}</h4>
                            <p className="text-sm text-gray-500">
                              {invoice.createdAt.toLocaleDateString()} {invoice.createdAt.toLocaleTimeString()}
                            </p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge className={getStatusColor(invoice.status)}>
                              {getStatusIcon(invoice.status)}
                              <span className="ml-1">{String(invoice.status).replace('_', ' ')}</span>
                            </Badge>
                            {invoice.confidence && (
                              <Badge variant="outline">
                                {Math.round(invoice.confidence * 100)}% confidence
                              </Badge>
                            )}
                          </div>
                        </div>

                        {invoice.extractedData && (
                          <div className="mt-3 space-y-3">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="font-medium">Vendor:</span> {invoice.extractedData.vendorName}
                              </div>
                              <div>
                                <span className="font-medium">GSTIN:</span> {invoice.extractedData.vendorGstin}
                              </div>
                              <div>
                                <span className="font-medium">Invoice #:</span> {invoice.extractedData.invoiceNumber}
                              </div>
                              <div>
                                <span className="font-medium">Date:</span> {invoice.extractedData.invoiceDate}
                              </div>
                            </div>

                            {invoice.extractedData.items && invoice.extractedData.items.length > 0 && (
                              <div>
                                <h5 className="font-medium mb-2">Items:</h5>
                                <Table>
                                  <TableHeader>
                                    <TableRow>
                                      <TableHead>Description</TableHead>
                                      <TableHead>Qty</TableHead>
                                      <TableHead>Rate</TableHead>
                                      <TableHead>Amount</TableHead>
                                    </TableRow>
                                  </TableHeader>
                                  <TableBody>
                                    {invoice.extractedData.items.map((item, index) => (
                                      <TableRow key={index}>
                                        <TableCell className="text-sm">{item.description}</TableCell>
                                        <TableCell className="text-sm">{item.quantity}</TableCell>
                                        <TableCell className="text-sm">₹{item.rate}</TableCell>
                                        <TableCell className="text-sm">₹{item.amount}</TableCell>
                                      </TableRow>
                                    ))}
                                  </TableBody>
                                </Table>
                              </div>
                            )}

                            <div className="flex justify-between items-center pt-3 border-t">
                              <div className="text-sm">
                                <span className="font-medium">Total:</span> ₹{invoice.extractedData.totalAmount}
                              </div>
                              <Button
                                onClick={() => handleCreateInvoice(invoice)}
                                size="sm"
                              >
                                <FileText className="h-4 w-4 mr-2" />
                                Create Invoice
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Scanner Info */}
          <div className="space-y-6">
            {/* Scanner Features */}
            <Card>
              <CardHeader>
                <CardTitle>Scanner Features</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium">OCR Technology</h4>
                      <p className="text-sm text-gray-600">
                        Advanced OCR to extract text from invoices and receipts
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium">GST Field Detection</h4>
                      <p className="text-sm text-gray-600">
                        Automatically identifies GSTIN, tax amounts, and HSN codes
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium">Data Validation</h4>
                      <p className="text-sm text-gray-600">
                        Validates extracted data for accuracy and completeness
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium">Multiple Formats</h4>
                      <p className="text-sm text-gray-600">
                        Supports PDF, JPG, PNG, and other common formats
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Supported Formats */}
            <Card>
              <CardHeader>
                <CardTitle>Supported Formats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>PDF Files:</span>
                    <Badge variant="outline">✓</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>JPEG Images:</span>
                    <Badge variant="outline">✓</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>PNG Images:</span>
                    <Badge variant="outline">✓</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>HEIC Images:</span>
                    <Badge variant="outline">✓</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Max File Size:</span>
                    <span className="text-gray-600">10 MB</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card>
              <CardHeader>
                <CardTitle>Scanning Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div>
                    <h4 className="font-medium">Lighting</h4>
                    <p className="text-gray-600">Ensure good lighting for best results</p>
                  </div>
                  <div>
                    <h4 className="font-medium">Alignment</h4>
                    <p className="text-gray-600">Keep the document flat and aligned</p>
                  </div>
                  <div>
                    <h4 className="font-medium">Quality</h4>
                    <p className="text-gray-600">Use high-resolution images when possible</p>
                  </div>
                  <div>
                    <h4 className="font-medium">Clarity</h4>
                    <p className="text-gray-600">Avoid blurry or distorted images</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}