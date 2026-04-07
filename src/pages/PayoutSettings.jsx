import { ArrowLeft, Building2, Smartphone, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useProfileStore } from '../store/useProfileStore';

export const PayoutSettings = () => {
  const navigate = useNavigate();
  const { payoutMethod, payoutDetails, setPayoutMethod } = useProfileStore();

  const handleUpdate = (method, details) => {
    setPayoutMethod(method, details);
  };

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-[#121212] text-white">
      {/* Header */}
      <div className="flex items-center gap-3 p-5 pt-8 bg-[#1E1E1E] shadow-md border-b border-gray-800">
        <button onClick={() => navigate(-1)} className="p-2 bg-[#2A2A2A] rounded-full active:scale-95 transition-transform">
          <ArrowLeft size={20} className="text-gray-300" />
        </button>
        <h1 className="text-xl font-bold tracking-wide">Payout Settings</h1>
      </div>

      <div className="p-5 flex flex-col gap-5 overflow-y-auto">
        
        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1 mt-2">Active Payout Method</h2>
        
        <button 
          onClick={() => handleUpdate('UPI', 'vidits852@okhdfcbank')}
          className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
            payoutMethod === 'UPI' ? 'bg-swiggy/10 border-swiggy shadow-[0_0_15px_rgba(252,128,25,0.2)]' : 'bg-[#1E1E1E] border-gray-800'
          }`}
        >
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-full ${payoutMethod === 'UPI' ? 'bg-swiggy text-white' : 'bg-[#2A2A2A] text-gray-400'}`}>
              <Smartphone size={24} />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-bold text-lg">UPI Transfer</span>
              <span className="text-gray-400 text-sm">vidits852@okhdfcbank</span>
            </div>
          </div>
          {payoutMethod === 'UPI' && <CheckCircle2 className="text-swiggy" size={24} />}
        </button>

        <button 
          onClick={() => handleUpdate('BANK', 'XXXX-XXXX-9908')}
          className={`flex items-center justify-between p-4 rounded-2xl border transition-all mt-2 ${
            payoutMethod === 'BANK' ? 'bg-green-500/10 border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.2)]' : 'bg-[#1E1E1E] border-gray-800'
          }`}
        >
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-full ${payoutMethod === 'BANK' ? 'bg-green-500 text-white' : 'bg-[#2A2A2A] text-gray-400'}`}>
              <Building2 size={24} />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-bold text-lg">Bank Account</span>
              <span className="text-gray-400 text-sm">HDFC Bank •••• 9908</span>
            </div>
          </div>
          {payoutMethod === 'BANK' && <CheckCircle2 className="text-green-500" size={24} />}
        </button>

        <div className="mt-8 bg-[#1E1E1E] p-5 rounded-2xl border border-gray-800">
          <h3 className="text-gray-300 font-bold mb-2">Payout Schedule</h3>
          <p className="text-sm text-gray-500 leading-relaxed">
            Earnings are automatically swept to your active {payoutMethod} account every Wednesday at 12:00 AM. Weekend bonuses require an additional 24 hour clearance.
          </p>
        </div>
      </div>
    </div>
  );
};
