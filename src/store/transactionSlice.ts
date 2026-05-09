import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Transaction } from '../types';

const initialState: { transactions: Transaction[] } = {
  transactions: []
};

const transactionSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    addTransaction(state, action: PayloadAction<Transaction>) {
      // Remove any existing transaction with same ID to avoid duplicates
      state.transactions = state.transactions.filter(t => t.id !== action.payload.id);
      state.transactions.unshift(action.payload);
    },
    updateTransaction(state, action: PayloadAction<Partial<Transaction> & { id: string }>) {
      const index = state.transactions.findIndex(t => t.id === action.payload.id);
      if (index !== -1) {
        state.transactions[index] = { ...state.transactions[index], ...action.payload };
      }
    },
    setTransactions(state, action: PayloadAction<Transaction[]>) {
      state.transactions = action.payload;
    }
  }
});

export const { addTransaction, updateTransaction, setTransactions } = transactionSlice.actions;
export default transactionSlice.reducer;
