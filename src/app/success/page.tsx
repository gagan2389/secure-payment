"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/store";
import { resetPayment } from "@/store/paymentSlice";
import { Transaction } from "@/types";

export default function SuccessPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { currentTransactionId } = useSelector(
    (state: RootState) => state.payment,
  );
  const transactions = useSelector(
    (state: RootState) => state.transactions.transactions,
  );

  const [txn, setTxn] = useState<Transaction | null>(null);

  useEffect(() => {
    if (!currentTransactionId) {
      router.replace("/payment");
      return;
    }
    const currentTxn = transactions.find((t) => t.id === currentTransactionId);
    if (currentTxn && currentTxn.status === "SUCCESS") {
      setTxn(currentTxn);
    } else {
      router.replace("/payment");
    }
  }, [currentTransactionId, transactions, router]);

  if (!txn) return null;

  const handleReturn = () => {
    dispatch(resetPayment());
    router.push("/payment");
  };

  const handleViewHistory = () => {
    dispatch(resetPayment());
    router.push("/transactions");
  };

  const dateStr = new Date(txn.timestamp).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <>
      <header className="w-full px-6 py-5 flex justify-between items-center z-10">
        <div className="flex items-center gap-1">
          <span className="text-blue-500 font-bold text-xl">Secure</span>
          <span className="text-white font-bold text-xl">Pay</span>
        </div>
        <button
          onClick={handleViewHistory}
          className="text-slate-400 hover:text-white transition-colors"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </button>
      </header>

      <main className="flex-grow flex flex-col items-center px-6 pt-2 pb-12 w-full max-w-md mx-auto">
        <div className="relative flex items-center justify-center w-24 h-24 mb-6">
          <div className="absolute inset-0 bg-emerald-500/20 rounded-full animate-pulse"></div>
          <div className="relative z-10 bg-emerald-500 p-4 rounded-full shadow-[0_0_30px_rgba(16,185,129,0.3)]">
            <svg
              className="h-10 w-10 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>

        <div className="text-center w-full mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">
            Payment Successful!
          </h1>
          <p className="text-sm text-slate-400">
            Your transaction has been processed securely.
          </p>
        </div>

        <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden mb-8 shadow-xl relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-emerald-600"></div>

          <div className="p-6">
            <div className="text-center mb-6">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1 block">
                Amount Paid
              </span>
              <div className="text-4xl font-bold text-white tracking-tight">
                ₹{txn.amount.toFixed(2)}{" "}
                <span className="text-xl text-slate-400">{txn.currency}</span>
              </div>
            </div>

            <div className="space-y-4 border-t border-slate-800 pt-6">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400">Date & Time</span>
                <span className="text-sm font-medium text-white">
                  {dateStr}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400">Transaction ID</span>
                <span className="text-sm font-mono text-white">{txn.id}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400">Payment Method</span>
                <div className="flex items-center gap-2">
                  <div className="flex items-center -space-x-1.5 opacity-80">
                    <div className="w-4 h-4 rounded-full bg-slate-400"></div>
                    <div className="w-4 h-4 rounded-full bg-slate-500"></div>
                  </div>
                  <span className="text-sm font-medium text-white">
                    •••• {txn.cardLast4}
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400">Status</span>
                <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded uppercase tracking-wider">
                  Confirmed
                </span>
              </div>
            </div>
          </div>

          <div className="w-full flex items-center mb-6">
            <div className="w-4 h-4 rounded-full bg-slate-950 -ml-2 border border-slate-800"></div>
            <div className="flex-grow border-t-2 border-dashed border-slate-800"></div>
            <div className="w-4 h-4 rounded-full bg-slate-950 -mr-2 border border-slate-800"></div>
          </div>

          <div className="px-6 pb-6 text-center">
            <div className="inline-block p-2 bg-white rounded-lg">
              <svg
                width="120"
                height="40"
                viewBox="0 0 120 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="2" height="40" fill="black" />
                <rect x="4" width="4" height="40" fill="black" />
                <rect x="10" width="2" height="40" fill="black" />
                <rect x="14" width="6" height="40" fill="black" />
                <rect x="22" width="2" height="40" fill="black" />
                <rect x="26" width="2" height="40" fill="black" />
                <rect x="30" width="8" height="40" fill="black" />
                <rect x="40" width="2" height="40" fill="black" />
                <rect x="44" width="6" height="40" fill="black" />
                <rect x="52" width="4" height="40" fill="black" />
                <rect x="58" width="2" height="40" fill="black" />
                <rect x="62" width="6" height="40" fill="black" />
                <rect x="70" width="2" height="40" fill="black" />
                <rect x="74" width="4" height="40" fill="black" />
                <rect x="80" width="2" height="40" fill="black" />
                <rect x="84" width="8" height="40" fill="black" />
                <rect x="94" width="2" height="40" fill="black" />
                <rect x="98" width="4" height="40" fill="black" />
                <rect x="104" width="2" height="40" fill="black" />
                <rect x="108" width="6" height="40" fill="black" />
                <rect x="116" width="4" height="40" fill="black" />
              </svg>
            </div>
            <p className="text-[10px] text-slate-500 font-mono mt-2 tracking-widest">
              {txn.id}
            </p>
          </div>
        </div>

        <div className="w-full flex flex-col gap-3">
          <button
            onClick={handleReturn}
            className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl transition-colors shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
          >
            Return to Merchant
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </button>
          <button
            onClick={handleViewHistory}
            className="w-full py-3.5 px-4 bg-transparent border border-slate-700 hover:bg-slate-800 text-white font-medium rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            View Transactions
          </button>
        </div>
      </main>
    </>
  );
}
