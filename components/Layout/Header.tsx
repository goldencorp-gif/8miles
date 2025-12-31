
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, LayoutDashboard, LogOut, ShieldCheck, Globe } from 'lucide-react';
import { authService } from '../../services/authService';
import { useTranslation } from '../../context/LanguageContext';
import { Language } from '../../data/translations';
import BrandLogo from '../UI/BrandLogo';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [propertiesDropdownOpen, setPropertiesDropdownOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const { t, language, setLanguage } = useTranslation();
  
  const location = useLocation();
  const navigate = useNavigate();
  
  const [isLoggedIn, setIsLoggedIn] = useState(authService.isAuthenticated());
  const isAdminPage = location.pathname.startsWith('/admin');

  useEffect(() => {
    const checkAuth = () => {
      setIsLoggedIn(authService.isAuthenticated());
    };
    window.addEventListener('auth-change', checkAuth);
    checkAuth();
    return () => window.removeEventListener('auth-change', checkAuth);
  }, [location]);

  const closeMenu = () => {
    setIsOpen(false);
    setPropertiesDropdownOpen(false);
    setLangMenuOpen(false);
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/');
    closeMenu(); 
  };

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'zh', label: '简体中文' },
    { code: 'vi', label: 'Tiếng Việt' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'el', label: 'Ελληνικά' },
  ];

  const isActive = (path: string) => 
    location.pathname === path 
      ? 'text-white font-bold border-b-2 border-brand-accent' 
      : 'text-gray-400 hover:text-white transition-colors';

  return (
    <header className="sticky top-0 z-50 bg-brand-dark border-b border-white/10 shadow-xl">
      {/* Top Bar */}
      <div className="bg-slate-950 text-gray-400 py-2 px-4 text-xs sm:text-sm border-b border-white/5">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <a href="tel:0431982828" className="flex items-center gap-2 hover:text-brand-accent transition-colors">
              <Phone size={14} className="text-brand-accent" /> 0431 982 828
            </a>
            <span className="hidden sm:inline border-l border-white/10 pl-6">admin@8milesestate.com.au</span>
          </div>
          
          <div className="flex items-center space-x-6">
            {/* Language Switcher */}
            <div className="relative">
              <button 
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-2 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest"
              >
                <Globe size={14} className="text-brand-accent" />
                {languages.find(l => l.code === language)?.label}
                <ChevronDown size={12} className={`transform transition-transform ${langMenuOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {langMenuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setLangMenuOpen(false)}></div>
                  <div className="absolute right-0 mt-2 w-40 bg-brand-dark border border-white/10 rounded-lg shadow-2xl z-20 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full text-left px-4 py-3 text-xs font-bold transition-colors border-b border-white/5 last:border-0 ${
                          language === lang.code ? 'text-brand-accent bg-white/5' : 'text-gray-400 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {isLoggedIn && (
              <span className="hidden md:flex items-center gap-2 text-green-400 font-black text-[10px] uppercase tracking-widest border-l border-white/10 pl-6">
                <ShieldCheck size={14} />
                Secure Admin
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex-shrink-0 flex items-center group" onClick={closeMenu}>
             <BrandLogo variant="header" />
          </Link>

          <nav className="hidden md:flex space-x-6 items-center">
            <Link to="/" className={`${isActive('/')} py-1 text-sm font-semibold uppercase tracking-wide`}>{t('nav_home')}</Link>
            <Link to="/property-management" className={`${isActive('/property-management')} py-1 text-sm font-semibold uppercase tracking-wide`}>{t('nav_mgmt')}</Link>
            <Link to="/sales" className={`${isActive('/sales')} py-1 text-sm font-semibold uppercase tracking-wide`}>{t('nav_sales')}</Link>
            
            <div className="relative group">
              <button className="flex items-center gap-1 text-gray-400 hover:text-white focus:outline-none py-2 text-sm font-semibold uppercase tracking-wide transition-colors">
                {t('nav_properties')} <ChevronDown size={14} />
              </button>
              <div className="absolute left-0 mt-0 w-64 bg-brand-dark border border-white/10 shadow-2xl rounded-lg overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform group-hover:translate-y-1">
                <Link to="/properties/lease" className="block px-6 py-4 text-sm text-gray-300 hover:bg-white/5 hover:text-brand-accent border-b border-white/5 font-medium">Residential & Commercial Lease</Link>
                <Link to="/properties/sale" className="block px-6 py-4 text-sm text-gray-300 hover:bg-white/5 hover:text-brand-accent font-medium">Properties For Sale</Link>
              </div>
            </div>

            <Link to="/appraisal" className={`${isActive('/appraisal')} py-1 text-sm font-semibold uppercase tracking-wide`}>{t('nav_appraisal')}</Link>

            {isLoggedIn ? (
              <div className="flex items-center gap-3 pl-4 border-l border-white/10">
                {!isAdminPage && (
                  <Link 
                    to="/admin" 
                    className="flex items-center gap-2 bg-brand-primary text-white px-4 py-2.5 rounded text-[10px] font-black uppercase tracking-widest hover:bg-brand-accent transition-all shadow-md"
                  >
                    <LayoutDashboard size={14} /> Dashboard
                  </Link>
                )}
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-gray-500 hover:text-red-400 hover:bg-red-900/20 p-2 rounded-lg transition-all"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link 
                  to="/contact" 
                  className="bg-brand-primary hover:bg-brand-accent text-white px-8 py-3 rounded text-sm font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-lg"
                >
                  {t('nav_contact')}
                </Link>
              </div>
            )}
          </nav>

          <div className="md:hidden flex items-center gap-4">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-brand-accent focus:outline-none p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu omitted for brevity but follows same t() pattern */}
    </header>
  );
};

export default Header;
