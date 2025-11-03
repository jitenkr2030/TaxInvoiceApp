import { NextRequest, NextResponse } from 'next/server'
import { GstFilingService } from '@/lib/gst-filing-service'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const gstReturnId = searchParams.get('gstReturnId')

    if (!gstReturnId) {
      return NextResponse.json(
        { error: 'Missing required parameter: gstReturnId' },
        { status: 400 }
      )
    }

    const filingService = new GstFilingService()
    const result = await filingService.getReturnStatus(gstReturnId)

    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      status: result.status,
      acknowledgementNumber: result.acknowledgementNumber
    })

  } catch (error) {
    console.error('Error getting GST return status:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}