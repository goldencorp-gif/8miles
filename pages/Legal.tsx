import React from 'react';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-24">
        <div className="bg-white border border-slate-200 rounded shadow-2xl p-10 md:p-16">
          <h1 className="text-4xl font-black text-slate-900 mb-10 tracking-tighter border-b border-slate-100 pb-8 uppercase">Privacy Policy</h1>
          <div className="prose prose-slate max-w-none text-slate-600 space-y-8 leading-relaxed font-light">
            <p className="text-lg font-medium text-slate-900">
              <span className="text-brand-primary">8 Miles Estate</span> is committed to protecting your privacy. We collect personal information to provide real estate services, respond to enquiries, and meet our legal obligations under Victorian law.
            </p>
            
            <div>
              <h2 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-tight">1. Information Collection</h2>
              <p>
                Information collected may include names, contact details, identification documents, financial information, and property-related data. This information is handled strictly in accordance with the Privacy Act 1988 (Cth) and Australian Privacy Principles.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-tight">2. Use of Data</h2>
              <p>
                We use your data to facilitate property transactions, manage rental agreements, and provide market appraisals. We do not sell or disclose personal information to third parties except where required for service delivery, legal compliance, or with your explicit consent.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-tight">3. Security</h2>
              <p>
                We implement robust security measures to protect your data from unauthorised access. You may request access to, or correction of, your personal information at any time by contacting our privacy officer.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Disclaimer: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-24">
        <div className="bg-white border border-slate-200 rounded shadow-2xl p-10 md:p-16">
          <h1 className="text-4xl font-black text-slate-900 mb-10 tracking-tighter border-b border-slate-100 pb-8 uppercase">Disclaimer</h1>
          <div className="prose prose-slate max-w-none text-slate-600 space-y-8 leading-relaxed font-light">
            <p className="text-lg italic text-brand-primary font-bold">
              Please read this disclaimer carefully before using our website.
            </p>
            
            <div>
              <h2 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-tight">General Information Only</h2>
              <p>
                The information provided on this website is general in nature and is intended for informational purposes only. While every effort is made to ensure accuracy, 8 Miles Estate makes no representations or warranties regarding the completeness, reliability, or accuracy of the information presented.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-tight">Seek Professional Advice</h2>
              <p>
                Real estate markets are subject to constant change. Professional financial, legal, and real estate advice should be obtained before making any significant decisions based on the content of this website. 
              </p>
            </div>

            <div>
              <h2 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-tight">Limitation of Liability</h2>
              <p>
                To the extent permitted by law, 8 Miles Estate disclaims all liability for any loss or damage arising from reliance on information contained on this website or any external links provided. All property availability and prices are subject to change without notice.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};