// GST Tax Calculation Engine
// Handles automatic GST calculations, return preparation, and compliance

export interface GSTCalculationInput {
  invoices: Array<{
    id: string
    invoiceDate: Date
    placeOfSupply: string
    reverseCharge: boolean
    items: Array<{
      description: string
      quantity: number
      unitPrice: number
      cgstRate: number
      sgstRate: number
      igstRate: number
      cessRate: number
      hsnCode?: string
      sacCode?: string
    }>
  }>
  businessState: string
  inputTaxCredits: Array<{
    id: string
    supplierGSTIN: string
    invoiceDate: Date
    igstAmount: number
    cgstAmount: number
    sgstAmount: number
    cessAmount: number
    isEligible: boolean
  }>
  previousPeriodData?: {
    closingBalance: number
    carryForwardITC: number
  }
}

export interface GSTCalculationResult {
  period: string
  businessState: string
  // Output Tax Liability
  outputTax: {
    cgstAmount: number
    sgstAmount: number
    igstAmount: number
    cessAmount: number
    totalOutputTax: number
  }
  // Input Tax Credit
  inputTaxCredit: {
    eligibleITC: number
    ineligibleITC: number
    totalITC: number
    itcBreakdown: {
      cgst: number
      sgst: number
      igst: number
      cess: number
    }
  }
  // Net Tax Liability
  netTaxLiability: {
    cgstPayable: number
    sgstPayable: number
    igstPayable: number
    cessPayable: number
    totalPayable: number
  }
  // Adjustments and Setoffs
  adjustments: {
    igstSetoffToCGST: number
    igstSetoffToSGST: number
    cgstSetoffToIGST: number
    sgstSetoffToIGST: number
  }
  // Final Tax Payable
  finalTaxPayable: {
    cgst: number
    sgst: number
    igst: number
    cess: number
    total: number
  }
  // Turnover and Value Details
  turnoverDetails: {
    totalTurnover: number
    taxableTurnover: number
    exemptTurnover: number
    nilRatedTurnover: number
    nonGSTTurnover: number
  }
  // Compliance Metrics
  compliance: {
    gstr1Eligible: boolean
    gstr3bEligible: boolean
    lateFilingApplicable: boolean
    interestApplicable: boolean
    penaltyApplicable: boolean
  }
  // Validation Results
  validation: {
    isValid: boolean
    errors: Array<{
      type: string
      message: string
      severity: 'error' | 'warning' | 'info'
    }>
    warnings: Array<{
      type: string
      message: string
    }>
  }
}

export class GSTCalculationEngine {
  private taxRates = {
    cgst: { min: 0, max: 28 },
    sgst: { min: 0, max: 28 },
    igst: { min: 0, max: 28 },
    cess: { min: 0, max: 144 }
  }

  private stateCodes = [
    'AN', 'AP', 'AR', 'AS', 'BR', 'CH', 'CG', 'DD', 'DN', 'GA', 'GJ', 'HR', 'HP', 'JH', 'JK', 'KA', 'KL', 'LA', 'LD', 'MH', 'ML', 'MN', 'MP', 'MZ', 'NL', 'OD', 'PB', 'PY', 'RJ', 'SK', 'TN', 'TR', 'TS', 'UK', 'UP', 'WB'
  ]

  private unionTerritories = ['AN', 'CH', 'DD', 'DN', 'LA', 'LD']

