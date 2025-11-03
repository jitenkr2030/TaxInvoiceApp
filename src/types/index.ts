// Core User and Business Types
export interface User {
  id: string
  email: string
  name?: string
  createdAt: Date
  updatedAt: Date
  // Relations
  businesses?: Business[]
  invoices?: Invoice[]
  customers?: Customer[]
  products?: Product[]
  scannedInvoices?: ScannedInvoice[]
  subscriptions?: Subscription[]
  payments?: Payment[]
  usage?: Usage[]
  transactions?: Transaction[]
  gstReturns?: GstReturn[]
  gstCalculations?: GstCalculation[]
  gstReturnPayments?: GstReturnPayment[]
  gstFilingLogs?: GstFilingLog[]
  gstCompliance?: GstCompliance[]
  ewayBills?: EWayBill[]
  gstValidations?: GstValidation[]
}

export interface Business {
  id: string
  name: string
  gstin: string
  address: string
  state: string
  phone?: string
  email?: string
  logo?: string
  userId: string
  createdAt: Date
  updatedAt: Date
  user: User
  products?: Product[]
  invoices?: Invoice[]
  gstReturns?: GstReturn[]
  gstCalculations?: GstCalculation[]
  gstCompliance?: GstCompliance[]
  ewayBills?: EWayBill[]
  gstValidations?: GstValidation[]
  gstReturnPayments?: GstReturnPayment[]
}

// Customer and Product Types
export interface Customer {
  id: string
  name: string
  email?: string
  phone?: string
  gstin?: string
  address?: string
  state?: string
  userId: string
  createdAt: Date
  updatedAt: Date
  user: User
  invoices?: Invoice[]
}

export interface Product {
  id: string
  name: string
  description?: string
  hsnCode?: string
  sacCode?: string
  unit: string
  price: number
  cgstRate: number
  sgstRate: number
  igstRate: number
  cessRate: number
  stock: number
  businessId: string
  userId: string
  createdAt: Date
  updatedAt: Date
  business: Business
  user: User
  items?: InvoiceItem[]
}

// Invoice Types
export enum InvoiceStatus {
  DRAFT,
  SENT,
  PAID,
  PARTIALLY_PAID,
  OVERDUE,
  CANCELLED
}

export enum InvoiceType {
  TAX_INVOICE,
  BILL_OF_SUPPLY,
  EXPORT_INVOICE,
  DEBIT_NOTE,
  CREDIT_NOTE
}

export interface InvoiceItem {
  id: string
  description: string
  quantity: number
  unitPrice: number
  discount: number
  cgstRate: number
  sgstRate: number
  igstRate: number
  cessRate: number
  amount: number
  invoiceId: string
  productId?: string
  createdAt: Date
  updatedAt: Date
  invoice: Invoice
  product?: Product
}

export interface Invoice {
  id: string
  invoiceNumber: string
  invoiceDate: Date
  dueDate?: Date
  poNumber?: string
  status: InvoiceStatus
  type: InvoiceType
  placeOfSupply: string
  reverseCharge: boolean
  subTotal: number
  cgstAmount: number
  sgstAmount: number
  igstAmount: number
  cessAmount: number
  totalAmount: number
  roundOff: number
  finalAmount: number
  notes?: string
  terms?: string
  businessId: string
  customerId?: string
  userId: string
  subscriptionId?: string
  createdAt: Date
  updatedAt: Date
  business: Business
  customer?: Customer
  user: User
  subscription?: Subscription
  items: InvoiceItem[]
  payments?: Payment[]
  transactions?: Transaction[]
  ewayBills?: EWayBill[]
}

// Scanned Invoice Types
export enum ScanStatus {
  PENDING,
  PROCESSING,
  COMPLETED,
  FAILED
}

export interface ScannedInvoice {
  id: string
  fileName: string
  fileUrl: string
  extractedData?: any
  status: ScanStatus
  confidence?: number
  userId: string
  createdAt: Date
  updatedAt: Date
  user: User
}

// Payment and Billing Types
export enum SubscriptionStatus {
  ACTIVE,
  CANCELLED,
  PAST_DUE,
  UNPAID,
  TRIALING
}

export enum Interval {
  DAILY,
  WEEKLY,
  MONTHLY,
  YEARLY
}

export enum PaymentStatus {
  PENDING,
  COMPLETED,
  FAILED,
  CANCELLED,
  REFUNDED
}

export enum TransactionType {
  INVOICE_GENERATION,
  SUBSCRIPTION,
  ADD_ON,
  REFUND,
  CREDIT
}

export enum TransactionStatus {
  PENDING,
  COMPLETED,
  FAILED,
  CANCELLED
}

export enum PaymentMethod {
  CASH,
  BANK_TRANSFER,
  CHEQUE,
  UPI,
  CARD,
  ONLINE
}

