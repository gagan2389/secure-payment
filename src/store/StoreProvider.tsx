'use client';

import { Provider } from 'react-redux';
import { store } from './store';
import { useEffect } from 'react';
import { setTransactions } from './transactionSlice';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Load from local storage on mount
    try {
      const saved = localStorage.getItem('securepay_transactions');
      if (saved) {
        store.dispatch(setTransactions(JSON.parse(saved)));
      }
    } catch (e) {
      console.error('Failed to load transactions', e);
    }
    
    // Subscribe to changes and save to local storage
    const unsubscribe = store.subscribe(() => {
      const state = store.getState();
      localStorage.setItem('securepay_transactions', JSON.stringify(state.transactions.transactions));
    });
    
    return unsubscribe;
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
