import { Queue, Worker, QueueEvents } from 'bullmq'
import { redis } from '../lib/redis'

// Queue names
export const QUEUES = {
  SYNC_TRANSACTIONS: 'sync-transactions',
  SEND_EMAIL: 'send-email',
  CALCULATE_TAX: 'calculate-tax',
  GENERATE_INVOICE: 'generate-invoice',
} as const

// Initialize queues
export const syncTransactionsQueue = new Queue(QUEUES.SYNC_TRANSACTIONS, {
  connection: redis,
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: 'exponential', delay: 1000 },
    removeOnComplete: 100,
    removeOnFail: 500,
  },
})

export const emailQueue = new Queue(QUEUES.SEND_EMAIL, {
  connection: redis,
  defaultJobOptions: {
    attempts: 5,
    backoff: { type: 'exponential', delay: 2000 },
    removeOnComplete: 50,
    removeOnFail: 200,
  },
})

export const taxCalculationQueue = new Queue(QUEUES.CALCULATE_TAX, {
  connection: redis,
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: 'fixed', delay: 5000 },
  },
})

// TODO: Register workers in separate worker files
// import './workers/sync-transactions.worker'
// import './workers/email.worker'
