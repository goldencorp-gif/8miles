
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Lock, ShieldCheck, ArrowRight, Loader2, AlertTriangle, ShieldAlert } from 'lucide-react';
import { authService } from '../services/authService';

const Login: React.FC = () => {
  const [password, setPassword] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState('');
  const [lockoutSecs, setLockoutSecs] = useState(0);
  
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/admin';

  useEffect(() => {
    const checkLock = () => {
      const remaining = authService.getLockoutTime();
      setLockoutSecs(remaining);
    };
    const timer = setInterval(checkLock, 1000);
    checkLock();
    return () => clearInterval(timer);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (lockoutSecs > 0) return;

    setIsVerifying(true);
    setError('');

    try {
      const success = await authService.login(password);
      if (success) {
        navigate(from, { replace: true });
      } else {
        setError('Verification Failed. Invalid access key.');
      }
    } catch (err: any) {
      if (err.message === 'MAX_ATTEMPTS' || err.message === 'SYSTEM_LOCKED') {
        setError('Security Lockout Active. Multiple failed attempts detected.');
      } else {
        setError('Communication error with secure gateway.');
      }
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1 bg-brand-accent/20"></div>
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-primary/5 rounded-full blur-[120px]"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-10">
          <div className="inline-block mb-6 p-3 rounded-2xl bg-white/5 border border-white/10">
            <ShieldCheck className="text-brand-accent animate-pulse" size={32} />
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-black text-white tracking-tighter">8 MILES</span>
            <span className="text-[10px] text-brand-accent font-black tracking-[0.5em] uppercase mt-1">Encrypted Portal</span>
          </div>
        </div>

        <div className={`bg-white rounded-3xl shadow-2xl overflow-hidden border border-white/10 transition-all duration-500 ${isVerifying ? 'scale-[0.98] opacity-90' : 'scale-100'}`}>
          <div className="p-8 md:p-12">
            <h1 className="text-slate-900 font-black text-xl uppercase tracking-tight text-center mb-8">Authorization Required</h1>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="relative">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Portal Access Key</label>
                <div className="relative">
                  <input 
                    type="password" 
                    value={password}
                    disabled={isVerifying || lockoutSecs > 0}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError('');
                    }}
                    required 
                    className={`w-full px-4 py-4 bg-slate-50 border ${error ? 'border-red-200' : 'border-slate-200'} text-slate-900 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all text-center tracking-[0.5em] font-mono`}
                    placeholder="••••••••"
                  />
                  {isVerifying && (
                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                      <Loader2 className="animate-spin text-brand-primary" size={20} />
                    </div>
                  )}
                </div>
                
                {error && (
                  <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded-lg flex items-center gap-3 text-red-600 animate-in fade-in slide-in-from-top-2">
                    <AlertTriangle size={16} className="flex-shrink-0" />
                    <span className="text-[10px] font-bold uppercase tracking-widest leading-tight">{error}</span>
                  </div>
                )}

                {lockoutSecs > 0 && (
                  <div className="mt-4 p-3 bg-slate-900 border border-slate-700 rounded-lg flex items-center justify-between text-white animate-pulse">
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                      <ShieldAlert size={14} className="text-brand-accent" /> System Locked
                    </div>
                    <span className="font-mono text-sm">{lockoutSecs}s</span>
                  </div>
                )}
              </div>

              <button 
                type="submit" 
                disabled={isVerifying || lockoutSecs > 0}
                className="w-full bg-brand-primary hover:bg-brand-dark disabled:bg-slate-200 disabled:cursor-not-allowed text-white font-black py-5 rounded-xl shadow-xl transition-all uppercase tracking-widest text-xs flex items-center justify-center gap-2 group"
              >
                {isVerifying ? (
                  <>Verifying Identity...</>
                ) : (
                  <>Establish Secure Link <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></>
                )}
              </button>
            </form>
          </div>

          <div className="bg-slate-50 p-6 border-t border-slate-100 flex items-center justify-center gap-4">
             <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center">
                    <Lock size={10} className="text-slate-400" />
                  </div>
                ))}
             </div>
             <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest leading-none">
               Multi-Factor Authentication <br/> <span className="text-brand-accent">Ready for Deployment</span>
             </p>
          </div>
        </div>

        <button 
          onClick={() => navigate('/')}
          className="mt-8 w-full text-slate-500 hover:text-white transition-colors text-[10px] font-black uppercase tracking-[0.3em] text-center"
        >
          Return to Public Website
        </button>
      </div>
    </div>
  );
};

export default Login;
