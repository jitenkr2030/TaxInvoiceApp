import { NextRequest, NextResponse } from 'next/server'
import { GstFilingService } from '@/lib/gst-filing-service'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { gstReturnId, autoPay = false, paymentMethodId } = body

    // Validate input
    if (!gstReturnId) {
      return NextResponse.json(
        { error: 'Missing required field: gstReturnId' },
        { status: 400 }
      )
    }

    const filingService = new GstFilingService()
    
    // Get the GST return to get additional required data
    const { db } = await import('@/lib/db')
    const gstReturn = await db.gstReturn.findUnique({
      where: { id: gstReturnId },
      include: { business: true }
    })

    if (!gstReturn) {
      return NextResponse.json(
        { error: 'GST return not found' },
        { status: 404 }
      )
    }

    const result = await filingService.fileReturn({
      gstReturnId,
      businessId: gstReturn.businessId,
      returnPeriod: gstReturn.returnPeriod,
      returnType: gstReturn.returnType,
      autoPay,
      paymentMethodId
    })

    if (!result.success) {
      return NextResponse.json(
        { 
          error: result.error,
          validationErrors: result.validationErrors 
        },
        { status: 400 }
      )
    }

    return NextResponse.json({
      success: true,
      gstReturnId: result.gstReturnId,
      acknowledgementNumber: result.acknowledgementNumber,
      paymentStatus: result.paymentStatus,
      message: 'GST return filed successfully'
    })

  } catch (error) {
    console.error('Error filing GST return:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}