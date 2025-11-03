import { db } from '@/lib/db'
import { 
  Invoice, 
  InvoiceItem, 
  GstReturnType, 
  GstReturnStatus, 
  GstCalculationResult,
  InputTaxCredit
} from '@/types'

export interface GstReturnCalculationInput {
  businessId: string
  returnPeriod: string // Format: "YYYY-MM"
  returnType: GstReturnType
  invoices?: Invoice[]
  inputTaxCredits?: InputTaxCredit[]
}

export interface GSTR1Data {
  b2b: GSTR1B2B[]
  b2cl: GSTR1B2CL[]
  b2cs: GSTR1B2CS[]
  exp: GSTR1EXP[]
  at: GSTR1AT[]
  txp: GSTR1TXP[]
  docIssue: GSTR1DocIssue[]
}

export interface GSTR3BData {
  // Part 1: Basic Details
  gstin: string
  legalName: string
  tradeName: string
  arn?: string
  month: string
  year: string
  
  // Part 2: Outward Supply Details
  outwardSupply: {
    taxableValue: number
    integratedTax: number
    centralTax: number
    stateUtTax: number
    cess: number
  }
  
  // Part 3: Inward Supply (Reverse Charge)
  inwardSupplyReverse: {
    taxableValue: number
    integratedTax: number
    centralTax: number
    stateUtTax: number
    cess: number
  }
  
  // Part 4: ITC Available
  itcAvailable: {
    integratedTax: number
    centralTax: number
    stateUtTax: number
    cess: number
  }
  
  // Part 5: ITC Reversal
  itcReversal: {
    integratedTax: number
    centralTax: number
    stateUtTax: number
    cess: number
  }
  
  // Part 6: ITC Net Available
  itcNet: {
    integratedTax: number
    centralTax: number
    stateUtTax: number
    cess: number
  }
  
  // Part 7: Tax Liability
  taxLiability: {
    integratedTax: number
    centralTax: number
    stateUtTax: number
    cess: number
  }
  
  // Part 8: Tax Paid
  taxPaid: {
    integratedTax: number
    centralTax: number
    stateUtTax: number
    cess: number
  }
  
  // Part 9: Interest and Late Fees
  interest: number
  lateFee: number
  
  // Part 10: Total Tax Payable
  totalTaxPayable: number
}

export interface GSTR1B2B {
  gstin: string
  invoiceNumber: string
  invoiceDate: string
  invoiceValue: number
  placeOfSupply: string
  reverseCharge: boolean
  invoiceType: string
  ecommGstin?: string
  rate: number
  taxableValue: number
  cess: number
  cgst: number
  sgst: number
  igst: number
}

export interface GSTR1B2CL {
  invoiceNumber: string
  invoiceDate: string
  invoiceValue: number
  placeOfSupply: string
  rate: number
  taxableValue: number
  cess: number
  cgst: number
  sgst: number
  igst: number
}

export interface GSTR1B2CS {
  placeOfSupply: string
  rate: number
  taxableValue: number
  cess: number
  cgst: number
  sgst: number
  igst: number
  invoiceCount: number
}

export interface GSTR1EXP {
  exportType: string
  invoiceNumber: string
  invoiceDate: string
  invoiceValue: number
  portCode: string
  shippingBillNumber: string
  shippingBillDate: string
  rate: number
  taxableValue: number
  cess: number
}

export interface GSTR1AT {
  placeOfSupply: string
  rate: number
  taxableValue: number
  cess: number
  cgst: number
  sgst: number
  igst: number
}

export interface GSTR1TXP {
  placeOfSupply: string
  rate: number
  taxableValue: number
  cess: number
  cgst: number
  sgst: number
  igst: number
}

export interface GSTR1DocIssue {
  docType: string
  docNumber: number
  cancelled: number
}

export class GstReturnEngine {
  private businessId: string
  private returnPeriod: string
  private returnType: GstReturnType

  constructor(input: GstReturnCalculationInput) {
    this.businessId = input.businessId
    this.returnPeriod = input.returnPeriod
    this.returnType = input.returnType
  }

  async calculateGstReturn(): Promise<GstCalculationResult> {
    // Get invoices for the period
    const invoices = await this.getInvoicesForPeriod()
    
    // Get input tax credits
    const inputTaxCredits = await this.getInputTaxCredits()

    switch (this.returnType) {
      case GstReturnType.GSTR1:
        return this.calculateGSTR1(invoices)
      case GstReturnType.GSTR3B:
        return this.calculateGSTR3B(invoices, inputTaxCredits)
      case GstReturnType.GSTR9:
        return this.calculateGSTR9(invoices, inputTaxCredits)
      default:
        throw new Error(`Unsupported return type: ${this.returnType}`)
    }
  }

