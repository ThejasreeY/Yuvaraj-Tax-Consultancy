
import React, { useEffect, useState } from 'react';
import { Calculator, ShieldCheck } from 'lucide-react';

const LoadingScreen: React.FC = () => {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent((prev) => (prev < 100 ? prev + 1 : 100));
    }, 15);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-rose-50 rounded-full -mr-48 -mt-48 blur-3xl opacity-60"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-slate-50 rounded-full -ml-48 -mb-48 blur-3xl opacity-60"></div>

      <div className="relative flex flex-col items-center">
        {/* Animated Icon */}
        <div className="mb-8 relative">
          <div className="w-24 h-24 bg-rose-900 rounded-3xl flex items-center justify-center shadow-2xl shadow-rose-200 animate-pulse-gold">
            <Calculator className="text-white w-12 h-12" />
          </div>
          <div className="absolute -top-2 -right-2 bg-white p-1 rounded-full shadow-lg">
            <ShieldCheck className="text-rose-900 w-6 h-6" />
          </div>
        </div>

        {/* Branding */}
        <div className="text-center mb-10">
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-2">
            Yuvaraj Tax Consultancy
          </h1>
          <p className="text-slate-400 text-sm font-medium tracking-widest uppercase">
            Excellence Since 1995
          </p>
        </div>

        {/* Loading Progress */}
        <div className="w-64">
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden mb-2">
            <div 
              className="h-full bg-rose-900 transition-all duration-300 ease-out"
              style={{ width: `${percent}%` }}
            ></div>
          </div>
          <div className="flex justify-between items-center px-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Initializing Secure Workspace</span>
            <span className="text-[10px] font-bold text-rose-900">{percent}%</span>
          </div>
        </div>
      </div>

      {/* Footer disclaimer on loader */}
      <div className="absolute bottom-12 text-slate-300 text-[10px] font-medium tracking-wider uppercase">
        Professional • Reliable • Accurate
      </div>
    </div>
  );
};

export default LoadingScreen;
