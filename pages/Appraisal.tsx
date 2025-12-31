
import React, { FormEvent, useState } from 'react';
import { Phone, Mail, CheckCircle, Send, Check } from 'lucide-react';
import { leadService } from '../services/leadService';
import { useTranslation } from '../context/LanguageContext';

const Appraisal: React.FC = () => {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    address: '',
    email: '',
    phone: ''
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    leadService.saveLead(formData);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEmailAdmin = () => {
    window.location.href = leadService.generateAdminMailto(formData);
  };

  if (submitted) {
    return (
      <div className="bg-slate-50 py-32 px-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-12 text-center border border-slate-200 mx-auto animate-in fade-in zoom-in duration-500">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <Check size={40} strokeWidth={3} />
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-4 uppercase tracking-tight">{t('appraisal_success_title')}</h2>
          <p className="text-slate-600 leading-relaxed mb-10">
            {t('appraisal_success_desc')}
          </p>
          
          <div className="space-y-3">
            <button 
              onClick={handleEmailAdmin}
              className="w-full bg-brand-primary text-white font-black py-4 rounded-xl uppercase tracking-widest text-xs hover:bg-brand-dark transition-all flex items-center justify-center gap-2"
            >
              <Mail size={16} /> Send Email Notification Now
            </button>
            <button 
              onClick={() => setSubmitted(false)}
              className="w-full bg-slate-100 text-slate-600 font-black py-4 rounded-xl uppercase tracking-widest text-xs hover:bg-slate-200 transition-all"
            >
              Return to Form
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      <div className="bg-brand-primary py-24">
         <div className="max-w-4xl mx-auto px-4 text-center text-white">
            <h1 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter">{t('appraisal_header')}</h1>
            <p className="text-xl text-blue-100 font-light">{t('appraisal_subtitle')}</p>
         </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
        <div className="bg-white rounded shadow-2xl overflow-hidden grid md:grid-cols-5 border border-slate-200">
          
          {/* Information Side */}
          <div className="md:col-span-2 bg-slate-900 text-white p-10 md:p-12">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight">8 Miles Estate</h2>
            <ul className="space-y-6 mb-12">
              {[
                'Current rental or lease value',
                'Detailed market analysis',
                'Compliance check overview',
                'Professional advice'
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4 text-slate-200">
                  <CheckCircle className="text-brand-accent flex-shrink-0 mt-1" size={18} />
                  <span className="text-sm font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto border-t border-slate-700 pt-10 space-y-4">
               <div className="flex items-center gap-4">
                  <div className="bg-brand-primary p-3 rounded-full"><Phone size={20} /></div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Call Us</p>
                    <span className="font-bold text-xl">0431 982 828</span>
                  </div>
               </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="md:col-span-3 p-10 md:p-14 bg-white">
            <h2 className="text-3xl font-black mb-10 text-slate-900 uppercase tracking-tight">{t('appraisal_form_title')}</h2>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">First Name</label>
                  <input 
                    type="text" required 
                    value={formData.firstName}
                    onChange={e => setFormData({...formData, firstName: e.target.value})}
                    className="w-full px-4 py-4 bg-slate-50 border border-slate-200 text-slate-900 rounded outline-none" 
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Last Name</label>
                  <input 
                    type="text" required 
                    value={formData.lastName}
                    onChange={e => setFormData({...formData, lastName: e.target.value})}
                    className="w-full px-4 py-4 bg-slate-50 border border-slate-200 text-slate-900 rounded outline-none" 
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Property Address</label>
                <input 
                  type="text" required 
                  value={formData.address}
                  onChange={e => setFormData({...formData, address: e.target.value})}
                  className="w-full px-4 py-4 bg-slate-50 border border-slate-200 text-slate-900 rounded outline-none" 
                />
              </div>

              <div className="pt-6">
                <button type="submit" className="w-full bg-brand-primary hover:bg-brand-dark text-white font-black py-5 px-8 rounded shadow-xl transition-all uppercase tracking-widest text-sm flex items-center justify-center gap-3">
                  <Send size={18} />
                  {t('appraisal_submit')}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Appraisal;