  private async getInvoicesForPeriod(): Promise<Invoice[]> {
    const [year, month] = this.returnPeriod.split('-')
    const startDate = new Date(parseInt(year), parseInt(month) - 1, 1)
    const endDate = new Date(parseInt(year), parseInt(month), 0)

    const invoices = await db.invoice.findMany({
      where: {
        businessId: this.businessId,
        invoiceDate: {
          gte: startDate,
          lte: endDate
        },
        status: {
          in: ['PAID', 'PARTIALLY_PAID']
        }
      },
      include: {
        items: true,
        customer: true
      }
    })

    return invoices as Invoice[]
  }

  private async getInputTaxCredits(): Promise<InputTaxCredit[]> {
    // This would typically come from purchase invoices or ITC records
    // For now, we'll return an empty array
    return []
  }

  private calculateGSTR1(invoices: Invoice[]): GstCalculationResult {
    const b2bInvoices = invoices.filter(inv => inv.customer?.gstin && inv.customer?.gstin !== '')
    const b2clInvoices = invoices.filter(inv => !inv.customer?.gstin && inv.finalAmount >= 250000)
    const b2csInvoices = invoices.filter(inv => !inv.customer?.gstin && inv.finalAmount < 250000)
    const exportInvoices = invoices.filter(inv => inv.type === 'EXPORT_INVOICE')

    const result: GstCalculationResult = {
      taxableValue: 0,
      cgstAmount: 0,
      sgstAmount: 0,
      igstAmount: 0,
      cessAmount: 0,
      totalTax: 0,
      inputTaxCredit: 0,
      taxPayable: 0,
      refund: 0,
      interest: 0,
      penalty: 0,
      lateFee: 0,
      totalPayable: 0
    }

    // Calculate totals from all invoices
    invoices.forEach(invoice => {
      result.taxableValue += invoice.subTotal
      result.cgstAmount += invoice.cgstAmount
      result.sgstAmount += invoice.sgstAmount
      result.igstAmount += invoice.igstAmount
      result.cessAmount += invoice.cessAmount
    })

    result.totalTax = result.cgstAmount + result.sgstAmount + result.igstAmount + result.cessAmount
    result.taxPayable = result.totalTax
    result.totalPayable = result.taxPayable

    return result
  }

  private calculateGSTR3B(invoices: Invoice[], inputTaxCredits: InputTaxCredit[]): GstCalculationResult {
    const result: GstCalculationResult = {
      taxableValue: 0,
      cgstAmount: 0,
      sgstAmount: 0,
      igstAmount: 0,
      cessAmount: 0,
      totalTax: 0,
      inputTaxCredit: 0,
      taxPayable: 0,
      refund: 0,
      interest: 0,
      penalty: 0,
      lateFee: 0,
      totalPayable: 0
    }

    // Calculate output tax from invoices
    invoices.forEach(invoice => {
      result.taxableValue += invoice.subTotal
      result.cgstAmount += invoice.cgstAmount
      result.sgstAmount += invoice.sgstAmount
      result.igstAmount += invoice.igstAmount
      result.cessAmount += invoice.cessAmount
    })

    // Calculate input tax credit
    inputTaxCredits.forEach(itc => {
      result.inputTaxCredit += itc.taxAmount
    })

    result.totalTax = result.cgstAmount + result.sgstAmount + result.igstAmount + result.cessAmount
    
    // Calculate tax payable (output tax - input tax credit)
    result.taxPayable = Math.max(0, result.totalTax - result.inputTaxCredit)
    
    // Calculate refund if input tax credit exceeds output tax
    result.refund = Math.max(0, result.inputTaxCredit - result.totalTax)
    
    // Calculate interest and late fees if filing is delayed
    const now = new Date()
    const [year, month] = this.returnPeriod.split('-')
    const dueDate = new Date(parseInt(year), parseInt(month), 20) // 20th of next month
    
    if (now > dueDate) {
      const daysLate = Math.ceil((now.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24))
      result.interest = this.calculateInterest(result.taxPayable, daysLate)
      result.lateFee = this.calculateLateFee(daysLate)
    }
    
    result.totalPayable = result.taxPayable + result.interest + result.lateFee

    return result
  }

