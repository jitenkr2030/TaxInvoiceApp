"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ArrowLeft, Plus, Trash2, Calculator, Save, Send } from "lucide-react"
import { Invoice, InvoiceItem, InvoiceStatus, InvoiceType } from "@/types"
import { PaymentFlow } from "@/components/payment-flow"
import Link from "next/link"

interface InvoiceFormData {
  customerId: string
  invoiceDate: string
  dueDate: string
  poNumber: string
  placeOfSupply: string
  reverseCharge: boolean
  notes: string
  terms: string
  items: InvoiceItem[]
}

const mockCustomers = [
  { id: "1", name: "ABC Enterprises", gstin: "27ABCDE1234F1Z5" },
  { id: "2", name: "XYZ Solutions", gstin: "29FGHIJ5678K2L6" },
  { id: "3", name: "PQR Industries", gstin: "07MNOPQ9012R3S7" }
]

const mockProducts = [
  { id: "1", name: "Laptop", hsnCode: "8471", price: 50000, cgstRate: 9, sgstRate: 9, igstRate: 0 },
  { id: "2", name: "Office Chair", hsnCode: "9401", price: 5000, cgstRate: 9, sgstRate: 9, igstRate: 0 },
  { id: "3", name: "Printer", hsnCode: "8443", price: 15000, cgstRate: 18, sgstRate: 18, igstRate: 0 }
]

const states = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands",
  "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh",
  "Lakshadweep", "Puducherry"
]

