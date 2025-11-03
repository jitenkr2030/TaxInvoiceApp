import { NextRequest, NextResponse } from 'next/server'
import { GstFilingService } from '@/lib/gst-filing-service'
import { GstReturnType } from '@/types'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const businessId = searchParams.get('businessId')
    const returnType = searchParams.get('returnType') as GstReturnType

    if (!businessId) {
      return NextResponse.json(
        { error: 'Missing required parameter: businessId' },
        { status: 400 }
      )
    }

    const filingService = new GstFilingService()
    const history = await filingService.getReturnHistory(
      businessId, 
      returnType || undefined
    )

    return NextResponse.json({
      success: true,
      history
    })

  } catch (error) {
    console.error('Error getting GST return history:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}