// ---------------------------------------------------------------------------
// Shared TypeScript types — used by both web and api
// ---------------------------------------------------------------------------

export type Currency = 'USD' | 'EUR' | 'GBP' | 'CAD' | 'AUD'

export type IncomeSourceType = 'STRIPE' | 'PAYPAL' | 'WISE' | 'BANK_ACCOUNT' | 'MANUAL'

export type TransactionCategory =
  | 'INCOME'
  | 'EXPENSE'
  | 'TRANSFER'
  | 'TAX_PAYMENT'
  | 'REFUND'
  | 'OTHER'

export type BusinessOrPersonal = 'BUSINESS' | 'PERSONAL' | 'MIXED'

export type InvoiceStatus = 'DRAFT' | 'SENT' | 'VIEWED' | 'PAID' | 'OVERDUE' | 'CANCELLED'

export interface User {
  id: string
  email: string
  createdAt: string
}

export interface IncomeSource {
  id: string
  userId: string
  type: IncomeSourceType
  name: string
  createdAt: string
}

export interface Transaction {
  id: string
  userId: string
  incomeSourceId: string | null
  amount: number
  currency: Currency
  category: TransactionCategory
  businessOrPersonal: BusinessOrPersonal
  date: string
}

export interface TaxBucket {
  id: string
  userId: string
  balance: number
  targetPercentage: number
  updatedAt: string
}

export interface Invoice {
  id: string
  userId: string
  clientName: string
  clientEmail: string
  amount: number
  status: InvoiceStatus
  dueDate: string
  paidAt: string | null
  createdAt: string
}

// ---------------------------------------------------------------------------
// API Response types
// ---------------------------------------------------------------------------

export interface ApiResponse<T> {
  data: T
  message?: string
}

export interface ApiError {
  error: string
  message: string
  statusCode: number
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}
