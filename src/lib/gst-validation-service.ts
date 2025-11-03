import { db } from '@/lib/db'
import { 
  GstReturnType, 
  GstReturnStatus,
  ValidationType,
  ValidationStatus,
  Invoice,
  InvoiceStatus
} from '@/types'

export interface ValidationResult {
  valid: boolean
  errors: ValidationError[]
  warnings: ValidationWarning[]
  score: number // 0-100 validation score
}

export interface ValidationError {
  code: string
  message: string
  severity: 'ERROR' | 'WARNING'
  field?: string
  value?: any
  suggestion?: string
}

export interface ValidationWarning {
  code: string
  message: string
  field?: string
  value?: any
  suggestion?: string
}

export interface GstValidationInput {
  businessId: string
  returnPeriod: string
  returnType: GstReturnType
  invoices?: Invoice[]
  forceValidation?: boolean
}

export class GstValidationService {
  async validateGstReturn(input: GstValidationInput): Promise<ValidationResult> {
    const errors: ValidationError[] = []
    const warnings: ValidationWarning[] = []

    try {
      // Get business details
      const business = await db.business.findUnique({
        where: { id: input.businessId }
      })

      if (!business) {
        errors.push({
          code: 'BUSINESS_NOT_FOUND',
          message: 'Business not found',
          severity: 'ERROR'
        })
        return this.buildValidationResult(errors, warnings)
      }

      // Validate business GSTIN
      this.validateGstin(business.gstin, errors, warnings)

      // Validate return period
      this.validateReturnPeriod(input.returnPeriod, errors, warnings)

      // Get invoices for the period if not provided
      let invoices = input.invoices
      if (!invoices) {
        invoices = await this.getInvoicesForPeriod(input.businessId, input.returnPeriod)
      }

      // Validate invoices based on return type
      switch (input.returnType) {
        case GstReturnType.GSTR1:
          await this.validateGSTR1(business, invoices, errors, warnings)
          break
        case GstReturnType.GSTR3B:
          await this.validateGSTR3B(business, invoices, errors, warnings)
          break
        case GstReturnType.GSTR9:
          await this.validateGSTR9(business, invoices, errors, warnings)
          break
      }

      // Validate tax calculations
      await this.validateTaxCalculations(input.businessId, input.returnPeriod, input.returnType, errors, warnings)

      // Check for duplicate filings
      await this.validateDuplicateFiling(input.businessId, input.returnPeriod, input.returnType, errors, warnings)

      // Validate compliance deadlines
      this.validateDeadlines(input.returnPeriod, input.returnType, errors, warnings)

      return this.buildValidationResult(errors, warnings)

    } catch (error) {
      console.error('Error validating GST return:', error)
      errors.push({
        code: 'VALIDATION_ERROR',
        message: 'An error occurred during validation',
        severity: 'ERROR'
      })
      return this.buildValidationResult(errors, warnings)
    }
  }

  private validateGstin(gstin: string, errors: ValidationError[], warnings: ValidationWarning[]): void {
    // Basic GSTIN validation
    if (!gstin || gstin.length !== 15) {
      errors.push({
        code: 'INVALID_GSTIN',
        message: 'GSTIN must be 15 characters long',
        severity: 'ERROR',
        field: 'gstin',
        value: gstin
      })
      return
    }

    // Check GSTIN format (basic validation)
    const gstinRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[0-9A-Z]{1}Z[0-9A-Z]{1}$/
    if (!gstinRegex.test(gstin)) {
      errors.push({
        code: 'INVALID_GSTIN_FORMAT',
        message: 'Invalid GSTIN format',
        severity: 'ERROR',
        field: 'gstin',
        value: gstin
      })
    }

    // Check state code (first 2 digits)
    const stateCode = parseInt(gstin.substring(0, 2))
    if (isNaN(stateCode) || stateCode < 1 || stateCode > 37) {
      warnings.push({
        code: 'INVALID_STATE_CODE',
        message: 'Invalid state code in GSTIN',
        field: 'gstin',
        value: gstin,
        suggestion: 'Please verify the GSTIN with your business registration'
      })
    }
  }