export default function CreateInvoice() {
  const [formData, setFormData] = useState<InvoiceFormData>({
    customerId: "",
    invoiceDate: new Date().toISOString().split('T')[0],
    dueDate: "",
    poNumber: "",
    placeOfSupply: "",
    reverseCharge: false,
    notes: "",
    terms: "",
    items: []
  })

  const [selectedCustomer, setSelectedCustomer] = useState<any>(null)
  const [isItemDialogOpen, setIsItemDialogOpen] = useState(false)
  const [currentItem, setCurrentItem] = useState<Partial<InvoiceItem>>({
    description: "",
    quantity: 1,
    unitPrice: 0,
    discount: 0,
    cgstRate: 9,
    sgstRate: 9,
    igstRate: 0,
    cessRate: 0
  })

  // Payment flow state
  const [isPaymentFlowOpen, setIsPaymentFlowOpen] = useState(false)
  const [currentUsage, setCurrentUsage] = useState({
    invoiceCount: 23,
    planLimit: 50,
    costPerInvoice: 10,
    totalCost: 0
  })

  const calculateItemAmount = (item: Partial<InvoiceItem>) => {
    const quantity = item.quantity || 0
    const unitPrice = item.unitPrice || 0
    const discount = item.discount || 0
    const amount = quantity * unitPrice - discount
    
    const cgstAmount = amount * (item.cgstRate || 0) / 100
    const sgstAmount = amount * (item.sgstRate || 0) / 100
    const igstAmount = amount * (item.igstRate || 0) / 100
    const cessAmount = amount * (item.cessRate || 0) / 100
    
    return {
      amount,
      cgstAmount,
      sgstAmount,
      igstAmount,
      cessAmount,
      totalAmount: amount + cgstAmount + sgstAmount + igstAmount + cessAmount
    }
  }

  const calculateInvoiceTotals = () => {
    const totals = formData.items.reduce((acc, item) => {
      const calc = calculateItemAmount(item)
      acc.subTotal += calc.amount
      acc.cgstAmount += calc.cgstAmount
      acc.sgstAmount += calc.sgstAmount
      acc.igstAmount += calc.igstAmount
      acc.cessAmount += calc.cessAmount
      acc.totalAmount += calc.totalAmount
      return acc
    }, {
      subTotal: 0,
      cgstAmount: 0,
      sgstAmount: 0,
      igstAmount: 0,
      cessAmount: 0,
      totalAmount: 0
    })

    return {
      ...totals,
      roundOff: Math.round(totals.totalAmount) - totals.totalAmount,
      finalAmount: Math.round(totals.totalAmount)
    }
  }

  const handleCustomerChange = (customerId: string) => {
    const customer = mockCustomers.find(c => c.id === customerId)
    setSelectedCustomer(customer)
    setFormData(prev => ({ ...prev, customerId }))
  }

  const handleAddItem = () => {
    if (currentItem.description && currentItem.quantity && currentItem.unitPrice) {
      const newItem: InvoiceItem = {
        id: Date.now().toString(),
        description: currentItem.description || "",
        quantity: currentItem.quantity || 0,
        unitPrice: currentItem.unitPrice || 0,
        discount: currentItem.discount || 0,
        cgstRate: currentItem.cgstRate || 0,
        sgstRate: currentItem.sgstRate || 0,
        igstRate: currentItem.igstRate || 0,
        cessRate: currentItem.cessRate || 0,
        amount: calculateItemAmount(currentItem).amount,
        invoiceId: "",
        createdAt: new Date(),
        updatedAt: new Date(),
        invoice: {} as Invoice,
        product: undefined
      }
      
      setFormData(prev => ({
        ...prev,
        items: [...prev.items, newItem]
      }))
      
      setCurrentItem({
        description: "",
        quantity: 1,
        unitPrice: 0,
        discount: 0,
        cgstRate: 9,
        sgstRate: 9,
        igstRate: 0,
        cessRate: 0
      })
      
      setIsItemDialogOpen(false)
    }
  }

  const handleRemoveItem = (itemId: string) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== itemId)
    }))
  }

  const handleSendInvoice = () => {
    if (formData.items.length === 0) {
      alert("Please add at least one item to the invoice")
      return
    }

    if (!selectedCustomer) {
      alert("Please select a customer")
      return
    }

    // Calculate payment cost
    const newInvoiceCount = currentUsage.invoiceCount + 1
    const extraInvoices = Math.max(0, newInvoiceCount - currentUsage.planLimit)
    const totalCost = extraInvoices * currentUsage.costPerInvoice

    // Update usage state
    setCurrentUsage(prev => ({
      ...prev,
      invoiceCount: newInvoiceCount,
      totalCost
    }))

    // Open payment flow if there are additional charges
    if (totalCost > 0) {
      setIsPaymentFlowOpen(true)
    } else {
      // No additional charges, proceed directly
      alert("Invoice sent successfully!")
    }
  }

  const handlePaymentConfirm = () => {
    setIsPaymentFlowOpen(false)
    alert("Invoice sent successfully! Payment processed.")
  }

  const handleProductSelect = (productId: string) => {
    const product = mockProducts.find(p => p.id === productId)
    if (product) {
      setCurrentItem(prev => ({
        ...prev,
        description: product.name,
        unitPrice: product.price,
        cgstRate: product.cgstRate,
        sgstRate: product.sgstRate,
        igstRate: product.igstRate
      }))
    }
  }

  const totals = calculateInvoiceTotals()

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
              <Button variant="outline">
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700" onClick={handleSendInvoice}>
                <Send className="h-4 w-4 mr-2" />
                Send Invoice
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Invoice Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Customer Information */}
            <Card>
              <CardHeader>
                <CardTitle>Customer Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="customer">Customer</Label>
                  <Select value={formData.customerId} onValueChange={handleCustomerChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a customer" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockCustomers.map(customer => (
                        <SelectItem key={customer.id} value={customer.id}>
                          {customer.name} - {customer.gstin}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedCustomer && (
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium">GSTIN:</span> {selectedCustomer.gstin}
                      </div>
                      <div>
                        <span className="font-medium">State:</span> Maharashtra
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Invoice Details */}
            <Card>
              <CardHeader>
                <CardTitle>Invoice Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="invoiceDate">Invoice Date</Label>
                    <Input
                      id="invoiceDate"
                      type="date"
                      value={formData.invoiceDate}
                      onChange={(e) => setFormData(prev => ({ ...prev, invoiceDate: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="dueDate">Due Date</Label>
                    <Input
                      id="dueDate"
                      type="date"
                      value={formData.dueDate}
                      onChange={(e) => setFormData(prev => ({ ...prev, dueDate: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="poNumber">PO Number (Optional)</Label>
                    <Input
                      id="poNumber"
                      value={formData.poNumber}
                      onChange={(e) => setFormData(prev => ({ ...prev, poNumber: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="placeOfSupply">Place of Supply</Label>
                    <Select value={formData.placeOfSupply} onValueChange={(value) => setFormData(prev => ({ ...prev, placeOfSupply: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select state" />
                      </SelectTrigger>
                      <SelectContent>
                        {states.map(state => (
                          <SelectItem key={state} value={state}>{state}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="reverseCharge"
                    checked={formData.reverseCharge}
                    onChange={(e) => setFormData(prev => ({ ...prev, reverseCharge: e.target.checked }))}
                  />
                  <Label htmlFor="reverseCharge">Reverse Charge Applicable</Label>
                </div>
              </CardContent>
            </Card>

            {/* Invoice Items */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Invoice Items</CardTitle>
                  <Dialog open={isItemDialogOpen} onOpenChange={setIsItemDialogOpen}>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Item
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add Invoice Item</DialogTitle>
                        <DialogDescription>
                          Enter the item details and tax information
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="product">Product (Optional)</Label>
                          <Select onValueChange={handleProductSelect}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a product" />
                            </SelectTrigger>
                            <SelectContent>
                              {mockProducts.map(product => (
                                <SelectItem key={product.id} value={product.id}>
                                  {product.name} - ₹{product.price}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label htmlFor="description">Description</Label>
                          <Textarea
                            id="description"
                            value={currentItem.description}
                            onChange={(e) => setCurrentItem(prev => ({ ...prev, description: e.target.value }))}
                            placeholder="Item description"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="quantity">Quantity</Label>
                            <Input
                              id="quantity"
                              type="number"
                              value={currentItem.quantity}
                              onChange={(e) => setCurrentItem(prev => ({ ...prev, quantity: parseFloat(e.target.value) || 0 }))}
                            />
                          </div>
                          <div>
                            <Label htmlFor="unitPrice">Unit Price (₹)</Label>
                            <Input
                              id="unitPrice"
                              type="number"
                              value={currentItem.unitPrice}
                              onChange={(e) => setCurrentItem(prev => ({ ...prev, unitPrice: parseFloat(e.target.value) || 0 }))}
                            />
                          </div>
                        </div>

                        <div>
                          <Label htmlFor="discount">Discount (₹)</Label>
                          <Input
                            id="discount"
                            type="number"
                            value={currentItem.discount}
                            onChange={(e) => setCurrentItem(prev => ({ ...prev, discount: parseFloat(e.target.value) || 0 }))}
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="cgstRate">CGST Rate (%)</Label>
                            <Input
                              id="cgstRate"
                              type="number"
                              value={currentItem.cgstRate}
                              onChange={(e) => setCurrentItem(prev => ({ ...prev, cgstRate: parseFloat(e.target.value) || 0 }))}
                            />
                          </div>
                          <div>
                            <Label htmlFor="sgstRate">SGST Rate (%)</Label>
                            <Input
                              id="sgstRate"
                              type="number"
                              value={currentItem.sgstRate}
                              onChange={(e) => setCurrentItem(prev => ({ ...prev, sgstRate: parseFloat(e.target.value) || 0 }))}
                            />
                          </div>
                        </div>

                        <div className="flex justify-end space-x-2">
                          <Button variant="outline" onClick={() => setIsItemDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button onClick={handleAddItem}>
                            Add Item
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                {formData.items.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No items added yet. Click "Add Item" to start.
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Description</TableHead>
                        <TableHead>Qty</TableHead>
                        <TableHead>Rate</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Tax</TableHead>
                        <TableHead>Total</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {formData.items.map((item) => {
                        const calc = calculateItemAmount(item)
                        return (
                          <TableRow key={item.id}>
                            <TableCell>{item.description}</TableCell>
                            <TableCell>{item.quantity}</TableCell>
                            <TableCell>₹{item.unitPrice}</TableCell>
                            <TableCell>₹{calc.amount.toFixed(2)}</TableCell>
                            <TableCell>
                              <div className="text-xs">
                                {item.cgstRate > 0 && <div>CGST: {item.cgstRate}%</div>}
                                {item.sgstRate > 0 && <div>SGST: {item.sgstRate}%</div>}
                                {item.igstRate > 0 && <div>IGST: {item.igstRate}%</div>}
                              </div>
                            </TableCell>
                            <TableCell>₹{calc.totalAmount.toFixed(2)}</TableCell>
                            <TableCell>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleRemoveItem(item.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>

            {/* Notes and Terms */}
            <Card>
              <CardHeader>
                <CardTitle>Additional Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                    placeholder="Additional notes for the customer"
                  />
                </div>
                <div>
                  <Label htmlFor="terms">Terms and Conditions</Label>
                  <Textarea
                    id="terms"
                    value={formData.terms}
                    onChange={(e) => setFormData(prev => ({ ...prev, terms: e.target.value }))}
                    placeholder="Payment terms and conditions"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Summary */}
          <div className="space-y-6">
            {/* Invoice Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calculator className="h-5 w-5 mr-2" />
                  Invoice Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Sub Total:</span>
                    <span>₹{totals.subTotal.toFixed(2)}</span>
                  </div>
                  {totals.cgstAmount > 0 && (
                    <div className="flex justify-between">
                      <span>CGST:</span>
                      <span>₹{totals.cgstAmount.toFixed(2)}</span>
                    </div>
                  )}
                  {totals.sgstAmount > 0 && (
                    <div className="flex justify-between">
                      <span>SGST:</span>
                      <span>₹{totals.sgstAmount.toFixed(2)}</span>
                    </div>
                  )}
                  {totals.igstAmount > 0 && (
                    <div className="flex justify-between">
                      <span>IGST:</span>
                      <span>₹{totals.igstAmount.toFixed(2)}</span>
                    </div>
                  )}
                  {totals.cessAmount > 0 && (
                    <div className="flex justify-between">
                      <span>Cess:</span>
                      <span>₹{totals.cessAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Total:</span>
                    <span>₹{totals.totalAmount.toFixed(2)}</span>
                  </div>
                  {totals.roundOff !== 0 && (
                    <div className="flex justify-between">
                      <span>Round Off:</span>
                      <span>₹{totals.roundOff.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="border-t pt-2">
                    <div className="flex justify-between font-bold text-lg">
                      <span>Final Amount:</span>
                      <span>₹{totals.finalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Save className="h-4 w-4 mr-2" />
                  Save as Draft
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Send className="h-4 w-4 mr-2" />
                  Send via Email
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calculator className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>

            {/* GST Info */}
            <Card>
              <CardHeader>
                <CardTitle>GST Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Invoice Type:</span>
                  <Badge>Tax Invoice</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Place of Supply:</span>
                  <span>{formData.placeOfSupply || "Not selected"}</span>
                </div>
                <div className="flex justify-between">
                  <span>Reverse Charge:</span>
                  <Badge variant={formData.reverseCharge ? "default" : "secondary"}>
                    {formData.reverseCharge ? "Yes" : "No"}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Payment Flow Modal */}
      <PaymentFlow
        isOpen={isPaymentFlowOpen}
        onClose={() => setIsPaymentFlowOpen(false)}
        onConfirm={handlePaymentConfirm}
        invoiceCount={currentUsage.invoiceCount}
        planLimit={currentUsage.planLimit}
        costPerInvoice={currentUsage.costPerInvoice}
        totalCost={currentUsage.totalCost}
      />
    </div>
  )
}