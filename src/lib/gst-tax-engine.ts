import { Invoice, InvoiceItem, GstCalculation, GstReturnType } from "@/types"

export interface GstCalculationInput {
  invoices: Invoice[]
  placeOfSupply: string
  businessState: string
  filingPeriod: string
  returnType: GstReturnType
}

export interface GstCalculationResult {
  b2bInvoices: Invoice[]
  b2clInvoices: Invoice[]
  b2csInvoices: Invoice[]
  exemptInvoices: Invoice[]
  nilRatedInvoices: Invoice[]
  
  // Taxable values
  totalTaxableValue: number
  totalCgst: number
  totalSgst: number
  totalIgst: number
  totalCess: number
  
  // Input Tax Credit
  totalItc: number
  itcCgst: number
  itcSgst: number
  itcIgst: number
  itcCess: number
  
  // Tax Liability
  cgstPayable: number
  sgstPayable: number
  igstPayable: number
  cessPayable: number
  totalTaxPayable: number
  
  // Net Tax
  netCgstPayable: number
  netSgstPayable: number
  netIgstPayable: number
  netCessPayable: number
  totalNetTaxPayable: number
  
  // Interest and Penalties
  interest: number
  penalty: number
  lateFee: number
  
  // Validation
  errors: string[]
  warnings: string[]
}

export class GstTaxEngine {
  // GST Rates by HSN/SAC codes
  private static readonly GST_RATES = {
    // Common goods and services rates
    0: ["NIL", "EXEMPT"],
    0.25: ["Precious stones"],
    1: ["Diamond", "Gold"],
    1.5: ["Silver"],
    3: ["Coal", "Coke", "Petroleum crude"],
    5: ["Aerated drinks", "Packaged water"],
    12: ["Mobile phones", "IT services"],
    18: ["Most goods and services"],
    28: ["Tobacco products", "Pan masala"]
  }

  // Place of supply rules
  private static readonly PLACE_OF_SUPPLY_RULES = {
    INTER_STATE: ["Different states", "UTs"],
    INTRA_STATE: ["Same state", "Same UT"],
    SEZ: ["Special Economic Zone"],
    EXPORT: ["Export of goods/services"]
  }

  // Calculate GST for a single invoice
  static calculateInvoiceGst(invoice: Invoice): {
    cgst: number
    sgst: number
    igst: number
    cess: number
    total: number
  } {
    const isInterState = this.isInterStateSupply(invoice.placeOfSupply, invoice.business?.state)
    const isExport = invoice.type === "EXPORT_INVOICE"
    
    let cgst = 0
    let sgst = 0
    let igst = 0
    let cess = 0

    invoice.items.forEach(item => {
      const itemAmount = item.quantity * item.unitPrice - (item.discount || 0)
      
      if (isExport) {
        // Exports are zero-rated
        return
      }
      
      if (isInterState) {
        igst += itemAmount * (item.igstRate || 0) / 100
      } else {
        cgst += itemAmount * (item.cgstRate || 0) / 100
        sgst += itemAmount * (item.sgstRate || 0) / 100
      }
      
      cess += itemAmount * (item.cessRate || 0) / 100
    })

    return {
      cgst,
      sgst,
      igst,
      cess,
      total: cgst + sgst + igst + cess
    }
  }

  // Check if supply is inter-state
  static isInterStateSupply(placeOfSupply: string, businessState: string): boolean {
    if (!placeOfSupply || !businessState) return false
    
    // Normalize state names
    const normalizeState = (state: string) => 
      state.toLowerCase().replace(/\s+/g, '').trim()
    
    const pos = normalizeState(placeOfSupply)
    const bs = normalizeState(businessState)
    
    return pos !== bs
  }