  private validateReturnPeriod(returnPeriod: string, errors: ValidationError[], warnings: ValidationWarning[]): void {
    // Validate format (YYYY-MM)
    const periodRegex = /^\d{4}-\d{2}$/
    if (!periodRegex.test(returnPeriod)) {
      errors.push({
        code: 'INVALID_PERIOD_FORMAT',
        message: 'Return period must be in YYYY-MM format',
        severity: 'ERROR',
        field: 'returnPeriod',
        value: returnPeriod
      })
      return
    }

    // Validate month (1-12)
    const [year, month] = returnPeriod.split('-').map(Number)
    if (month < 1 || month > 12) {
      errors.push({
        code: 'INVALID_MONTH',
        message: 'Month must be between 1 and 12',
        severity: 'ERROR',
        field: 'returnPeriod',
        value: returnPeriod
      })
    }

    // Validate year (not too far in past or future)
    const currentYear = new Date().getFullYear()
    const currentMonth = new Date().getMonth() + 1
    
    if (year < currentYear - 2) {
      warnings.push({
        code: 'OLD_RETURN_PERIOD',
        message: 'Return period is more than 2 years old',
        field: 'returnPeriod',
        value: returnPeriod,
        suggestion: 'Consider filing annual return instead'
      })
    }

    if (year > currentYear + 1) {
      errors.push({
        code: 'FUTURE_RETURN_PERIOD',
        message: 'Return period cannot be in the future',
        severity: 'ERROR',
        field: 'returnPeriod',
        value: returnPeriod
      })
    }
  }

  private async getInvoicesForPeriod(businessId: string, returnPeriod: string): Promise<Invoice[]> {
    const [year, month] = returnPeriod.split('-').map(Number)
    const startDate = new Date(year, month - 1, 1)
    const endDate = new Date(year, month, 0)

    const invoices = await db.invoice.findMany({
      where: {
        businessId,
        invoiceDate: {
          gte: startDate,
          lte: endDate
        },
        status: {
          in: [InvoiceStatus.PAID, InvoiceStatus.PARTIALLY_PAID]
        }
      },
      include: {
        items: true,
        customer: true
      }
    })

    return invoices as Invoice[]
  }

  private async validateGSTR1(
    business: any, 
    invoices: Invoice[], 
    errors: ValidationError[], 
    warnings: ValidationWarning[]
  ): Promise<void> {
    // Check if there are any invoices
    if (invoices.length === 0) {
      warnings.push({
        code: 'NO_INVOICES',
        message: 'No invoices found for this period',
        suggestion: 'If you had no business activity, you may still need to file a nil return'
      })
      return
    }

    // Validate each invoice
    for (const invoice of invoices) {
      this.validateInvoice(invoice, errors, warnings)
    }

    // Check for B2B invoices with missing GSTIN
    const b2bInvoices = invoices.filter(inv => inv.customer?.gstin && inv.customer?.gstin !== '')
    const b2bInvoicesWithoutGstin = b2bInvoices.filter(inv => !inv.customer?.gstin || inv.customer?.gstin === '')
    
    if (b2bInvoicesWithoutGstin.length > 0) {
      errors.push({
        code: 'MISSING_GSTIN_B2B',
        message: `${b2bInvoicesWithoutGstin.length} B2B invoices missing customer GSTIN`,
        severity: 'ERROR',
        suggestion: 'Add GSTIN for all B2B customers'
      })
    }

    // Validate invoice numbers
    const invoiceNumbers = invoices.map(inv => inv.invoiceNumber)
    const duplicateInvoiceNumbers = invoiceNumbers.filter((num, index) => 
      invoiceNumbers.indexOf(num) !== index
    )
    
    if (duplicateInvoiceNumbers.length > 0) {
      errors.push({
        code: 'DUPLICATE_INVOICE_NUMBERS',
        message: 'Duplicate invoice numbers found',
        severity: 'ERROR',
        suggestion: 'Ensure all invoice numbers are unique'
      })
    }

    // Validate tax rates
    const invalidTaxRateInvoices = invoices.filter(inv => {
      return inv.items.some(item => {
        const totalRate = item.cgstRate + item.sgstRate + item.igstRate
        return totalRate > 28 || totalRate < 0
      })
    })
    
    if (invalidTaxRateInvoices.length > 0) {
      errors.push({
        code: 'INVALID_TAX_RATES',
        message: `${invalidTaxRateInvoices.length} invoices have invalid tax rates`,
        severity: 'ERROR',
        suggestion: 'Tax rates should be between 0% and 28%'
      })
    }
  }

