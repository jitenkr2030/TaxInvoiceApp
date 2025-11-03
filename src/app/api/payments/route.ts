import { NextRequest, NextResponse } from 'next/server'
import { paymentGateway } from '@/lib/payment-gateway'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { type, ...data } = body

    switch (type) {
      case 'create_payment_intent':
        const paymentIntent = await paymentGateway.createPaymentIntent(data.amount, data.metadata)
        return NextResponse.json({ success: true, paymentIntent })

      case 'confirm_payment':
        const confirmedPayment = await paymentGateway.confirmPaymentIntent(data.paymentIntentId, data.paymentMethodId)
        return NextResponse.json({ success: true, payment: confirmedPayment })

      case 'create_customer':
        const customer = await paymentGateway.createCustomer(data.email, data.name)
        return NextResponse.json({ success: true, customer })

      case 'create_subscription':
        const subscription = await paymentGateway.createSubscription(data.customerId, data.priceId, data.paymentMethodId)
        return NextResponse.json({ success: true, subscription })

      case 'cancel_subscription':
        const canceledSubscription = await paymentGateway.cancelSubscription(data.subscriptionId)
        return NextResponse.json({ success: true, subscription: canceledSubscription })

      case 'get_payment_methods':
        const paymentMethods = await paymentGateway.getPaymentMethods(data.customerId)
        return NextResponse.json({ success: true, paymentMethods })

      default:
        return NextResponse.json({ success: false, error: 'Invalid payment type' }, { status: 400 })
    }
  } catch (error) {
    console.error('Payment API error:', error)
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const customerId = searchParams.get('customerId')

    if (customerId) {
      const paymentMethods = await paymentGateway.getPaymentMethods(customerId)
      return NextResponse.json({ success: true, paymentMethods })
    }

    return NextResponse.json({ success: false, error: 'Missing customerId' }, { status: 400 })
  } catch (error) {
    console.error('Payment API GET error:', error)
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 })
  }
}