"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  FileText, 
  Upload, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  ArrowLeft,
  Download,
  Eye,
  CreditCard,
  Clock
} from "lucide-react"
import { GstReturnType, GstReturnStatus } from "@/types"

interface GstReturnData {
  id: string
  returnPeriod: string
  returnType: GstReturnType
  status: GstReturnStatus
  businessName: string
  gstin: string
  taxAmount: number
  dueDate: Date
  filingDate?: Date
  acknowledgementNumber?: string
  calculationData: {
    taxableValue: number
    cgstAmount: number
    sgstAmount: number
    igstAmount: number
    cessAmount: number
    totalTax: number
    inputTaxCredit: number
    taxPayable: number
    interest: number
    penalty: number
    lateFee: number
    totalPayable: number
  }
  validationErrors?: string[]
}

export default function FileGstReturnPage() {
  const params = useParams()
  const router = useRouter()
  const [gstReturn, setGstReturn] = useState<GstReturnData | null>(null)
  const [loading, setLoading] = useState(false)
  const [filing, setFiling] = useState(false)
  const [filed, setFiled] = useState(false)

  useEffect(() => {
    // Mock data - in real app, this would fetch from API
    const mockData: GstReturnData = {
      id: params.id as string,
      returnPeriod: "2024-02",
      returnType: GstReturnType.GSTR3B,
      status: GstReturnStatus.READY_TO_FILE,
      businessName: "ABC Enterprises",
      gstin: "27ABCDE1234F1Z5",
      taxAmount: 22000,
      dueDate: new Date("2024-03-20"),
      calculationData: {
        taxableValue: 200000,
        cgstAmount: 18000,
        sgstAmount: 18000,
        igstAmount: 0,
        cessAmount: 0,
        totalTax: 36000,
        inputTaxCredit: 14000,
        taxPayable: 22000,
        interest: 0,
        penalty: 0,
        lateFee: 0,
        totalPayable: 22000
      }
    }
    setGstReturn(mockData)
  }, [params.id])

  const handleFileReturn = async () => {
    if (!gstReturn) return

    setFiling(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      // Simulate success (90% success rate)
      if (Math.random() > 0.1) {
        setFiled(true)
        setGstReturn(prev => prev ? {
          ...prev,
          status: GstReturnStatus.FILED,
          filingDate: new Date(),
          acknowledgementNumber: `ARN${Date.now()}${Math.floor(Math.random() * 1000)}`
        } : null)
      } else {
        throw new Error('Filing failed: GST portal error')
      }
    } catch (error) {
      console.error('Error filing return:', error)
    } finally {
      setFiling(false)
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

  if (!gstReturn) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>Loading return data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => router.back()}
                className="mr-4"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <FileText className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">File GST Return</h1>
                <p className="text-sm text-gray-500">
                  {getReturnTypeLabel(gstReturn.returnType)} - {gstReturn.returnPeriod}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge className={
                gstReturn.status === GstReturnStatus.READY_TO_FILE 
                  ? "bg-blue-100 text-blue-800" 
                  : "bg-green-100 text-green-800"
              }>
                {gstReturn.status.replace('_', ' ')}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filed ? (
          <div className="text-center py-12">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="mt-4 text-lg font-medium text-gray-900">Return Filed Successfully!</h3>
            <div className="mt-6 space-y-4">
              <p className="text-sm text-gray-500">
                Your GST return has been filed successfully. Acknowledgement Number:
              </p>
              <div className="bg-gray-100 p-4 rounded-lg">
                <p className="font-mono text-lg font-semibold text-blue-600">
                  {gstReturn.acknowledgementNumber}
                </p>
              </div>
              <div className="flex justify-center space-x-4">
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download ARN
                </Button>
                <Button onClick={() => router.push('/gst-returns')}>
                  Back to Dashboard
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Return Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Return Summary</CardTitle>
                <CardDescription>
                  Review your return details before filing
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Business</label>
                    <p className="text-lg font-semibold">{gstReturn.businessName}</p>
                    <p className="text-sm text-gray-500">{gstReturn.gstin}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Return Period</label>
                    <p className="text-lg font-semibold">{gstReturn.returnPeriod}</p>
                    <p className="text-sm text-gray-500">
                      Due: {gstReturn.dueDate.toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Tax Payable</label>
                    <p className="text-lg font-semibold text-red-600">
                      ₹{gstReturn.calculationData.totalPayable.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-500">
                      Including interest and penalties
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tax Calculation Details */}
            <Card>
              <CardHeader>
                <CardTitle>Tax Calculation Details</CardTitle>
                <CardDescription>
                  Breakdown of your tax calculation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="summary" className="space-y-4">
                  <TabsList>
                    <TabsTrigger value="summary">Summary</TabsTrigger>
                    <TabsTrigger value="output-tax">Output Tax</TabsTrigger>
                    <TabsTrigger value="itc">Input Tax Credit</TabsTrigger>
                    <TabsTrigger value="payable">Tax Payable</TabsTrigger>
                  </TabsList>

                  <TabsContent value="summary" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex justify-between">
                          <span>Total Taxable Value:</span>
                          <span className="font-medium">₹{gstReturn.calculationData.taxableValue.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Total Output Tax:</span>
                          <span className="font-medium">₹{gstReturn.calculationData.totalTax.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Input Tax Credit:</span>
                          <span className="font-medium text-green-600">-₹{gstReturn.calculationData.inputTaxCredit.toLocaleString()}</span>
                        </div>
                        <div className="border-t pt-2">
                          <div className="flex justify-between font-semibold">
                            <span>Net Tax Payable:</span>
                            <span>₹{gstReturn.calculationData.taxPayable.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex justify-between">
                          <span>Interest:</span>
                          <span className="font-medium">₹{gstReturn.calculationData.interest.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Late Fee:</span>
                          <span className="font-medium">₹{gstReturn.calculationData.lateFee.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Penalty:</span>
                          <span className="font-medium">₹{gstReturn.calculationData.penalty.toLocaleString()}</span>
                        </div>
                        <div className="border-t pt-2">
                          <div className="flex justify-between font-semibold text-red-600">
                            <span>Total Amount Payable:</span>
                            <span>₹{gstReturn.calculationData.totalPayable.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="output-tax" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <h4 className="font-medium">CGST</h4>
                        <div className="bg-gray-50 p-4 rounded">
                          <div className="text-2xl font-bold">₹{gstReturn.calculationData.cgstAmount.toLocaleString()}</div>
                          <div className="text-sm text-gray-500">Central Goods and Services Tax</div>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <h4 className="font-medium">SGST</h4>
                        <div className="bg-gray-50 p-4 rounded">
                          <div className="text-2xl font-bold">₹{gstReturn.calculationData.sgstAmount.toLocaleString()}</div>
                          <div className="text-sm text-gray-500">State Goods and Services Tax</div>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <h4 className="font-medium">IGST</h4>
                        <div className="bg-gray-50 p-4 rounded">
                          <div className="text-2xl font-bold">₹{gstReturn.calculationData.igstAmount.toLocaleString()}</div>
                          <div className="text-sm text-gray-500">Integrated Goods and Services Tax</div>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <h4 className="font-medium">CESS</h4>
                        <div className="bg-gray-50 p-4 rounded">
                          <div className="text-2xl font-bold">₹{gstReturn.calculationData.cessAmount.toLocaleString()}</div>
                          <div className="text-sm text-gray-500">Additional Cess</div>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="itc" className="space-y-4">
                    <div className="bg-gray-50 p-6 rounded">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-600 mb-2">
                          ₹{gstReturn.calculationData.inputTaxCredit.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-500">
                          Total Input Tax Credit Available
                        </div>
                      </div>
                    </div>
                    <Alert>
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>
                        Input Tax Credit is claimed on purchases made for your business. 
                        Ensure you have valid tax invoices to support these claims.
                      </AlertDescription>
                    </Alert>
                  </TabsContent>

                  <TabsContent value="payable" className="space-y-4">
                    <div className="space-y-4">
                      <div className="bg-red-50 border border-red-200 p-4 rounded">
                        <h4 className="font-medium text-red-800 mb-2">Total Amount to be Paid</h4>
                        <div className="text-3xl font-bold text-red-600">
                          ₹{gstReturn.calculationData.totalPayable.toLocaleString()}
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-gray-50 p-4 rounded">
                          <div className="text-lg font-semibold">₹{gstReturn.calculationData.taxPayable.toLocaleString()}</div>
                          <div className="text-sm text-gray-500">Tax Amount</div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded">
                          <div className="text-lg font-semibold">₹{gstReturn.calculationData.interest.toLocaleString()}</div>
                          <div className="text-sm text-gray-500">Interest</div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded">
                          <div className="text-lg font-semibold">₹{gstReturn.calculationData.lateFee.toLocaleString()}</div>
                          <div className="text-sm text-gray-500">Late Fee</div>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle>Payment Method</CardTitle>
                <CardDescription>
                  Choose how you want to pay your GST liability
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="border rounded-lg p-4 cursor-pointer hover:border-blue-500 transition-colors">
                    <CreditCard className="h-8 w-8 text-blue-600 mb-2" />
                    <h4 className="font-medium">Online Payment</h4>
                    <p className="text-sm text-gray-500">Pay via net banking</p>
                  </div>
                  <div className="border rounded-lg p-4 cursor-pointer hover:border-blue-500 transition-colors">
                    <CreditCard className="h-8 w-8 text-green-600 mb-2" />
                    <h4 className="font-medium">UPI</h4>
                    <p className="text-sm text-gray-500">Pay using UPI apps</p>
                  </div>
                  <div className="border rounded-lg p-4 cursor-pointer hover:border-blue-500 transition-colors">
                    <CreditCard className="h-8 w-8 text-purple-600 mb-2" />
                    <h4 className="font-medium">NEFT/RTGS</h4>
                    <p className="text-sm text-gray-500">Bank transfer</p>
                  </div>
                  <div className="border rounded-lg p-4 cursor-pointer hover:border-blue-500 transition-colors">
                    <CreditCard className="h-8 w-8 text-orange-600 mb-2" />
                    <h4 className="font-medium">Cash/Cheque</h4>
                    <p className="text-sm text-gray-500">Traditional methods</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* File Return */}
            <Card>
              <CardHeader>
                <CardTitle>File Return</CardTitle>
                <CardDescription>
                  Review and submit your GST return
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      Please ensure all details are correct before filing. Once filed, 
                      returns cannot be modified and you'll need to file a revision return.
                    </AlertDescription>
                  </Alert>
                  
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-gray-500">
                        By filing this return, you confirm that all information is correct and complete.
                      </p>
                    </div>
                    <Button 
                      onClick={handleFileReturn}
                      disabled={filing}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      {filing ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Filing...
                        </>
                      ) : (
                        <>
                          <Upload className="h-4 w-4 mr-2" />
                          File Return
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}