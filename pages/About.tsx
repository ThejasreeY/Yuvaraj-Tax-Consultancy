
import React from 'react';
import { Target, Award, Users, BookOpen, ShieldCheck, TrendingUp } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-24 pb-20">
      {/* Intro Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-rose-900 font-bold tracking-widest uppercase text-sm mb-4 block">About Us</span>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-8 leading-tight">
              30 Years of Experience in <span className="text-rose-900">Financial Excellence</span>
            </h1>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Founded by Mr. Yuvaraj, our consultancy started with a simple mission: to demystify taxes for the common man and the growing business owner. 
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Over the last 30 years, we have grown from a small local practice to a leading name in financial consultancy, serving over 150+ clients across various sectors. Our philosophy is rooted in integrity, transparency, and relentless focus on client value.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-rose-100 text-rose-900 rounded-lg">
                  <Award size={24} />
                </div>
                <span className="font-semibold text-slate-900">Certified Experts</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-rose-100 text-rose-900 rounded-lg">
                  <Target size={24} />
                </div>
                <span className="font-semibold text-slate-900">Goal Oriented</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-rose-900 rounded-2xl -z-10"></div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-rose-100 rounded-2xl -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" 
              alt="Our Modern Finance Office" 
              className="rounded-3xl shadow-2xl w-full object-cover aspect-[4/5]"
            />
          </div>
        </div>
      </section>

      {/* Stats/Values Section */}
      <section className="bg-slate-900 py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&q=80&w=1200" 
            className="w-full h-full object-cover" 
            alt="Financial charts background" 
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">The principles that guide every client interaction and every financial plan we create.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-rose-900 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-rose-950">
                <ShieldCheck className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Integrity</h3>
              <p className="text-slate-400 text-sm">Honesty is the foundation of our client relationships. No hidden agendas.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-rose-900 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-rose-950">
                <Users className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Client-Centric</h3>
              <p className="text-slate-400 text-sm">Your goals drive our strategies. Every solution is bespoke to your needs.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-rose-900 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-rose-950">
                <BookOpen className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Continuous Learning</h3>
              <p className="text-slate-400 text-sm">Tax laws change constantly. We stay ahead so you don't have to worry.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-rose-900 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-rose-950">
                <TrendingUp className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Excellence</h3>
              <p className="text-slate-400 text-sm">We strive for perfection in every calculation and every submission.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-rose-50 rounded-[40px] p-8 lg:p-16 flex flex-col lg:flex-row items-center gap-12">
          {/* New professional environment image to fill space */}
          <div className="lg:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=800" 
              alt="Professional consultancy environment" 
              className="rounded-3xl shadow-xl w-full h-[400px] object-cover"
            />
          </div>
          <div className="lg:w-1/2 text-left">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Message from Mr. Yuvaraj</h2>
            <p className="text-rose-900 font-semibold mb-6 italic text-lg">Founder & Principal Consultant</p>
            <blockquote className="text-xl text-slate-700 italic leading-relaxed mb-8 border-l-4 border-rose-900 pl-6">
              "Taxation shouldn't be a burden; it should be a well-managed part of your growth story. At Yuvaraj Tax Consultancy, we treat your finances with the same care we treat our own. Our goal is to provide peace of mind in an increasingly complex regulatory world."
            </blockquote>
            <div className="flex space-x-6">
              <div className="bg-white px-6 py-3 rounded-xl shadow-sm border border-slate-200">
                <span className="text-slate-400 text-xs uppercase font-bold block">Experience</span>
                <span className="text-rose-900 font-bold text-lg">30 Years</span>
              </div>
              <div className="bg-white px-6 py-3 rounded-xl shadow-sm border border-slate-200">
                <span className="text-slate-400 text-xs uppercase font-bold block">Expertise</span>
                <span className="text-rose-900 font-bold text-lg">Tax Law & GST</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
