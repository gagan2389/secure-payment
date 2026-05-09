export type TransactionStatus = 'SUCCESS' | 'FAILED' | 'TIMEOUT' | 'PENDING';

export interface Transaction {
  id: string;
  amount: number;
  currency: string;
  status: TransactionStatus;
  timestamp: string;
  retryCount: number;
  cardLast4: string;
  cardBrand: string;
  cardholderName: string;
  failureReason?: string;
}

export interface PaymentState {
  currentTransactionId: string | null;
  amount: number;
  currency: string;
  cardInfo: {
    number: string;
    name: string;
    expiry: string;
    cvv: string;
  };
  retryCount: number;
}
