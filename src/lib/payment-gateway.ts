// Mock payment gateway integration
// In a real implementation, this would use Stripe, Razorpay, or another payment processor

export interface PaymentGatewayConfig {
  apiKey: string
  environment: 'test' | 'production'
  currency: string
}

export interface PaymentIntent {
  id: string
  amount: number
  currency: string
  status: 'requires_payment_method' | 'requires_confirmation' | 'succeeded' | 'canceled'
  clientSecret?: string
}

export interface PaymentMethod {
  id: string
  type: 'card' | 'upi' | 'net_banking'
  last4?: string
  brand?: string
  expiryMonth?: number
  expiryYear?: number
}

export class PaymentGateway {
  private config: PaymentGatewayConfig

  constructor(config: PaymentGatewayConfig) {
    this.config = config
  }

  // Create a payment intent
  async createPaymentIntent(amount: number, metadata?: Record<string, string>): Promise<PaymentIntent> {
    // Mock implementation - in real app this would call Stripe API
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: `pi_${Math.random().toString(36).substr(2, 9)}`,
          amount,
          currency: this.config.currency,
          status: 'requires_payment_method',
          clientSecret: `pi_${Math.random().toString(36).substr(2, 9)}_secret_${Math.random().toString(36).substr(2, 9)}`
        })
      }, 1000)
    })
  }

  // Confirm payment intent
  async confirmPaymentIntent(paymentIntentId: string, paymentMethodId: string): Promise<PaymentIntent> {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: paymentIntentId,
          amount: 1000, // Mock amount
          currency: this.config.currency,
          status: 'succeeded'
        })
      }, 1500)
    })
  }

  // Create payment method
  async createPaymentMethod(paymentMethodData: {
    type: 'card'
    card: {
      number: string
      exp_month: number
      exp_year: number
      cvc: string
    }
  }): Promise<PaymentMethod> {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: `pm_${Math.random().toString(36).substr(2, 9)}`,
          type: 'card',
          last4: paymentMethodData.card.number.slice(-4),
          brand: 'visa',
          expiryMonth: paymentMethodData.card.exp_month,
          expiryYear: paymentMethodData.card.exp_year
        })
      }, 800)
    })
  }

  // Create customer
  async createCustomer(email: string, name?: string): Promise<{ id: string; email: string }> {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: `cus_${Math.random().toString(36).substr(2, 9)}`,
          email
        })
      }, 600)
    })
  }

  // Create subscription
  async createSubscription(
    customerId: string,
    priceId: string,
    paymentMethodId: string
  ): Promise<{ id: string; status: string; current_period_end: number }> {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: `sub_${Math.random().toString(36).substr(2, 9)}`,
          status: 'active',
          current_period_end: Date.now() + 30 * 24 * 60 * 60 * 1000 // 30 days from now
        })
      }, 1200)
    })
  }

  // Cancel subscription
  async cancelSubscription(subscriptionId: string): Promise<{ id: string; status: string }> {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: subscriptionId,
          status: 'canceled'
        })
      }, 800)
    })
  }

  // Get payment methods for customer
  async getPaymentMethods(customerId: string): Promise<PaymentMethod[]> {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: `pm_${Math.random().toString(36).substr(2, 9)}`,
            type: 'card',
            last4: '4242',
            brand: 'visa',
            expiryMonth: 12,
            expiryYear: 2025
          }
        ])
      }, 500)
    })
  }

  // Handle webhook events
  async handleWebhook(event: {
    type: string
    data: any
  }): Promise<{ received: boolean; processed: boolean }> {
    // Mock webhook handler
    console.log('Processing webhook event:', event.type)
    return {
      received: true,
      processed: true
    }
  }
}

// Initialize payment gateway
export const paymentGateway = new PaymentGateway({
  apiKey: process.env.STRIPE_API_KEY || 'pk_test_mock',
  environment: process.env.NODE_ENV === 'production' ? 'production' : 'test',
  currency: 'INR'
})

// Utility functions
export const formatAmount = (amount: number, currency = 'INR'): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2
  }).format(amount / 100) // Stripe amounts are in cents
}

export const validateCard = (cardNumber: string): boolean => {
  // Simple Luhn algorithm implementation
  const cleaned = cardNumber.replace(/\s/g, '')
  let sum = 0
  let isEven = false

  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned[i])

    if (isEven) {
      digit *= 2
      if (digit > 9) {
        digit -= 9
      }
    }

    sum += digit
    isEven = !isEven
  }

  return sum % 10 === 0
}

export const getCardType = (cardNumber: string): string => {
  const cleaned = cardNumber.replace(/\s/g, '')
  
  if (cleaned.startsWith('4')) return 'visa'
  if (cleaned.startsWith('5')) return 'mastercard'
  if (cleaned.startsWith('3')) return 'amex'
  if (cleaned.startsWith('6')) return 'discover'
  
  return 'unknown'
}