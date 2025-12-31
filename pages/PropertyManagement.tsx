
import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Users, BarChart3, ArrowRight } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';

const PropertyManagement: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-white min-h-screen text-slate-900 pb-20">
      {/* Header / Hero */}
      <div className="bg-slate-900 py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-40">
           <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" alt="Management" />
        </div>
        <div className="absolute inset-0 bg-brand-primary/60 mix-blend-multiply"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter uppercase leading-none">
            {t('mgmt_header')}
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto font-light leading-relaxed">
            {t('mgmt_subtitle')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        {/* Intro */}
        <div className="max-w-4xl mx-auto text-center mb-24">
          <h2 className="text-4xl font-black text-slate-900 mb-6 tracking-tight uppercase">{t('mgmt_philosophy')}</h2>
          <p className="text-slate-600 text-xl leading-relaxed font-light">
            {t('mgmt_desc')}
          </p>
        </div>

        {/* Residential Section */}
        <div className="grid lg:grid-cols-2 gap-16 mb-24 items-center">
          <div className="bg-white p-10 md:p-12 rounded-2xl border border-slate-200 shadow-xl relative">
             <div className="relative z-10">
               <div className="bg-brand-primary w-16 h-1.5 mb-8"></div>
               <h2 className="text-3xl font-black text-slate-900 mb-8 uppercase tracking-tight">{t('mgmt_residential_title')}</h2>
               <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
                 {[
                   'Rigorous tenant selection', 
                   'Lease preparation & renewals', 
                   'Rent collection & control',
                   'Detailed routine inspections',
                   'Maintenance coordination',
                   'VCAT representation',
                   'Compliance safety checks',
                   'Clear monthly reporting'
                 ].map((item, idx) => (
                   <div key={idx} className="flex items-start gap-3 text-slate-700 group">
                     <CheckCircle size={18} className="text-brand-primary mt-1 flex-shrink-0" />
                     <span className="text-sm font-medium">{item}</span>
                   </div>
                 ))}
               </div>
             </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-2xl h-[500px]">
            <img src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?auto=format&fit=crop&q=80&w=800" alt="Residential" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Commercial Section */}
        <div className="grid lg:grid-cols-2 gap-16 mb-24 items-center">
          <div className="rounded-2xl overflow-hidden shadow-2xl h-[500px] order-2 lg:order-1">
            <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=800" alt="Commercial" className="w-full h-full object-cover" />
          </div>
          <div className="bg-white p-10 md:p-12 rounded-2xl border border-slate-200 shadow-xl relative order-1 lg:order-2">
             <div className="relative z-10">
               <div className="bg-brand-accent w-16 h-1.5 mb-8"></div>
               <h2 className="text-3xl font-black text-slate-900 mb-8 uppercase tracking-tight">{t('mgmt_commercial_title')}</h2>
               <div className="grid gap-4">
                 {[
                   'Lease negotiation & renewals',
                   'Arrears & debt recovery',
                   'Facility coordination',
                   'Tenancy compliance audits',
                   'Budgeting & outgoings management'
                 ].map((item, idx) => (
                   <div key={idx} className="flex items-center gap-3 text-slate-700">
                     <CheckCircle size={18} className="text-brand-accent flex-shrink-0" />
                     <span className="text-sm font-bold">{item}</span>
                   </div>
                 ))}
               </div>
             </div>
          </div>
        </div>

        {/* Lead Driver */}
        <div className="bg-slate-100 rounded-3xl p-12 md:p-20 text-center border border-slate-200">
          <h2 className="text-4xl font-black text-slate-900 mb-6 uppercase tracking-tight">{t('mgmt_cta_title')}</h2>
          <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto font-light">
            {t('mgmt_cta_desc')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/appraisal" className="bg-brand-primary hover:bg-brand-dark text-white font-black py-5 px-12 rounded shadow-xl flex items-center justify-center gap-2 uppercase tracking-widest text-sm">
              {t('cta_free_appraisal')} <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyManagement;
