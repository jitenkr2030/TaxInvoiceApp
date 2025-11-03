import { NextRequest, NextResponse } from 'next/server'
import { GstFilingService } from '@/lib/gst-filing-service'
import { GstReturnType } from '@/types'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { businessId, returnPeriod, returnType } = body

    // Validate input
    if (!businessId || !returnPeriod || !returnType) {
      return NextResponse.json(
        { error: 'Missing required fields: businessId, returnPeriod, returnType' },
        { status: 400 }
      )
    }

    // Validate return type
    if (!Object.values(GstReturnType).includes(returnType)) {
      return NextResponse.json(
        { error: 'Invalid return type' },
        { status: 400 }
      )
    }

    // Validate return period format (YYYY-MM)
    const periodRegex = /^\d{4}-\d{2}$/
    if (!periodRegex.test(returnPeriod)) {
      return NextResponse.json(
        { error: 'Invalid return period format. Use YYYY-MM' },
        { status: 400 }
      )
    }

    const filingService = new GstFilingService()
    const result = await filingService.prepareReturn({
      businessId,
      returnPeriod,
      returnType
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
      message: 'GST return prepared successfully'
    })

  } catch (error) {
    console.error('Error preparing GST return:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}