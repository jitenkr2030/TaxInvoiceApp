// GST Tax Calculation Engine
import { 
  GstCalculationInput, 
  GstCalculationResult, 
  InputTaxCredit,
  Invoice,
  GstReturnType 
} from '@/types'

export class GstCalculationEngine {
  // Calculate GST for a given period
  static async calculateGst(input: GstCalculationInput): Promise<GstCalculationResult> {
    const { businessId, returnPeriod, invoices, inputTaxCredits = [] } = input

    // Step 1: Calculate total taxable value from invoices
    const taxableValue = invoices.reduce((sum, invoice) => {
      return sum + invoice.subTotal
    }, 0)

    // Step 2: Calculate tax amounts by type
    const taxBreakdown = this.calculateTaxBreakdown(invoices)

    // Step 3: Calculate input tax credit
    const inputTaxCredit = this.calculateInputTaxCredit(inputTaxCredits)

    // Step 4: Calculate tax payable
    const taxPayable = Math.max(0, taxBreakdown.totalTax - inputTaxCredit)

    // Step 5: Calculate interest and penalties (if late filing)
    const { interest, penalty, lateFee } = this.calculateInterestAndPenalty(
      returnPeriod,
      taxPayable
    )

    // Step 6: Calculate total payable amount
    const totalPayable = taxPayable + interest + penalty + lateFee

    return {
      taxableValue,
      cgstAmount: taxBreakdown.cgstAmount,
      sgstAmount: taxBreakdown.sgstAmount,
      igstAmount: taxBreakdown.igstAmount,
      cessAmount: taxBreakdown.cessAmount,
      totalTax: taxBreakdown.totalTax,
      inputTaxCredit,
      taxPayable,
      refund: taxBreakdown.totalTax < inputTaxCredit ? inputTaxCredit - taxBreakdown.totalTax : 0,
      interest,
      penalty,
      lateFee,
      totalPayable
    }
  }

  // Calculate tax breakdown from invoices
  private static calculateTaxBreakdown(invoices: Invoice[]) {
    return invoices.reduce((acc, invoice) => {
      acc.cgstAmount += invoice.cgstAmount
      acc.sgstAmount += invoice.sgstAmount
      acc.igstAmount += invoice.igstAmount
      acc.cessAmount += invoice.cessAmount
      acc.totalTax += invoice.cgstAmount + invoice.sgstAmount + invoice.igstAmount + invoice.cessAmount
      return acc
    }, {
      cgstAmount: 0,
      sgstAmount: 0,
      igstAmount: 0,
      cessAmount: 0,
      totalTax: 0
    })
  }

  // Calculate available input tax credit
  private static calculateInputTaxCredit(inputTaxCredits: InputTaxCredit[]): number {
    return inputTaxCredits
      .filter(itc => itc.itcAvailable)
      .reduce((sum, itc) => {
        return sum + itc.cgstAmount + itc.sgstAmount + itc.igstAmount + itc.cessAmount
      }, 0)
  }

  // Calculate interest and penalties for late filing
  private static calculateInterestAndPenalty(
    returnPeriod: string,
    taxPayable: number
  ): { interest: number; penalty: number; lateFee: number } {
    const [year, month] = returnPeriod.split('-').map(Number)
    const dueDate = new Date(year, month + 1, 20) // 20th of next month
    const currentDate = new Date()
    
    const daysLate = Math.max(0, Math.ceil((currentDate.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24)))
    
    // Interest @ 18% per annum (0.05% per day)
    const interest = daysLate > 0 ? (taxPayable * 0.18 * daysLate) / 365 : 0
    
    // Late fee (₹50 per day, max ₹10,000)
    const lateFee = Math.min(daysLate * 50, 10000)
    
    // Penalty (if applicable)
    const penalty = daysLate > 30 ? taxPayable * 0.1 : 0 // 10% penalty if more than 30 days late
    
    return { interest, penalty, lateFee }
  }

