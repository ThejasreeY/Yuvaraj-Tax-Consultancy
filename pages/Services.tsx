
import React from 'react';
import { 
  BarChart3, 
  Briefcase, 
  FileCheck, 
  ShieldCheck, 
  TrendingUp,
  ChevronRight,
  Stethoscope,
  Heart,
  Wallet,
  FileSpreadsheet,
  Coins
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  const serviceList = [
    {
      title: "Income Tax Filing",
      desc: "Expert e-filing services for individuals and businesses. We ensure maximum tax savings through smart planning and compliance.",
      icon: <FileCheck className="w-10 h-10 text-rose-900" />,
      tag: "Essential"
    },
    {
      title: "GST Consultant",
      desc: "Professional guidance on GST registration, compliance, and strategy to keep your business running smoothly.",
      icon: <Briefcase className="w-10 h-10 text-rose-900" />,
      tag: "Business"
    },
    {
      title: "GST Filing",
      desc: "Timely and accurate monthly and annual GST return filing to avoid penalties and maintain a clean record.",
      icon: <FileSpreadsheet className="w-10 h-10 text-rose-900" />,
      tag: "Compliance"
    },
    {
      title: "Accounting Services",
      desc: "Comprehensive bookkeeping and financial statement preparation to track your business growth accurately.",
      icon: <BarChart3 className="w-10 h-10 text-rose-900" />,
      tag: "Core"
    },
    {
      title: "Insurance (mediclaim)",
      desc: "Protect your health and finances with the best mediclaim policies tailored to your family's needs.",
      icon: <Stethoscope className="w-10 h-10 text-rose-900" />,
      tag: "Health"
    },
    {
      title: "Life Insurance",
      desc: "Secure your family's future with robust life insurance plans that offer peace of mind and financial stability.",
      icon: <Heart className="w-10 h-10 text-rose-900" />,
      tag: "Security"
    },
    {
      title: "Savings (pension)",
      desc: "Plan for a comfortable retirement with our specialized pension and long-term saving schemes.",
      icon: <Wallet className="w-10 h-10 text-rose-900" />,
      tag: "Retirement"
    }
  ];

  return (
    <div className="pt-24 pb-20 bg-slate-50">
      {/* Header with Visual */}
      <section className="relative h-96 mb-24 overflow-hidden rounded-[60px] mx-4 sm:mx-8 lg:mx-16 flex items-center justify-center">
        <img 
          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200" 
          alt="Financial Data Analysis" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px]"></div>
        <div className="relative z-10 text-center px-4">
          <span className="text-rose-400 font-bold uppercase tracking-widest text-sm mb-4 block">Our Expertise</span>
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">Comprehensive Financial Solutions</h1>
          <p className="text-slate-200 text-lg max-w-2xl mx-auto">Providing specialized support in Tax, GST, Accounting, and Insurance with 30 years of excellence.</p>
        </div>
      </section>

      {/* Service Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {serviceList.map((service, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all group flex flex-col h-full">
              <div className="mb-6 bg-rose-50 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:bg-rose-900 transition-colors">
                {React.cloneElement(service.icon as React.ReactElement<{ className?: string }>, { className: "w-8 h-8 text-rose-900 group-hover:text-white transition-colors" })}
              </div>
              <div className="mb-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-100 px-2 py-1 rounded-md">{service.tag}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-grow">{service.desc}</p>
              <Link to="/contact" className="text-rose-900 text-sm font-bold flex items-center space-x-2 group-hover:translate-x-1 transition-all">
                <span>Enquire Now</span>
                <ChevronRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Visual Savings Highlight Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-white p-12 lg:p-16 rounded-[40px] shadow-sm border border-slate-100">
          <div className="relative">
            <img 
              src="https://tse4.mm.bing.net/th/id/OIP.qS-NQHOyVOknKBnCBZ3aqgHaE7?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" 
              alt="Piggy bank and coins" 
              className="rounded-3xl shadow-xl w-full object-cover aspect-video"
            />
            <div className="absolute -bottom-6 -right-6 bg-rose-900 text-white p-6 rounded-3xl shadow-xl hidden md:block">
              <Coins size={32} className="mb-2" />
              <div className="text-xl font-bold">Secure Savings</div>
              <p className="text-rose-100 text-xs">Plan for tomorrow, today.</p>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Expert Guidance on Savings & Pensions</h2>
            <p className="text-slate-600 mb-6 text-lg">
              Saving is an art, and we are here to help you master it. From choosing the right pension fund to tax-deferred savings schemes, our 30 years of experience ensures your nest egg grows securely.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-slate-50 p-4 rounded-2xl">
                <h4 className="font-bold text-rose-900 mb-1">Growth Focused</h4>
                <p className="text-xs text-slate-500">Maximized returns on low-risk instruments.</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl">
                <h4 className="font-bold text-rose-900 mb-1">Tax Efficient</h4>
                <p className="text-xs text-slate-500">Legal strategies to reduce tax on earnings.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Banner */}
      <section className="mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-rose-900 rounded-[40px] overflow-hidden relative p-12 lg:p-20 flex flex-col lg:flex-row items-center justify-between">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <img src="https://images.unsplash.com/photo-1554224155-1696413575b9?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" alt="Background Finance" />
          </div>
          <div className="relative z-10 lg:w-2/3">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">Need a custom financial package for your business?</h2>
            <p className="text-rose-100 text-lg mb-8">We offer specialized AMC (Annual Maintenance Contracts) for small businesses that include bookkeeping, GST, and Income Tax.</p>
            <Link to="/contact" className="bg-white text-rose-900 px-10 py-4 rounded-xl font-bold hover:bg-rose-50 transition-colors inline-block">
              Request a Custom Quote
            </Link>
          </div>
          <div className="relative z-10 mt-12 lg:mt-0">
             <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                    <ShieldCheck className="text-rose-900" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Guaranteed Compliance</h4>
                    <p className="text-rose-200 text-xs">Always on time, every time.</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                    <TrendingUp className="text-rose-900" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Tax Savings</h4>
                    <p className="text-rose-200 text-xs">Maximum legal tax benefits.</p>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
