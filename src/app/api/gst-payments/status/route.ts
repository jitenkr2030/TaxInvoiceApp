import { NextRequest, NextResponse } from 'next/server'
import { GstPaymentService } from '@/lib/gst-payment-service'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const paymentId = searchParams.get('paymentId')

    if (!paymentId) {
      return NextResponse.json(
        { error: 'Missing required parameter: paymentId' },
        { status: 400 }
      )
    }

    const paymentService = new GstPaymentService()
    const result = await paymentService.getPaymentStatus(paymentId)

    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      status: result.status,
      challanNumber: result.challanNumber,
      cpin: result.cpin,
      paymentDate: result.paymentDate
    })

  } catch (error) {
    console.error('Error getting payment status:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}