export interface Plan {
  id: string
  name: string
  description?: string
  price: number
  currency: string
  interval: Interval
  invoiceLimit: number
  features?: any
  isActive: boolean
  stripePriceId?: string
  createdAt: Date
  updatedAt: Date
  subscriptions?: Subscription[]
}

export interface Subscription {
  id: string
  userId: string
  planId: string
  status: SubscriptionStatus
  currentPeriodStart: Date
  currentPeriodEnd: Date
  cancelAtPeriodEnd: boolean
  stripeSubscriptionId?: string
  stripeCustomerId?: string
  createdAt: Date
  updatedAt: Date
  user: User
  plan: Plan
  invoices?: Invoice[]
  payments?: Payment[]
}

export interface Payment {
  id: string
  userId: string
  subscriptionId?: string
  invoiceId?: string
  amount: number
  currency: string
  status: PaymentStatus
  stripePaymentIntentId?: string
  stripeInvoiceId?: string
  description?: string
  metadata?: any
  createdAt: Date
  updatedAt: Date
  user: User
  subscription?: Subscription
  invoice?: Invoice[]
}

export interface Usage {
  id: string
  userId: string
  period: string
  invoiceCount: number
  scanCount: number
  createdAt: Date
  updatedAt: Date
  user: User
}

export interface Transaction {
  id: string
  userId: string
  invoiceId: string
  type: TransactionType
  amount: number
  currency: string
  status: TransactionStatus
  description?: string
  metadata?: any
  createdAt: Date
  user: User
  invoice: Invoice
}

// GST Return Types
export enum GstReturnType {
  GSTR1,
  GSTR3B,
  GSTR9,
  GSTR9C
}

export enum GstReturnStatus {
  DRAFT,
  READY_TO_FILE,
  FILED,
  PROCESSED,
  REJECTED,
  NOT_FILED,
  ERROR
}

export enum GstFilingAction {
  PREPARE_RETURN,
  VALIDATE_RETURN,
  FILE_RETURN,
  GET_STATUS,
  DOWNLOAD_ACKNOWLEDGEMENT
}

export enum GstFilingStatus {
  PENDING,
  IN_PROGRESS,
  COMPLETED,
  FAILED
}

export enum GstTaxType {
  CGST,
  SGST,
  IGST,
  CESS,
  PENALTY,
  INTEREST,
  LATE_FEE
}

export enum PaymentMode {
  CASH,
  CHEQUE,
  ONLINE,
  NEFT,
  RTGS,
  UPI
}

export enum GstPaymentStatus {
  PENDING,
  INITIATED,
  PAID,
  FAILED,
  VERIFIED
}

export interface GstReturn {
  id: string
  userId: string
  businessId: string
  returnPeriod: string
  returnType: GstReturnType
  gstr1Status: GstReturnStatus
  gstr3bStatus: GstReturnStatus
  gstr1Data?: any
  gstr3bData?: any
  filingDate?: Date
  acknowledgementNumber?: string
  arnNumber?: string
  taxAmount: number
  interestAmount: number
  penaltyAmount: number
  totalAmount: number
  paymentStatus: PaymentStatus
  paymentId?: string
  errorDetails?: any
  notes?: string
  status: GstReturnStatus
  createdAt: Date
  updatedAt: Date
  user: User
  business: Business
  payments: GstReturnPayment[]
  gstFilingLogs: GstFilingLog[]
}

export interface GstReturnPayment {
  id: string
  gstReturnId: string
  userId: string
  businessId: string
  amount: number
  currency: string
  status: GstPaymentStatus
  challanNumber?: string
  cpin?: string
  paymentDate?: Date
  bankName?: string
  transactionRef?: string
  taxType: GstTaxType
  paymentMode: PaymentMode
  metadata?: any
  createdAt: Date
  updatedAt: Date
  gstReturn: GstReturn
  user: User
  business: Business
}

export interface GstCalculation {
  id: string
  userId: string
  businessId: string
  returnPeriod: string
  returnType: GstReturnType
  
  // Turnover Details
  totalTurnover: number
  taxableTurnover: number
  exemptTurnover: number
  nilRatedTurnover: number
  nonGSTTurnover: number
  
  // Output Tax Details
  cgstOutput: number
  sgstOutput: number
  igstOutput: number
  cessOutput: number
  
  // Input Tax Credit (ITC)
  cgstInput: number
  sgstInput: number
  igstInput: number
  cessInput: number
  itcAvailable: number
  itcUtilized: number
  itcReversed: number
  
  // Tax Payable
  cgstPayable: number
  sgstPayable: number
  igstPayable: number
  cessPayable: number
  totalTaxPayable: number
  
  // Late Fees and Interest
  lateFee: number
  interest: number
  penalty: number
  totalPayable: number
  
