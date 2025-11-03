"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CreditCard, AlertTriangle, CheckCircle, Clock } from "lucide-react"

interface PaymentFlowProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  invoiceCount: number
  planLimit: number
  costPerInvoice: number
  totalCost: number
}

export function PaymentFlow({
  isOpen,
  onClose,
  onConfirm,
  invoiceCount,
  planLimit,
  costPerInvoice,
  totalCost
}: PaymentFlowProps) {
  const [isProcessing, setIsProcessing] = useState(false)

  const handleConfirm = async () => {
    setIsProcessing(true)
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false)
      onConfirm()
    }, 2000)
  }

  const getUsageStatus = () => {
    if (invoiceCount <= planLimit) {
      return { status: "within_limit", message: "Within your plan limit", color: "bg-green-100 text-green-800" }
    } else {
      const extraInvoices = invoiceCount - planLimit
      return { 
        status: "exceed_limit", 
        message: `${extraInvoices} invoice${extraInvoices > 1 ? 's' : ''} beyond limit`, 
        color: "bg-yellow-100 text-yellow-800" 
      }
    }
  }

  const usageStatus = getUsageStatus()

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <CreditCard className="h-5 w-5 mr-2" />
            Confirm Invoice Generation
          </DialogTitle>
          <DialogDescription>
            Review and confirm the charges for generating your invoices
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Usage Status */}
          <div className="p-3 border rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Current Usage</span>
              <Badge className={usageStatus.color}>
                {usageStatus.status === "within_limit" ? <CheckCircle className="h-3 w-3 mr-1" /> : <Clock className="h-3 w-3 mr-1" />}
                {usageStatus.message}
              </Badge>
            </div>
            <div className="text-xs text-gray-600">
              Plan limit: {planLimit} invoices • Current: {invoiceCount} invoices
            </div>
          </div>

          {/* Cost Breakdown */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Cost Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {usageStatus.status === "exceed_limit" && (
                <div className="flex justify-between text-sm">
                  <span>Additional Invoices:</span>
                  <span>{invoiceCount - planLimit} × ₹{costPerInvoice}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span>Processing Fee:</span>
                <span>₹0</span>
              </div>
              <div className="border-t pt-2">
                <div className="flex justify-between font-medium">
                  <span>Total Amount:</span>
                  <span>₹{totalCost}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Method */}
          <div className="p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-sm">Payment Method</div>
                <div className="text-xs text-gray-600">•••• •••• •••• 4242</div>
              </div>
              <Badge variant="outline">Default</Badge>
            </div>
          </div>

          {/* Alert for high usage */}
          {usageStatus.status === "exceed_limit" && (
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                You're generating more invoices than your plan allows. Consider upgrading to avoid additional charges.
              </AlertDescription>
            </Alert>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-2">
            <Button variant="outline" onClick={onClose} disabled={isProcessing}>
              Cancel
            </Button>
            <Button onClick={handleConfirm} disabled={isProcessing} className="flex-1">
              {isProcessing ? "Processing..." : `Pay ₹${totalCost}`}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}