  private calculateGSTR9(invoices: Invoice[], inputTaxCredits: InputTaxCredit[]): GstCalculationResult {
    // GSTR-9 is an annual return, so we need to consider all invoices for the financial year
    const [year] = this.returnPeriod.split('-')
    const financialYearStart = new Date(parseInt(year), 3, 1) // April 1st
    const financialYearEnd = new Date(parseInt(year) + 1, 2, 31) // March 31st

    const yearInvoices = invoices.filter(invoice => 
      invoice.invoiceDate >= financialYearStart && invoice.invoiceDate <= financialYearEnd
    )

    // Calculate using GSTR-3B logic but for the entire year
    const result = this.calculateGSTR3B(yearInvoices, inputTaxCredits)
    
    // Add annual return specific calculations
    result.penalty = 5000 // Late filing penalty for annual return
    
    return result
  }

  private calculateInterest(taxAmount: number, daysLate: number): number {
    // 18% per annum interest
    const dailyRate = 18 / 365 / 100
    return taxAmount * dailyRate * daysLate
  }

  private calculateLateFee(daysLate: number): number {
    // Late fee: ₹100 per day, max ₹10,000
    return Math.min(100 * daysLate, 10000)
  }

  async prepareGSTR1Data(): Promise<GSTR1Data> {
    const invoices = await this.getInvoicesForPeriod()
    
    const gstr1Data: GSTR1Data = {
      b2b: [],
      b2cl: [],
      b2cs: [],
      exp: [],
      at: [],
      txp: [],
      docIssue: []
    }

    // Process B2B invoices
    const b2bInvoices = invoices.filter(inv => inv.customer?.gstin && inv.customer?.gstin !== '')
    b2bInvoices.forEach(invoice => {
      if (invoice.customer?.gstin) {
        gstr1Data.b2b.push({
          gstin: invoice.customer.gstin,
          invoiceNumber: invoice.invoiceNumber,
          invoiceDate: invoice.invoiceDate.toISOString().split('T')[0],
          invoiceValue: invoice.finalAmount,
          placeOfSupply: invoice.placeOfSupply,
          reverseCharge: invoice.reverseCharge,
          invoiceType: invoice.type,
          rate: invoice.items[0]?.cgstRate + invoice.items[0]?.sgstRate || 0,
          taxableValue: invoice.subTotal,
          cess: invoice.cessAmount,
          cgst: invoice.cgstAmount,
          sgst: invoice.sgstAmount,
          igst: invoice.igstAmount
        })
      }
    })

    // Process B2CL invoices (large value without GSTIN)
    const b2clInvoices = invoices.filter(inv => !inv.customer?.gstin && inv.finalAmount >= 250000)
    b2clInvoices.forEach(invoice => {
      gstr1Data.b2cl.push({
        invoiceNumber: invoice.invoiceNumber,
        invoiceDate: invoice.invoiceDate.toISOString().split('T')[0],
        invoiceValue: invoice.finalAmount,
        placeOfSupply: invoice.placeOfSupply,
        rate: invoice.items[0]?.cgstRate + invoice.items[0]?.sgstRate || 0,
        taxableValue: invoice.subTotal,
        cess: invoice.cessAmount,
        cgst: invoice.cgstAmount,
        sgst: invoice.sgstAmount,
        igst: invoice.igstAmount
      })
    })

    // Process B2CS invoices (small value without GSTIN)
    const b2csInvoices = invoices.filter(inv => !inv.customer?.gstin && inv.finalAmount < 250000)
    const b2csByRate = new Map<string, any>()
    
    b2csInvoices.forEach(invoice => {
      const key = `${invoice.placeOfSupply}-${invoice.items[0]?.cgstRate + invoice.items[0]?.sgstRate || 0}`
      if (!b2csByRate.has(key)) {
        b2csByRate.set(key, {
          placeOfSupply: invoice.placeOfSupply,
          rate: invoice.items[0]?.cgstRate + invoice.items[0]?.sgstRate || 0,
          taxableValue: 0,
          cess: 0,
          cgst: 0,
          sgst: 0,
          igst: 0,
          invoiceCount: 0
        })
      }
      
      const item = b2csByRate.get(key)
      item.taxableValue += invoice.subTotal
      item.cess += invoice.cessAmount
      item.cgst += invoice.cgstAmount
      item.sgst += invoice.sgstAmount
      item.igst += invoice.igstAmount
      item.invoiceCount += 1
    })

    gstr1Data.b2cs = Array.from(b2csByRate.values())

    return gstr1Data
  }

