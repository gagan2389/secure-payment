'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { addTransaction } from '@/store/transactionSlice';
import { Transaction } from '@/types';

export default function ProcessingPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { currentTransactionId, amount, currency, cardInfo, retryCount, intendedStatus } = useSelector((state: RootState) => state.payment);
  

  useEffect(() => {
    if (!currentTransactionId) {
      router.replace('/payment');
      return;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort('TIMEOUT_6S'), 6000);


    const processPayment = async () => {
      try {
        const response = await fetch('/api/pay', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ amount, currency, transactionId: currentTransactionId, retryCount, intendedStatus }),
          signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (response.status === 408) {
          throw new Error('TIMEOUT');
        }
        
        const data = await response.json();
        
        const newTxn: Transaction = {
          id: currentTransactionId,
          amount,
          currency,
          status: data.status === 'SUCCESS' ? 'SUCCESS' : 'FAILED',
          timestamp: new Date().toISOString(),
          retryCount,
          cardLast4: cardInfo.number.slice(-4),
          cardBrand: cardInfo.brand,
          cardholderName: cardInfo.name,
          failureReason: data.status === 'FAILED' ? data.message : undefined
        };
        
        dispatch(addTransaction(newTxn));
        
        if (data.status === 'SUCCESS') {
          router.push('/success');
        } else {
          router.push('/failed');
        }
        
      } catch {
        if (controller.signal.aborted && controller.signal.reason !== 'TIMEOUT_6S') return;
        
        const newTxn: Transaction = {
          id: currentTransactionId,
          amount,
          currency,
          status: 'TIMEOUT',
          timestamp: new Date().toISOString(),
          retryCount,
          cardLast4: cardInfo.number.slice(-4),
          cardBrand: cardInfo.brand,
          cardholderName: cardInfo.name,
          failureReason: 'Payment gateway timeout'
        };
        dispatch(addTransaction(newTxn));
        router.push('/timeout');
      }
    };
    
    processPayment();
    
    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [currentTransactionId, amount, currency, cardInfo, retryCount, dispatch, router]);

  return (
    <>
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }

        @keyframes pulse-glow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        .glow-effect {
          background: radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, rgba(10, 15, 29, 0) 70%);
          animation: pulse-glow 4s ease-in-out infinite;
        }

        @keyframes progress-loading {
          0% { width: 0%; }
          50% { width: 70%; }
          100% { width: 95%; }
        }
        .progress-fill {
          animation: progress-loading 10s ease-out forwards;
        }
      `}</style>
      
      <header className="w-full px-6 py-5 flex justify-between items-center z-10">
        <div className="flex items-center gap-1">
          <span className="text-blue-500 font-bold text-xl">Secure</span>
          <span className="text-white font-bold text-xl">Pay</span>
        </div>
        <div className="text-blue-500">
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center px-6 pt-4 pb-12">
        <div className="relative flex items-center justify-center w-64 h-64 mb-8">
          <div className="absolute inset-0 glow-effect rounded-full"></div>
          <div className="absolute inset-0 border-4 border-slate-800 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-t-blue-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin-slow"></div>
          <div className="relative z-10 bg-slate-900/50 p-8 rounded-full border border-slate-700 backdrop-blur-sm">
            <svg className="h-20 w-20 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
        </div>

        <div className="text-center mb-2">
          <h1 className="text-4xl font-bold tracking-tight text-white">₹{amount.toFixed(2)} <span className="text-slate-400 font-medium">{currency}</span></h1>
        </div>

        <div className="mb-10 px-4 py-1.5 bg-slate-800/60 rounded-full border border-slate-700">
          <p className="text-xs font-mono text-slate-300">TXN ID: <span className="text-white">{currentTransactionId}</span></p>
        </div>

        <div className="text-center w-full max-w-sm mb-6">
          <h2 className="text-lg font-semibold text-white mb-2">Processing your payment securely...</h2>
          <div className="flex items-center justify-center gap-2 text-slate-400">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span className="italic text-xs">Do not refresh or close the window.</span>
          </div>
        </div>

        <div className="w-full max-w-xs h-1.5 bg-slate-800 rounded-full overflow-hidden mb-12">
          <div className="h-full bg-blue-500 progress-fill rounded-full"></div>
        </div>

        <div className="w-full flex flex-col gap-4 max-w-sm">
          <div className="flex items-center gap-4 p-4 bg-slate-900/40 border border-slate-800 rounded-xl">
            <div className="flex-shrink-0 w-12 h-12 bg-slate-800/80 rounded-lg flex items-center justify-center">
              <svg className="h-6 w-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">PCI-DSS Level 1</h3>
              <p className="text-xs text-slate-400">Bank-grade security standards</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-slate-900/40 border border-slate-800 rounded-xl">
            <div className="flex-shrink-0 w-12 h-12 bg-slate-800/80 rounded-lg flex items-center justify-center">
              <svg className="h-6 w-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Instant Clearing</h3>
              <p className="text-xs text-slate-400">Real-time network confirmation</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="w-full px-6 py-8 border-t border-slate-900 bg-black/20">
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-1 opacity-80">
            <span className="text-blue-500 font-bold text-lg">Secure</span>
            <span className="text-white font-bold text-lg">Pay</span>
          </div>
          <p className="text-[10px] text-slate-500 text-center uppercase tracking-wider">
            © 2024 SecurePay. SSL Encrypted & PCI-DSS Compliant.
          </p>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-2">
            <a href="#" className="text-xs text-slate-400 hover:text-white transition-colors">Security</a>
            <a href="#" className="text-xs text-slate-400 hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-xs text-slate-400 hover:text-white transition-colors">Terms</a>
            <a href="#" className="text-xs text-slate-400 hover:text-white transition-colors">Support</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
