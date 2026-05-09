'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store/store';
import { resetPayment, incrementRetryCount, setCurrentTransactionId } from '@/store/paymentSlice';
import { Transaction } from '@/types';
import { v4 as uuidv4 } from 'uuid';

export default function FailedPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { currentTransactionId, retryCount } = useSelector((state: RootState) => state.payment);
  const transactions = useSelector((state: RootState) => state.transactions.transactions);
  
  const [txn, setTxn] = useState<Transaction | null>(null);

  useEffect(() => {
    if (!currentTransactionId) {
      router.replace('/payment');
      return;
    }
    const currentTxn = transactions.find(t => t.id === currentTransactionId);
    if (currentTxn && currentTxn.status === 'FAILED') {
      setTxn(currentTxn);
    } else {
      router.replace('/payment');
    }
  }, [currentTransactionId, transactions, router]);

  if (!txn) return null;

  const handleTryAgain = () => {
    const newTxnId = `TXN-${uuidv4().split('-')[0].toUpperCase()}`;
    dispatch(incrementRetryCount());
    dispatch(setCurrentTransactionId(newTxnId));
    router.push('/processing');
  };

  const handleDifferentCard = () => {
    dispatch(resetPayment());
    router.push('/payment');
  };



  return (
    <>
      <header className="w-full px-6 py-5 flex justify-between items-center z-10">
        <div className="flex items-center gap-1">
          <span className="text-blue-500 font-bold text-xl">Secure</span>
          <span className="text-white font-bold text-xl">Pay</span>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center px-6 pt-2 pb-12 w-full max-w-md mx-auto">
        <div className="relative flex items-center justify-center w-24 h-24 mb-6">
          <div className="absolute inset-0 bg-red-500/20 rounded-full animate-pulse"></div>
          <div className="relative z-10 bg-red-500 p-4 rounded-full shadow-[0_0_30px_rgba(239,68,68,0.3)]">
            <svg className="h-10 w-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
        </div>

        <div className="text-center w-full mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">Payment Failed</h1>
          <p className="text-sm text-slate-400">Your bank declined this transaction.</p>
        </div>

        <div className="w-full bg-slate-900/60 border border-slate-800 rounded-xl p-5 mb-8">
          <div className="flex items-start gap-4">
            <div className="mt-1">
              <svg className="h-5 w-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white mb-1">Reason for failure</h3>
              <p className="text-xs text-slate-400">{txn.failureReason || 'Insufficient funds or card error. Please try a different payment method.'}</p>
            </div>
          </div>
        </div>

        <div className="w-full flex flex-col gap-3">
          <button 
            onClick={handleTryAgain}
            className="w-full py-3.5 px-4 bg-red-600 hover:bg-red-500 text-white font-medium rounded-xl transition-colors shadow-lg shadow-red-600/20 flex items-center justify-center gap-2"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Try Again
          </button>
          
          <button 
            onClick={handleDifferentCard}
            className="w-full py-3.5 px-4 bg-transparent border border-slate-700 hover:bg-slate-800 text-white font-medium rounded-xl transition-colors"
          >
            Use a Different Card
          </button>
        </div>
      </main>
    </>
  );
}
