"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Transaction } from "@/types";

export default function TransactionsPage() {
  const router = useRouter();
  const transactions = useSelector(
    (state: RootState) => state.transactions.transactions,
  );

  const [selectedTxn, setSelectedTxn] = useState<Transaction | null>(null);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const isToday =
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear();

    const timeStr = date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    if (isToday) {
      return `Today, ${timeStr}`;
    }

    const dateStr = date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    return `${dateStr}, ${timeStr}`;
  };

  const closeModal = () => setSelectedTxn(null);

  return (
    <>
      <header className="w-full px-6 py-5 flex justify-between items-center z-10 sticky top-0 bg-slate-950/80 backdrop-blur-md border-b border-slate-900">
        <button
          onClick={() => router.push("/payment")}
          className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back
        </button>
        <div className="flex items-center gap-1">
          <span className="text-blue-500 font-bold">Secure</span>
          <span className="text-white font-bold">Pay</span>
        </div>
      </header>

      <main className="flex-grow flex flex-col px-6 pt-6 pb-12 w-full max-w-md mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-white">Transactions</h1>
        </div>

        <div className="space-y-3">
          {transactions.length === 0 ? (
            <div className="text-center py-10 bg-slate-900/40 border border-slate-800 border-dashed rounded-xl">
              <svg
                className="h-10 w-10 text-slate-600 mx-auto mb-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <p className="text-slate-400 text-sm">No transactions found.</p>
            </div>
          ) : (
            transactions.map((txn) => (
              <div
                key={txn.id}
                onClick={() => setSelectedTxn(txn)}
                className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex items-center justify-between hover:bg-slate-800/80 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  {txn.status === "SUCCESS" && (
                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 shrink-0">
                      <svg
                        className="h-5 w-5 text-emerald-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  )}
                  {txn.status === "FAILED" && (
                    <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20 shrink-0">
                      <svg
                        className="h-5 w-5 text-red-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </div>
                  )}
                  {txn.status === "TIMEOUT" && (
                    <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center border border-orange-500/20 shrink-0">
                      <svg
                        className="h-5 w-5 text-orange-500"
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
                    </div>
                  )}
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-0.5 truncate max-w-[160px]">
                      Payment to Merchant
                    </h3>
                    <p className="text-xs text-slate-400">
                      {formatDate(txn.timestamp)}
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-white">
                    ₹{txn.amount.toFixed(2)}
                  </div>
                  <div
                    className={`text-[10px] uppercase font-bold tracking-wider mt-0.5 ${
                      txn.status === "SUCCESS"
                        ? "text-emerald-400"
                        : txn.status === "FAILED"
                          ? "text-red-400"
                          : "text-orange-400"
                    }`}
                  >
                    {txn.status}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {selectedTxn && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <div
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            onClick={closeModal}
          ></div>

          <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-t-3xl sm:rounded-3xl p-6 transition-all duration-300 max-h-[90vh] overflow-y-auto">
            <div className="w-12 h-1 bg-slate-800 rounded-full mx-auto mb-6 sm:hidden"></div>

            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-xl font-bold text-white mb-1">
                  Transaction Details
                </h2>
                <p className="text-xs font-mono text-slate-400">
                  {selectedTxn.id}
                </p>
              </div>
              <button
                onClick={closeModal}
                className="p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors shrink-0"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="bg-slate-950 rounded-2xl p-6 border border-slate-800 mb-6 relative overflow-hidden">
              <div
                className={`absolute top-0 left-0 w-full h-1 ${
                  selectedTxn.status === "SUCCESS"
                    ? "bg-emerald-500"
                    : selectedTxn.status === "FAILED"
                      ? "bg-red-500"
                      : "bg-orange-500"
                }`}
              ></div>

              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-white mb-1">
                  ₹{selectedTxn.amount.toFixed(2)}{" "}
                  <span className="text-lg text-slate-400">
                    {selectedTxn.currency}
                  </span>
                </div>
                <div
                  className={`inline-flex px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider ${
                    selectedTxn.status === "SUCCESS"
                      ? "bg-emerald-500/10 text-emerald-400"
                      : selectedTxn.status === "FAILED"
                        ? "bg-red-500/10 text-red-400"
                        : "bg-orange-500/10 text-orange-400"
                  }`}
                >
                  {selectedTxn.status}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-t border-slate-800">
                  <span className="text-sm text-slate-400">Date</span>
                  <span className="text-sm font-medium text-white">
                    {new Date(selectedTxn.timestamp).toLocaleDateString(
                      "en-US",
                      { month: "short", day: "numeric", year: "numeric" },
                    )}
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 border-t border-slate-800">
                  <span className="text-sm text-slate-400">Time</span>
                  <span className="text-sm font-medium text-white">
                    {new Date(selectedTxn.timestamp).toLocaleTimeString(
                      "en-US",
                      { hour: "numeric", minute: "2-digit", hour12: true },
                    )}
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 border-t border-slate-800">
                  <span className="text-sm text-slate-400">Payment Method</span>
                  <span className="text-sm font-medium text-white">
                    •••• {selectedTxn.cardLast4}
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 border-t border-slate-800">
                  <span className="text-sm text-slate-400">Attempts</span>
                  <span className="text-sm font-medium text-white">
                    {selectedTxn.retryCount + 1}
                  </span>
                </div>
                {selectedTxn.failureReason && (
                  <div className="flex justify-between items-center py-3 border-t border-slate-800">
                    <span className="text-sm text-slate-400">Reason</span>
                    <span className="text-sm font-medium text-red-400 text-right max-w-[60%]">
                      {selectedTxn.failureReason}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={closeModal}
              className="w-full py-3.5 px-4 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-xl transition-colors"
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </>
  );
}
