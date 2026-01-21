
import React from 'react';
import { ArrowRight, ShieldCheck, TrendingUp, Clock, FileText, ChevronRight, Star, PiggyBank } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-slate-50">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-rose-50 rounded-l-[200px] hidden lg:block"></div>
          <img 
            src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=1000" 
            alt="Tax and Financial Planning" 
            className="absolute top-1/2 right-12 -translate-y-1/2 w-1/3 h-[600px] rounded-3xl shadow-2xl hidden lg:block object-cover opacity-95"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="lg:w-3/5">
            <div className="inline-flex items-center space-x-2 bg-rose-100 text-rose-900 px-4 py-2 rounded-full text-sm font-bold mb-6">
              <ShieldCheck size={18} />
              <span>Trusted Consultancy</span>
            </div>
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
              Maximize Wealth, <span className="text-rose-900">Minimize Taxes</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl">
              Yuvaraj Tax Consultancy provides professional-led financial solutions to help you save more, comply easily, and grow sustainably. We bring 30 years of expertise directly to your doorstep.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link 
                to="/services" 
                className="bg-rose-900 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-rose-800 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-rose-200"
              >
                <span>Explore Services</span>
                <ArrowRight size={20} />
              </Link>
              <Link 
                to="/contact" 
                className="bg-white text-rose-900 border-2 border-rose-900 px-8 py-4 rounded-xl text-lg font-bold hover:bg-rose-50 transition-all flex items-center justify-center"
              >
                Book Tax Review
              </Link>
            </div>

            <div className="mt-12 flex items-center space-x-8">
              <div>
                <span className="block text-3xl font-bold text-slate-900">30</span>
                <span className="text-slate-500 text-sm">Years Experience</span>
              </div>
              <div className="h-10 w-px bg-slate-200"></div>
              <div>
                <span className="block text-3xl font-bold text-slate-900">150+</span>
                <span className="text-slate-500 text-sm">Happy Clients</span>
              </div>
              <div className="h-10 w-px bg-slate-200"></div>
              <div>
                <span className="block text-3xl font-bold text-slate-900">99%</span>
                <span className="text-slate-500 text-sm">Client Retention</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Mini Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Decorative background element to fill space */}
        <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-96 h-96 bg-rose-50 rounded-full blur-3xl opacity-60"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Choose Yuvaraj Tax Consultancy?</h2>
            <p className="text-slate-600 text-lg">We combine 30 years of local expertise with modern technology to deliver tax solutions that actually work for you.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-slate-50 hover:bg-rose-50 transition-all group border border-transparent hover:border-rose-100">
              <div className="w-14 h-14 bg-rose-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-rose-900 transition-colors">
                <TrendingUp className="text-rose-900 group-hover:text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Tax Optimization</h3>
              <p className="text-slate-600 mb-6">We don't just file taxes; we find every legal deduction and credit to minimize your liability and maximize your returns.</p>
              <Link to="/services" className="text-rose-900 font-bold flex items-center space-x-1 hover:space-x-2 transition-all">
                <span>Learn More</span>
                <ChevronRight size={18} />
              </Link>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50 hover:bg-rose-50 transition-all group border border-transparent hover:border-rose-100">
              <div className="w-14 h-14 bg-rose-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-rose-900 transition-colors">
                <Clock className="text-rose-900 group-hover:text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Timely Filing</h3>
              <p className="text-slate-600 mb-6">Never worry about deadlines again. Our proactive tracking system ensures all your compliance is handled well before due dates.</p>
              <Link to="/services" className="text-rose-900 font-bold flex items-center space-x-1 hover:space-x-2 transition-all">
                <span>Learn More</span>
                <ChevronRight size={18} />
              </Link>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50 hover:bg-rose-50 transition-all group border border-transparent hover:border-rose-100">
              <div className="w-14 h-14 bg-rose-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-rose-900 transition-colors">
                <FileText className="text-rose-900 group-hover:text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Seamless Process</h3>
              <p className="text-slate-600 mb-6">Our digital-first approach means you can submit documents and track progress from the comfort of your home.</p>
              <Link to="/services" className="text-rose-900 font-bold flex items-center space-x-1 hover:space-x-2 transition-all">
                <span>Learn More</span>
                <ChevronRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Savings & Investment Section (New) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-rose-50 rounded-[50px] overflow-hidden flex flex-col lg:flex-row items-center border border-rose-100">
            <div className="lg:w-1/2 p-12 lg:p-20">
              <div className="bg-white w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-sm">
                <PiggyBank className="text-rose-900" size={24} />
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6 leading-tight">Start Building Your <span className="text-rose-900">Wealth Fortress</span> Today</h2>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                We believe that tax savings are just the first step. Our consultancy helps you channel those savings into secure life insurance and pension plans that grow over time.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center space-x-3 text-slate-700 font-medium">
                  <div className="w-2 h-2 bg-rose-900 rounded-full"></div>
                  <span>Retirement & Pension Planning</span>
                </li>
                <li className="flex items-center space-x-3 text-slate-700 font-medium">
                  <div className="w-2 h-2 bg-rose-900 rounded-full"></div>
                  <span>Life Insurance & Mediclaim Advisory</span>
                </li>
                <li className="flex items-center space-x-3 text-slate-700 font-medium">
                  <div className="w-2 h-2 bg-rose-900 rounded-full"></div>
                  <span>Long-term Wealth Creation Strategies</span>
                </li>
              </ul>
              <Link to="/contact" className="bg-rose-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-rose-800 transition-all inline-block">
                Consult on Savings
              </Link>
            </div>
            <div className="lg:w-1/2 h-full min-h-[400px]">
              <img 
                src="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=800" 
                alt="Savings and Wealth Growth" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <img 
                src="https://image.freepik.com/free-vector/editable-flat-design-financial-strategy_203633-4242.jpg" 
                alt="Working on financial strategy" 
                className="rounded-[40px] shadow-2xl relative z-10 w-full object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-white p-4 rounded-3xl shadow-xl z-20 hidden md:block border border-slate-100">
                <div className="flex items-center space-x-2 mb-2">
                  <Star className="text-yellow-400 w-4 h-4" fill="currentColor" />
                  <span className="text-xs font-bold text-slate-900">Client satisfaction</span>
                </div>
                <div className="text-2xl font-black text-rose-900">4.5/5</div>
                <p className="text-[10px] text-slate-500 mt-2 italic">"The most transparent tax process I've ever experienced."</p>
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-bold text-slate-900 mb-8">Simplified 4-Step Process</h2>
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-rose-900 text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold">1</div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1">Discovery Session</h4>
                    <p className="text-slate-600">Initial meeting to understand your financial landscape and goals.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-rose-900 text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold">2</div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1">Document Collection</h4>
                    <p className="text-slate-600">Secure digital upload of your tax forms, receipts, and statements.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-rose-900 text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold">3</div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1">Analysis & Optimization</h4>
                    <p className="text-slate-600">Our experts review and identify the best tax-saving opportunities.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-rose-900 text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold">4</div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1">Final Review & Filing</h4>
                    <p className="text-slate-600">Clear walkthrough of your return followed by timely submission.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-rose-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&q=80&w=1200" 
            className="w-full h-full object-cover"
            alt="Background Pattern"
          />
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to simplify your tax journey?</h2>
          <p className="text-rose-100 text-xl mb-10">Join over 150+ satisfied clients who trust Yuvaraj for their financial future.</p>
          <Link 
            to="/contact" 
            className="bg-white text-rose-900 px-10 py-4 rounded-xl text-lg font-bold hover:bg-rose-50 transition-all inline-block shadow-xl"
          >
            Start Your Strategy Session
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
