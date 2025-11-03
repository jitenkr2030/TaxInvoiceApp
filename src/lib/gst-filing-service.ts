import { db } from '@/lib/db'
import { GstReturnEngine, GstReturnCalculationInput } from './gst-return-engine'
import { 
  GstReturnType, 
  GstReturnStatus, 
  GstFilingAction, 
  GstFilingStatus,
  GstCalculationResult,
  GSTR1Data,
  GSTR3BData
} from '@/types'

export interface GstFilingInput {
  businessId: string
  returnPeriod: string
  returnType: GstReturnType
  autoPay?: boolean
  paymentMethodId?: string
}

export interface GstFilingResult {
  success: boolean
  gstReturnId?: string
  acknowledgementNumber?: string
  arnNumber?: string
  error?: string
  validationErrors?: string[]
  paymentStatus?: string
}

export class GstFilingService {
  async prepareReturn(input: GstFilingInput): Promise<GstFilingResult> {
    try {
      // Check if return already exists
      const existingReturn = await db.gstReturn.findFirst({
        where: {
          businessId: input.businessId,
          returnPeriod: input.returnPeriod,
          returnType: input.returnType
        }
      })

      if (existingReturn) {
        return {
          success: false,
          error: `Return for ${input.returnPeriod} already exists`
        }
      }

      // Calculate GST return
      const engine = new GstReturnEngine({
        businessId: input.businessId,
        returnPeriod: input.returnPeriod,
        returnType: input.returnType
      })

      const calculationResult = await engine.calculateGstReturn()

      // Prepare return data
      let returnData: any
      if (input.returnType === GstReturnType.GSTR1) {
        returnData = await engine.prepareGSTR1Data()
      } else if (input.returnType === GstReturnType.GSTR3B) {
        returnData = await engine.prepareGSTR3BData()
      }

      // Validate return data
      const validation = await engine.validateReturnData(returnData)
      if (!validation.valid) {
        return {
          success: false,
          validationErrors: validation.errors
        }
      }

      // Create GST return record
      const gstReturn = await db.gstReturn.create({
        data: {
          businessId: input.businessId,
          userId: 'current-user-id', // This should come from auth context
          returnPeriod: input.returnPeriod,
          returnType: input.returnType,
          status: GstReturnStatus.READY_TO_FILE,
          gstr1Data: input.returnType === GstReturnType.GSTR1 ? returnData : null,
          gstr3bData: input.returnType === GstReturnType.GSTR3B ? returnData : null
        }
      })

      // Create calculation record
      await db.gstCalculation.create({
        data: {
          userId: 'current-user-id',
          businessId: input.businessId,
          returnPeriod: input.returnPeriod,
          returnType: input.returnType,
          totalTurnover: calculationResult.taxableValue,
          taxableTurnover: calculationResult.taxableValue,
          exemptTurnover: 0,
          nilRatedTurnover: 0,
          nonGSTTurnover: 0,
          cgstOutput: calculationResult.cgstAmount,
          sgstOutput: calculationResult.sgstAmount,
          igstOutput: calculationResult.igstAmount,
          cessOutput: calculationResult.cessAmount,
          cgstInput: 0,
          sgstInput: 0,
          igstInput: 0,
          cessInput: 0,
          itcAvailable: calculationResult.inputTaxCredit,
          itcUtilized: calculationResult.inputTaxCredit,
          itcReversed: 0,
          cgstPayable: calculationResult.cgstAmount,
          sgstPayable: calculationResult.sgstAmount,
          igstPayable: calculationResult.igstAmount,
          cessPayable: calculationResult.cessAmount,
          totalTaxPayable: calculationResult.taxPayable,
          lateFee: calculationResult.lateFee,
          interest: calculationResult.interest,
          penalty: calculationResult.penalty,
          totalPayable: calculationResult.totalPayable,
          taxPaid: 0,
          balancePayable: calculationResult.totalPayable,
          refundClaimed: calculationResult.refund,
          calculationData: calculationResult
        }
      })

      // Log the preparation
      await db.gstFilingLog.create({
        data: {
          userId: 'current-user-id',
          gstReturnId: gstReturn.id,
          action: GstFilingAction.PREPARE_RETURN,
          status: GstFilingStatus.COMPLETED,
          request: input,
          response: { gstReturnId: gstReturn.id, calculationResult }
        }
      })

      return {
        success: true,
        gstReturnId: gstReturn.id
      }

    } catch (error) {
      console.error('Error preparing GST return:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      }
    }
  }

  async fileReturn(input: GstFilingInput & { gstReturnId: string }): Promise<GstFilingResult> {
    try {
      // Get the GST return
      const gstReturn = await db.gstReturn.findUnique({
        where: { id: input.gstReturnId },
        include: { business: true }
      })

      if (!gstReturn) {
        return {
          success: false,
          error: 'GST return not found'
        }
      }

      if (gstReturn.status !== GstReturnStatus.READY_TO_FILE) {
        return {
          success: false,
          error: `Return is not ready to file. Current status: ${gstReturn.status}`
        }
      }

      // Log filing attempt
      await db.gstFilingLog.create({
        data: {
          userId: 'current-user-id',
          gstReturnId: gstReturn.id,
          action: GstFilingAction.FILE_RETURN,
          status: GstFilingStatus.IN_PROGRESS,
          request: input
        }
      })

      // Process payment if required
      const calculation = await db.gstCalculation.findFirst({
        where: {
          businessId: input.businessId,
          returnPeriod: input.returnPeriod,
          returnType: input.returnType
        }
      })

      if (!calculation) {
        return {
          success: false,
          error: 'Calculation not found'
        }
      }

      let paymentStatus = 'NOT_REQUIRED'
      if (calculation.totalPayable > 0) {
        if (input.autoPay) {
          const paymentResult = await this.processPayment({
            gstReturnId: gstReturn.id,
            amount: calculation.totalPayable,
            businessId: input.businessId,
            paymentMethodId: input.paymentMethodId
          })

          if (!paymentResult.success) {
            await db.gstFilingLog.updateMany({
              where: { gstReturnId: gstReturn.id, action: GstFilingAction.FILE_RETURN },
              data: {
                status: GstFilingStatus.FAILED,
                error: paymentResult.error
              }
            })

            return {
              success: false,
              error: paymentResult.error
            }
          }
          paymentStatus = 'PAID'
        } else {
          return {
            success: false,
            error: 'Payment required but auto-pay is disabled'
          }
        }
      }

      // Simulate filing with GST portal
      const filingResult = await this.simulateFiling(gstReturn)

      if (filingResult.success) {
        // Update GST return status
        await db.gstReturn.update({
          where: { id: gstReturn.id },
          data: {
            status: GstReturnStatus.FILED,
            filingDate: new Date(),
            acknowledgementNumber: filingResult.acknowledgementNumber
          }
        })

        // Update filing log
        await db.gstFilingLog.updateMany({
          where: { gstReturnId: gstReturn.id, action: GstFilingAction.FILE_RETURN },
          data: {
            status: GstFilingStatus.COMPLETED,
            response: filingResult
          }
        })

        return {
          success: true,
          gstReturnId: gstReturn.id,
          acknowledgementNumber: filingResult.acknowledgementNumber,
          paymentStatus
        }
      } else {
        // Update filing log with error
        await db.gstFilingLog.updateMany({
          where: { gstReturnId: gstReturn.id, action: GstFilingAction.FILE_RETURN },
          data: {
            status: GstFilingStatus.FAILED,
            error: filingResult.error
          }
        })

        return {
          success: false,
          error: filingResult.error
        }
      }

    } catch (error) {
      console.error('Error filing GST return:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      }
    }
  }

  private async processPayment(input: {
    gstReturnId: string
    amount: number
    businessId: string
    paymentMethodId?: string
  }): Promise<{ success: boolean; error?: string }> {
    try {
      // Create payment record
      const payment = await db.gstReturnPayment.create({
        data: {
          gstReturnId: input.gstReturnId,
          userId: 'current-user-id',
          businessId: input.businessId,
          amount: input.amount,
          currency: 'INR',
          status: 'PENDING',
          taxType: 'CGST' // This should be calculated based on tax breakdown
        }
      })

      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Update payment status
      await db.gstReturnPayment.update({
        where: { id: payment.id },
        data: {
          status: 'PAID',
          paymentDate: new Date(),
          challanNumber: `CHAL${Date.now()}`,
          cpin: `CPIN${Date.now()}`,
          bankName: 'Test Bank',
          transactionRef: `TXN${Date.now()}`
        }
      })

      return { success: true }

    } catch (error) {
      console.error('Error processing payment:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Payment processing failed'
      }
    }
  }

  private async simulateFiling(gstReturn: any): Promise<{ success: boolean; acknowledgementNumber?: string; error?: string }> {
    // Simulate API call to GST portal
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Simulate success (90% success rate)
    if (Math.random() > 0.1) {
      return {
        success: true,
        acknowledgementNumber: `ARN${Date.now()}${Math.floor(Math.random() * 1000)}`
      }
    } else {
      return {
        success: false,
        error: 'GST portal error: Unable to process return at this time'
      }
    }
  }

  async getReturnStatus(gstReturnId: string): Promise<{
    success: boolean
    status?: GstReturnStatus
    acknowledgementNumber?: string
    error?: string
  }> {
    try {
      const gstReturn = await db.gstReturn.findUnique({
        where: { id: gstReturnId }
      })

      if (!gstReturn) {
        return {
          success: false,
          error: 'GST return not found'
        }
      }

      return {
        success: true,
        status: gstReturn.status,
        acknowledgementNumber: gstReturn.acknowledgementNumber
      }

    } catch (error) {
      console.error('Error getting return status:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      }
    }
  }

  async getReturnHistory(businessId: string, returnType?: GstReturnType): Promise<any[]> {
    try {
      const whereClause: any = { businessId }
      if (returnType) {
        whereClause.returnType = returnType
      }

      const returns = await db.gstReturn.findMany({
        where: whereClause,
        include: {
          business: true,
          payments: true,
          gstFilingLogs: true
        },
        orderBy: { returnPeriod: 'desc' }
      })

      return returns

    } catch (error) {
      console.error('Error getting return history:', error)
      return []
    }
  }

  async getPendingReturns(businessId: string): Promise<any[]> {
    try {
      const currentDate = new Date()
      const currentMonth = currentDate.getMonth() + 1
      const currentYear = currentDate.getFullYear()
      
      // Get returns that are not filed yet for the current and previous months
      const pendingReturns = await db.gstReturn.findMany({
        where: {
          businessId,
          status: {
            in: [GstReturnStatus.DRAFT, GstReturnStatus.READY_TO_FILE]
          }
        },
        include: {
          business: true,
          calculations: true
        },
        orderBy: { returnPeriod: 'asc' }
      })

      return pendingReturns

    } catch (error) {
      console.error('Error getting pending returns:', error)
      return []
    }
  }
}