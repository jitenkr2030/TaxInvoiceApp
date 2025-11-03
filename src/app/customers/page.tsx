"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Plus, Edit, Trash2, Users, Search, Mail, Phone, MapPin } from "lucide-react"
import { Customer } from "@/types"
import Link from "next/link"

interface CustomerFormData {
  name: string
  email: string
  phone: string
  gstin: string
  address: string
  state: string
}

const mockCustomers: Customer[] = [
  {
    id: "1",
    name: "ABC Enterprises",
    email: "abc@enterprises.com",
    phone: "+91 9876543210",
    gstin: "27ABCDE1234F1Z5",
    address: "123 Business Park, Andheri East, Mumbai - 400069",
    state: "Maharashtra",
    userId: "1",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-15")
  },
  {
    id: "2",
    name: "XYZ Solutions",
    email: "contact@xyzsolutions.com",
    phone: "+91 9876543211",
    gstin: "29FGHIJ5678K2L6",
    address: "456 Tech Park, Electronic City, Bangalore - 560100",
    state: "Karnataka",
    userId: "1",
    createdAt: new Date("2024-01-05"),
    updatedAt: new Date("2024-01-18")
  },
  {
    id: "3",
    name: "PQR Industries",
    email: "info@pqrindustries.com",
    phone: "+91 9876543212",
    gstin: "07MNOPQ9012R3S7",
    address: "789 Industrial Area, Okhla Phase III, New Delhi - 110020",
    state: "Delhi",
    userId: "1",
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-20")
  },
  {
    id: "4",
    name: "LMN Services",
    email: "hello@lmnservices.com",
    phone: "+91 9876543213",
    gstin: "33STUVR4567W8X9",
    address: "321 Service Center, Guindy, Chennai - 600032",
    state: "Tamil Nadu",
    userId: "1",
    createdAt: new Date("2024-01-12"),
    updatedAt: new Date("2024-01-22")
  }
]

const states = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands",
  "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh",
  "Lakshadweep", "Puducherry"
]

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [formData, setFormData] = useState<CustomerFormData>({
    name: "",
    email: "",
    phone: "",
    gstin: "",
    address: "",
    state: ""
  })

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.gstin?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddCustomer = () => {
    const newCustomer: Customer = {
      id: Date.now().toString(),
      ...formData,
      userId: "1",
      createdAt: new Date(),
      updatedAt: new Date()
    }
    setCustomers(prev => [...prev, newCustomer])
    resetForm()
    setIsDialogOpen(false)
  }

  const handleEditCustomer = (customer: Customer) => {
    setEditingCustomer(customer)
    setFormData({
      name: customer.name,
      email: customer.email || "",
      phone: customer.phone || "",
      gstin: customer.gstin || "",
      address: customer.address || "",
      state: customer.state || ""
    })
    setIsDialogOpen(true)
  }

  const handleUpdateCustomer = () => {
    if (editingCustomer) {
      const updatedCustomer: Customer = {
        ...editingCustomer,
        ...formData,
        updatedAt: new Date()
      }
      setCustomers(prev => prev.map(c => c.id === editingCustomer.id ? updatedCustomer : c))
      resetForm()
      setIsDialogOpen(false)
      setEditingCustomer(null)
    }
  }

  const handleDeleteCustomer = (customerId: string) => {
    setCustomers(prev => prev.filter(c => c.id !== customerId))
  }

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      gstin: "",
      address: "",
      state: ""
    })
    setEditingCustomer(null)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingCustomer) {
      handleUpdateCustomer()
    } else {
      handleAddCustomer()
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
              <h1 className="text-xl font-semibold text-gray-900">Customer Management</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Customer List */}
          <div className="lg:col-span-2 space-y-6">
            {/* Search and Add */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="flex items-center">
                    <Users className="h-5 w-5 mr-2" />
                    Customers
                  </CardTitle>
                  <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Customer
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>
                          {editingCustomer ? "Edit Customer" : "Add New Customer"}
                        </DialogTitle>
                        <DialogDescription>
                          Enter the customer details below
                        </DialogDescription>
                      </DialogHeader>
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                          <Label htmlFor="name">Customer Name *</Label>
                          <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                            required
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="phone">Phone</Label>
                          <Input
                            id="phone"
                            value={formData.phone}
                            onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="gstin">GSTIN</Label>
                          <Input
                            id="gstin"
                            value={formData.gstin}
                            onChange={(e) => setFormData(prev => ({ ...prev, gstin: e.target.value }))}
                            placeholder="27ABCDE1234F1Z5"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="address">Address</Label>
                          <Textarea
                            id="address"
                            value={formData.address}
                            onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                            placeholder="Complete address"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="state">State</Label>
                          <select
                            id="state"
                            value={formData.state}
                            onChange={(e) => setFormData(prev => ({ ...prev, state: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">Select State</option>
                            {states.map(state => (
                              <option key={state} value={state}>{state}</option>
                            ))}
                          </select>
                        </div>
                        
                        <div className="flex justify-end space-x-2">
                          <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button type="submit">
                            {editingCustomer ? "Update" : "Add"} Customer
                          </Button>
                        </div>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2 mb-4">
                  <Search className="h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search customers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="max-w-sm"
                  />
                </div>
                
                {filteredCustomers.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No customers found. Add your first customer to get started.
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Contact</TableHead>
                        <TableHead>GSTIN</TableHead>
                        <TableHead>State</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredCustomers.map((customer) => (
                        <TableRow key={customer.id}>
                          <TableCell>
                            <div>
                              <div className="font-medium">{customer.name}</div>
                              <div className="text-sm text-gray-500">
                                Added on {customer.createdAt.toLocaleDateString()}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              {customer.email && (
                                <div className="flex items-center text-sm">
                                  <Mail className="h-3 w-3 mr-1" />
                                  {customer.email}
                                </div>
                              )}
                              {customer.phone && (
                                <div className="flex items-center text-sm">
                                  <Phone className="h-3 w-3 mr-1" />
                                  {customer.phone}
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            {customer.gstin ? (
                              <Badge variant="outline">{customer.gstin}</Badge>
                            ) : (
                              <span className="text-gray-400">Not provided</span>
                            )}
                          </TableCell>
                          <TableCell>
                            {customer.state || (
                              <span className="text-gray-400">Not specified</span>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleEditCustomer(customer)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteCustomer(customer.id)}
                              >
                                <Trash2 className="h-4 w-4" />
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
          </div>

          {/* Right Column - Customer Details */}
          <div className="space-y-6">
            {/* Customer Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Customer Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Total Customers:</span>
                    <span className="font-medium">{customers.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>With GSTIN:</span>
                    <span className="font-medium">
                      {customers.filter(c => c.gstin).length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>With Email:</span>
                    <span className="font-medium">
                      {customers.filter(c => c.email).length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>With Phone:</span>
                    <span className="font-medium">
                      {customers.filter(c => c.phone).length}
                    </span>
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
                  <Plus className="h-4 w-4 mr-2" />
                  Add Customer
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Mail className="h-4 w-4 mr-2" />
                  Email All
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <MapPin className="h-4 w-4 mr-2" />
                  Export Addresses
                </Button>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {customers.slice(0, 3).map(customer => (
                    <div key={customer.id} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div className="text-sm">
                        <span className="font-medium">{customer.name}</span>
                        <span className="text-gray-500 ml-2">
                          added {customer.createdAt.toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}