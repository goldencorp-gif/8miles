
import React from 'react';
import { Link } from 'react-router-dom';
import { Bed, Bath, Car, MapPin, ArrowRight, Calendar, Gavel } from 'lucide-react';
import { Property } from '../../types';
import { useTranslation } from '../../context/LanguageContext';

interface PropertyCardProps {
  property: Property;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  const { t } = useTranslation();

  return (
    <Link 
      to={`/property/${property.id}`}
      className="bg-white rounded border border-slate-200 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col h-full group overflow-hidden"
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={property.imageUrl} 
          alt={property.title} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-all"></div>
        
        <div className="absolute top-4 left-4 bg-brand-primary text-white text-[10px] font-black px-3 py-1 rounded uppercase tracking-widest shadow-lg">
          {t('card_for')} {property.status === 'Lease' ? t('prop_status_lease') : t('prop_status_sale')}
        </div>
        <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm text-slate-900 text-xs font-black px-3 py-1 rounded shadow-lg border border-slate-200 uppercase tracking-widest">
          {property.type === 'Residential' ? t('prop_type_res') : t('prop_type_com')}
        </div>
      </div>
      
      <div className="p-8 flex flex-col flex-grow">
        <div className="mb-4">
          <h3 className="text-3xl font-black text-slate-900 tracking-tighter leading-none mb-2 group-hover:text-brand-primary transition-colors">{property.price}</h3>
          <p className="text-slate-500 text-sm font-medium flex items-center gap-2">
            <MapPin size={14} className="text-brand-primary" /> {property.address}
          </p>
        </div>
        
        <h4 className="text-lg font-bold text-slate-800 mb-4 line-clamp-1">{property.title}</h4>
        
        <p className="text-slate-600 text-sm mb-6 line-clamp-2 flex-grow leading-relaxed font-light">
          {property.description}
        </p>

        {/* Inspection/Auction Summary */}
        {(property.inspectionTimes || property.auctionDetail) && (
          <div className="mb-6 space-y-2 bg-slate-50 p-4 rounded-lg border border-slate-100">
            {property.auctionDetail && (
              <div className="flex items-center gap-2 text-[10px] font-black text-brand-primary uppercase tracking-widest">
                <Gavel size={14} />
                <span>{t('card_auction')}: {property.auctionDetail}</span>
              </div>
            )}
            {property.inspectionTimes && (
              <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                <Calendar size={14} />
                <span className="line-clamp-1">{t('card_next')}: {property.inspectionTimes}</span>
              </div>
            )}
          </div>
        )}
        
        {property.type === 'Residential' && (
          <div className="flex items-center justify-between border-t border-slate-100 pt-6 text-slate-700">
            <div className="flex items-center gap-2" title={t('prop_bedrooms')}>
              <Bed size={18} className="text-brand-primary" /> 
              <span className="font-bold">{property.bedrooms}</span>
            </div>
            <div className="flex items-center gap-2" title={t('prop_bathrooms')}>
              <Bath size={18} className="text-brand-primary" /> 
              <span className="font-bold">{property.bathrooms}</span>
            </div>
            <div className="flex items-center gap-2" title={t('prop_parking')}>
              <Car size={18} className="text-brand-primary" /> 
              <span className="font-bold">{property.parking}</span>
            </div>
          </div>
        )}
        
        <div className="mt-6 pt-6 border-t border-slate-100">
           <span className="flex items-center justify-center gap-2 text-brand-primary font-black text-xs uppercase tracking-widest group-hover:gap-4 transition-all">
             {t('card_view_details')}
             <ArrowRight size={14} />
           </span>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