  // Prepare GSTR-1 data
  static prepareGSTR1(invoices: Invoice[], business: any) {
    const b2bInvoices = invoices.filter(inv => inv.customer?.gstin)
    const b2cInvoices = invoices.filter(inv => !inv.customer?.gstin)
    const exportInvoices = invoices.filter(inv => inv.type === 'EXPORT_INVOICE')

    return {
      b2b: b2bInvoices.map(inv => ({
        invoiceNumber: inv.invoiceNumber,
        invoiceDate: inv.invoiceDate,
        customerGstin: inv.customer?.gstin,
        customerName: inv.customer?.name,
        taxableValue: inv.subTotal,
        cgstAmount: inv.cgstAmount,
        sgstAmount: inv.sgstAmount,
        igstAmount: inv.igstAmount,
        cessAmount: inv.cessAmount,
        totalAmount: inv.finalAmount
      })),
      b2c: {
        large: b2cInvoices.filter(inv => inv.finalAmount >= 250000),
        others: b2cInvoices.filter(inv => inv.finalAmount < 250000)
      },
      exports: exportInvoices.map(inv => ({
        invoiceNumber: inv.invoiceNumber,
        invoiceDate: inv.invoiceDate,
        customerName: inv.customer?.name,
        taxableValue: inv.subTotal,
        igstAmount: inv.igstAmount,
        totalAmount: inv.finalAmount
      })),
      summary: {
        totalInvoices: invoices.length,
        totalTaxableValue: invoices.reduce((sum, inv) => sum + inv.subTotal, 0),
        totalTax: invoices.reduce((sum, inv) => sum + inv.cgstAmount + inv.sgstAmount + inv.igstAmount + inv.cessAmount, 0)
      }
    }
  }

  // Prepare GSTR-3B data
  static prepareGSTR3B(calculationResult: GstCalculationResult, business: any) {
    return {
      supplies: {
        taxableValue: calculationResult.taxableValue,
        cgstAmount: calculationResult.cgstAmount,
        sgstAmount: calculationResult.sgstAmount,
        igstAmount: calculationResult.igstAmount,
        cessAmount: calculationResult.cessAmount,
        totalTax: calculationResult.totalTax
      },
      itc: {
        available: calculationResult.inputTaxCredit,
        claimed: calculationResult.inputTaxCredit,
        reversal: 0
      },
      tax: {
        payable: calculationResult.taxPayable,
        paid: 0,
        refund: calculationResult.refund
      },
      lateFees: {
        interest: calculationResult.interest,
        penalty: calculationResult.penalty,
        lateFee: calculationResult.lateFee
      }
    }
  }

  // Validate return data
  static validateReturnData(returnData: any, returnType: GstReturnType): { isValid: boolean; errors: string[] } {
    const errors: string[] = []

    switch (returnType) {
      case 'GSTR1':
        if (!returnData.b2b || !Array.isArray(returnData.b2b)) {
          errors.push('B2B invoice data is required')
        }
        if (!returnData.summary) {
          errors.push('Summary data is required')
        }
        break
      
      case 'GSTR3B':
        if (!returnData.supplies) {
          errors.push('Supplies data is required')
        }
        if (!returnData.itc) {
          errors.push('ITC data is required')
        }
        if (!returnData.tax) {
          errors.push('Tax data is required')
        }
        break
    }

    // Validate numeric fields
    if (returnData.summary && typeof returnData.summary.totalTaxableValue !== 'number') {
      errors.push('Total taxable value must be a number')
    }

    return {
      isValid: errors.length === 0,
      errors
    }
  }

  // Calculate reverse charge applicability
  static isReverseChargeApplicable(invoice: Invoice, business: any): boolean {
    // Check if reverse charge applies based on:
    // 1. Goods/services specified under reverse charge
    // 2. Supplier is unregistered
    // 3. Supply from SEZ without payment of tax
    return invoice.reverseCharge || !invoice.customer?.gstin
  }

  // Determine place of supply
  static determinePlaceOfSupply(invoice: Invoice, business: any): string {
    if (invoice.placeOfSupply) {
      return invoice.placeOfSupply
    }
    
    // Default to business state if not specified
    return business.state
  }

  // Generate return summary
  static generateReturnSummary(calculationResult: GstCalculationResult) {
    return {
      totalTaxableValue: calculationResult.taxableValue,
      totalTax: calculationResult.totalTax,
      inputTaxCredit: calculationResult.inputTaxCredit,
      taxPayable: calculationResult.taxPayable,
      refund: calculationResult.refund,
      interest: calculationResult.interest,
      penalty: calculationResult.penalty,
      lateFee: calculationResult.lateFee,
      totalPayable: calculationResult.totalPayable,
      status: calculationResult.taxPayable > 0 ? 'PAYABLE' : 'REFUND'
    }
  }
}