  calculateGST(input: GSTCalculationInput): GSTCalculationResult {
    const result: GSTCalculationResult = {
      period: this.getPeriodFromDate(input.invoices[0]?.invoiceDate || new Date()),
      businessState: input.businessState,
      outputTax: {
        cgstAmount: 0,
        sgstAmount: 0,
        igstAmount: 0,
        cessAmount: 0,
        totalOutputTax: 0
      },
      inputTaxCredit: {
        eligibleITC: 0,
        ineligibleITC: 0,
        totalITC: 0,
        itcBreakdown: {
          cgst: 0,
          sgst: 0,
          igst: 0,
          cess: 0
        }
      },
      netTaxLiability: {
        cgstPayable: 0,
        sgstPayable: 0,
        igstPayable: 0,
        cessPayable: 0,
        totalPayable: 0
      },
      adjustments: {
        igstSetoffToCGST: 0,
        igstSetoffToSGST: 0,
        cgstSetoffToIGST: 0,
        sgstSetoffToIGST: 0
      },
      finalTaxPayable: {
        cgst: 0,
        sgst: 0,
        igst: 0,
        cess: 0,
        total: 0
      },
      turnoverDetails: {
        totalTurnover: 0,
        taxableTurnover: 0,
        exemptTurnover: 0,
        nilRatedTurnover: 0,
        nonGSTTurnover: 0
      },
      compliance: {
        gstr1Eligible: true,
        gstr3bEligible: true,
        lateFilingApplicable: false,
        interestApplicable: false,
        penaltyApplicable: false
      },
      validation: {
        isValid: true,
        errors: [],
        warnings: []
      }
    }

    // Calculate output tax from invoices
    for (const invoice of input.invoices) {
      for (const item of invoice.items) {
        const itemAmount = item.quantity * item.unitPrice
        
        // Determine if inter-state or intra-state
        const isInterState = this.isInterStateTransaction(invoice.placeOfSupply, input.businessState)
        
        if (isInterState) {
          // IGST applicable
          const igstAmount = (itemAmount * item.igstRate) / 100
          result.outputTax.igstAmount += igstAmount
          result.outputTax.cessAmount += (itemAmount * item.cessRate) / 100
        } else {
          // CGST + SGST applicable
          const cgstAmount = (itemAmount * item.cgstRate) / 100
          const sgstAmount = (itemAmount * item.sgstRate) / 100
          result.outputTax.cgstAmount += cgstAmount
          result.outputTax.sgstAmount += sgstAmount
          result.outputTax.cessAmount += (itemAmount * item.cessRate) / 100
        }

        // Update turnover details
        result.turnoverDetails.totalTurnover += itemAmount
        if (item.cgstRate > 0 || item.sgstRate > 0 || item.igstRate > 0) {
          result.turnoverDetails.taxableTurnover += itemAmount
        } else {
          result.turnoverDetails.exemptTurnover += itemAmount
        }
      }
    }

    // Calculate total output tax
    result.outputTax.totalOutputTax = 
      result.outputTax.cgstAmount + 
      result.outputTax.sgstAmount + 
      result.outputTax.igstAmount + 
      result.outputTax.cessAmount

    // Calculate input tax credit
    for (const itc of input.inputTaxCredits) {
      if (itc.isEligible) {
        result.inputTaxCredit.eligibleITC += itc.igstAmount + itc.cgstAmount + itc.sgstAmount + itc.cessAmount
        result.inputTaxCredit.itcBreakdown.igst += itc.igstAmount
        result.inputTaxCredit.itcBreakdown.cgst += itc.cgstAmount
        result.inputTaxCredit.itcBreakdown.sgst += itc.sgstAmount
        result.inputTaxCredit.itcBreakdown.cess += itc.cessAmount
      } else {
        result.inputTaxCredit.ineligibleITC += itc.igstAmount + itc.cgstAmount + itc.sgstAmount + itc.cessAmount
      }
    }

    result.inputTaxCredit.totalITC = result.inputTaxCredit.eligibleITC

    // Calculate net tax liability
    result.netTaxLiability.cgstPayable = Math.max(0, result.outputTax.cgstAmount - result.inputTaxCredit.itcBreakdown.cgst)
    result.netTaxLiability.sgstPayable = Math.max(0, result.outputTax.sgstAmount - result.inputTaxCredit.itcBreakdown.sgst)
    result.netTaxLiability.igstPayable = Math.max(0, result.outputTax.igstAmount - result.inputTaxCredit.itcBreakdown.igst)
    result.netTaxLiability.cessPayable = Math.max(0, result.outputTax.cessAmount - result.inputTaxCredit.itcBreakdown.cess)
    result.netTaxLiability.totalPayable = 
      result.netTaxLiability.cgstPayable + 
      result.netTaxLiability.sgstPayable + 
      result.netTaxLiability.igstPayable + 
      result.netTaxLiability.cessPayable

    // Apply setoff rules as per GST law
    this.applySetoffRules(result)

    // Validate the calculation
    this.validateCalculation(result, input)

    return result
  }

