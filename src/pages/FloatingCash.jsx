import { ArrowLeft, Wallet, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useProfileStore } from '../store/useProfileStore';
import { motion } from 'framer-motion';

export const FloatingCash = () => {
  const navigate = useNavigate();
  const { cashInHand, cashLimit, depositCash } = useProfileStore();

  const progressPercentage = Math.min((cashInHand / cashLimit) * 100, 100);
  const isLimitReached = cashInHand >= cashLimit;

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-[#121212] text-white">
      {/* Header */}
      <div className="flex items-center gap-3 p-5 pt-8 bg-[#1E1E1E] shadow-md border-b border-gray-800">
        <button onClick={() => navigate(-1)} className="p-2 bg-[#2A2A2A] rounded-full active:scale-95 transition-transform">
          <ArrowLeft size={20} className="text-gray-300" />
        </button>
        <h1 className="text-xl font-bold tracking-wide">Floating Cash</h1>
      </div>

      <div className="p-5 flex flex-col gap-6 overflow-y-auto">
        <div className="bg-[#1E1E1E] p-6 rounded-2xl border border-gray-800 shadow-md">
          <div className="flex justify-between items-end mb-4">
            <div className="flex flex-col">
              <span className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Cash In Hand</span>
              <span className={`text-4xl font-extrabold tracking-tight ${isLimitReached ? 'text-red-500' : 'text-white'}`}>
                ₹{cashInHand}
              </span>
            </div>
            <div className="text-right flex flex-col items-end">
              <span className="text-gray-500 text-[10px] font-bold uppercase tracking-wider mb-1">Max Limit</span>
              <span className="text-gray-300 font-bold">₹{cashLimit}</span>
            </div>
          </div>

          <div className="w-full h-3 bg-[#2A2A2A] rounded-full overflow-hidden shadow-inner mb-3">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 1, type: "spring" }}
              className={`h-full rounded-full ${isLimitReached ? 'bg-red-500' : 'bg-swiggy'}`}
            />
          </div>

          {isLimitReached ? (
            <div className="flex items-start gap-2 mt-4 bg-red-900/40 border border-red-500/50 p-3 rounded-lg text-red-100">
              <AlertCircle size={18} className="text-red-400 shrink-0 mt-0.5" />
              <p className="text-xs leading-relaxed font-medium">
                You have reached your cash limit! Please deposit cash to the nearest hub or transfer via UPI to continue accepting orders.
              </p>
            </div>
          ) : (
            <p className="text-gray-400 text-xs font-medium mt-3">
              Keep your cash balance under ₹{cashLimit} by depositing collected cash via UPI.
            </p>
          )}
        </div>

        <button 
          onClick={() => depositCash()}
          disabled={cashInHand === 0}
          className={`w-full font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-transform shadow-lg ${
            cashInHand === 0 
            ? 'bg-[#2A2A2A] text-gray-500 border border-gray-700 cursor-not-allowed' 
            : 'bg-green-600 text-white hover:bg-green-500 active:scale-95'
          }`}
        >
          {cashInHand === 0 ? <CheckCircle2 size={20} /> : <Wallet size={20} />}
          {cashInHand === 0 ? 'Cash Settled' : `Deposit ₹${cashInHand} via UPI`}
        </button>

      </div>
    </div>
  );
};