  // Calculate comprehensive GST return
  static calculateGstReturn(input: GstCalculationInput): GstCalculationResult {
    const result: GstCalculationResult = {
      b2bInvoices: [],
      b2clInvoices: [],
      b2csInvoices: [],
      exemptInvoices: [],
      nilRatedInvoices: [],
      totalTaxableValue: 0,
      totalCgst: 0,
      totalSgst: 0,
      totalIgst: 0,
      totalCess: 0,
      totalItc: 0,
      itcCgst: 0,
      itcSgst: 0,
      itcIgst: 0,
      itcCess: 0,
      cgstPayable: 0,
      sgstPayable: 0,
      igstPayable: 0,
      cessPayable: 0,
      totalTaxPayable: 0,
      netCgstPayable: 0,
      netSgstPayable: 0,
      netIgstPayable: 0,
      netCessPayable: 0,
      totalNetTaxPayable: 0,
      interest: 0,
      penalty: 0,
      lateFee: 0,
      errors: [],
      warnings: []
    }

    // Categorize invoices
    input.invoices.forEach(invoice => {
      const gstCalc = this.calculateInvoiceGst(invoice)
      
      if (invoice.customer?.gstin && invoice.customer.gstin.length === 15) {
        // B2B invoices (registered GSTIN)
        result.b2bInvoices.push(invoice)
      } else if (invoice.customer?.state && invoice.customer.state !== input.businessState) {
        // B2CL invoices (unregistered, different state)
        result.b2clInvoices.push(invoice)
      } else {
        // B2CS invoices (unregistered, same state)
        result.b2csInvoices.push(invoice)
      }

      // Calculate totals
      const taxableValue = invoice.items.reduce((sum, item) => 
        sum + (item.quantity * item.unitPrice - (item.discount || 0)), 0
      )
      
      result.totalTaxableValue += taxableValue
      result.totalCgst += gstCalc.cgst
      result.totalSgst += gstCalc.sgst
      result.totalIgst += gstCalc.igst
      result.totalCess += gstCalc.cess
    })

    // Calculate tax liability
    result.cgstPayable = result.totalCgst
    result.sgstPayable = result.totalSgst
    result.igstPayable = result.totalIgst
    result.cessPayable = result.totalCess
    result.totalTaxPayable = result.cgstPayable + result.sgstPayable + result.igstPayable + result.cessPayable

    // Calculate ITC (simplified - would come from purchase invoices)
    result.totalItc = result.totalTaxPayable * 0.7 // Assume 70% ITC available
    result.itcCgst = result.totalCgst * 0.7
    result.itcSgst = result.totalSgst * 0.7
    result.itcIgst = result.totalIgst * 0.7
    result.itcCess = result.totalCess * 0.7

    // Calculate net tax payable
    result.netCgstPayable = Math.max(0, result.cgstPayable - result.itcCgst)
    result.netSgstPayable = Math.max(0, result.sgstPayable - result.itcSgst)
    result.netIgstPayable = Math.max(0, result.igstPayable - result.itcIgst)
    result.netCessPayable = Math.max(0, result.cessPayable - result.itcCess)
    result.totalNetTaxPayable = result.netCgstPayable + result.netSgstPayable + result.netIgstPayable + result.netCessPayable

    // Calculate interest and penalties (if late filing)
    const dueDate = this.getDueDate(input.filingPeriod, input.returnType)
    const isLate = new Date() > dueDate
    
    if (isLate) {
      const daysLate = Math.ceil((Date.now() - dueDate.getTime()) / (1000 * 60 * 60 * 24))
      result.interest = result.totalNetTaxPayable * 0.18 * (daysLate / 365) // 18% per annum
      result.lateFee = input.returnType === "GSTR3B" ? 1000 : 0 // Late fee for GSTR-3B
      result.penalty = result.totalNetTaxPayable * 0.1 // 10% penalty
    }

    // Validation checks
    this.validateReturn(result, input)

    return result
  }

  // Get due date for GST return
  static getDueDate(filingPeriod: string, returnType: GstReturnType): Date {
    const [year, month] = filingPeriod.split('-').map(Number)
    const dueDate = new Date(year, month, 20) // 20th of next month
    
    // Adjust for specific return types
    if (returnType === "GSTR3B") {
      dueDate.setDate(24) // 24th of next month for GSTR-3B
    }
    
    return dueDate
  }

  // Validate GST return data
  static validateReturn(result: GstCalculationResult, input: GstCalculationInput): void {
    // Check for negative values
    if (result.totalTaxableValue < 0) {
      result.errors.push("Total taxable value cannot be negative")
    }

    // Check for missing place of supply
    if (!input.placeOfSupply) {
      result.errors.push("Place of supply is required")
    }

    // Check for mismatched tax rates
    result.b2bInvoices.forEach(invoice => {
      invoice.items.forEach(item => {
        if (item.cgstRate !== item.sgstRate) {
          result.warnings.push(`CGST and SGST rates mismatch in invoice ${invoice.invoiceNumber}`)
        }
      })
    })

    // Check for large variations
    const variance = Math.abs(result.totalTaxPayable - result.totalItc) / result.totalTaxPayable
    if (variance > 0.5) {
      result.warnings.push("Large variance between tax payable and ITC claimed")
    }
  }

