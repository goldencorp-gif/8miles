
import React, { useState } from 'react';
import { Download, FileText, Phone, Mail, ChevronRight, Eye, CheckCircle, ShieldCheck, Landmark, Building2, Users, ArrowLeft, BookOpen, Share2, Printer, Sparkles } from 'lucide-react';
import { landlordPackContent } from '../data/landlordPackContent';
import { Link } from 'react-router-dom';
import LandlordAssistant from '../components/AI/LandlordAssistant';

const InfoPack: React.FC = () => {
  const [readingMode, setReadingMode] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);

  const handlePrint = () => {
    if (!readingMode) {
      setReadingMode(true);
      setTimeout(() => window.print(), 100);
    } else {
      window.print();
    }
  };

  if (readingMode) {
    return (
      <div className="bg-white min-h-screen">
        {/* Navigation - Hidden on Print */}
        <div className="print:hidden sticky top-0 z-50 bg-white border-b border-slate-100 px-4 py-4">
           <div className="max-w-4xl mx-auto flex items-center justify-between">
              <button 
                onClick={() => setReadingMode(false)}
                className="flex items-center gap-2 text-slate-500 hover:text-brand-primary font-black text-[10px] uppercase tracking-widest transition-colors"
              >
                <ArrowLeft size={16} /> Close Reader
              </button>
              <div className="flex items-center gap-3">
                 <button 
                   onClick={() => setAiOpen(true)}
                   className="flex items-center gap-2 text-brand-primary hover:text-brand-dark font-black text-[10px] uppercase tracking-widest transition-colors mr-4"
                 >
                    <Sparkles size={14} /> Ask AI Assistant
                 </button>
                 <button 
                   onClick={handlePrint} 
                   className="bg-brand-primary text-white px-4 py-2 rounded text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-lg hover:bg-brand-dark transition-all"
                 >
                    <Printer size={14} /> Print / Save as PDF
                 </button>
              </div>
           </div>
        </div>

        {/* The Digital Manual */}
        <article className="max-w-3xl mx-auto px-8 py-16 md:py-24 print:py-0 print:px-0">
           {/* Header Section */}
           <header className="mb-20 text-center print:text-left print:mb-12 print:border-b-2 print:border-slate-900 print:pb-8">
              <div className="text-brand-primary font-black text-[10px] uppercase tracking-[0.5em] mb-4 print:text-slate-500">Official Asset Guide</div>
              <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tighter leading-none uppercase">{landlordPackContent.title}</h1>
              <div className="inline-block px-4 py-1.5 bg-slate-100 text-slate-500 rounded text-[10px] font-black uppercase tracking-widest print:bg-transparent print:px-0">
                {landlordPackContent.edition}
              </div>
              
              {/* Print Only Branding */}
              <div className="hidden print:block mt-8 text-sm text-slate-500">
                <p className="font-bold">8 Miles Estate • Property Management & Strategic Sales</p>
                <p>470 St Kilda Road, Melbourne VIC 3004 • 0431 982 828</p>
              </div>
           </header>

           {/* Content Sections */}
           <div className="space-y-20 print:space-y-12">
              {landlordPackContent.sections.map((section, idx) => (
                <section key={section.id} className="group break-inside-avoid">
                  <div className="flex items-center gap-4 mb-8 print:mb-4">
                     <span className="text-brand-primary font-mono text-sm font-bold print:text-slate-900">{idx + 1}.</span>
                     <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight print:text-xl">{section.title}</h2>
                  </div>
                  {section.content && (
                    <p className="text-lg text-slate-600 leading-relaxed font-light mb-6 print:text-sm print:text-slate-800">
                      {section.content}
                    </p>
                  )}
                  {section.bullets && (
                    <ul className="space-y-6 print:space-y-3">
                       {section.bullets.map((bullet, bIdx) => (
                         <li key={bIdx} className="flex gap-4 p-6 bg-slate-50 rounded-xl border border-slate-100 hover:border-brand-primary transition-colors print:p-0 print:bg-transparent print:border-none">
                            <CheckCircle className="text-brand-primary flex-shrink-0 mt-1 print:text-slate-900" size={20} />
                            <span className="text-slate-700 font-medium leading-relaxed print:text-sm print:text-slate-800">{bullet}</span>
                         </li>
                       ))}
                    </ul>
                  )}
                </section>
              ))}
           </div>

           {/* Legal / Contact Footer */}
           <div className="print:hidden mt-32 p-12 bg-slate-900 rounded-3xl text-center">
              <h3 className="text-white text-3xl font-black mb-6 uppercase tracking-tight">Ready for a Strategic Partnership?</h3>
              <p className="text-slate-400 mb-10 text-lg font-light leading-relaxed">
                Management shouldn't be a headache. It should be a performance. Let's discuss your specific asset and its potential.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/appraisal" className="bg-brand-primary text-white py-4 px-10 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-brand-dark transition-all">
                  Request Asset Appraisal
                </Link>
                <Link to="/contact" className="bg-white/10 text-white py-4 px-10 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-white/20 transition-all">
                  Speak to a Senior Manager
                </Link>
              </div>
           </div>
           
           <div className="hidden print:block mt-24 pt-12 border-t border-slate-200 text-[10px] text-slate-400 italic leading-relaxed">
              <p className="mb-4 font-bold">Disclaimer:</p>
              <p>This Landlord Information Pack is intended for informational purposes only and does not constitute legal, financial, or investment advice. While 8 Miles Estate endeavors to provide accurate and up-to-date information, Victorian property legislation is subject to change. Landlords should seek independent professional advice specific to their circumstances. 8 Miles Estate operates under the Estate Agents Act 1980 (VIC).</p>
           </div>
        </article>

        <LandlordAssistant isOpen={aiOpen} onClose={() => setAiOpen(false)} />
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Hero Header */}
      <div className="bg-slate-900 pt-32 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
           <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" alt="Office Background" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-primary/40 to-slate-900"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded bg-brand-accent text-white text-[10px] font-black uppercase tracking-[0.3em] mb-8 shadow-xl">
             Lead Asset: 2024 Edition
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter uppercase leading-none">
            Landlord <br className="md:hidden"/> Information Pack
          </h1>
          <h2 className="text-xl md:text-2xl text-blue-100 max-w-2xl mx-auto font-light leading-relaxed">
            A Practical Guide for Property Owners
          </h2>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-2xl -mt-16 relative z-20 border border-slate-100 overflow-hidden">
          <div className="grid lg:grid-cols-12">
            
            <div className="lg:col-span-7 p-8 md:p-16">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-1 bg-brand-primary"></div>
                <span className="text-[10px] font-black text-brand-primary uppercase tracking-[0.2em]">Asset Education</span>
              </div>
              
              <h2 className="text-3xl font-black text-slate-900 mb-10 uppercase tracking-tight">What’s Inside</h2>
              
              <div className="grid md:grid-cols-2 gap-12 mb-16">
                <div>
                  <div className="flex items-center gap-3 mb-6 text-brand-primary">
                    <Users size={20} />
                    <h3 className="font-black text-xs uppercase tracking-widest">Residential Insights</h3>
                  </div>
                  <ul className="space-y-4">
                    {[
                      'Victorian Rental Reforms Guide',
                      'High-Yield Marketing Strategy',
                      'Tenant Selection Matrix',
                      'Smoke Alarm & Gas Compliance',
                      'Routine Inspection Standards'
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-600 text-sm font-medium">
                        <CheckCircle size={14} className="text-green-500 mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-6 text-brand-primary">
                    <Landmark size={20} />
                    <h3 className="font-black text-xs uppercase tracking-widest">Commercial Insights</h3>
                  </div>
                  <ul className="space-y-4">
                    {[
                      'Commercial Outgoings Management',
                      'Lease Negotiation Tactics',
                      'Industrial Asset Maintenance',
                      'Rent Review Schedules',
                      'Disclosure Statement Guidance'
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-600 text-sm font-medium">
                        <CheckCircle size={14} className="text-brand-accent mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Primary CTAs */}
              <div className="grid sm:grid-cols-2 gap-4">
                <button 
                  onClick={() => setAiOpen(true)} 
                  className="flex items-center justify-center gap-3 bg-brand-primary hover:bg-brand-dark text-white font-black py-6 px-4 rounded-xl transition-all shadow-xl hover:-translate-y-1 group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                  <Sparkles size={20} className="group-hover:rotate-12 transition-transform" />
                  <span className="uppercase tracking-widest text-xs">Consult Asset AI</span>
                </button>
                <button 
                  onClick={handlePrint} 
                  className="flex items-center justify-center gap-3 bg-white border-2 border-slate-100 hover:border-brand-primary text-slate-900 font-black py-6 px-4 rounded-xl transition-all shadow-lg hover:-translate-y-1 group"
                >
                  <Printer size={20} className="text-brand-primary group-hover:scale-110 transition-transform" />
                  <span className="uppercase tracking-widest text-xs">Print / Save as PDF</span>
                </button>
              </div>

              <button 
                onClick={() => setReadingMode(true)}
                className="mt-8 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-brand-primary transition-colors flex items-center justify-center gap-2 mx-auto sm:mx-0"
              >
                <BookOpen size={14} /> Prefer to read the text manually?
              </button>
            </div>

            <div className="lg:col-span-5 bg-slate-50 border-l border-slate-100 flex items-center justify-center p-12">
               <div className="relative group cursor-pointer" onClick={() => setAiOpen(true)}>
                  <div className="absolute inset-0 bg-brand-primary/10 rounded-2xl blur-3xl group-hover:bg-brand-primary/20 transition-all"></div>
                  <div className="absolute -inset-4 bg-white/50 border border-slate-200 rounded-3xl -z-10 rotate-3 group-hover:rotate-6 transition-transform"></div>
                  <div className="relative w-72 aspect-[1/1.41] bg-white rounded-lg shadow-2xl border border-slate-200 flex flex-col overflow-hidden transition-transform group-hover:-translate-y-4 duration-500">
                    <div className="bg-brand-primary h-3"></div>
                    <div className="p-8 flex-grow flex flex-col items-center justify-center text-center">
                       <div className="bg-slate-900 text-white p-4 rounded-xl mb-8 shadow-xl">
                          <Building2 size={40} />
                       </div>
                       <h3 className="text-3xl font-black text-slate-900 leading-none tracking-tight uppercase mb-4">
                          Landlord<br/>Manual
                       </h3>
                       <div className="w-12 h-1 bg-brand-accent mb-10"></div>
                       <p className="text-[8px] font-black text-slate-400 uppercase tracking-[0.4em] leading-relaxed">
                          The Definitive Guide<br/>to Melbourne Assets
                       </p>
                    </div>
                    <div className="bg-slate-900 p-4 text-center">
                       <span className="text-white text-[7px] font-black uppercase tracking-[0.5em]">8 Miles Estate</span>
                    </div>
                    <div className="absolute inset-0 bg-brand-primary/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                       <div className="text-white flex flex-col items-center gap-3">
                          <Sparkles size={48} />
                          <span className="font-black text-xs uppercase tracking-widest">Ask AI Now</span>
                       </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="mt-32 grid md:grid-cols-3 gap-12">
           {[
             { title: 'Stay Compliant', desc: 'Detailed updates on the latest Residential Tenancies Act changes in Victoria.', icon: <ShieldCheck /> },
             { title: 'Maximize Yield', desc: 'Strategies to reduce vacancy periods and achieve premium rental returns.', icon: <Landmark /> },
             { title: 'Local Data', desc: 'Real-world data points from the South Melbourne & St Kilda property corridors.', icon: <FileText /> }
           ].map((benefit, idx) => (
             <div key={idx} className="text-center space-y-4">
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-brand-primary mx-auto mb-6">
                   {React.cloneElement(benefit.icon as React.ReactElement<any>, { size: 32 })}
                </div>
                <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight">{benefit.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed font-light">{benefit.desc}</p>
             </div>
           ))}
        </div>

        <div className="mt-32 border-t border-slate-100 pt-24 text-center">
           <h3 className="text-3xl font-black text-slate-900 mb-6 uppercase tracking-tight">Prefer a Physical Copy?</h3>
           <p className="text-slate-500 mb-12 max-w-xl mx-auto font-light">
             We can mail a high-quality printed edition to your address, or have one ready for collection at our St Kilda Road office.
           </p>
           <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a href="tel:0431982828" className="flex items-center justify-center gap-3 bg-slate-900 text-white font-black py-4 px-10 rounded-xl hover:bg-black transition-all shadow-lg uppercase tracking-widest text-xs">
                <Phone size={18} /> Call to Request
              </a>
              <a href="mailto:admin@8milesestate.com.au" className="flex items-center justify-center gap-3 bg-white border border-slate-200 text-slate-900 font-black py-4 px-10 rounded-xl hover:bg-slate-50 transition-all shadow-lg uppercase tracking-widest text-xs">
                <Mail size={18} /> Email Our Team
              </a>
           </div>
        </div>
      </div>

      <LandlordAssistant isOpen={aiOpen} onClose={() => setAiOpen(false)} />
    </div>
  );
};

export default InfoPack;
