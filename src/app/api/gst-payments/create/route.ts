import { NextRequest, NextResponse } from 'next/server'
import { GstPaymentService } from '@/lib/gst-payment-service'
import { GstTaxType, PaymentMode } from '@/types'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      gstReturnId, 
      amount, 
      taxType, 
      paymentMode,
      bankName,
      accountNumber,
      ifscCode,
      upiId
    } = body

    // Validate input
    if (!gstReturnId || !amount || !taxType || !paymentMode) {
      return NextResponse.json(
        { error: 'Missing required fields: gstReturnId, amount, taxType, paymentMode' },
        { status: 400 }
      )
    }

    // Validate tax type
    if (!Object.values(GstTaxType).includes(taxType)) {
      return NextResponse.json(
        { error: 'Invalid tax type' },
        { status: 400 }
      )
    }

    // Validate payment mode
    if (!Object.values(PaymentMode).includes(paymentMode)) {
      return NextResponse.json(
        { error: 'Invalid payment mode' },
        { status: 400 }
      )
    }

    // Validate amount
    if (amount <= 0) {
      return NextResponse.json(
        { error: 'Payment amount must be greater than zero' },
        { status: 400 }
      )
    }

    const paymentService = new GstPaymentService()
    const result = await paymentService.createPayment({
      gstReturnId,
      amount,
      taxType,
      paymentMode,
      bankName,
      accountNumber,
      ifscCode,
      upiId
    })

    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: 400 }
      )
    }

    return NextResponse.json({
      success: true,
      paymentId: result.paymentId,
      challanNumber: result.challanNumber,
      cpin: result.cpin,
      message: 'Payment processed successfully'
    })

  } catch (error) {
    console.error('Error creating GST payment:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}