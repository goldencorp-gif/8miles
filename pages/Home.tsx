
import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, TrendingUp, MessageSquare, MapPin, ArrowRight, Star, Hammer, Building2, Landmark as Bank, Tool as Wrench, Shield, CheckCircle, Landmark, Compass } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';

const Home: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[650px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1514924013411-cbf25faa35bb?auto=format&fit=crop&q=80&w=1920" 
            alt="Melbourne Skyline" 
            className="w-full h-full object-cover opacity-50 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full text-white">
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-1.5 mb-6 rounded bg-brand-primary text-white text-xs font-bold uppercase tracking-widest animate-fade-in">
              {t('hero_specialist_badge')}
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
              {t('hero_title')} <br/>
              <span className="text-brand-accent">{t('hero_subtitle')}</span>
            </h1>
            <p className="text-xl md:text-2xl mb-12 text-slate-200 font-light leading-relaxed max-w-2xl">
              {t('hero_desc')}
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <Link 
                to="/appraisal" 
                className="bg-brand-primary hover:bg-brand-dark text-white font-black py-5 px-10 rounded transition-all shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2 uppercase tracking-wider text-sm"
              >
                {t('cta_free_appraisal')} <ArrowRight size={20} />
              </Link>
              <Link 
                to="/contact" 
                className="bg-white hover:bg-slate-50 text-slate-900 font-bold py-5 px-10 rounded transition-all shadow-xl hover:-translate-y-1 uppercase tracking-wider text-sm flex items-center justify-center"
              >
                {t('cta_speak_team')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-4 uppercase tracking-tighter">{t('home_expertise_title')}</h2>
            <div className="w-20 h-1.5 bg-brand-primary mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: t('service_residential'),
                desc: t('service_residential_desc'),
                link: '/property-management'
              },
              {
                title: t('service_commercial'),
                desc: t('service_commercial_desc'),
                link: '/property-management'
              },
              {
                title: t('service_sales'),
                desc: t('service_sales_desc'),
                link: '/sales'
              }
            ].map((service, idx) => (
              <div key={idx} className="bg-white p-10 rounded-xl border border-slate-200 hover:border-brand-primary transition-all group shadow-sm hover:shadow-xl flex flex-col">
                <h3 className="text-2xl font-black text-slate-900 mb-5 group-hover:text-brand-primary transition-colors uppercase tracking-tight">{service.title}</h3>
                <p className="text-slate-600 mb-8 leading-relaxed flex-grow font-light">
                  {service.desc}
                </p>
                <Link to={service.link} className="text-brand-primary font-bold flex items-center gap-2 hover:gap-3 transition-all uppercase tracking-widest text-xs">
                  {t('service_view_details')} <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose 8 Miles Estate Section */}
      <section className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-4 uppercase tracking-tighter">{t('home_why_title')}</h2>
            <div className="w-20 h-1.5 bg-brand-primary mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: t('home_why_1'), desc: t('home_why_1_desc'), icon: <Compass size={32} /> },
              { title: t('home_why_2'), desc: t('home_why_2_desc'), icon: <ShieldCheck size={32} /> },
              { title: t('home_why_3'), desc: t('home_why_3_desc'), icon: <MessageSquare size={32} /> },
              { title: t('home_why_4'), desc: t('home_why_4_desc'), icon: <Landmark size={32} /> }
            ].map((item, idx) => (
              <div key={idx} className="text-center p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:border-brand-primary hover:bg-white transition-all shadow-sm group">
                <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mx-auto mb-6 text-brand-primary group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h4 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-4">{item.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Driver: Free Appraisal CTA */}
      <section className="py-24 bg-brand-primary relative overflow-hidden">
        {/* Abstract design elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent/20 blur-[120px] rounded-full -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-slate-900/40 blur-[100px] rounded-full -ml-32 -mb-32"></div>
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tighter leading-none">
            {t('home_lead_title')}
          </h2>
          <p className="text-xl md:text-2xl text-blue-100 mb-12 font-light leading-relaxed">
            {t('home_lead_desc')}
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link 
              to="/appraisal" 
              className="bg-white hover:bg-slate-50 text-brand-primary font-black py-5 px-12 rounded-xl shadow-2xl transition-all hover:-translate-y-1 uppercase tracking-widest text-sm flex items-center justify-center gap-3"
            >
              {t('cta_free_appraisal')} <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Markers Section */}
      <section className="py-20 bg-slate-900 text-white overflow-hidden relative">
         <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/20 blur-[100px] -mr-32 -mt-32"></div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid md:grid-cols-3 gap-16 text-center">
               <div className="space-y-4">
                  <div className="text-4xl font-black text-brand-accent tracking-tighter">1.2%</div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Inner City Vacancy Rate</p>
               </div>
               <div className="space-y-4">
                  <div className="text-4xl font-black text-brand-accent tracking-tighter">15-Point</div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Vetting Process</p>
               </div>
               <div className="space-y-4">
                  <div className="text-4xl font-black text-brand-accent tracking-tighter">24/7</div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Emergency Support</p>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Home;
