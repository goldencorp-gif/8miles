
import React, { useState } from 'react';
import { useSiteSettings } from '../../context/SiteSettingsContext';

interface BrandLogoProps {
  variant: 'header' | 'footer';
  className?: string;
}

const BrandLogo: React.FC<BrandLogoProps> = ({ variant, className = '' }) => {
  const { settings } = useSiteSettings();
  const [imgError, setImgError] = useState(false);

  // Determine which URL to use
  const logoSrc = variant === 'header' 
    ? settings.logoUrl 
    : (settings.footerLogoUrl || settings.logoUrl);

  const textSizeClass = variant === 'header' ? 'text-2xl' : 'text-3xl';
  
  // If no logo URL is set, or if the image failed to load, show the text logo
  if (!logoSrc || imgError) {
    return (
      <div className={`flex flex-col ${className}`}>
        <span className={`${textSizeClass} font-black text-white tracking-tighter ${variant === 'header' ? 'group-hover:text-brand-accent transition-colors' : ''} leading-none`}>
          8 MILES
        </span>
        <span className="text-[10px] text-brand-accent font-black tracking-[0.4em] uppercase mt-1">
          Estate
        </span>
      </div>
    );
  }

  // Otherwise, render the image
  return (
    <img 
      src={logoSrc} 
      alt="8 Miles Estate" 
      className={`object-contain ${variant === 'header' ? 'h-10' : 'h-12'} ${className}`} 
      onError={() => setImgError(true)}
    />
  );
};

export default BrandLogo;
