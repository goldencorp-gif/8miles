
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PropertyCard from '../components/UI/PropertyCard';
import { propertyService } from '../services/propertyService';
import { Property } from '../types';
import { PlusCircle, ArrowRight, Info } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';

const PropertiesLease: React.FC = () => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<'All' | 'Residential' | 'Commercial'>('All');
  const [allProperties, setAllProperties] = useState<Property[]>([]);

  useEffect(() => {
    setAllProperties(propertyService.getAll());
  }, []);
  
  const filteredProperties = allProperties.filter(p => {
    const isLease = p.status === 'Lease';
    if (filter === 'All') return isLease;
    return isLease && p.type === filter;
  });

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-white border-b border-slate-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tighter uppercase leading-none">{t('lease_header')}</h1>
          <h2 className="text-2xl font-black text-brand-primary mb-6 uppercase tracking-tight">{t('lease_h2')}</h2>
          <p className="text-xl text-slate-600 font-light max-w-2xl mx-auto">
            {t('lease_subtitle')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24">
        <div className="flex justify-center mb-16">
          <div className="bg-white p-1 rounded border border-slate-200 inline-flex shadow-sm">
            {[
              { id: 'All', label: t('filter_all') },
              { id: 'Residential', label: t('filter_res') },
              { id: 'Commercial', label: t('filter_com') }
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => setFilter(opt.id as any)}
                className={`px-8 py-3 rounded text-xs font-black uppercase tracking-widest transition-all ${
                  filter === opt.id 
                    ? 'bg-brand-primary text-white shadow-lg' 
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
          {filteredProperties.map(property => (
            <PropertyCard key={property.id} property={property} />
          ))}

          {/* Marketing Card */}
          <div className="bg-white rounded border-2 border-dashed border-slate-300 hover:border-brand-primary transition-all duration-300 flex flex-col items-center justify-center p-8 text-center group min-h-[500px]">
             <div className="bg-slate-50 p-6 rounded-full shadow-lg mb-8 group-hover:scale-110 group-hover:bg-brand-primary group-hover:text-white transition-all duration-500 text-slate-400">
                <PlusCircle size={48} strokeWidth={1.5} />
             </div>
             <h3 className="text-3xl font-black text-slate-900 mb-6 uppercase tracking-tighter leading-none">{t('mkt_card_title')}</h3>
             <div className="w-12 h-1 bg-brand-accent mb-6"></div>
             <p className="text-slate-600 font-light text-sm mb-8 leading-relaxed max-w-xs">
               {t('mkt_card_desc_lease')}
             </p>
             <Link 
               to="/contact" 
               className="bg-brand-primary hover:bg-brand-dark text-white font-black py-4 px-8 rounded shadow-xl flex items-center gap-2 uppercase tracking-widest text-[10px] transition-all hover:-translate-y-1"
             >
               {t('mkt_card_cta_lease')} <ArrowRight size={14} />
             </Link>
          </div>
        </div>

        {/* Bottom Disclaimer */}
        <div className="bg-white border border-slate-200 rounded-xl p-8 max-w-4xl mx-auto">
          <div className="flex gap-4">
            <Info className="text-brand-primary flex-shrink-0" size={24} />
            <p className="text-xs text-slate-500 leading-relaxed font-medium italic">
              {t('lease_disclaimer')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertiesLease;
