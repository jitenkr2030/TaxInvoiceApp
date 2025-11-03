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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Plus, Edit, Trash2, Package, Search, Box, DollarSign } from "lucide-react"
import { Product } from "@/types"
import Link from "next/link"

interface ProductFormData {
  name: string
  description: string
  hsnCode: string
  sacCode: string
  unit: string
  price: number
  cgstRate: number
  sgstRate: number
  igstRate: number
  cessRate: number
  stock: number
  businessId: string
}

const mockProducts: Product[] = [
  {
    id: "1",
    name: "Laptop Dell Inspiron",
    description: "15.6 inch laptop with 8GB RAM and 512GB SSD",
    hsnCode: "8471",
    sacCode: "",
    unit: "PCS",
    price: 45000,
    cgstRate: 9,
    sgstRate: 9,
    igstRate: 0,
    cessRate: 0,
    stock: 25,
    businessId: "1",
    userId: "1",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-15")
  },
  {
    id: "2",
    name: "Office Chair Ergonomic",
    description: "High-back ergonomic office chair with lumbar support",
    hsnCode: "9401",
    sacCode: "",
    unit: "PCS",
    price: 5500,
    cgstRate: 9,
    sgstRate: 9,
    igstRate: 0,
    cessRate: 0,
    stock: 50,
    businessId: "1",
    userId: "1",
    createdAt: new Date("2024-01-02"),
    updatedAt: new Date("2024-01-16")
  },
  {
    id: "3",
    name: "HP LaserJet Printer",
    description: "Monochrome laser printer for office use",
    hsnCode: "8443",
    sacCode: "",
    unit: "PCS",
    price: 18000,
    cgstRate: 18,
    sgstRate: 18,
    igstRate: 0,
    cessRate: 0,
    stock: 15,
    businessId: "1",
    userId: "1",
    createdAt: new Date("2024-01-03"),
    updatedAt: new Date("2024-01-17")
  },
  {
    id: "4",
    name: "Web Development Service",
    description: "Custom website development and design",
    hsnCode: "",
    sacCode: "9983",
    unit: "HRS",
    price: 2500,
    cgstRate: 9,
    sgstRate: 9,
    igstRate: 0,
    cessRate: 0,
    stock: 100,
    businessId: "1",
    userId: "1",
    createdAt: new Date("2024-01-04"),
    updatedAt: new Date("2024-01-18")
  }
]

