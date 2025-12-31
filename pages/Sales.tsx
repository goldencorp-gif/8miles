
import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Users, FileText, Check, ArrowRight, Search, Megaphone, Handshake, Key } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';

const Sales: React.FC = () => {
  const { t } = useTranslation();

  const salesSteps = [
    { title: t('sales_step_1'), icon: <Search size={32} /> },
    { title: t('sales_step_2'), icon: <Megaphone size={32} /> },
    { title: t('sales_step_3'), icon: <Handshake size={32} /> },
    { title: t('sales_step_4'), icon: <Key size={32} /> }
  ];

  return (
    <div className="bg-white min-h-screen text-slate-900">
      {/* Header / Hero */}
      <div className="bg-slate-900 py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-40">
           <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" alt="Sales" />
        </div>
        <div className="absolute inset-0 bg-slate-900/60"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter uppercase leading-none">
            {t('sales_header')}
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto font-light leading-relaxed">
            {t('sales_subtitle')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Intro Section */}
        <div className="grid md:grid-cols-2 gap-20 items-center mb-32">
          <div>
            <div className="w-16 h-2 bg-brand-primary mb-10"></div>
            <h2 className="text-4xl font-black text-slate-900 mb-8 uppercase tracking-tighter leading-none">{t('sales_intro_title')}</h2>
            <p className="text-slate-600 mb-8 leading-relaxed text-lg font-light">
              {t('sales_intro_desc')}
            </p>
            <h3 className="text-2xl font-black text-brand-primary uppercase tracking-tight italic">
              {t('sales_principles_title')}
            </h3>
          </div>
          <div className="relative">
             <div className="absolute -inset-6 bg-slate-100 rounded-2xl transform -rotate-3"></div>
             <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800" alt="Luxury Home" className="relative rounded shadow-2xl w-full h-[500px] object-cover" />
          </div>
        </div>

        {/* Sales Process Section */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-4 uppercase tracking-tighter">{t('sales_process_header')}</h2>
            <div className="w-20 h-1.5 bg-brand-primary mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {salesSteps.map((step, idx) => (
              <div key={idx} className="relative group">
                <div className="bg-slate-50 p-10 rounded-2xl border border-slate-100 hover:border-brand-primary hover:bg-white transition-all shadow-sm group-hover:shadow-xl text-center">
                  <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-6 text-brand-primary group-hover:scale-110 transition-transform">
                    {step.icon}
                  </div>
                  <div className="absolute -top-4 -left-4 w-10 h-10 bg-slate-900 text-white rounded-full flex items-center justify-center font-black text-xs border-4 border-white shadow-lg">
                    0{idx + 1}
                  </div>
                  <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight">{step.title}</h4>
                </div>
                {idx < salesSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10 text-slate-200">
                    <ArrowRight size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-slate-900 rounded-3xl p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/20 blur-[100px] -mr-32 -mt-32"></div>
          <div className="relative z-10">
            <h2 className="text-4xl font-black mb-6 uppercase tracking-tight">{t('sales_cta_title')}</h2>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/appraisal" className="bg-brand-primary hover:bg-brand-dark text-white font-black py-5 px-12 rounded shadow-xl uppercase tracking-widest text-sm transition-all hover:-translate-y-1">
                {t('cta_free_appraisal')}
              </Link>
              <Link to="/contact" className="bg-white hover:bg-slate-100 text-slate-900 font-black py-5 px-12 rounded shadow-xl uppercase tracking-widest text-sm transition-all hover:-translate-y-1">
                {t('cta_speak_sales')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sales;
