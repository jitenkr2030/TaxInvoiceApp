import { NextRequest, NextResponse } from 'next/server'
import { GstFilingService } from '@/lib/gst-filing-service'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const businessId = searchParams.get('businessId')

    if (!businessId) {
      return NextResponse.json(
        { error: 'Missing required parameter: businessId' },
        { status: 400 }
      )
    }

    const filingService = new GstFilingService()
    const pendingReturns = await filingService.getPendingReturns(businessId)

    return NextResponse.json({
      success: true,
      pendingReturns
    })

  } catch (error) {
    console.error('Error getting pending GST returns:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}