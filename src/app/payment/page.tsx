"use client";

import { usePaymentForm } from "@/hooks/usePaymentForm";
import { useDispatch, useSelector } from "react-redux";
import {
  setCardInfo,
  setPaymentAmount,
  setCurrentTransactionId,
  setIntendedStatus,
} from "@/store/paymentSlice";
import { RootState } from "@/store/store";
import { useRouter } from "next/navigation";
import { v4 as uuidv4 } from "uuid";
import { useState, useEffect } from "react";

export default function PaymentPage() {
  const {
    name,
    setName,
    number,
    handleNumberChange,
    expiry,
    handleExpiryChange,
    cvv,
    handleCvvChange,
    cardBrand,
    isValid,
    errors,
  } = usePaymentForm();
  const dispatch = useDispatch();
  const router = useRouter();
  const amount = useSelector((state: RootState) => state.payment.amount);
  const currency = useSelector((state: RootState) => state.payment.currency);
  const intendedStatus = useSelector((state: RootState) => state.payment.intendedStatus);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid || isSubmitting) return;

    setIsSubmitting(true);

    const txnId = `TXN-${uuidv4().split("-")[0].toUpperCase()}`;

    dispatch(setCurrentTransactionId(txnId));
    dispatch(setCardInfo({ number, name, expiry, cvv, brand: cardBrand }));
    dispatch(setPaymentAmount({ amount, currency }));

    setTimeout(() => {
      router.push("/processing");
    }, 800);
  };

  if (!isMounted) return <div className="min-h-screen bg-slate-950" />;

  const PaymentToggle = ({ className = "" }: { className?: string }) => (
    <div className={`flex items-center p-1 bg-slate-900/80 rounded-xl border border-slate-800 shadow-inner ${className}`}>
      <button
        type="button"
        onClick={() => dispatch(setIntendedStatus('SUCCESS'))}
        className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${intendedStatus === 'SUCCESS' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'text-slate-500 hover:text-slate-300'}`}
      >
        Success
      </button>
      <button
        type="button"
        onClick={() => dispatch(setIntendedStatus('FAILED'))}
        className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${intendedStatus === 'FAILED' ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' : 'text-slate-500 hover:text-slate-300'}`}
      >
        Failure
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-blue-500/30">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute top-[20%] -right-[10%] w-[30%] h-[30%] bg-indigo-600/10 rounded-full blur-[100px]"></div>
        <div className="absolute -bottom-[10%] left-[20%] w-[50%] h-[50%] bg-blue-900/10 rounded-full blur-[150px]"></div>
      </div>

      <header className="w-full px-6 py-5 flex justify-between items-center bg-slate-950/70 backdrop-blur-md sticky top-0 z-50 border-b border-slate-800/50">
        <div
          className="flex items-center gap-3 group cursor-pointer"
          onClick={() => router.push("/")}
        >
          <div className="bg-gradient-to-tr from-blue-600 to-indigo-500 p-2 rounded-xl shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
            <svg
              className="h-6 w-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
          </div>
          <span className="font-black text-2xl tracking-tighter text-white">
            SecurePay
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push("/transactions")}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/50 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/50 transition-all text-xs font-bold"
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
            History
          </button>
          <div className="hidden sm:flex bg-blue-500/10 px-4 py-2 rounded-xl items-center gap-2 border border-blue-500/20">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-blue-400">
              Live Secure
            </span>
          </div>
          <PaymentToggle className="hidden sm:flex" />
        </div>
      </header>

      <main className="relative z-10 flex-grow flex flex-col md:flex-row p-4 sm:p-6 gap-6 md:gap-10 lg:gap-16 max-w-7xl mx-auto w-full py-6 md:py-16 lg:py-20">
        <div className="md:w-[55%] order-2 md:order-1 animate-in fade-in slide-in-from-left duration-700">
          <section className="bg-slate-900/40 backdrop-blur-xl rounded-[2rem] md:rounded-[2.5rem] p-6 sm:p-8 lg:p-12 shadow-2xl border border-white/5 ring-1 ring-white/10">
            <header className="mb-6 md:mb-10">
              <div className="flex items-center gap-3 mb-1 md:mb-2">
                <span className="px-2.5 py-0.5 md:px-3 md:py-1 rounded-full bg-blue-500/10 text-blue-400 text-[9px] md:text-[10px] font-bold uppercase tracking-widest border border-blue-500/20">
                  Step 2 of 3
                </span>
              </div>
              <h2 className="text-2xl md:text-4xl font-black text-white tracking-tight leading-tight mb-2 md:mb-3">
                Complete Your <span className="text-blue-500">Purchase</span>
              </h2>
              <p className="text-slate-400 text-sm md:text-base font-medium">
                Complete your purchase securely.
              </p>
            </header>

            <form
              className="space-y-4 md:space-y-6"
              onSubmit={(e) => {
                if (!isValid) {
                  e.preventDefault();
                  const btn = e.currentTarget.querySelector(
                    'button[type="submit"]',
                  );
                  btn?.classList.add("animate-shake");
                  setTimeout(() => btn?.classList.remove("animate-shake"), 500);
                  return;
                }
                handleSubmit(e);
              }}
            >
              <div className="space-y-2">
                <label className="text-[11px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">
                  Cardholder Name
                </label>
                <div className="relative group">
                  <input
                    type="text"
                    placeholder="e.g. Adrian Valentine"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={`w-full px-5 py-4 rounded-2xl bg-slate-950/50 border ${errors.name && name.length > 0 ? "border-red-500/50 focus:border-red-500" : "border-slate-800 focus:border-blue-500"} outline-none text-white placeholder:text-slate-700 transition-all focus:ring-4 focus:ring-blue-500/10`}
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-700 group-focus-within:text-blue-500 transition-colors">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                </div>
                {errors.name && name.length > 0 && (
                  <p className="text-[10px] text-red-400 ml-1 mt-1 font-bold italic">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">
                  Card Number
                </label>
                <div className="relative group">
                  <input
                    type="text"
                    placeholder="0000 0000 0000 0000"
                    value={number}
                    onChange={handleNumberChange}
                    className={`w-full px-5 py-4 rounded-2xl bg-slate-950/50 border ${errors.number && number.length > 0 ? "border-red-500/50 focus:border-red-500" : "border-slate-800 focus:border-blue-500"} outline-none text-white placeholder:text-slate-700 transition-all focus:ring-4 focus:ring-blue-500/10 font-mono tracking-wider`}
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                    {cardBrand !== "unknown" && (
                      <span className="text-[10px] font-black uppercase text-blue-400 bg-blue-500/10 px-2 py-1 rounded-md border border-blue-500/20">
                        {cardBrand}
                      </span>
                    )}
                    <svg
                      className="w-5 h-5 text-slate-700 group-focus-within:text-blue-500 transition-colors"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                      />
                    </svg>
                  </div>
                </div>
                {errors.number && number.length > 0 && (
                  <p className="text-[10px] text-red-400 ml-1 mt-1 font-bold italic">
                    {errors.number}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">
                    Expiry
                  </label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={handleExpiryChange}
                    className={`w-full px-5 py-4 rounded-2xl bg-slate-950/50 border ${errors.expiry && expiry.length > 0 ? "border-red-500/50 focus:border-red-500" : "border-slate-800 focus:border-blue-500"} outline-none text-white placeholder:text-slate-700 transition-all focus:ring-4 focus:ring-blue-500/10`}
                  />
                  {errors.expiry && expiry.length > 0 && (
                    <p className="text-[10px] text-red-400 ml-1 mt-1 font-bold italic">
                      {errors.expiry}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">
                    CVV
                  </label>
                  <input
                    type="password"
                    placeholder="•••"
                    value={cvv}
                    onChange={handleCvvChange}
                    className={`w-full px-5 py-4 rounded-2xl bg-slate-950/50 border ${errors.cvv && cvv.length > 0 ? "border-red-500/50 focus:border-red-500" : "border-slate-800 focus:border-blue-500"} outline-none text-white placeholder:text-slate-700 transition-all focus:ring-4 focus:ring-blue-500/10`}
                  />
                  {errors.cvv && cvv.length > 0 && (
                    <p className="text-[10px] text-red-400 ml-1 mt-1 font-bold italic">
                      {errors.cvv}
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-6 md:pt-8 space-y-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`group relative w-full h-16 rounded-[1.25rem] font-black text-lg overflow-hidden transition-all duration-300 ${!isSubmitting ? "bg-blue-600 hover:bg-blue-500 hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_40px_rgba(37,99,235,0.3)]" : "bg-slate-800 cursor-not-allowed opacity-50 grayscale"}`}
                >
                  <div className="relative z-10 flex items-center justify-center gap-3 text-white">
                    {isSubmitting ? (
                      <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      <>
                        Pay Securely
                        <svg
                          className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="3"
                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                          />
                        </svg>
                      </>
                    )}
                  </div>
                  {!isSubmitting && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
                  )}
                </button>
                
                <div className="sm:hidden flex flex-col items-center gap-2">
                   <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Simulate Outcome</span>
                   <PaymentToggle />
                </div>

                {!isValid && !isSubmitting && (
                  <p className="text-center text-[10px] text-slate-500 mt-4 font-bold uppercase tracking-widest animate-pulse">
                    Please complete all fields to proceed
                  </p>
                )}
              </div>

              <div className="flex flex-col items-center gap-6 pt-4">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-2">
                  <svg
                    className="w-3 h-3 text-emerald-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  AES-256 Bit Encryption Active
                </p>

                <button
                  type="button"
                  onClick={() => router.push("/transactions")}
                  className="group flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800/30 hover:bg-slate-800/60 text-slate-400 hover:text-blue-400 border border-slate-800 hover:border-blue-500/30 transition-all text-xs font-bold"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                    />
                  </svg>
                  View Past Transactions
                </button>
              </div>
            </form>
          </section>
        </div>

        <div className="md:w-[45%] order-1 md:order-2 flex flex-col gap-6 md:gap-10 animate-in fade-in slide-in-from-right duration-700">
          <section className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[2.2rem] md:rounded-[2.5rem] blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative aspect-[1.58/1] bg-gradient-to-br from-slate-800 to-slate-950 rounded-[1.5rem] md:rounded-[2.2rem] p-5 min-[400px]:p-6 sm:p-8 shadow-2xl flex flex-col justify-between overflow-hidden border border-white/10 ring-1 ring-white/5 transition-all duration-500 hover:-translate-y-2 hover:rotate-1">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-500/5 rounded-full -ml-24 -mb-24 blur-2xl"></div>

              <div className="flex justify-between items-start relative z-10">
                <div className="w-12 h-8 sm:w-14 sm:h-10 bg-gradient-to-br from-yellow-300 to-yellow-600 rounded-lg shadow-lg relative overflow-hidden">
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_25%,rgba(0,0,0,0.1)_50%,transparent_75%)] bg-[length:200%_100%] animate-shimmer"></div>
                  <div className="w-full h-full border border-black/10 rounded-lg"></div>
                </div>
                <div className="flex flex-col items-end">
                  <div className="text-white/20 text-[8px] font-black tracking-[0.3em] uppercase mb-1">
                    Secure Chip
                  </div>
                  <div className="h-6 sm:h-8 w-10 sm:w-12 flex items-center justify-end">
                    {cardBrand === "visa" && (
                      <span className="text-white font-black italic text-lg sm:text-xl">
                        VISA
                      </span>
                    )}
                    {cardBrand === "mastercard" && (
                      <div className="flex -space-x-2 sm:-space-x-3">
                        <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-red-500/90 backdrop-blur-sm"></div>
                        <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-yellow-500/90 backdrop-blur-sm"></div>
                      </div>
                    )}
                    {cardBrand === "amex" && (
                      <div className="text-white font-bold bg-blue-600 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded text-[10px] sm:text-xs">
                        AMEX
                      </div>
                    )}
                    {cardBrand === "unknown" && (
                      <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-dashed border-white/20"></div>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-6 sm:space-y-8 relative z-10">
                <div className="text-[5.5vw] min-[400px]:text-lg sm:text-2xl lg:text-3xl font-mono tracking-[0.1em] min-[400px]:tracking-[0.2em] text-white/90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] whitespace-nowrap overflow-hidden text-ellipsis">
                  {number || "•••• •••• •••• ••••"}
                </div>

                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <div className="text-[8px] sm:text-[9px] uppercase text-slate-500 font-black tracking-widest">
                      Card Holder
                    </div>
                    <div className="text-sm sm:text-base font-bold text-white tracking-wide uppercase truncate max-w-[150px] sm:max-w-[200px]">
                      {name || "Your Name"}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 sm:gap-6">
                    <div className="space-y-1 text-right">
                      <div className="text-[8px] sm:text-[9px] uppercase text-slate-500 font-black tracking-widest">
                        Expiry
                      </div>
                      <div className="text-sm sm:text-base font-bold text-white tracking-wide">
                        {expiry || "MM/YY"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="bg-slate-900/60 backdrop-blur-md rounded-[2rem] md:rounded-[2.2rem] p-6 sm:p-10 border border-white/5 shadow-xl">
            <div className="flex items-center justify-between mb-6 md:mb-8">
              <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.3em]">
                Order Summary
              </h3>
              <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
              </div>
            </div>

            <div className="space-y-5">
              <div className="flex justify-between items-center group">
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-slate-300">
                    Professional Plan
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium">
                    Billed Monthly • Cancel anytime
                  </span>
                </div>
                <span className="font-bold text-white tracking-tight">
                  ₹{(amount - 0.99).toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-slate-500">
                  Service Fee
                </span>
                <span className="font-bold text-slate-500 tracking-tight">
                  ₹0.99
                </span>
              </div>

              <div className="pt-6 mt-2 border-t border-slate-800 flex justify-between items-end">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-1">
                    Total Amount
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm font-bold text-slate-400">
                      {currency}
                    </span>
                    <span className="text-3xl sm:text-4xl font-black text-white tracking-tighter">
                      ₹{amount.toFixed(2)}
                    </span>
                  </div>
                </div>
                <div className="bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20 mb-1">
                  <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">
                    Final Price
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      <footer className="mt-auto px-8 py-12 border-t border-slate-900 bg-slate-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-slate-800 p-2 rounded-lg">
                <svg
                  className="h-5 w-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <span className="font-bold text-lg text-white">SecurePay</span>
            </div>
            <p className="text-xs text-slate-500 text-center md:text-left max-w-xs">
              Next-generation payment infrastructure for global commerce. Fully
              compliant and encrypted.
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {["Security", "Privacy", "Terms", "Support", "Status"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="text-xs font-bold text-slate-500 hover:text-white transition-colors uppercase tracking-widest"
                >
                  {item}
                </a>
              ),
            )}
          </nav>

          <div className="text-[10px] text-slate-600 font-medium">
            © 2024 SecurePay Inc. All rights reserved.
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 2.5s infinite;
        }
        @keyframes shake {
          0%,
          100% {
            transform: translateX(0);
          }
          20%,
          60% {
            transform: translateX(-5px);
          }
          40%,
          80% {
            transform: translateX(5px);
          }
        }
        .animate-shake {
          animation: shake 0.4s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
        }
      `}</style>
    </div>
  );
}
