# 💳 SecurePay — Modern Fintech Payment Gateway

<div align="center">

![SecurePay Banner](https://img.shields.io/badge/SecurePay-Payment%20Gateway-blue?style=for-the-badge&logo=shield&logoColor=white)

[![Next.js](https://img.shields.io/badge/Next.js-15.5-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2.x-764ABC?style=flat-square&logo=redux)](https://redux-toolkit.js.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-black?style=flat-square&logo=framer)](https://www.framer.com/motion/)

**A production-grade, fully animated payment gateway simulation built with the latest Next.js App Router, Redux Toolkit, and Framer Motion.**

[Features](#-features) • [Demo Flow](#-demo-flow) • [Tech Stack](#-tech-stack) • [Getting Started](#-getting-started) • [Project Structure](#-project-structure) • [Key Highlights](#-key-highlights)

</div>

---

## 🎬 Overview

SecurePay is a **full-stack-style payment gateway** UI that simulates a real-world fintech checkout experience — from card entry to processing, success confirmation, and transaction history — all with stunning animations and a premium dark-mode design.

It was built to demonstrate:
- **Complex state management** across multiple routes using Redux Toolkit
- **Realistic payment lifecycle simulation** with controlled success/failure flows
- **Premium UI/UX** design patterns used in production fintech apps
- **Next.js App Router** architecture with server + client component patterns

---

## ✨ Features

| Feature | Description |
|---|---|
| 🃏 **Live Card Preview** | Real-time animated card that updates as the user types — brand detection (Visa, Mastercard, Amex) |
| ✅ **Form Validation** | Luhn algorithm card number check, expiry & CVV validation with inline error messages |
| ⚡ **Processing Animation** | Full-screen animated processing screen with live status steps |
| 🎉 **Success Receipt** | Beautiful receipt page with transaction ID, barcode SVG, and card details |
| ❌ **Failure Screen** | Detailed failure page with reason and a one-click retry |
| ⏱️ **Timeout Handling** | Simulates network timeout state with user-friendly messaging |
| 📋 **Transaction History** | Persistent transaction log with filterable list and expandable detail modal |
| 🔀 **Outcome Toggle** | Developer toggle to simulate **Success** or **Failure** before submitting — great for demos |
| 🌑 **Dark Mode First** | Fully dark, glassmorphism-inspired UI with animated gradient orbs |
| 📱 **Fully Responsive** | Optimised for mobile, tablet, and desktop breakpoints |
| 🔐 **AES-256 UI Badge** | Displays active encryption indicator for trust signals |

---

## 🔀 Payment Outcome Toggle — How It Works

> **This is the standout demo feature.**

On the payment page, there is a **Success / Failure toggle** in the top-right corner (and also inline below the submit button on mobile). This lets you control the outcome of the next payment **before** submitting the form.

```
┌──────────────────────────────┐
│   [ ✅ Success ] [ ❌ Failure ]  │  ← Toggle in header
└──────────────────────────────┘
```

### Behaviour

| Toggle State | What Happens |
|---|---|
| **Success** (default) | The first attempt **fails** (simulating a real-world first-attempt failure), then the retry **succeeds** → redirects to `/success` |
| **Failure** | Both the first attempt and any retry result in a **declined** response → redirects to `/failed` |

### Why This Exists

In a real interview or demo setting, you can:
1. **Show the full happy path** — toggle to Success, fill in any card details, hit Pay → see processing animation → see the receipt
2. **Show the failure path** — toggle to Failure, submit → see the decline screen with retry option
3. **Show retry logic** — toggle to Success, which triggers a fail-then-succeed pattern to demonstrate the retry state machine

The toggle state is stored in **Redux** (`intendedStatus: 'SUCCESS' | 'FAILED'`) and consumed by the `/api/process-payment` route handler to determine the response.

---

## 🗺️ Demo Flow

```
Landing (/)
    │
    ▼
Payment Form (/payment)
  ├── Enter card details
  ├── Set outcome via toggle (Success / Failure)
  └── Click "Pay Securely"
          │
          ▼
    Processing (/processing)
    [Animated 3-step status: Initiating → Verifying → Confirming]
          │
    ┌─────┴──────┐
    │            │
    ▼            ▼
Success       Failed (/failed)
(/success)    → Retry → Processing → Success
    │
    ▼
View Transactions (/transactions)
  └── Tap any row → Detail Modal
```

---

## 🛠️ Tech Stack

### Core
| Technology | Version | Purpose |
|---|---|---|
| **Next.js** | 15.5 (Turbopack) | App Router, API Routes, SSR/CSR |
| **React** | 19 | UI components, hooks |
| **TypeScript** | 5 | Full type safety across the codebase |

### State Management
| Technology | Version | Purpose |
|---|---|---|
| **Redux Toolkit** | 2.x | Global state — payment, transactions |
| **React Redux** | 9.x | Provider, `useSelector`, `useDispatch` |

### Styling & Animation
| Technology | Version | Purpose |
|---|---|---|
| **Tailwind CSS** | 4 | Utility-first styling, dark mode |
| **Framer Motion** | 12 | Page transitions and micro-animations |

### Utilities
| Technology | Purpose |
|---|---|
| **UUID** | Unique transaction ID generation |
| **Lucide React** | Icon library |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/secure-payments.git

# Navigate into the project
cd secure-payments/secure-payments

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at **[http://localhost:3000](http://localhost:3000)**

### Build for Production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing / redirect page
│   ├── layout.tsx            # Root layout with StoreProvider
│   ├── globals.css           # Global styles
│   │
│   ├── payment/
│   │   └── page.tsx          # Card form + live preview + outcome toggle
│   ├── processing/
│   │   └── page.tsx          # Animated processing screen
│   ├── success/
│   │   └── page.tsx          # Receipt + transaction confirmation
│   ├── failed/
│   │   └── page.tsx          # Decline screen with retry CTA
│   ├── timeout/
│   │   └── page.tsx          # Timeout / network error screen
│   ├── transactions/
│   │   └── page.tsx          # Full transaction history + detail modal
│   │
│   └── api/
│       └── process-payment/
│           └── route.ts      # API route — simulates bank response
│
├── store/
│   ├── store.ts              # Redux store configuration
│   ├── StoreProvider.tsx     # Client-side Redux provider wrapper
│   ├── paymentSlice.ts       # Payment state (amount, card, status, retry)
│   └── transactionSlice.ts   # Transaction history state
│
├── hooks/
│   └── usePaymentForm.ts     # Card validation, Luhn check, brand detection
│
└── types/
    └── index.ts              # Shared TypeScript types (Transaction, CardInfo)
```

---

## 🔑 Key Highlights

### 1. State Machine for Payment Flow
The payment lifecycle is managed as a **state machine** in Redux. The `intendedStatus` field controls whether the API returns a success or failure, and `retryCount` tracks attempts — enabling the fail-first-then-succeed pattern.

```typescript
// paymentSlice.ts
intendedStatus: 'SUCCESS' | 'FAILED'
retryCount: number
currentTransactionId: string | null
```

### 2. Real Card Validation
`usePaymentForm.ts` implements:
- **Luhn Algorithm** for card number validation
- **Card brand detection** (Visa, Mastercard, Amex) from the first digits
- **Expiry** format enforcement (MM/YY) and future-date check
- **CVV** length validation based on card brand (3 or 4 digits)

### 3. API Route Simulation
The `/api/process-payment` Next.js route handler simulates a real bank API:
- Reads `intendedStatus` and `retryCount` from the request body
- Applies the **fail-first** logic: first attempt always fails on `SUCCESS` mode
- Returns structured JSON with `status`, `transactionId`, `failureReason`

### 4. Persisted Transaction Log
All transactions (success, failed, timeout) are saved to Redux state and displayed in a searchable, sortable history page with a bottom-sheet detail modal on mobile.

### 5. Premium UI Patterns
- Animated gradient orbs via CSS `blur` + `opacity`
- Glassmorphism cards with `backdrop-blur`
- Shimmer effect on the card chip chip
- Pulse animation on the success icon
- AES-256 encryption indicator with animated dot

---

## 📸 Screens

| Screen | Route |
|---|---|
| Payment Form | `/payment` |
| Processing | `/processing` |
| Payment Success | `/success` |
| Payment Failed | `/failed` |
| Timeout | `/timeout` |
| Transaction History | `/transactions` |

---

## 🧪 How to Demo (For Interviewers)

1. Open [http://localhost:3000/payment](http://localhost:3000/payment)
2. Notice the **Success / Failure toggle** in the top-right corner
3. **Happy Path:** Leave toggle on `Success` → fill any card details → click Pay Securely
   - Watch the processing animation with live step transitions
   - See the success receipt with INR amount, transaction ID, and card info
4. **Failure Path:** Switch toggle to `Failure` → submit → see the decline screen → click Retry
5. **Transaction History:** Visit `/transactions` to see the logged history — click any row for the detail modal

> 💡 No backend or database required — everything runs client-side + Next.js API routes.

---

## 📄 License

MIT © 2024 SecurePay

---

<div align="center">
  Built with ❤️ using Next.js 15, React 19, and Redux Toolkit
</div>
