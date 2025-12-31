
import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin, Youtube, Globe, Twitter, Sparkles, Hammer, Shield, Landmark, Search, ExternalLink } from 'lucide-react';
import { useTranslation } from '../../context/LanguageContext';
import BrandLogo from '../UI/BrandLogo';

const Footer: React.FC = () => {
  const { t } = useTranslation();

  const partners = [
    {
      name: t('partner_mortgage'),
      desc: t('partner_mortgage_desc'),
      url: 'https://www.1stmg.com.au',
      icon: <Landmark size={20} />
    },
    {
      name: t('partner_construction'),
      desc: t('partner_construction_desc'),
      url: 'https://www.corebasecons.com.au',
      icon: <Hammer size={20} />
    },
    {
      name: t('partner_builder'),
      desc: t('partner_builder_desc'),
      url: 'https://www.lesector.com.au',
      icon: <Shield size={20} />
    },
    {
      name: t('partner_realestate'),
      desc: t('partner_realestate_desc'),
      url: 'https://www.realestate.com.au',
      icon: <Search size={20} />
    },
    {
      name: t('partner_commercial'),
      desc: t('partner_commercial_desc'),
      url: 'https://www.commercialrealestate.com.au',
      icon: <Search size={20} />
    },
    {
      name: t('partner_domain'),
      desc: t('partner_domain_desc'),
      url: 'https://www.domain.com.au',
      icon: <Search size={20} />
    }
  ];

  // Duplicate partners for seamless marquee loop
  const scrollingPartners = [...partners, ...partners];

  return (
    <footer className="bg-brand-dark text-gray-300 pt-20 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <BrandLogo variant="footer" />
            </div>
            <p className="text-sm leading-relaxed mb-8 text-gray-500 font-light">
              {t('footer_tagline')}
            </p>
            <div className="flex space-x-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-primary transition-all group">
                <Facebook size={16} className="text-gray-400 group-hover:text-white" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-primary transition-all group">
                <Instagram size={16} className="text-gray-400 group-hover:text-white" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-primary transition-all group">
                <Linkedin size={16} className="text-gray-400 group-hover:text-white" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-primary transition-all group">
                <Youtube size={16} className="text-gray-400 group-hover:text-white" />
              </a>
              <Link to="/login" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-primary transition-all group">
                <Twitter size={16} className="text-gray-400 group-hover:text-white" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-[10px] font-black uppercase tracking-[0.3em] mb-10 pb-2 border-b border-white/5 inline-block">{t('footer_services')}</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/property-management" className="hover:text-white transition-colors">{t('nav_mgmt')}</Link></li>
              <li><Link to="/sales" className="hover:text-white transition-colors">{t('nav_sales')}</Link></li>
              <li><Link to="/appraisal" className="hover:text-white transition-colors">{t('nav_appraisal')}</Link></li>
              <li><Link to="/landlord-info" className="hover:text-white transition-colors">Information Pack</Link></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-white text-[10px] font-black uppercase tracking-[0.3em] mb-10 pb-2 border-b border-white/5 inline-block">{t('footer_hq')}</h3>
            <ul className="space-y-6 text-sm">
              <li className="flex items-start gap-4">
                <MapPin size={20} className="text-brand-accent flex-shrink-0 mt-0.5" />
                <span className="leading-snug text-gray-400">470 St Kilda Road, <br/>Melbourne VIC 3004</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={20} className="text-brand-accent flex-shrink-0" />
                <span className="font-bold text-white">0431 982 828</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={20} className="text-brand-accent flex-shrink-0" />
                <span className="text-xs text-gray-400">admin@8milesestate.com.au</span>
              </li>
            </ul>
          </div>

          {/* Legal / Partner Disclaimer */}
          <div>
            <h3 className="text-white text-[10px] font-black uppercase tracking-[0.3em] mb-10 pb-2 border-b border-white/5 inline-block">{t('footer_legal')}</h3>
            <div className="space-y-6">
              <div className="p-3 bg-white/5 border border-white/10 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles size={12} className="text-brand-accent" />
                  <span className="text-[9px] font-black uppercase tracking-widest text-white">{t('footer_ai_disclaimer_title')}</span>
                </div>
                <p className="text-[10px] leading-relaxed text-gray-500 font-light">
                  {t('footer_ai_disclaimer')}
                </p>
              </div>
              
              <ul className="space-y-3">
                 <li>
                   <Link to="/privacy" className="text-[11px] font-bold uppercase tracking-widest text-gray-500 hover:text-brand-accent transition-all flex items-center gap-2">
                     <Shield size={12} /> {t('footer_privacy')}
                   </Link>
                 </li>
                 <li>
                   <Link to="/disclaimer" className="text-[11px] font-bold uppercase tracking-widest text-gray-500 hover:text-brand-accent transition-all flex items-center gap-2">
                     <ExternalLink size={12} /> {t('footer_disclaimer')}
                   </Link>
                 </li>
              </ul>

              <p className="text-[11px] leading-relaxed text-gray-500 font-light italic">
                8 Miles Estate operates under the Estate Agents Act 1980 (VIC).
              </p>
            </div>
          </div>
        </div>

        {/* Strategic Partners Strip with Marquee Animation */}
        <div className="mt-8 pt-12 border-t border-white/5 overflow-hidden">
           <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-shrink-0 w-full lg:w-auto text-center lg:text-left">
                 <h3 className="text-white text-[10px] font-black uppercase tracking-[0.3em] mb-3">{t('footer_partners_title')}</h3>
                 <p className="text-[10px] text-gray-500 font-light uppercase tracking-widest leading-relaxed">Global Asset Ecosystem</p>
              </div>
              
              <div className="flex-grow overflow-hidden relative w-full">
                 {/* Fade masks for smooth edges */}
                 <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-brand-dark to-transparent z-10 pointer-events-none"></div>
                 <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-brand-dark to-transparent z-10 pointer-events-none"></div>

                 <div className="flex items-center gap-4 w-max animate-scroll hover:[animation-play-state:paused]">
                     {scrollingPartners.map((partner, idx) => (
                        <a 
                          key={idx} 
                          href={partner.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-3 rounded-xl grayscale hover:grayscale-0 hover:border-brand-accent/50 hover:bg-white/10 transition-all group flex-shrink-0 w-64"
                        >
                           <div className="text-gray-500 group-hover:text-brand-accent transition-colors flex-shrink-0 group-hover:rotate-12 transform duration-500">
                              {partner.icon}
                           </div>
                           <div className="overflow-hidden">
                              <p className="text-[9px] font-black text-gray-300 uppercase tracking-tighter leading-none group-hover:text-white truncate">{partner.name}</p>
                              <p className="text-[7px] text-gray-500 uppercase tracking-widest mt-1 font-bold group-hover:text-brand-accent truncate">{partner.desc}</p>
                           </div>
                        </a>
                     ))}
                 </div>
              </div>
           </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="border-t border-white/5 mt-12 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em]">
              © 2025 8 Miles Estate. {t('footer_rights')}
            </p>
            <span className="hidden md:inline text-white/10 text-xs">|</span>
            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-700 bg-white/5 px-2 py-1 rounded border border-white/5">
              {t('footer_version')}
            </span>
          </div>
          <div className="flex items-center gap-3">
             <Globe size={12} className="text-slate-800" />
             <span className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-800">Melbourne • Victoria</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
