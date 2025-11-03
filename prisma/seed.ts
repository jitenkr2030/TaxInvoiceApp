import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create demo user
  const user = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      email: 'demo@example.com',
      name: 'Demo User',
    },
  })

  // Create demo business
  const business = await prisma.business.upsert({
    where: { gstin: '27ABCDE1234F1Z5' },
    update: {},
    create: {
      name: 'ABC Enterprises',
      gstin: '27ABCDE1234F1Z5',
      address: '123 Business Park, Mumbai, Maharashtra 400001',
      state: 'Maharashtra',
      phone: '+91 9876543210',
      email: 'info@abcenterprises.com',
      userId: user.id,
    },
  })

  // Create demo customers
  const customers = await Promise.all([
    prisma.customer.upsert({
      where: { id: 'customer-1' },
      update: {},
      create: {
        id: 'customer-1',
        name: 'XYZ Solutions Pvt Ltd',
        email: 'contact@xyzsolutions.com',
        phone: '+91 9876543211',
        gstin: '29FGHIJ5678K2L6',
        address: '456 Tech Park, Bangalore, Karnataka 560001',
        state: 'Karnataka',
        userId: user.id,
      },
    }),
    prisma.customer.upsert({
      where: { id: 'customer-2' },
      update: {},
      create: {
        id: 'customer-2',
        name: 'PQR Industries',
        email: 'info@pqrindustries.com',
        phone: '+91 9876543212',
        gstin: '07MNOPQ9012R3S7',
        address: '789 Industrial Area, Delhi 110001',
        state: 'Delhi',
        userId: user.id,
      },
    }),
    prisma.customer.upsert({
      where: { id: 'customer-3' },
      update: {},
      create: {
        id: 'customer-3',
        name: 'Retail Store Chain',
        email: 'orders@retailstore.com',
        phone: '+91 9876543213',
        address: '321 Shopping Mall, Pune, Maharashtra 411001',
        state: 'Maharashtra',
        userId: user.id,
      },
    }),
  ])

  // Create demo products
  const products = await Promise.all([
    prisma.product.upsert({
      where: { id: 'product-1' },
      update: {},
      create: {
        id: 'product-1',
        name: 'Laptop - Dell Inspiron',
        description: 'High-performance laptop for business use',
        hsnCode: '84713010',
        unit: 'PCS',
        price: 45000,
        cgstRate: 9,
        sgstRate: 9,
        igstRate: 0,
        cessRate: 0,
        stock: 50,
        businessId: business.id,
        userId: user.id,
      },
    }),
    prisma.product.upsert({
      where: { id: 'product-2' },
      update: {},
      create: {
        id: 'product-2',
        name: 'Office Chair - Ergonomic',
        description: 'Comfortable ergonomic office chair',
        hsnCode: '94013010',
        unit: 'PCS',
        price: 8500,
        cgstRate: 9,
        sgstRate: 9,
        igstRate: 0,
        cessRate: 0,
        stock: 100,
        businessId: business.id,
        userId: user.id,
      },
    }),
    prisma.product.upsert({
      where: { id: 'product-3' },
      update: {},
      create: {
        id: 'product-3',
        name: 'Printer - HP LaserJet',
        description: 'High-quality laser printer for office',
        hsnCode: '84433110',
        unit: 'PCS',
        price: 25000,
        cgstRate: 18,
        sgstRate: 18,
        igstRate: 0,
        cessRate: 0,
        stock: 25,
        businessId: business.id,
        userId: user.id,
      },
    }),
    prisma.product.upsert({
      where: { id: 'product-4' },
      update: {},
      create: {
        id: 'product-4',
        name: 'Software License - Microsoft Office',
        description: 'Annual subscription for Microsoft Office 365',
        sacCode: '998313',
        unit: 'PCS',
        price: 12000,
        cgstRate: 18,
        sgstRate: 18,
        igstRate: 0,
        cessRate: 0,
        stock: 0,
        businessId: business.id,
        userId: user.id,
      },
    }),
  ])

  // Create demo invoices
  const invoices = await Promise.all([
    prisma.invoice.upsert({
      where: { invoiceNumber: 'INV-2024-001' },
      update: {},
      create: {
        invoiceNumber: 'INV-2024-001',
        invoiceDate: new Date('2024-01-15'),
        dueDate: new Date('2024-01-30'),
        poNumber: 'PO-2024-001',
        status: 'PAID',
        type: 'TAX_INVOICE',
        placeOfSupply: 'Maharashtra',
        reverseCharge: false,
        subTotal: 100000,
        cgstAmount: 9000,
        sgstAmount: 9000,
        igstAmount: 0,
        cessAmount: 0,
        totalAmount: 118000,
        roundOff: 0,
        finalAmount: 118000,
        notes: 'Payment due within 15 days',
        terms: 'All prices are inclusive of taxes',
        businessId: business.id,
        customerId: customers[0].id,
        userId: user.id,
      },
    }),
    prisma.invoice.upsert({
      where: { invoiceNumber: 'INV-2024-002' },
      update: {},
      create: {
        invoiceNumber: 'INV-2024-002',
        invoiceDate: new Date('2024-01-20'),
        dueDate: new Date('2024-02-04'),
        poNumber: 'PO-2024-002',
        status: 'PARTIALLY_PAID',
        type: 'TAX_INVOICE',
        placeOfSupply: 'Karnataka',
        reverseCharge: false,
        subTotal: 150000,
        cgstAmount: 13500,
        sgstAmount: 13500,
        igstAmount: 0,
        cessAmount: 0,
        totalAmount: 177000,
        roundOff: 0,
        finalAmount: 177000,
        notes: '50% advance payment received',
        terms: 'Delivery within 7 days',
        businessId: business.id,
        customerId: customers[1].id,
        userId: user.id,
      },
    }),
    prisma.invoice.upsert({
      where: { invoiceNumber: 'INV-2024-003' },
      update: {},
      create: {
        invoiceNumber: 'INV-2024-003',
        invoiceDate: new Date('2024-02-01'),
        dueDate: new Date('2024-02-16'),
        status: 'OVERDUE',
        type: 'TAX_INVOICE',
        placeOfSupply: 'Delhi',
        reverseCharge: false,
        subTotal: 80000,
        cgstAmount: 14400,
        sgstAmount: 0,
        igstAmount: 14400,
        cessAmount: 0,
        totalAmount: 108800,
        roundOff: 0,
        finalAmount: 108800,
        notes: 'Urgent delivery required',
        terms: 'Net 30 days',
        businessId: business.id,
        customerId: customers[2].id,
        userId: user.id,
      },
    }),
  ])

  // Create demo invoice items
  await Promise.all([
    // Items for INV-2024-001
    prisma.invoiceItem.upsert({
      where: { id: 'item-1-1' },
      update: {},
      create: {
        id: 'item-1-1',
        description: 'Laptop - Dell Inspiron (2 units)',
        quantity: 2,
        unitPrice: 45000,
        discount: 0,
        cgstRate: 9,
        sgstRate: 9,
        igstRate: 0,
        cessRate: 0,
        amount: 90000,
        invoiceId: invoices[0].id,
        productId: products[0].id,
      },
    }),
    prisma.invoiceItem.upsert({
      where: { id: 'item-1-2' },
      update: {},
      create: {
        id: 'item-1-2',
        description: 'Office Chair - Ergonomic (2 units)',
        quantity: 2,
        unitPrice: 5000,
        discount: 0,
        cgstRate: 9,
        sgstRate: 9,
        igstRate: 0,
        cessRate: 0,
        amount: 10000,
        invoiceId: invoices[0].id,
        productId: products[1].id,
      },
    }),
    // Items for INV-2024-002
    prisma.invoiceItem.upsert({
      where: { id: 'item-2-1' },
      update: {},
      create: {
        id: 'item-2-1',
        description: 'Printer - HP LaserJet (5 units)',
        quantity: 5,
        unitPrice: 25000,
        discount: 0,
        cgstRate: 18,
        sgstRate: 18,
        igstRate: 0,
        cessRate: 0,
        amount: 125000,
        invoiceId: invoices[1].id,
        productId: products[2].id,
      },
    }),
    prisma.invoiceItem.upsert({
      where: { id: 'item-2-2' },
      update: {},
      create: {
        id: 'item-2-2',
        description: 'Software License - Microsoft Office (2 units)',
        quantity: 2,
        unitPrice: 12500,
        discount: 1000,
        cgstRate: 18,
        sgstRate: 18,
        igstRate: 0,
        cessRate: 0,
        amount: 25000,
        invoiceId: invoices[1].id,
        productId: products[3].id,
      },
    }),
    // Items for INV-2024-003
    prisma.invoiceItem.upsert({
      where: { id: 'item-3-1' },
      update: {},
      create: {
        id: 'item-3-1',
        description: 'Laptop - Dell Inspiron (1 unit)',
        quantity: 1,
        unitPrice: 40000,
        discount: 0,
        cgstRate: 18,
        sgstRate: 0,
        igstRate: 18,
        cessRate: 0,
        amount: 40000,
        invoiceId: invoices[2].id,
        productId: products[0].id,
      },
    }),
    prisma.invoiceItem.upsert({
      where: { id: 'item-3-2' },
      update: {},
      create: {
        id: 'item-3-2',
        description: 'Office Chair - Ergonomic (8 units)',
        quantity: 8,
        unitPrice: 5000,
        discount: 0,
        cgstRate: 18,
        sgstRate: 0,
        igstRate: 18,
        cessRate: 0,
        amount: 40000,
        invoiceId: invoices[2].id,
        productId: products[1].id,
      },
    }),
  ])

  // Create demo GST returns
  const gstReturns = await Promise.all([
    prisma.gstReturn.upsert({
      where: { 
        id: 'gst-return-1'
      },
      update: {},
      create: {
        id: 'gst-return-1',
        businessId: business.id,
        userId: user.id,
        returnPeriod: '2024-01',
        returnType: 'GSTR1',
        gstr1Status: 'FILED',
        gstr3bStatus: 'FILED',
        status: 'FILED',
        filingDate: new Date('2024-02-15'),
        acknowledgementNumber: 'ARN123456789',
        gstr1Data: {
          b2b: [],
          b2cl: [],
          b2cs: [],
          exp: [],
          at: [],
          txp: [],
          docIssue: []
        },
        gstr3bData: {
          gstin: business.gstin,
          legalName: business.name,
          tradeName: business.name,
          month: '01',
          year: '2024',
          outwardSupply: {
            taxableValue: 250000,
            integratedTax: 0,
            centralTax: 22500,
            stateUtTax: 22500,
            cess: 0
          },
          inwardSupplyReverse: {
            taxableValue: 0,
            integratedTax: 0,
            centralTax: 0,
            stateUtTax: 0,
            cess: 0
          },
          itcAvailable: {
            integratedTax: 0,
            centralTax: 5000,
            stateUtTax: 5000,
            cess: 0
          },
          itcReversal: {
            integratedTax: 0,
            centralTax: 0,
            stateUtTax: 0,
            cess: 0
          },
          itcNet: {
            integratedTax: 0,
            centralTax: 5000,
            stateUtTax: 5000,
            cess: 0
          },
          taxLiability: {
            integratedTax: 0,
            centralTax: 17500,
            stateUtTax: 17500,
            cess: 0
          },
          taxPaid: {
            integratedTax: 0,
            centralTax: 17500,
            stateUtTax: 17500,
            cess: 0
          },
          interest: 0,
          lateFee: 0,
          totalTaxPayable: 35000
        }
      },
    }),
    prisma.gstReturn.upsert({
      where: { 
        id: 'gst-return-2'
      },
      update: {},
      create: {
        id: 'gst-return-2',
        businessId: business.id,
        userId: user.id,
        returnPeriod: '2024-01',
        returnType: 'GSTR3B',
        gstr1Status: 'FILED',
        gstr3bStatus: 'FILED',
        status: 'FILED',
        filingDate: new Date('2024-02-15'),
        acknowledgementNumber: 'ARN987654321',
        gstr1Data: {
          b2b: [],
          b2cl: [],
          b2cs: [],
          exp: [],
          at: [],
          txp: [],
          docIssue: []
        },
        gstr3bData: {
          gstin: business.gstin,
          legalName: business.name,
          tradeName: business.name,
          month: '01',
          year: '2024',
          outwardSupply: {
            taxableValue: 250000,
            integratedTax: 0,
            centralTax: 22500,
            stateUtTax: 22500,
            cess: 0
          },
          inwardSupplyReverse: {
            taxableValue: 0,
            integratedTax: 0,
            centralTax: 0,
            stateUtTax: 0,
            cess: 0
          },
          itcAvailable: {
            integratedTax: 0,
            centralTax: 5000,
            stateUtTax: 5000,
            cess: 0
          },
          itcReversal: {
            integratedTax: 0,
            centralTax: 0,
            stateUtTax: 0,
            cess: 0
          },
          itcNet: {
            integratedTax: 0,
            centralTax: 5000,
            stateUtTax: 5000,
            cess: 0
          },
          taxLiability: {
            integratedTax: 0,
            centralTax: 17500,
            stateUtTax: 17500,
            cess: 0
          },
          taxPaid: {
            integratedTax: 0,
            centralTax: 17500,
            stateUtTax: 17500,
            cess: 0
          },
          interest: 0,
          lateFee: 0,
          totalTaxPayable: 35000
        }
      },
    }),
    prisma.gstReturn.upsert({
      where: { 
        id: 'gst-return-3'
      },
      update: {},
      create: {
        id: 'gst-return-3',
        businessId: business.id,
        userId: user.id,
        returnPeriod: '2024-02',
        returnType: 'GSTR1',
        gstr1Status: 'READY_TO_FILE',
        gstr3bStatus: 'DRAFT',
        status: 'READY_TO_FILE',
      },
    }),
  ])

  // Create demo GST calculations
  await Promise.all([
    prisma.gstCalculation.upsert({
      where: { 
        id: 'gst-calculation-1'
      },
      update: {},
      create: {
        id: 'gst-calculation-1',
        businessId: business.id,
        userId: user.id,
        returnPeriod: '2024-01',
        returnType: 'GSTR1',
        totalTurnover: 250000,
        taxableTurnover: 250000,
        exemptTurnover: 0,
        nilRatedTurnover: 0,
        nonGSTTurnover: 0,
        cgstOutput: 22500,
        sgstOutput: 22500,
        igstOutput: 0,
        cessOutput: 0,
        cgstInput: 5000,
        sgstInput: 5000,
        igstInput: 0,
        cessInput: 0,
        itcAvailable: 10000,
        itcUtilized: 10000,
        itcReversed: 0,
        cgstPayable: 17500,
        sgstPayable: 17500,
        igstPayable: 0,
        cessPayable: 0,
        totalTaxPayable: 35000,
        lateFee: 0,
        interest: 0,
        penalty: 0,
        totalPayable: 35000,
        taxPaid: 35000,
        balancePayable: 0,
        refundClaimed: 0,
      },
    }),
    prisma.gstCalculation.upsert({
      where: { 
        id: 'gst-calculation-2'
      },
      update: {},
      create: {
        id: 'gst-calculation-2',
        businessId: business.id,
        userId: user.id,
        returnPeriod: '2024-01',
        returnType: 'GSTR3B',
        totalTurnover: 250000,
        taxableTurnover: 250000,
        exemptTurnover: 0,
        nilRatedTurnover: 0,
        nonGSTTurnover: 0,
        cgstOutput: 22500,
        sgstOutput: 22500,
        igstOutput: 0,
        cessOutput: 0,
        cgstInput: 5000,
        sgstInput: 5000,
        igstInput: 0,
        cessInput: 0,
        itcAvailable: 10000,
        itcUtilized: 10000,
        itcReversed: 0,
        cgstPayable: 17500,
        sgstPayable: 17500,
        igstPayable: 0,
        cessPayable: 0,
        totalTaxPayable: 35000,
        lateFee: 0,
        interest: 0,
        penalty: 0,
        totalPayable: 35000,
        taxPaid: 35000,
        balancePayable: 0,
        refundClaimed: 0,
      },
    }),
  ])

  // Create demo GST payments
  await Promise.all([
    prisma.gstReturnPayment.upsert({
      where: { id: 'payment-1' },
      update: {},
      create: {
        id: 'payment-1',
        gstReturnId: gstReturns[0].id,
        userId: user.id,
        businessId: business.id,
        amount: 35000,
        currency: 'INR',
        status: 'PAID',
        challanNumber: 'CHAL202401001',
        cpin: 'CPIN123456789',
        paymentDate: new Date('2024-02-15'),
        bankName: 'State Bank of India',
        transactionRef: 'TXN123456789',
        taxType: 'CGST',
        paymentMode: 'ONLINE',
      },
    }),
    prisma.gstReturnPayment.upsert({
      where: { id: 'payment-2' },
      update: {},
      create: {
        id: 'payment-2',
        gstReturnId: gstReturns[1].id,
        userId: user.id,
        businessId: business.id,
        amount: 35000,
        currency: 'INR',
        status: 'PAID',
        challanNumber: 'CHAL202401002',
        cpin: 'CPIN987654321',
        paymentDate: new Date('2024-02-15'),
        bankName: 'State Bank of India',
        transactionRef: 'TXN987654321',
        taxType: 'SGST',
        paymentMode: 'ONLINE',
      },
    }),
  ])

  // Create demo GST filing logs
  await Promise.all([
    prisma.gstFilingLog.upsert({
      where: { id: 'log-1' },
      update: {},
      create: {
        id: 'log-1',
        userId: user.id,
        gstReturnId: gstReturns[0].id,
        action: 'PREPARE_RETURN',
        status: 'COMPLETED',
        request: { businessId: business.id, returnPeriod: '2024-01', returnType: 'GSTR1' },
        response: { success: true, message: 'Return prepared successfully' },
      },
    }),
    prisma.gstFilingLog.upsert({
      where: { id: 'log-2' },
      update: {},
      create: {
        id: 'log-2',
        userId: user.id,
        gstReturnId: gstReturns[0].id,
        action: 'VALIDATE_RETURN',
        status: 'COMPLETED',
        request: { gstReturnId: gstReturns[0].id },
        response: { valid: true, score: 95 },
      },
    }),
    prisma.gstFilingLog.upsert({
      where: { id: 'log-3' },
      update: {},
      create: {
        id: 'log-3',
        userId: user.id,
        gstReturnId: gstReturns[0].id,
        action: 'FILE_RETURN',
        status: 'COMPLETED',
        request: { gstReturnId: gstReturns[0].id, autoPay: true },
        response: { 
          success: true, 
          acknowledgementNumber: 'ARN123456789',
          message: 'Return filed successfully' 
        },
      },
    }),
  ])

  console.log('✅ Database seeded successfully!')
  console.log('📊 Demo data created:')
  console.log(`   - User: ${user.name} (${user.email})`)
  console.log(`   - Business: ${business.name} (${business.gstin})`)
  console.log(`   - Customers: ${customers.length}`)
  console.log(`   - Products: ${products.length}`)
  console.log(`   - Invoices: ${invoices.length}`)
  console.log(`   - GST Returns: ${gstReturns.length}`)
  console.log(`   - Payments: ${2}`)
  console.log(`   - Filing Logs: ${3}`)
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })