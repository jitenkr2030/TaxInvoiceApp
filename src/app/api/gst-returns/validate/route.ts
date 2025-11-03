import { NextRequest, NextResponse } from 'next/server'
import { GstValidationService } from '@/lib/gst-validation-service'
import { GstReturnType } from '@/types'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { businessId, returnPeriod, returnType, forceValidation = false } = body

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

    const validationService = new GstValidationService()
    const validationResult = await validationService.validateGstReturn({
      businessId,
      returnPeriod,
      returnType,
      forceValidation
    })

    // Save validation result
    await validationService.saveValidationResult(
      businessId,
      validationResult,
      'RETURN_VALIDATION'
    )

    return NextResponse.json({
      success: true,
      validationResult
    })

  } catch (error) {
    console.error('Error validating GST return:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}