import React from 'react';
import { MapPin } from 'lucide-react';

const Areas: React.FC = () => {
  const suburbs = [
    'Melbourne CBD', 'Southbank', 'Docklands', 'South Melbourne', 
    'Port Melbourne', 'St Kilda', 'St Kilda Road', 'Prahran', 
    'South Yarra', 'Richmond', 'Collingwood', 'Fitzroy', 
    'Carlton', 'North Melbourne', 'Kensington', 'Footscray',
    'Albert Park', 'Middle Park', 'Elwood', 'Windsor'
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 uppercase tracking-tighter leading-none">Areas We Service</h1>
          <p className="text-xl text-slate-500 font-light max-w-2xl mx-auto">
            Strategic property management and sales expertise across greater Melbourne's most dynamic suburbs.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {suburbs.map((suburb, idx) => (
              <div key={idx} className="flex items-center gap-4 p-5 bg-white border border-slate-200 shadow-sm rounded hover:border-brand-primary hover:shadow-xl transition-all group cursor-default">
                <div className="bg-slate-100 p-2.5 rounded text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all shadow-sm">
                  <MapPin size={20} />
                </div>
                <span className="font-bold text-slate-800 uppercase tracking-tight text-sm">{suburb}</span>
              </div>
            ))}
          </div>
          
          <div className="lg:col-span-5 sticky top-32 space-y-8">
            <div className="h-[500px] bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200 relative group">
              {/* Simulated Map */}
              <img src="https://images.unsplash.com/photo-1524813686514-a57563d77965?auto=format&fit=crop&q=80&w=800&grayscale" alt="Map of Melbourne" className="w-full h-full object-cover opacity-30 contrast-125" />
              <div className="absolute inset-0 bg-brand-primary/5 pointer-events-none"></div>
              
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                 <div className="bg-brand-primary p-5 rounded-full shadow-2xl animate-bounce mb-4 mx-auto w-fit border-4 border-white">
                    <MapPin size={32} className="text-white" />
                 </div>
                 <div className="bg-white/95 backdrop-blur-md p-6 rounded shadow-2xl border border-slate-200 text-slate-900 min-w-[200px]">
                    <p className="font-black text-xl uppercase tracking-tighter">St Kilda Road Hub</p>
                    <div className="w-12 h-1 bg-brand-primary mx-auto my-3"></div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Servicing All Suburbs Listed</p>
                 </div>
              </div>
            </div>

            <div className="bg-slate-900 p-8 rounded shadow-2xl border border-slate-800">
              <h3 className="text-white font-black text-xl mb-4 uppercase tracking-tight">Can't find your suburb?</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">We often manage assets outside our core service area. Contact us for a confidential discussion about your specific property location.</p>
              <button className="w-full bg-brand-primary text-white py-4 rounded font-black text-xs uppercase tracking-widest hover:bg-blue-700 transition-all">
                Enquire About Your Suburb
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Areas;