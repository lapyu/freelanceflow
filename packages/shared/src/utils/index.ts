// ---------------------------------------------------------------------------
// Shared utility functions
// ---------------------------------------------------------------------------

/**
 * Format a number as currency string.
 */
export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount)
}

/**
 * Calculate what percentage of income should go to tax based on annual income.
 * Simple US freelancer bracket estimate — replace with jurisdiction-aware logic later.
 */
export function estimateTaxPercentage(annualIncome: number): number {
  if (annualIncome < 10275) return 10
  if (annualIncome < 41775) return 22
  if (annualIncome < 89075) return 24
  if (annualIncome < 170050) return 32
  return 35
}

/**
 * Generate an invoice number with prefix and zero-padded sequence.
 */
export function generateInvoiceNumber(sequence: number, prefix = 'INV'): string {
  return `${prefix}-${String(sequence).padStart(4, '0')}`
}

/**
 * Check if an invoice is past due.
 */
export function isInvoiceOverdue(dueDate: string, status: string): boolean {
  if (status === 'PAID' || status === 'CANCELLED') return false
  return new Date(dueDate) < new Date()
}