const units = ["PCS", "KGS", "LTS", "MTR", "HRS", "DAY", "SET", "BOX", "PKG"]
const businesses = [
  { id: "1", name: "Main Business" },
  { id: "2", name: "Branch Office" }
]

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(mockProducts)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [formData, setFormData] = useState<ProductFormData>({
    name: "",
    description: "",
    hsnCode: "",
    sacCode: "",
    unit: "PCS",
    price: 0,
    cgstRate: 9,
    sgstRate: 9,
    igstRate: 0,
    cessRate: 0,
    stock: 0,
    businessId: "1"
  })

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.hsnCode?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.sacCode?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddProduct = () => {
    const newProduct: Product = {
      id: Date.now().toString(),
      ...formData,
      userId: "1",
      createdAt: new Date(),
      updatedAt: new Date()
    }
    setProducts(prev => [...prev, newProduct])
    resetForm()
    setIsDialogOpen(false)
  }

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product)
    setFormData({
      name: product.name,
      description: product.description || "",
      hsnCode: product.hsnCode || "",
      sacCode: product.sacCode || "",
      unit: product.unit,
      price: product.price,
      cgstRate: product.cgstRate,
      sgstRate: product.sgstRate,
      igstRate: product.igstRate,
      cessRate: product.cessRate,
      stock: product.stock,
      businessId: product.businessId
    })
    setIsDialogOpen(true)
  }

  const handleUpdateProduct = () => {
    if (editingProduct) {
      const updatedProduct: Product = {
        ...editingProduct,
        ...formData,
        updatedAt: new Date()
      }
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? updatedProduct : p))
      resetForm()
      setIsDialogOpen(false)
      setEditingProduct(null)
    }
  }

  const handleDeleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId))
  }

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      hsnCode: "",
      sacCode: "",
      unit: "PCS",
      price: 0,
      cgstRate: 9,
      sgstRate: 9,
      igstRate: 0,
      cessRate: 0,
      stock: 0,
      businessId: "1"
    })
    setEditingProduct(null)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingProduct) {
      handleUpdateProduct()
    } else {
      handleAddProduct()
    }
  }

  const getStockStatus = (stock: number) => {
    if (stock === 0) return { color: "bg-red-100 text-red-800", text: "Out of Stock" }
    if (stock < 10) return { color: "bg-yellow-100 text-yellow-800", text: "Low Stock" }
    return { color: "bg-green-100 text-green-800", text: "In Stock" }
  }

  const totalTaxRate = (product: Product) => {
    return product.cgstRate + product.sgstRate + product.igstRate + product.cessRate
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
              <h1 className="text-xl font-semibold text-gray-900">Product Management</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Product List */}
          <div className="lg:col-span-2 space-y-6">
            {/* Search and Add */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="flex items-center">
                    <Package className="h-5 w-5 mr-2" />
                    Products & Services
                  </CardTitle>
                  <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Product
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>
                          {editingProduct ? "Edit Product" : "Add New Product"}
                        </DialogTitle>
                        <DialogDescription>
                          Enter the product details and tax information
                        </DialogDescription>
                      </DialogHeader>
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="name">Product/Service Name *</Label>
                            <Input
                              id="name"
                              value={formData.name}
                              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                              required
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="unit">Unit *</Label>
                            <Select value={formData.unit} onValueChange={(value) => setFormData(prev => ({ ...prev, unit: value }))}>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {units.map(unit => (
                                  <SelectItem key={unit} value={unit}>{unit}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        
                        <div>
                          <Label htmlFor="description">Description</Label>
                          <Textarea
                            id="description"
                            value={formData.description}
                            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                            placeholder="Product description or service details"
                          />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="hsnCode">HSN Code</Label>
                            <Input
                              id="hsnCode"
                              value={formData.hsnCode}
                              onChange={(e) => setFormData(prev => ({ ...prev, hsnCode: e.target.value }))}
                              placeholder="For goods"
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="sacCode">SAC Code</Label>
                            <Input
                              id="sacCode"
                              value={formData.sacCode}
                              onChange={(e) => setFormData(prev => ({ ...prev, sacCode: e.target.value }))}
                              placeholder="For services"
                            />
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="price">Price (₹) *</Label>
                            <Input
                              id="price"
                              type="number"
                              step="0.01"
                              value={formData.price}
                              onChange={(e) => setFormData(prev => ({ ...prev, price: parseFloat(e.target.value) || 0 }))}
                              required
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="stock">Stock Quantity</Label>
                            <Input
                              id="stock"
                              type="number"
                              value={formData.stock}
                              onChange={(e) => setFormData(prev => ({ ...prev, stock: parseInt(e.target.value) || 0 }))}
                            />
                          </div>
                        </div>
                        
                        <div>
                          <Label className="text-sm font-medium">Tax Rates (%)</Label>
                          <div className="grid grid-cols-2 gap-4 mt-2">
                            <div>
                              <Label htmlFor="cgstRate">CGST Rate</Label>
                              <Input
                                id="cgstRate"
                                type="number"
                                step="0.1"
                                value={formData.cgstRate}
                                onChange={(e) => setFormData(prev => ({ ...prev, cgstRate: parseFloat(e.target.value) || 0 }))}
                              />
                            </div>
                            
                            <div>
                              <Label htmlFor="sgstRate">SGST Rate</Label>
                              <Input
                                id="sgstRate"
                                type="number"
                                step="0.1"
                                value={formData.sgstRate}
                                onChange={(e) => setFormData(prev => ({ ...prev, sgstRate: parseFloat(e.target.value) || 0 }))}
                              />
                            </div>
                            
                            <div>
                              <Label htmlFor="igstRate">IGST Rate</Label>
                              <Input
                                id="igstRate"
                                type="number"
                                step="0.1"
                                value={formData.igstRate}
                                onChange={(e) => setFormData(prev => ({ ...prev, igstRate: parseFloat(e.target.value) || 0 }))}
                              />
                            </div>
                            
                            <div>
                              <Label htmlFor="cessRate">Cess Rate</Label>
                              <Input
                                id="cessRate"
                                type="number"
                                step="0.1"
                                value={formData.cessRate}
                                onChange={(e) => setFormData(prev => ({ ...prev, cessRate: parseFloat(e.target.value) || 0 }))}
                              />
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <Label htmlFor="businessId">Business</Label>
                          <Select value={formData.businessId} onValueChange={(value) => setFormData(prev => ({ ...prev, businessId: value }))}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {businesses.map(business => (
                                <SelectItem key={business.id} value={business.id}>{business.name}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div className="flex justify-end space-x-2">
                          <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button type="submit">
                            {editingProduct ? "Update" : "Add"} Product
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
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="max-w-sm"
                  />
                </div>
                
                {filteredProducts.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No products found. Add your first product to get started.
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>HSN/SAC</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Tax</TableHead>
                        <TableHead>Stock</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredProducts.map((product) => {
                        const stockStatus = getStockStatus(product.stock)
                        return (
                          <TableRow key={product.id}>
                            <TableCell>
                              <div>
                                <div className="font-medium">{product.name}</div>
                                <div className="text-sm text-gray-500">
                                  {product.unit} • {product.description?.substring(0, 50)}...
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              {product.hsnCode ? (
                                <Badge variant="outline">HSN: {product.hsnCode}</Badge>
                              ) : product.sacCode ? (
                                <Badge variant="outline">SAC: {product.sacCode}</Badge>
                              ) : (
                                <span className="text-gray-400">Not set</span>
                              )}
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center">
                                <DollarSign className="h-4 w-4 text-gray-400 mr-1" />
                                {product.price.toLocaleString()}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="text-sm">
                                <div>Total: {totalTaxRate(product)}%</div>
                                {product.cgstRate > 0 && <div className="text-xs">CGST: {product.cgstRate}%</div>}
                                {product.sgstRate > 0 && <div className="text-xs">SGST: {product.sgstRate}%</div>}
                                {product.igstRate > 0 && <div className="text-xs">IGST: {product.igstRate}%</div>}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center space-x-2">
                                <Badge className={stockStatus.color}>
                                  {stockStatus.text}
                                </Badge>
                                <span className="text-sm text-gray-600">
                                  {product.stock} {product.unit}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex space-x-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleEditProduct(product)}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleDeleteProduct(product.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Product Details */}
          <div className="space-y-6">
            {/* Product Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Product Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Total Products:</span>
                    <span className="font-medium">{products.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>With HSN Code:</span>
                    <span className="font-medium">
                      {products.filter(p => p.hsnCode).length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>With SAC Code:</span>
                    <span className="font-medium">
                      {products.filter(p => p.sacCode).length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Low Stock Items:</span>
                    <span className="font-medium text-yellow-600">
                      {products.filter(p => p.stock < 10 && p.stock > 0).length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Out of Stock:</span>
                    <span className="font-medium text-red-600">
                      {products.filter(p => p.stock === 0).length}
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
                  Add Product
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Box className="h-4 w-4 mr-2" />
                  Bulk Import
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Package className="h-4 w-4 mr-2" />
                  Export Catalog
                </Button>
              </CardContent>
            </Card>

            {/* Top Products */}
            <Card>
              <CardHeader>
                <CardTitle>Most Expensive Products</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {products
                    .sort((a, b) => b.price - a.price)
                    .slice(0, 3)
                    .map(product => (
                      <div key={product.id} className="flex justify-between items-center">
                        <div className="text-sm">
                          <div className="font-medium">{product.name}</div>
                          <div className="text-gray-500">{product.unit}</div>
                        </div>
                        <div className="text-sm font-medium">
                          ₹{product.price.toLocaleString()}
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