  private applySetoffRules(result: GSTCalculationResult): void {
    // Rule 1: IGST can be set off against CGST/SGST/IGST
    // Rule 2: CGST can be set off against CGST/IGST
    // Rule 3: SGST can be set off against SGST/IGST
    // Rule 4: Cess can only be set off against cess

    const availableIGST = result.netTaxLiability.igstPayable
    const availableCGST = result.netTaxLiability.cgstPayable
    const availableSGST = result.netTaxLiability.sgstPayable
    const availableITCIGST = result.inputTaxCredit.itcBreakdown.igst
    const availableITCCGST = result.inputTaxCredit.itcBreakdown.cgst
    const availableITCSGST = result.inputTaxCredit.itcBreakdown.sgst

    // Setoff IGST ITC first
    let remainingITCIGST = availableITCIGST

    // Setoff IGST ITC against IGST liability
    const igstSetoff = Math.min(availableIGST, remainingITCIGST)
    result.adjustments.igstSetoffToIGST = igstSetoff
    remainingITCIGST -= igstSetoff

    // Setoff remaining IGST ITC against CGST liability
    const igstToCGST = Math.min(availableCGST, remainingITCIGST)
    result.adjustments.igstSetoffToCGST = igstToCGST
    remainingITCIGST -= igstToCGST

    // Setoff remaining IGST ITC against SGST liability
    const igstToSGST = Math.min(availableSGST, remainingITCIGST)
    result.adjustments.igstSetoffToSGST = igstToSGST

    // Setoff CGST ITC against CGST liability
    const cgstSetoff = Math.min(availableCGST - igstToCGST, availableITCCGST)
    result.adjustments.cgstSetoffToIGST = Math.min(cgstSetoff, availableITCCGST - cgstSetoff)

    // Setoff SGST ITC against SGST liability
    const sgstSetoff = Math.min(availableSGST - igstToSGST, availableITCSGST)
    result.adjustments.sgstSetoffToIGST = Math.min(sgstSetoff, availableITCSGST - sgstSetoff)

    // Calculate final tax payable
    result.finalTaxPayable.cgst = Math.max(0, availableCGST - igstToCGST - result.adjustments.cgstSetoffToIGST)
    result.finalTaxPayable.sgst = Math.max(0, availableSGST - igstToSGST - result.adjustments.sgstSetoffToIGST)
    result.finalTaxPayable.igst = Math.max(0, availableIGST - igstSetoff)
    result.finalTaxPayable.cess = result.netTaxLiability.cessPayable
    result.finalTaxPayable.total = 
      result.finalTaxPayable.cgst + 
      result.finalTaxPayable.sgst + 
      result.finalTaxPayable.igst + 
      result.finalTaxPayable.cess
  }

  private validateCalculation(result: GSTCalculationResult, input: GSTCalculationInput): void {
    // Validate tax rates
    for (const invoice of input.invoices) {
      for (const item of invoice.items) {
        if (item.cgstRate < 0 || item.cgstRate > this.taxRates.cgst.max) {
          result.validation.errors.push({
            type: 'INVALID_TAX_RATE',
            message: `CGST rate ${item.cgstRate}% is invalid for item "${item.description}"`,
            severity: 'error'
          })
          result.validation.isValid = false
        }

        if (item.sgstRate < 0 || item.sgstRate > this.taxRates.sgst.max) {
          result.validation.errors.push({
            type: 'INVALID_TAX_RATE',
            message: `SGST rate ${item.sgstRate}% is invalid for item "${item.description}"`,
            severity: 'error'
          })
          result.validation.isValid = false
        }

        if (item.igstRate < 0 || item.igstRate > this.taxRates.igst.max) {
          result.validation.errors.push({
            type: 'INVALID_TAX_RATE',
            message: `IGST rate ${item.igstRate}% is invalid for item "${item.description}"`,
            severity: 'error'
          })
          result.validation.isValid = false
        }
      }
    }

    // Validate place of supply
    if (!this.stateCodes.includes(input.businessState)) {
      result.validation.errors.push({
        type: 'INVALID_STATE',
        message: `Business state "${input.businessState}" is invalid`,
        severity: 'error'
      })
      result.validation.isValid = false
    }

    // Check for negative tax payable
    if (result.finalTaxPayable.total < 0) {
      result.validation.warnings.push({
        type: 'NEGATIVE_TAX',
        message: 'Final tax payable is negative. Please check input tax credit calculations.'
      })
    }

    // Check for high ITC utilization
    const itcUtilization = result.inputTaxCredit.totalITC / result.outputTax.totalOutputTax
    if (itcUtilization > 1.5) {
      result.validation.warnings.push({
        type: 'HIGH_ITC_UTILIZATION',
        message: `Input tax credit utilization is ${Math.round(itcUtilization * 100)}% of output tax. Please verify ITC eligibility.`
      })
    }
  }

