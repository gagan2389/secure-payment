import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState = {
  currentTransactionId: null as string | null,
  amount: 2000.99,
  currency: 'INR',
  cardInfo: {
    number: '',
    name: '',
    expiry: '',
    cvv: '',
    brand: 'unknown'
  },
  retryCount: 0,
  intendedStatus: 'SUCCESS' as 'SUCCESS' | 'FAILED'
};

const paymentSlice = createSlice({
  name: 'payment',
  initialState,
  reducers: {
    setCurrentTransactionId(state, action: PayloadAction<string>) {
      state.currentTransactionId = action.payload;
    },
    setCardInfo(state, action: PayloadAction<Partial<typeof initialState.cardInfo>>) {
      state.cardInfo = { ...state.cardInfo, ...action.payload };
    },
    setPaymentAmount(state, action: PayloadAction<{amount: number, currency: string}>) {
      state.amount = action.payload.amount;
      state.currency = action.payload.currency;
    },
    incrementRetryCount(state) {
      state.retryCount += 1;
    },
    setRetryCount: (state, action: PayloadAction<number>) => {
      state.retryCount = action.payload;
    },
    setIntendedStatus: (state, action: PayloadAction<'SUCCESS' | 'FAILED'>) => {
      state.intendedStatus = action.payload;
    },
    resetPayment: (state) => {
      state.currentTransactionId = null;
      state.amount = 0;
      state.currency = 'INR';
      state.retryCount = 0;
      state.cardInfo = {
        number: '',
        name: '',
        expiry: '',
        cvv: '',
        brand: 'unknown'
      };
    }
  }
});

export const { setCurrentTransactionId, setCardInfo, setPaymentAmount, incrementRetryCount, setRetryCount, setIntendedStatus, resetPayment } = paymentSlice.actions;
export default paymentSlice.reducer;
