import { ArrowLeft, PackageCheck, Truck, MapPin, Box, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useProfileStore } from '../store/useProfileStore';

export const IdCardRequest = () => {
  const navigate = useNavigate();
  const { gearOrderStatus, simulateGearDispatch, gearOrderDate } = useProfileStore();

  const getStatusColor = (status, currentLevel) => {
    const levels = { 'PROCESSING': 1, 'DISPATCHED': 2, 'DELIVERED': 3 };
    if (levels[status] >= currentLevel) return 'bg-green-500 border-green-500';
    return 'bg-[#2A2A2A] border-gray-600 text-gray-500';
  };

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-[#121212] text-white">
      {/* Header */}
      <div className="flex items-center gap-3 p-5 pt-8 bg-[#1E1E1E] shadow-md border-b border-gray-800">
        <button onClick={() => navigate(-1)} className="p-2 bg-[#2A2A2A] rounded-full active:scale-95 transition-transform">
          <ArrowLeft size={20} className="text-gray-300" />
        </button>
        <h1 className="text-xl font-bold tracking-wide">ID & T-Shirt Tracking</h1>
      </div>

      <div className="p-5 flex flex-col gap-6 overflow-y-auto">
        <div className="bg-[#1E1E1E] p-6 rounded-2xl border border-gray-800 shadow-md">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Order ID</p>
              <p className="font-bold tracking-wide">SWG-GEAR-88219</p>
            </div>
            <div className="text-right">
              <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Placed On</p>
              <p className="font-bold text-sm">{new Date(gearOrderDate).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Tracking Timeline */}
          <div className="relative pl-4 border-l border-gray-700 ml-3 flex flex-col gap-8 pb-4">
            
            <div className="relative">
              <div className={`absolute -left-[25px] w-6 h-6 rounded-full border-2 flex items-center justify-center ${getStatusColor(gearOrderStatus, 1)}`}>
                <Box size={12} className={gearOrderStatus === 'PROCESSING' ? 'text-white' : 'text-transparent'} />
              </div>
              <h3 className={`font-bold ${gearOrderStatus === 'PROCESSING' ? 'text-white' : 'text-gray-400'}`}>Processing Order</h3>
              <p className="text-gray-500 text-xs mt-1">Your ID Card and Starter kit is being packed.</p>
            </div>

            <div className="relative">
              <div className={`absolute -left-[25px] w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors duration-500 ${getStatusColor(gearOrderStatus, 2)}`}>
                <Truck size={12} className={gearOrderStatus === 'DISPATCHED' ? 'text-white' : 'text-transparent'} />
              </div>
              <h3 className={`font-bold ${gearOrderStatus === 'DISPATCHED' ? 'text-white' : 'text-gray-400'}`}>Dispatched</h3>
              <p className="text-gray-500 text-xs mt-1">Package has left our hub and is out for delivery.</p>
            </div>

            <div className="relative">
              <div className={`absolute -left-[25px] w-6 h-6 rounded-full border-2 flex items-center justify-center ${getStatusColor(gearOrderStatus, 3)}`}>
                <CheckCircle size={12} className={gearOrderStatus === 'DELIVERED' ? 'text-white' : 'text-transparent'} />
              </div>
              <h3 className={`font-bold ${gearOrderStatus === 'DELIVERED' ? 'text-white' : 'text-gray-400'}`}>Delivered</h3>
              <p className="text-gray-500 text-xs mt-1">Expected delivery in 3-5 business days.</p>
            </div>
          </div>
        </div>

        {gearOrderStatus === 'PROCESSING' && (
          <button 
            onClick={simulateDispatch}
            className="w-full bg-[#2A2A2A] text-white font-bold py-4 rounded-xl border border-gray-700 active:scale-95 transition-transform"
          >
            Refresh Tracking Status
          </button>
        )}
      </div>
    </div>
  );

  function simulateDispatch() {
    simulateGearDispatch();
  }
};
