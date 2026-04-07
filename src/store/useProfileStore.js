import { create } from 'zustand';

export const useProfileStore = create((set) => ({
  cashInHand: 0,
  cashLimit: 1500,
  
  // 'ORDER_PLACED' -> 'PROCESSING' -> 'DISPATCHED' -> 'DELIVERED'
  gearOrderStatus: 'PROCESSING', 
  gearOrderDate: new Date().toISOString(),

  payoutMethod: 'UPI',
  payoutDetails: 'vidits852@okhdfcbank',

  addCash: (amount) => set((state) => ({ cashInHand: state.cashInHand + amount })),
  depositCash: () => set({ cashInHand: 0 }),
  
  setPayoutMethod: (method, details) => set({ payoutMethod: method, payoutDetails: details }),
  
  simulateGearDispatch: () => set({ gearOrderStatus: 'DISPATCHED' }),
}));
