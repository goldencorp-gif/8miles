
import React from 'react';
import { Link, Routes, Route, useNavigate } from 'react-router-dom';
import { ArrowLeft, Box, Layout, Settings, Users, LogOut } from 'lucide-react';
import { authService } from '../services/authService';

/**
 * PORTAL SHELL: 
 * This is where you "paste" your other app.
 * Use sub-routes here to manage the internal navigation of your second project.
 */
const PortalShell: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm('Secure Logout: Do you want to end your current session and exit the workspace?')) {
      authService.logout();
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex text-white font-sans">
      {/* Sidebar for your second app */}
      <aside className="w-64 bg-slate-800 border-r border-slate-700 hidden md:flex flex-col">
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="bg-brand-accent p-2 rounded-lg">
              <Box size={20} className="text-white" />
            </div>
            <span className="font-black tracking-tight text-xl uppercase">The App</span>
          </div>
        </div>
        
        <nav className="flex-grow p-4 space-y-2">
          <Link to="/app" className="flex items-center gap-3 p-3 rounded-lg bg-slate-700 text-white font-bold text-sm">
            <Layout size={18} /> Dashboard
          </Link>
          <Link to="/app/users" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-white transition-all text-sm">
            <Users size={18} /> Users
          </Link>
          <Link to="/app/settings" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-white transition-all text-sm">
            <Settings size={18} /> Settings
          </Link>
        </nav>

        <div className="p-4 border-t border-slate-700 space-y-2">
          <Link to="/" className="flex items-center gap-3 p-3 text-slate-400 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors">
            <ArrowLeft size={16} /> Exit to Website
          </Link>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 p-3 text-red-400 hover:text-red-300 text-xs font-bold uppercase tracking-widest transition-colors"
          >
            <LogOut size={16} /> Logout Session
          </button>
        </div>
      </aside>

      {/* Main Content Area of your second app */}
      <main className="flex-grow flex flex-col">
        <header className="h-16 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md flex items-center justify-between px-8">
          <h2 className="text-sm font-black uppercase tracking-widest text-slate-400">Application Workspace</h2>
          <button 
            onClick={handleLogout}
            className="text-slate-400 hover:text-red-500 transition-colors p-2 rounded-lg hover:bg-white/5"
            title="Logout Session"
          >
            <LogOut size={20} />
          </button>
        </header>

        <div className="p-8 flex-grow overflow-y-auto">
          {/* NESTED ROUTES FOR YOUR OTHER APP */}
          <Routes>
            <Route path="/" element={
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <h1 className="text-4xl font-black mb-4">Welcome to the Integrated App</h1>
                <p className="text-slate-400 max-w-2xl text-lg leading-relaxed">
                  This is the entry point for your other project. You can now start pasting your components, 
                  logic, and assets into this area. Both the Real Estate site and this app 
                  now share the same domain and routing system.
                </p>
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="bg-slate-800 p-6 rounded-2xl border border-slate-700 h-40 flex items-center justify-center text-slate-500 italic">
                      App Module {i} Placeholder
                    </div>
                  ))}
                </div>
              </div>
            } />
            <Route path="/users" element={<div>User Management Component goes here</div>} />
            <Route path="/settings" element={<div>App Settings go here</div>} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default PortalShell;
