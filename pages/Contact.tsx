
import React, { FormEvent } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';

const Contact: React.FC = () => {
  const { t } = useTranslation();
  
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert('Thank you for contacting us. We will get back to you shortly.');
  };

  return (
    <div className="bg-slate-50 min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 uppercase tracking-tighter">{t('contact_header')}</h1>
          <p className="text-xl text-slate-500 font-light">{t('footer_tagline')}</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-10 rounded shadow-sm border border-slate-200">
              <h2 className="text-2xl font-black text-slate-900 mb-10 uppercase tracking-tight">{t('contact_office')}</h2>
              <div className="space-y-10">
                {[
                  { icon: <MapPin />, title: 'Address', detail: '470 St Kilda Rd, Melbourne VIC 3004' },
                  { icon: <Phone />, title: 'Phone', detail: '0431 982 828' },
                  { icon: <Mail />, title: 'Email', detail: 'admin@8milesestate.com.au' },
                  { icon: <Clock />, title: t('contact_hours'), detail: 'Mon – Fri, 9:00am – 5:30pm' }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6 group">
                    <div className="text-brand-primary mt-1">{item.icon}</div>
                    <div>
                      <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{item.title}</h3>
                      <p className="text-slate-900 font-bold">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 bg-white p-10 md:p-14 rounded shadow-2xl border border-slate-200">
            <h2 className="text-3xl font-black text-slate-900 mb-10 uppercase tracking-tight">{t('contact_message_title')}</h2>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Name</label>
                  <input type="text" required className="w-full px-4 py-4 bg-slate-50 border border-slate-200 text-slate-900 rounded outline-none" />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Phone</label>
                  <input type="tel" className="w-full px-4 py-4 bg-slate-50 border border-slate-200 text-slate-900 rounded outline-none" />
                </div>
              </div>
              
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Email Address</label>
                <input type="email" required className="w-full px-4 py-4 bg-slate-50 border border-slate-200 text-slate-900 rounded outline-none" />
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">How can we help?</label>
                <textarea rows={6} required className="w-full px-4 py-4 bg-slate-50 border border-slate-200 text-slate-900 rounded outline-none"></textarea>
              </div>

              <button type="submit" className="w-full bg-brand-primary hover:bg-brand-dark text-white font-black py-5 rounded shadow-xl flex items-center justify-center gap-3 uppercase tracking-widest text-sm">
                <Send size={18} />
                {t('contact_send_btn')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
