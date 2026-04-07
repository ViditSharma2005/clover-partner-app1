import { create } from 'zustand';

export const useEarningsStore = create((set) => ({
  todayEarnings: {
    total: 0,
    basePay: 0,
    surge: 0,
    incentives: 0,
    tips: 0,
    completedOrders: 0,
    insuredOrdersCount: 0,
    totalInsuranceAdded: 0,
  },

  weeklyEarnings: {
    total: 4250, // Let's keep weekly as a static past number or empty
    weekRange: '18 Mar - 24 Mar',
    status: 'Next Payout on Wed',
  },

  incentiveTarget: {
    currentOrders: 0,
    targetOrders: 15,
    bonusAmount: 250,
    text: 'Complete 1 more order to unlock ₹250 bonus!',
  },

  orderHistory: [],

  addCompletedOrder: (orderData) =>
    set((state) => {
      const newOrder = {
        id: orderData.id || `SWG-${Math.floor(Math.random() * 10000)}`,
        restaurant: orderData.restaurant || 'Unknown',
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }).toUpperCase(),
        distance: orderData.distance || '0 km',
        earning: orderData.earning || 0,
        type: orderData.type || 'food',
        hasInsurance: !!orderData.hasInsurance,
      };

      const newCurrentOrders = state.incentiveTarget.currentOrders + 1;
      const remaining = Math.max(state.incentiveTarget.targetOrders - newCurrentOrders, 0);
      
      const insuranceValue = newOrder.hasInsurance ? Math.round(newOrder.earning * 0.05) : 0;

      return {
        orderHistory: [newOrder, ...state.orderHistory],
        todayEarnings: {
          ...state.todayEarnings,
          total: state.todayEarnings.total + newOrder.earning,
          basePay: state.todayEarnings.basePay + Math.round(newOrder.earning * 0.55),
          surge: state.todayEarnings.surge + Math.round(newOrder.earning * 0.15),
          tips: state.todayEarnings.tips + Math.round(newOrder.earning * 0.1),
          completedOrders: state.todayEarnings.completedOrders + 1,
          insuredOrdersCount: state.todayEarnings.insuredOrdersCount + (newOrder.hasInsurance ? 1 : 0),
          totalInsuranceAdded: state.todayEarnings.totalInsuranceAdded + insuranceValue,
        },
        incentiveTarget: {
          ...state.incentiveTarget,
          currentOrders: newCurrentOrders,
          text: remaining > 0
            ? `Complete ${remaining} more order${remaining > 1 ? 's' : ''} to unlock ₹${state.incentiveTarget.bonusAmount} bonus!`
            : `🎉 Bonus of ₹${state.incentiveTarget.bonusAmount} unlocked!`,
        },
      };
    }),
}));