  // Settlement
  taxPaid: number
  balancePayable: number
  refundClaimed: number
  
  calculationData?: any
  createdAt: Date
  updatedAt: Date
  user: User
  business: Business
}

export interface GstFilingLog {
  id: string
  userId: string
  gstReturnId: string
  action: GstFilingAction
  status: GstFilingStatus
  request?: any
  response?: any
  error?: string
  createdAt: Date
  user: User
  gstReturn: GstReturn
}

// GST Compliance and Validation Types
export enum ComplianceStatus {
  COMPLIANT,
  OVERDUE,
  NON_COMPLIANT,
  PENDING_FILING,
  UNDER_SCRUTINY
}

export enum EWayBillStatus {
  ACTIVE,
  EXPIRED,
  CANCELLED,
  PART_B_UPDATED,
  GENERATED
}

export enum ValidationType {
  GSTIN_VALIDATION,
  INVOICE_VALIDATION,
  RETURN_VALIDATION,
  PAYMENT_VALIDATION
}

export enum ValidationStatus {
  PENDING,
  VALID,
  INVALID,
  ERROR
}

export interface GstCompliance {
  id: string
  userId: string
  businessId: string
  gstin: string
  returnType: GstReturnType
  filingPeriod: string
  status: ComplianceStatus
  lastFiled?: Date
  nextDue: Date
  daysRemaining: number
  outstandingTax: number
  interestDue: number
  penaltyDue: number
  totalDue: number
  jsonData?: any
  createdAt: Date
  updatedAt: Date
  user: User
  business: Business
}

export interface EWayBill {
  id: string
  userId: string
  businessId: string
  invoiceId: string
  ewayBillNumber?: string
  validUntil?: Date
  status: EWayBillStatus
  distance?: number
  vehicleNumber?: string
  transporterId?: string
  transporterName?: string
  fromState?: string
  toState?: string
  generatedDate?: Date
  jsonData?: any
  createdAt: Date
  updatedAt: Date
  user: User
  business: Business
  invoice: Invoice
}

export interface GstValidation {
  id: string
  userId: string
  businessId: string
  gstin?: string
  validationType: ValidationType
  status: ValidationStatus
  result?: any
  errors?: any
  createdAt: Date
  updatedAt: Date
  user: User
  business: Business
}

// Input Types for API
export interface CreateInvoiceInput {
  customerId?: string
  invoiceDate: Date
  dueDate?: Date
  poNumber?: string
  placeOfSupply: string
  reverseCharge: boolean
  notes?: string
  terms?: string
  items: Omit<InvoiceItem, 'id' | 'invoiceId' | 'createdAt' | 'updatedAt' | 'invoice' | 'product'>[]
}

export interface CreateCustomerInput {
  name: string
  email?: string
  phone?: string
  gstin?: string
  address?: string
  state?: string
}

export interface CreateProductInput {
  name: string
  description?: string
  hsnCode?: string
  sacCode?: string
  unit: string
  price: number
  cgstRate: number
  sgstRate: number
  igstRate: number
  cessRate: number
  stock: number
  businessId: string
}

export interface CreateSubscriptionInput {
  planId: string
  paymentMethodId: string
}

export interface CreatePaymentInput {
  amount: number
  currency?: string
  description?: string
  metadata?: any
}

export interface CheckoutSessionInput {
  planId: string
  successUrl: string
  cancelUrl: string
}

// Calculation Types
export interface InvoiceCalculation {
  subTotal: number
  cgstAmount: number
  sgstAmount: number
  igstAmount: number
  cessAmount: number
  totalAmount: number
  roundOff: number
  finalAmount: number
}

export interface GstCalculationInput {
  businessId: string
  returnPeriod: string
  invoices: Invoice[]
  inputTaxCredits?: InputTaxCredit[]
}

export interface InputTaxCredit {
  id: string
  supplierGstin: string
  invoiceNumber: string
  invoiceDate: Date
  taxAmount: number
  igstAmount: number
  cgstAmount: number
  sgstAmount: number
  cessAmount: number
  itcAvailable: boolean
}

export interface GstCalculationResult {
  taxableValue: number
  cgstAmount: number
  sgstAmount: number
  igstAmount: number
  cessAmount: number
  totalTax: number
  inputTaxCredit: number
  taxPayable: number
  refund: number
  interest: number
  penalty: number
  lateFee: number
  totalPayable: number
}

// Filing Types
export interface PrepareReturnInput {
  businessId: string
  returnPeriod: string
  returnType: GstReturnType
}

export interface FileReturnInput {
  gstReturnId: string
  paymentMethodId?: string
  autoPay: boolean
}

export interface GstFilingResult {
  success: boolean
  acknowledgementNumber?: string
  arnNumber?: string
  error?: string
  referenceNumber?: string
}