  private async validateGSTR3B(
    business: any, 
    invoices: Invoice[], 
    errors: ValidationError[], 
    warnings: ValidationWarning[]
  ): Promise<void> {
    // GSTR-3B specific validations
    const totalTaxableValue = invoices.reduce((sum, inv) => sum + inv.subTotal, 0)
    const totalTax = invoices.reduce((sum, inv) => sum + inv.cgstAmount + inv.sgstAmount + inv.igstAmount, 0)

    // Check for negative values
    if (totalTaxableValue < 0) {
      errors.push({
        code: 'NEGATIVE_TAXABLE_VALUE',
        message: 'Total taxable value cannot be negative',
        severity: 'ERROR'
      })
    }

    if (totalTax < 0) {
      errors.push({
        code: 'NEGATIVE_TAX_AMOUNT',
        message: 'Total tax amount cannot be negative',
        severity: 'ERROR'
      })
    }

    // Validate ITC availability (basic check)
    // In a real implementation, this would check against purchase records
    if (totalTax > 100000 && invoices.length > 10) {
      warnings.push({
        code: 'ITC_RECOMMENDATION',
        message: 'High tax liability detected - ensure Input Tax Credit is properly claimed',
        suggestion: 'Review your purchase invoices for eligible ITC'
      })
    }
  }

  private async validateGSTR9(
    business: any, 
    invoices: Invoice[], 
    errors: ValidationError[], 
    warnings: ValidationWarning[]
  ): Promise<void> {
    // GSTR-9 specific validations (annual return)
    const [year] = invoices[0]?.invoiceDate?.toISOString().split('-') || [new Date().getFullYear().toString()]
    
    // Check if it's the right time for GSTR-9 (after March 31)
    const currentYear = new Date().getFullYear()
    const currentMonth = new Date().getMonth() + 1
    
    if (currentMonth < 4 && parseInt(year) === currentYear - 1) {
      warnings.push({
        code: 'EARLY_GSTR9_FILING',
        message: 'GSTR-9 can only be filed after the end of the financial year',
        suggestion: 'Wait until April 1st to file GSTR-9'
      })
    }

    // Validate data consistency across the year
    const monthlyInvoices = this.groupInvoicesByMonth(invoices)
    const monthsWithData = Object.keys(monthlyInvoices).length
    
    if (monthsWithData < 12) {
      warnings.push({
        code: 'INCOMPLETE_YEAR_DATA',
        message: `Data available for only ${monthsWithData} months out of 12`,
        suggestion: 'Ensure you have data for all months of the financial year'
      })
    }
  }

  private validateInvoice(invoice: Invoice, errors: ValidationError[], warnings: ValidationWarning[]): void {
    // Validate invoice date
    if (!invoice.invoiceDate) {
      errors.push({
        code: 'MISSING_INVOICE_DATE',
        message: 'Invoice date is required',
        severity: 'ERROR',
        field: 'invoiceDate'
      })
    }

    // Validate invoice number
    if (!invoice.invoiceNumber || invoice.invoiceNumber.trim() === '') {
      errors.push({
        code: 'MISSING_INVOICE_NUMBER',
        message: 'Invoice number is required',
        severity: 'ERROR',
        field: 'invoiceNumber'
      })
    }

    // Validate invoice items
    if (!invoice.items || invoice.items.length === 0) {
      errors.push({
        code: 'MISSING_INVOICE_ITEMS',
        message: 'Invoice must have at least one item',
        severity: 'ERROR',
        field: 'items'
      })
    }

    // Validate invoice items
    invoice.items.forEach((item, index) => {
      if (!item.description || item.description.trim() === '') {
        errors.push({
          code: 'MISSING_ITEM_DESCRIPTION',
          message: `Item ${index + 1} description is required`,
          severity: 'ERROR',
          field: `items[${index}].description`
        })
      }

      if (item.quantity <= 0) {
        errors.push({
          code: 'INVALID_ITEM_QUANTITY',
          message: `Item ${index + 1} quantity must be greater than 0`,
          severity: 'ERROR',
          field: `items[${index}].quantity`
        })
      }

      if (item.unitPrice < 0) {
        errors.push({
          code: 'INVALID_ITEM_PRICE',
          message: `Item ${index + 1} unit price cannot be negative`,
          severity: 'ERROR',
          field: `items[${index}].unitPrice`
        })
      }
    })

    // Validate place of supply
    if (!invoice.placeOfSupply || invoice.placeOfSupply.trim() === '') {
      errors.push({
        code: 'MISSING_PLACE_OF_SUPPLY',
        message: 'Place of supply is required',
        severity: 'ERROR',
        field: 'placeOfSupply'
      })
    }
  }

  private async validateTaxCalculations(
    businessId: string,
    returnPeriod: string,
    returnType: GstReturnType,
    errors: ValidationError[],
    warnings: ValidationWarning[]
  ): Promise<void> {
    // Get existing calculation if any
    const calculation = await db.gstCalculation.findFirst({
      where: {
        businessId,
        returnPeriod,
        returnType
      }
    })

    if (!calculation) {
      warnings.push({
        code: 'NO_CALCULATION_FOUND',
        message: 'No tax calculation found for this return',
        suggestion: 'Run tax calculation before filing'
      })
      return
    }

    // Validate calculation amounts
    if (calculation.totalTaxPayable < 0) {
      errors.push({
        code: 'NEGATIVE_TAX_PAYABLE',
        message: 'Tax payable cannot be negative',
        severity: 'ERROR'
      })
    }

    if (calculation.totalPayable < 0) {
      errors.push({
        code: 'NEGATIVE_TOTAL_PAYABLE',
        message: 'Total payable cannot be negative',
        severity: 'ERROR'
      })
    }

    // Check for unusual calculations
    if (calculation.interest > calculation.totalTaxPayable * 0.5) {
      warnings.push({
        code: 'HIGH_INTEREST',
        message: 'Interest amount is unusually high',
        suggestion: 'Check if there are any late filing issues'
      })
    }
  }

  private async validateDuplicateFiling(
    businessId: string,
    returnPeriod: string,
    returnType: GstReturnType,
    errors: ValidationError[],
    warnings: ValidationWarning[]
  ): Promise<void> {
    const existingReturn = await db.gstReturn.findFirst({
      where: {
        businessId,
        returnPeriod,
        returnType,
        status: {
          in: [GstReturnStatus.FILED, GstReturnStatus.PROCESSED]
        }
      }
    })

    if (existingReturn) {
      errors.push({
        code: 'DUPLICATE_FILING',
        message: `Return for ${returnPeriod} has already been filed`,
        severity: 'ERROR',
        suggestion: 'File a revision return if you need to make corrections'
      })
    }
  }

  private validateDeadlines(
    returnPeriod: string,
    returnType: GstReturnType,
    errors: ValidationError[],
    warnings: ValidationWarning[]
  ): void {
    const [year, month] = returnPeriod.split('-').map(Number)
    const currentDate = new Date()
    
    let dueDate: Date
    switch (returnType) {
      case GstReturnType.GSTR1:
      case GstReturnType.GSTR3B:
        // Due date: 20th of next month
        dueDate = new Date(year, month, 20)
        break
      case GstReturnType.GSTR9:
        // Due date: December 31st of the assessment year
        dueDate = new Date(parseInt(year) + 1, 11, 31)
        break
      default:
        dueDate = new Date(year, month, 20)
    }

    if (currentDate > dueDate) {
      const daysLate = Math.ceil((currentDate.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24))
      
      if (daysLate > 30) {
        errors.push({
          code: 'RETURN_OVERDUE',
          message: `Return is ${daysLate} days overdue`,
          severity: 'ERROR',
          suggestion: 'File immediately to avoid further penalties'
        })
      } else {
        warnings.push({
          code: 'RETURN_LATE',
          message: `Return is ${daysLate} days late`,
          suggestion: 'File as soon as possible'
        })
      }
    }
  }

  private groupInvoicesByMonth(invoices: Invoice[]): { [key: string]: Invoice[] } {
    const grouped: { [key: string]: Invoice[] } = {}
    
    invoices.forEach(invoice => {
      const month = invoice.invoiceDate.toISOString().substring(0, 7) // YYYY-MM
      if (!grouped[month]) {
        grouped[month] = []
      }
      grouped[month].push(invoice)
    })
    
    return grouped
  }

  private buildValidationResult(errors: ValidationError[], warnings: ValidationWarning[]): ValidationResult {
    // Calculate validation score
    const errorCount = errors.filter(e => e.severity === 'ERROR').length
    const warningCount = warnings.length
    
    let score = 100
    score -= errorCount * 20 // Each error reduces score by 20
    score -= warningCount * 5 // Each warning reduces score by 5
    score = Math.max(0, score) // Minimum score is 0

    return {
      valid: errorCount === 0,
      errors,
      warnings,
      score
    }
  }

  async saveValidationResult(
    businessId: string,
    validationResult: ValidationResult,
    validationType: ValidationType
  ): Promise<void> {
    try {
      await db.gstValidation.create({
        data: {
          userId: 'current-user-id',
          businessId,
          validationType,
          status: validationResult.valid ? ValidationStatus.VALID : ValidationStatus.INVALID,
          result: validationResult,
          errors: validationResult.errors
        }
      })
    } catch (error) {
      console.error('Error saving validation result:', error)
    }
  }

  async getValidationHistory(businessId: string, limit: number = 10): Promise<any[]> {
    try {
      const validations = await db.gstValidation.findMany({
        where: { businessId },
        orderBy: { createdAt: 'desc' },
        take: limit
      })

      return validations
    } catch (error) {
      console.error('Error getting validation history:', error)
      return []
    }
  }
}