  async prepareGSTR3BData(): Promise<GSTR3BData> {
    const invoices = await this.getInvoicesForPeriod()
    const inputTaxCredits = await this.getInputTaxCredits()
    const business = await db.business.findUnique({
      where: { id: this.businessId }
    })

    if (!business) {
      throw new Error('Business not found')
    }

    const [year, month] = this.returnPeriod.split('-')
    
    // Calculate outward supply
    const outwardSupply = {
      taxableValue: invoices.reduce((sum, inv) => sum + inv.subTotal, 0),
      integratedTax: invoices.reduce((sum, inv) => sum + inv.igstAmount, 0),
      centralTax: invoices.reduce((sum, inv) => sum + inv.cgstAmount, 0),
      stateUtTax: invoices.reduce((sum, inv) => sum + inv.sgstAmount, 0),
      cess: invoices.reduce((sum, inv) => sum + inv.cessAmount, 0)
    }

    // Calculate ITC available
    const itcAvailable = {
      integratedTax: inputTaxCredits.reduce((sum, itc) => sum + itc.igstAmount, 0),
      centralTax: inputTaxCredits.reduce((sum, itc) => sum + itc.cgstAmount, 0),
      stateUtTax: inputTaxCredits.reduce((sum, itc) => sum + itc.sgstAmount, 0),
      cess: inputTaxCredits.reduce((sum, itc) => sum + itc.cessAmount, 0)
    }

    // Calculate tax liability
    const taxLiability = {
      integratedTax: Math.max(0, outwardSupply.integratedTax - itcAvailable.integratedTax),
      centralTax: Math.max(0, outwardSupply.centralTax - itcAvailable.centralTax),
      stateUtTax: Math.max(0, outwardSupply.stateUtTax - itcAvailable.stateUtTax),
      cess: Math.max(0, outwardSupply.cess - itcAvailable.cess)
    }

    // Calculate interest and late fees
    const now = new Date()
    const dueDate = new Date(parseInt(year), parseInt(month), 20)
    const daysLate = Math.max(0, Math.ceil((now.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24)))
    
    const interest = this.calculateInterest(
      taxLiability.integratedTax + taxLiability.centralTax + taxLiability.stateUtTax + taxLiability.cess,
      daysLate
    )
    const lateFee = this.calculateLateFee(daysLate)

    const totalTaxPayable = taxLiability.integratedTax + taxLiability.centralTax + 
                           taxLiability.stateUtTax + taxLiability.cess + interest + lateFee

    return {
      gstin: business.gstin,
      legalName: business.name,
      tradeName: business.name,
      month: month,
      year: year,
      outwardSupply,
      inwardSupplyReverse: {
        taxableValue: 0,
        integratedTax: 0,
        centralTax: 0,
        stateUtTax: 0,
        cess: 0
      },
      itcAvailable,
      itcReversal: {
        integratedTax: 0,
        centralTax: 0,
        stateUtTax: 0,
        cess: 0
      },
      itcNet: itcAvailable,
      taxLiability,
      taxPaid: {
        integratedTax: 0,
        centralTax: 0,
        stateUtTax: 0,
        cess: 0
      },
      interest,
      lateFee,
      totalTaxPayable
    }
  }

  async validateReturnData(data: GSTR1Data | GSTR3BData): Promise<{ valid: boolean; errors: string[] }> {
    const errors: string[] = []

    if ('gstin' in data) {
      // GSTR-3B validation
      const gstr3bData = data as GSTR3BData
      
      if (!gstr3bData.gstin || gstr3bData.gstin.length !== 15) {
        errors.push('Invalid GSTIN')
      }
      
      if (gstr3bData.outwardSupply.taxableValue < 0) {
        errors.push('Taxable value cannot be negative')
      }
      
      if (gstr3bData.totalTaxPayable < 0) {
        errors.push('Total tax payable cannot be negative')
      }
    } else {
      // GSTR-1 validation
      const gstr1Data = data as GSTR1Data
      
      gstr1Data.b2b.forEach((b2b, index) => {
        if (!b2b.gstin || b2b.gstin.length !== 15) {
          errors.push(`Invalid GSTIN for B2B invoice at index ${index}`)
        }
        if (b2b.taxableValue < 0) {
          errors.push(`Negative taxable value for B2B invoice at index ${index}`)
        }
      })
    }

    return {
      valid: errors.length === 0,
      errors
    }
  }
}