  private isInterStateTransaction(placeOfSupply: string, businessState: string): boolean {
    if (!placeOfSupply || !businessState) return false
    
    // Extract state codes
    const supplyState = placeOfSupply.split('-')[0]?.trim().toUpperCase()
    const businessStateCode = businessState.toUpperCase()
    
    // If states are different, it's inter-state
    return supplyState !== businessStateCode
  }

  private getPeriodFromDate(date: Date): string {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
  }

  // Calculate late fees and interest
  calculateLateFiling(result: GSTCalculationResult, filingDate: Date, dueDate: Date): {
    daysLate: number;
    interest: {
      cgst: number;
      sgst: number;
      igst: number;
      cess: number;
      total: number;
    };
    penalty: {
      amount: number;
      description: string;
    };
  } {
    const daysLate = Math.max(0, Math.ceil((filingDate.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24)))
    
    const interest = {
      cgst: 0,
      sgst: 0,
      igst: 0,
      cess: 0,
      total: 0
    }

    if (daysLate > 0) {
      // 18% per annum interest
      const dailyRate = 18 / 365 / 100
      const totalTax = result.finalTaxPayable.total
      
      interest.total = totalTax * dailyRate * daysLate
      
      // Distribute interest proportionally
      if (totalTax > 0) {
        interest.cgst = (result.finalTaxPayable.cgst / totalTax) * interest.total
        interest.sgst = (result.finalTaxPayable.sgst / totalTax) * interest.total
        interest.igst = (result.finalTaxPayable.igst / totalTax) * interest.total
        interest.cess = (result.finalTaxPayable.cess / totalTax) * interest.total
      }
    }

    return {
      daysLate,
      interest,
      penalty: {
        // Late fee: ₹100 per day, max ₹10,000
        amount: Math.min(100 * daysLate, 10000),
        description: 'Late filing fee'
      }
    }
  }

  // Generate GSTR-1 data
  generateGSTR1Data(result: GSTCalculationResult) {
    return {
      b2b: [], // Business to business invoices
      b2cl: [], // Business to consumer (large) invoices
      b2cs: [], // Business to consumer (small) invoices
      exp: [], // Export invoices
      at: [], // Attract invoices
      txp: [], // Tax payable (composition dealer)
      nil: [], // Nil rated invoices
      doc_issue: {
        doc_det: [],
        doc_adv: []
      },
      hsn: [],
      summary: {
        total_invoice_value: result.turnoverDetails.totalTurnover,
        total_cgst: result.outputTax.cgstAmount,
        total_sgst: result.outputTax.sgstAmount,
        total_igst: result.outputTax.igstAmount,
        total_cess: result.outputTax.cessAmount
      }
    }
  }

  // Generate GSTR-3B data
  generateGSTR3BData(result: GSTCalculationResult) {
    return {
      3_1: {
        itc_avl: result.inputTaxCredit.totalITC,
        itc_rev: 0,
        itc_net: result.inputTaxCredit.eligibleITC,
        itc_inelg: result.inputTaxCredit.ineligibleITC
      },
      3_2: {
        iamt: result.outputTax.igstAmount,
        camt: result.outputTax.cgstAmount,
        samt: result.outputTax.sgstAmount,
        csamt: result.outputTax.cessAmount
      },
      4: {
        iamt: result.adjustments.igstSetoffToIGST,
        camt: result.adjustments.cgstSetoffToIGST,
        samt: result.adjustments.sgstSetoffToIGST,
        csamt: 0
      },
      5: {
        iamt: result.adjustments.igstSetoffToCGST,
        camt: result.adjustments.igstSetoffToSGST,
        samt: 0,
        csamt: 0
      },
      6: {
        tax_payable: result.finalTaxPayable.total,
        interest: 0,
        penalty: 0,
        fee: 0,
        total: result.finalTaxPayable.total
      }
    }
  }
}

// Export singleton instance
export const gstCalculationEngine = new GSTCalculationEngine()