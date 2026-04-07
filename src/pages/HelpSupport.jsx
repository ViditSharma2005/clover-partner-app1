import { ArrowLeft, Phone, Mail, FileText, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const HelpSupport = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-[#121212] text-white">
      {/* Header */}
      <div className="flex items-center gap-3 p-5 pt-8 bg-[#1E1E1E] shadow-md border-b border-gray-800">
        <button onClick={() => navigate(-1)} className="p-2 bg-[#2A2A2A] rounded-full active:scale-95 transition-transform">
          <ArrowLeft size={20} className="text-gray-300" />
        </button>
        <h1 className="text-xl font-bold tracking-wide">Help & Support</h1>
      </div>

      <div className="p-5 flex flex-col gap-6 overflow-y-auto">
        <div className="bg-[#1E1E1E] p-6 rounded-2xl border border-gray-800 shadow-md flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-swiggy/20 rounded-full flex items-center justify-center mb-4">
            <Phone size={30} className="text-swiggy" />
          </div>
          <h2 className="text-lg font-bold mb-2">24/7 Partner Support</h2>
          <p className="text-gray-400 text-sm mb-6">Got an emergency during delivery? Tap below to connect instantly with our support team.</p>
          
          <a href="tel:8400900468" className="w-full bg-swiggy text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-transform shadow-lg">
            <Phone size={18} />
            Call +91 84009 00468
          </a>
        </div>

        <div className="bg-[#1E1E1E] p-6 rounded-2xl border border-gray-800 shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <Mail className="text-blue-400" size={24} />
            <h2 className="text-lg font-bold">Email Us</h2>
          </div>
          <p className="text-gray-400 text-sm mb-5">For policy queries, payouts, or general feedback.</p>
          
          <a href="mailto:vidits852@gmail.com?subject=Partner Support Query" className="w-full bg-[#2A2A2A] text-white font-bold py-3.5 rounded-xl border border-gray-700 flex items-center justify-center gap-2 active:scale-95 transition-transform">
            <Mail size={18} />
            vidits852@gmail.com
          </a>
        </div>

        <div className="bg-[#1E1E1E] p-6 rounded-2xl border border-gray-800 shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="text-green-400" size={24} />
            <h2 className="text-lg font-bold">FAQs & Policies</h2>
          </div>
          <div className="flex flex-col gap-3">
            {['Payout Policy', 'Cancellation Rules', 'Accident Insurance', 'Floating Cash Guide'].map((item, idx) => (
              <button key={idx} className="flex justify-between items-center bg-[#2A2A2A] p-3 rounded-lg border border-gray-700 text-sm font-semibold active:bg-[#333]">
                {item}
                <ExternalLink size={16} className="text-gray-400" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