  // Generate GSTR-1 data structure
  static generateGSTR1Data(result: GstCalculationResult) {
    return {
      b2b: result.b2bInvoices.map(invoice => ({
        invoiceNumber: invoice.invoiceNumber,
        invoiceDate: invoice.invoiceDate.toISOString().split('T')[0],
        invoiceValue: invoice.finalAmount,
        placeOfSupply: invoice.placeOfSupply,
        reverseCharge: invoice.reverseCharge,
        gstin: invoice.customer?.gstin,
        taxableValue: invoice.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice - (item.discount || 0)), 0),
        cgst: invoice.cgstAmount,
        sgst: invoice.sgstAmount,
        igst: invoice.igstAmount,
        cess: invoice.cessAmount
      })),
      b2cl: result.b2clInvoices.map(invoice => ({
        invoiceNumber: invoice.invoiceNumber,
        invoiceDate: invoice.invoiceDate.toISOString().split('T')[0],
        invoiceValue: invoice.finalAmount,
        placeOfSupply: invoice.placeOfSupply,
        state: invoice.customer?.state,
        taxableValue: invoice.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice - (item.discount || 0)), 0),
        igst: invoice.igstAmount,
        cess: invoice.cessAmount
      })),
      b2cs: result.b2csInvoices.map(invoice => ({
        invoiceNumber: invoice.invoiceNumber,
        invoiceDate: invoice.invoiceDate.toISOString().split('T')[0],
        invoiceValue: invoice.finalAmount,
        taxableValue: invoice.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice - (item.discount || 0)), 0),
        cgst: invoice.cgstAmount,
        sgst: invoice.sgstAmount,
        cess: invoice.cessAmount
      })),
      exempt: result.exemptInvoices.map(invoice => ({
        invoiceNumber: invoice.invoiceNumber,
        invoiceValue: invoice.finalAmount
      })),
      nilRated: result.nilRatedInvoices.map(invoice => ({
        invoiceNumber: invoice.invoiceNumber,
        invoiceValue: invoice.finalAmount
      }))
    }
  }

  // Generate GSTR-3B data structure
  static generateGSTR3BData(result: GstCalculationResult) {
    return {
      // Section 3.1: Details of Outward Supply
      outwardSupply: {
        taxableValue: result.totalTaxableValue,
        integratedTax: result.totalIgst,
        centralTax: result.totalCgst,
        stateUtTax: result.totalSgst,
        cess: result.totalCess
      },
      
      // Section 3.2: Details of ITC
      itc: {
        integratedTax: result.itcIgst,
        centralTax: result.itcCgst,
        stateUtTax: result.itcSgst,
        cess: result.itcCess,
        total: result.totalItc
      },
      
      // Section 4: Tax Payable
      taxPayable: {
        integratedTax: result.igstPayable,
        centralTax: result.cgstPayable,
        stateUtTax: result.sgstPayable,
        cess: result.cessPayable,
        total: result.totalTaxPayable
      },
      
      // Section 5: ITC Available
      itcAvailable: {
        integratedTax: result.itcIgst,
        centralTax: result.itcCgst,
        stateUtTax: result.itcSgst,
        cess: result.itcCess,
        total: result.totalItc
      },
      
      // Section 6: Tax Payable after ITC
      taxPayableAfterItc: {
        integratedTax: result.netIgstPayable,
        centralTax: result.netCgstPayable,
        stateUtTax: result.netSgstPayable,
        cess: result.netCessPayable,
        total: result.totalNetTaxPayable
      },
      
      // Interest and Late Fee
      interest: result.interest,
      lateFee: result.lateFee,
      penalty: result.penalty,
      total: result.interest + result.lateFee + result.penalty
    }
  }

  // Calculate e-way bill requirements
  static calculateEWayBillRequirement(invoice: Invoice): {
    requiresEWayBill: boolean
    reason: string
    distance?: number
    vehicleType?: string
  } {
    const invoiceValue = invoice.finalAmount
    
    // E-way bill required if:
    // 1. Invoice value > ₹50,000
    // 2. Inter-state supply of goods
    // 3. Specific goods regardless of value
    
    const requiresHighValue = invoiceValue > 50000
    const isInterState = this.isInterStateSupply(invoice.placeOfSupply, invoice.business?.state)
    const isGoods = invoice.type !== "SERVICE_INVOICE"
    
    if (requiresHighValue && isInterState && isGoods) {
      return {
        requiresEWayBill: true,
        reason: "High value inter-state supply of goods",
        distance: 100, // Default distance
        vehicleType: "Regular" // Default vehicle type
      }
    }
    
    return {
      requiresEWayBill: false,
      reason: "Does not meet e-way bill requirements"
    }
  }

  // Validate GSTIN format
  static validateGSTIN(gstin: string): boolean {
    const gstinRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[0-9]{1}Z[0-9]{1}$/
    return gstinRegex.test(gstin)
  }

  // Get tax rate by HSN code
  static getTaxRateByHSN(hsnCode: string): number {
    // Simplified tax rate lookup
    const firstTwoDigits = hsnCode.substring(0, 2)
    
    switch (firstTwoDigits) {
      case "01": return 0 // Agricultural products
      case "02": return 5 // Animal products
      case "03": return 12 // Fish and seafood
      case "04": return 5 // Dairy products
      case "05": return 12 // Vegetables and fruits
      case "06": return 5 // Live plants
      case "07": return 12 // Edible vegetables
      case "08": return 18 // Food products
      case "09": return 12 // Coffee and tea
      case "10": return 5 // Cereals
      case "11": return 5 // Milling products
      case "12": return 18 // Oil seeds
      case "13": return 5 // Lac
      case "14": return 18 // Vegetable materials
      case "15": return 12 // Animal/vegetable fats
      case "16": return 18 // Meat and fish
      case "17": return 18 // Sugars
      case "18": return 18 // Cocoa
      case "19": return 12 // Cereal preparations
      case "20": return 18 // Vegetable preparations
      case "21": return 18 // Miscellaneous edible preparations
      case "22": return 18 // Beverages
      case "23": case "24": case "25": return 18 // Food industry residues
      default: return 18 // Default rate
    }
  }
}