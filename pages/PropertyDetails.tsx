
import React, { FormEvent, useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Bed, Bath, Car, MapPin, ArrowLeft, CheckCircle, Calendar, Gavel, Clock, Info } from 'lucide-react';
import { propertyService } from '../services/propertyService';
import { Property } from '../types';
import { useTranslation } from '../context/LanguageContext';

const PropertyDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [property, setProperty] = useState<Property | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    if (id) {
      const found = propertyService.getById(id);
      setProperty(found);
      setLoading(false);
    }
  }, [id]);

  if (loading) return null;

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center p-8">
          <h2 className="text-4xl font-black text-slate-900 mb-4">Property Not Found</h2>
          <p className="text-slate-600 mb-8 max-w-md mx-auto">The listing you are looking for may have been removed, leased, or the ID is incorrect.</p>
          <Link to="/" className="bg-brand-primary text-white px-8 py-3 rounded font-bold uppercase tracking-widest hover:bg-brand-dark transition-all">Return Home</Link>
        </div>
      </div>
    );
  }

  const handleEnquiry = (e: FormEvent) => {
    e.preventDefault();
    alert(`Thank you! Your enquiry for ${property.address} has been sent. Our team will contact you shortly.`);
  };

  return (
    <div className="bg-white min-h-screen pb-24">
      <div className="bg-slate-50 border-b border-slate-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center gap-2 text-slate-500 hover:text-brand-primary font-bold text-xs uppercase tracking-widest transition-colors"
          >
            <ArrowLeft size={16} /> {t('details_back')}
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-12 aspect-[16/9] bg-slate-100">
              <img src={property.imageUrl} alt={property.title} className="w-full h-full object-cover" />
              <div className="absolute top-6 left-6 flex gap-2">
                <span className="bg-brand-primary text-white px-4 py-1.5 rounded text-xs font-black uppercase tracking-widest shadow-xl">{t('card_for')} {property.status === 'Lease' ? t('prop_status_lease') : t('prop_status_sale')}</span>
                <span className="bg-white text-slate-900 px-4 py-1.5 rounded text-xs font-black uppercase tracking-widest shadow-xl border border-slate-100">{property.type === 'Residential' ? t('prop_type_res') : t('prop_type_com')}</span>
              </div>
            </div>

            <div className="mb-12 border-b border-slate-100 pb-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                <div>
                  <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter leading-none mb-4 uppercase">{property.title}</h1>
                  <p className="text-slate-500 text-xl font-medium flex items-center gap-2">
                    <MapPin size={22} className="text-brand-primary" /> {property.address}
                  </p>
                </div>
                <div className="text-left md:text-right">
                   <p className="text-slate-400 text-xs font-black uppercase tracking-[0.2em] mb-1">{t('details_price_guide')}</p>
                   <p className="text-4xl font-black text-brand-primary tracking-tighter">{property.price}</p>
                </div>
              </div>

              {property.type === 'Residential' && (
                <div className="flex flex-wrap gap-10">
                  <div className="flex items-center gap-3">
                    <div className="bg-slate-50 p-4 rounded-xl text-brand-primary border border-slate-100">
                      <Bed size={28} />
                    </div>
                    <div>
                      <p className="text-2xl font-black text-slate-900">{property.bedrooms}</p>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('prop_bedrooms')}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-slate-50 p-4 rounded-xl text-brand-primary border border-slate-100">
                      <Bath size={28} />
                    </div>
                    <div>
                      <p className="text-2xl font-black text-slate-900">{property.bathrooms}</p>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('prop_bathrooms')}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-slate-50 p-4 rounded-xl text-brand-primary border border-slate-100">
                      <Car size={28} />
                    </div>
                    <div>
                      <p className="text-2xl font-black text-slate-900">{property.parking}</p>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('prop_parking')}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Inspections & Auction Section */}
            {(property.inspectionTimes || property.auctionDetail) && (
              <div className="mb-16 bg-slate-50 rounded-2xl p-8 border border-slate-200">
                <h2 className="text-2xl font-black text-slate-900 mb-8 uppercase tracking-tight flex items-center gap-3">
                  <Clock className="text-brand-primary" /> {t('details_upcoming')}
                </h2>
                <div className="grid md:grid-cols-2 gap-8">
                  {property.inspectionTimes && (
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                      <div className="flex items-center gap-3 text-brand-primary font-black uppercase tracking-widest text-xs mb-4">
                        <Calendar size={18} /> {t('card_next')}
                      </div>
                      <p className="text-slate-800 font-bold leading-relaxed">{property.inspectionTimes}</p>
                    </div>
                  )}
                  {property.auctionDetail && (
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                      <div className="flex items-center gap-3 text-brand-primary font-black uppercase tracking-widest text-xs mb-4">
                        <Gavel size={18} /> {t('card_auction')}
                      </div>
                      <p className="text-slate-800 font-bold leading-relaxed">{property.auctionDetail}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="mb-16">
              <h2 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tight">{t('details_overview')}</h2>
              <div className="prose prose-slate max-w-none text-slate-600 text-lg leading-relaxed font-light space-y-6">
                <p>{property.description}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-32 space-y-8">
              <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl p-8 relative">
                <div className="absolute top-0 left-0 right-0 h-2 bg-brand-primary"></div>
                <h3 className="text-2xl font-black text-slate-900 mb-8 uppercase tracking-tight">{t('details_enquiry_title')}</h3>
                <form onSubmit={handleEnquiry} className="space-y-6">
                   <input type="text" required placeholder="Name" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded outline-none" />
                   <input type="email" required placeholder="Email" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded outline-none" />
                   <button type="submit" className="w-full bg-brand-primary hover:bg-brand-dark text-white font-black py-5 rounded shadow-xl uppercase tracking-widest text-xs">{t('details_send_enquiry')}</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
