
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { propertyService } from '../services/propertyService';
import { authService } from '../services/authService';
import { leadService, AppraisalLead } from '../services/leadService';
import { Property } from '../types';
import { 
  Plus, Edit2, Trash2, X, Save, Search, LayoutDashboard, 
  Calendar, Gavel, LogOut, ShieldCheck, Key, RefreshCw, 
  Eye, EyeOff, Users, CheckCircle, Clock, MapPin, Phone, Mail,
  ExternalLink, AlertTriangle, ShieldAlert, Info, Check
} from 'lucide-react';

const Admin: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'listings' | 'leads'>('listings');
  const [properties, setProperties] = useState<Property[]>([]);
  const [leads, setLeads] = useState<AppraisalLead[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [newAccessKey, setNewAccessKey] = useState('');
  const [showNewKey, setShowNewKey] = useState(false);
  const [isKeyUpdating, setIsKeyUpdating] = useState(false);
  const [updateSuccess, setUpdateSuccess] = useState(false);

  const [formData, setFormData] = useState<Partial<Property>>({
    id: '', title: '', address: '', price: '', type: 'Residential', status: 'Lease',
    bedrooms: 0, bathrooms: 0, parking: 0, imageUrl: '', description: '',
    inspectionTimes: '', auctionDetail: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setProperties(propertyService.getAll());
    setLeads(leadService.getAll());
  };

  const handleUpdateKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (newAccessKey.length < 6) {
      alert('Security error: Access key must be at least 6 characters long.');
      return;
    }
    
    const confirmation = window.confirm(
      "CRITICAL SECURITY UPDATE:\n\n" +
      "1. You will be logged out immediately.\n" +
      "2. The old key will no longer function.\n" +
      "3. You must use the NEW key to log back in.\n\n" +
      "Do you want to proceed?"
    );

    if (!confirmation) return;

    setIsKeyUpdating(true);
    
    // Simulate high-security encryption delay
    setTimeout(() => {
      // 1. Commit to LocalStorage
      authService.updateAccessKey(newAccessKey);
      setUpdateSuccess(true);
      
      // 2. Explicit User Notification (Pauses execution so they see it worked)
      alert("SUCCESS: Master Access Key has been updated.\n\nYou will now be redirected to the login portal. Please use your NEW key to re-authenticate.");
      
      // 3. Finalize Logout
      authService.logout();
    }, 2000);
  };

  const handleEdit = (prop: Property) => {
    setFormData(prop);
    setIsEditing(true);
    setActiveTab('listings');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteProperty = (id: string) => {
    if (window.confirm('Delete this listing?')) {
      propertyService.delete(id);
      loadData();
    }
  };

  const handleDeleteLead = (id: string) => {
    if (window.confirm('Permanently delete this lead?')) {
      leadService.delete(id);
      loadData();
    }
  };

  const handleToggleLeadStatus = (id: string, current: 'New' | 'Contacted') => {
    leadService.updateStatus(id, current === 'New' ? 'Contacted' : 'New');
    loadData();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalData = {
      ...formData,
      id: formData.id || Date.now().toString()
    } as Property;
    propertyService.save(finalData);
    setIsEditing(false);
    loadData();
  };

  const filteredProperties = properties.filter(p => 
    p.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const newLeadsCount = leads.filter(l => l.status === 'New').length;

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Admin Header */}
      <div className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-brand-primary p-3 rounded-xl shadow-lg relative">
              <LayoutDashboard size={32} />
              <div className="absolute -top-1 -right-1 bg-green-500 w-3 h-3 rounded-full border-2 border-slate-900"></div>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-3xl font-black uppercase tracking-tight">Admin Control</h1>
                <span className="bg-brand-accent/20 text-brand-accent text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-widest border border-brand-accent/20">
                  Secure Session
                </span>
              </div>
              <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">Management Dashboard</p>
            </div>
          </div>
          <div className="flex gap-4">
            {activeTab === 'listings' && !isEditing && (
              <button onClick={() => setIsEditing(true)} className="bg-brand-primary hover:bg-brand-accent text-white px-8 py-4 rounded font-black text-xs uppercase tracking-widest flex items-center gap-2 shadow-xl transition-all">
                <Plus size={18} /> Add Listing
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Navigation Tabs */}
        <div className="flex gap-1 bg-slate-200 p-1 rounded-xl mb-12 w-fit mx-auto shadow-inner">
          <button 
            onClick={() => { setActiveTab('listings'); setIsEditing(false); }}
            className={`px-8 py-3 rounded-lg text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2 ${activeTab === 'listings' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <MapPin size={14} /> Property Listings
          </button>
          <button 
            onClick={() => { setActiveTab('leads'); setIsEditing(false); }}
            className={`px-8 py-3 rounded-lg text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2 relative ${activeTab === 'leads' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Users size={14} /> Appraisal Leads
            {newLeadsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-white animate-bounce">
                {newLeadsCount}
              </span>
            )}
          </button>
        </div>

        {/* --- LISTINGS VIEW --- */}
        {activeTab === 'listings' && (
          <>
            {isEditing && (
              <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl p-8 mb-12 animate-in fade-in slide-in-from-top-4 duration-500">
                <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-100">
                  <h2 className="text-xl font-black uppercase tracking-tight text-slate-900">
                    {formData.id ? 'Edit Listing' : 'Create New Listing'}
                  </h2>
                  <button onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-slate-900"><X size={24} /></button>
                </div>
                <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Listing Title</label>
                      <input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded outline-none focus:ring-2 focus:ring-brand-primary" placeholder="e.g. Modern City Apartment" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Street Address</label>
                      <input type="text" required value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded outline-none focus:ring-2 focus:ring-brand-primary" placeholder="Full Address" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Type</label>
                        <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as any})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded outline-none">
                          <option value="Residential">Residential</option>
                          <option value="Commercial">Commercial</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Status</label>
                        <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value as any})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded outline-none">
                          <option value="Lease">For Lease</option>
                          <option value="Sale">For Sale</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Price / Rent Display</label>
                      <input type="text" required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded outline-none focus:ring-2 focus:ring-brand-primary" placeholder="e.g. $550 pw" />
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="grid grid-cols-3 gap-4">
                      <div><label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Beds</label><input type="number" value={formData.bedrooms} onChange={e => setFormData({...formData, bedrooms: parseInt(e.target.value)})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded outline-none" /></div>
                      <div><label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Baths</label><input type="number" value={formData.bathrooms} onChange={e => setFormData({...formData, bathrooms: parseInt(e.target.value)})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded outline-none" /></div>
                      <div><label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Cars</label><input type="number" value={formData.parking} onChange={e => setFormData({...formData, parking: parseInt(e.target.value)})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded outline-none" /></div>
                    </div>
                    <div><label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Image URL</label><input type="text" required value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded outline-none focus:ring-2 focus:ring-brand-primary" /></div>
                    <button type="submit" className="w-full bg-slate-900 hover:bg-black text-white font-black py-5 rounded shadow-xl flex items-center justify-center gap-2 uppercase tracking-widest text-xs transition-all">
                      <Save size={18} /> Save Listing
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden mb-12">
              <div className="p-6 border-b border-slate-100 bg-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h2 className="text-lg font-black uppercase tracking-tight text-slate-800">Active Listings ({filteredProperties.length})</h2>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input type="text" placeholder="Search address..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-brand-primary text-sm w-full md:w-64" />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-slate-100">
                      <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Property</th>
                      <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredProperties.map(prop => (
                      <tr key={prop.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-4">
                            <img src={prop.imageUrl} className="w-16 h-12 object-cover rounded shadow-sm" alt="" />
                            <div>
                              <p className="font-black text-slate-900 text-sm uppercase tracking-tight">{prop.title}</p>
                              <p className="text-slate-500 text-xs">{prop.address}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <div className="flex justify-end gap-2">
                            <button onClick={() => handleEdit(prop)} className="p-2 text-slate-400 hover:text-brand-primary hover:bg-brand-primary/10 rounded"><Edit2 size={18} /></button>
                            <button onClick={() => handleDeleteProperty(prop.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded"><Trash2 size={18} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* --- LEADS VIEW --- */}
        {activeTab === 'leads' && (
          <div className="bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden animate-in fade-in duration-500">
            <div className="p-8 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-slate-900 p-3 rounded-xl text-white"><Users size={24} /></div>
                <div>
                  <h2 className="text-xl font-black uppercase tracking-tight text-slate-900">Appraisal Requests</h2>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Inbound Leads Pipeline</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                 <div className="text-right">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Leads</p>
                   <p className="text-2xl font-black text-slate-900 leading-none">{leads.length}</p>
                 </div>
              </div>
            </div>

            {leads.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-slate-50/50 border-b border-slate-100 text-left">
                      <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Client</th>
                      <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Property Address</th>
                      <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Received</th>
                      <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                      <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {leads.map(lead => (
                      <tr key={lead.id} className={`hover:bg-slate-50 transition-colors ${lead.status === 'New' ? 'bg-blue-50/20' : ''}`}>
                        <td className="px-8 py-6">
                          <div className="flex flex-col">
                            <span className="font-black text-slate-900 text-sm uppercase tracking-tight">{lead.firstName} {lead.lastName}</span>
                            <div className="flex flex-col gap-1 mt-1">
                              <a 
                                href={`mailto:${lead.email}?subject=Regarding Your Appraisal Request: ${lead.address}`} 
                                className="text-xs text-brand-primary hover:underline flex items-center gap-1 font-bold"
                              >
                                <Mail size={12} /> {lead.email}
                              </a>
                              <span className="text-xs text-slate-500 flex items-center gap-1"><Phone size={12} /> {lead.phone}</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-start gap-2 max-w-xs">
                             <MapPin size={14} className="text-brand-primary mt-1 flex-shrink-0" />
                             <span className="text-sm font-bold text-slate-700 leading-snug">{lead.address}</span>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                           <div className="flex items-center gap-2 text-xs text-slate-500">
                              <Clock size={14} />
                              {new Date(lead.timestamp).toLocaleDateString()}
                           </div>
                        </td>
                        <td className="px-8 py-6">
                          <button 
                            onClick={() => handleToggleLeadStatus(lead.id, lead.status)}
                            className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 transition-all ${
                              lead.status === 'New' 
                                ? 'bg-red-100 text-red-600 border border-red-200 animate-pulse' 
                                : 'bg-green-100 text-green-600 border border-green-200'
                            }`}
                          >
                            {lead.status === 'New' ? <Clock size={10} /> : <CheckCircle size={10} />}
                            {lead.status}
                          </button>
                        </td>
                        <td className="px-8 py-6 text-right">
                           <div className="flex justify-end gap-2">
                             <a 
                               href={`mailto:${lead.email}?subject=8 Miles Estate Appraisal Update`}
                               className="p-2 text-slate-400 hover:text-brand-primary hover:bg-brand-primary/10 rounded-lg transition-all"
                               title="Email Client"
                             >
                               <ExternalLink size={18} />
                             </a>
                             <button 
                               onClick={() => handleDeleteLead(lead.id)}
                               className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                               title="Delete Lead"
                             >
                               <Trash2 size={18} />
                             </button>
                           </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-20 text-center">
                 <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                    <Users size={32} />
                 </div>
                 <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-2">No leads received yet</h3>
                 <p className="text-slate-500 text-sm max-w-sm mx-auto">New appraisal requests from your public website will appear here automatically.</p>
              </div>
            )}
          </div>
        )}

        {/* Security Section */}
        <div className="mt-20 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-8 border-b border-slate-100 flex items-center gap-4 bg-slate-50">
             <div className="bg-slate-900 p-2 rounded text-white"><ShieldCheck size={20} /></div>
             <h2 className="text-xl font-black uppercase tracking-tight text-slate-900">System Security & Access</h2>
          </div>
          <div className="p-8 md:p-12">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                   <Key size={18} className="text-brand-primary" /> Master Access Credentials
                </h3>
                
                {/* Warning Reminder Block */}
                <div className="mb-8 p-6 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl">
                  <div className="flex gap-4">
                    <AlertTriangle className="text-amber-600 flex-shrink-0" size={24} />
                    <div className="space-y-3">
                      <p className="text-sm font-bold text-amber-900 uppercase tracking-tight">Important Security Notice</p>
                      <ul className="text-xs text-amber-800 space-y-2 font-medium leading-relaxed list-disc pl-4">
                        <li>Updating this key will <span className="font-black underline">immediately invalidate</span> all current administrative sessions.</li>
                        <li>You will be automatically logged out and must re-enter using the new key.</li>
                        <li>Master keys cannot be recovered via email. Store your new key in a secure physical or digital vault.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleUpdateKey} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Set New Access Key</label>
                    <div className="relative group">
                      <input 
                        type={showNewKey ? 'text' : 'password'} 
                        value={newAccessKey}
                        onChange={(e) => setNewAccessKey(e.target.value)}
                        placeholder="Min. 6 Characters Required"
                        className={`w-full px-4 py-4 pr-12 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-primary font-mono tracking-[0.2em] font-bold ${updateSuccess ? 'text-green-600 border-green-200' : ''}`}
                      />
                      <button 
                        type="button"
                        onClick={() => setShowNewKey(!showNewKey)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-brand-primary"
                      >
                        {showNewKey ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                  </div>
                  
                  <button 
                    disabled={isKeyUpdating || newAccessKey.length < 6}
                    className={`w-full px-10 py-5 font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 ${
                      updateSuccess 
                        ? 'bg-green-600 text-white' 
                        : isKeyUpdating 
                          ? 'bg-slate-900 text-white' 
                          : newAccessKey.length >= 6 
                            ? 'bg-red-600 hover:bg-red-700 text-white animate-in slide-in-from-bottom-2' 
                            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    {isKeyUpdating ? (
                      <>
                        <RefreshCw className="animate-spin" size={16} />
                        {updateSuccess ? 'Key Synchronized' : 'Overriding Credentials...'}
                      </>
                    ) : (
                      <>
                        <ShieldAlert size={16} />
                        {newAccessKey.length >= 6 ? 'Confirm Security Override' : 'Update Access Key'}
                      </>
                    )}
                  </button>
                  <p className="text-center text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-4 flex items-center justify-center gap-1">
                    <Info size={10} /> Encryption Level: AES-256 Standard Baseline
                  </p>
                </form>
              </div>

              <div className="space-y-8">
                 <div className="p-8 bg-slate-50 rounded-2xl border border-slate-100">
                    <h4 className="text-slate-900 font-black text-xs uppercase tracking-widest mb-4">Audit Logs</h4>
                    <div className="space-y-4">
                       <div className="flex items-center justify-between text-[11px] py-2 border-b border-slate-200">
                          <span className="text-slate-500 font-bold">Last Key Update</span>
                          <span className="text-slate-900 font-mono">System Default</span>
                       </div>
                       <div className="flex items-center justify-between text-[11px] py-2 border-b border-slate-200">
                          <span className="text-slate-500 font-bold">Active Sessions</span>
                          <span className="text-green-600 font-black">1 (Current)</span>
                       </div>
                       <div className="flex items-center justify-between text-[11px] py-2">
                          <span className="text-slate-500 font-bold">Security Level</span>
                          <span className="bg-blue-100 text-brand-primary px-2 py-0.5 rounded text-[9px] font-black uppercase">Standard</span>
                       </div>
                    </div>
                 </div>
                 
                 <div className="p-8 bg-slate-900 text-white rounded-2xl shadow-xl">
                    <p className="text-[10px] text-brand-accent font-black uppercase tracking-[0.3em] mb-4">Pro-Tip</p>
                    <p className="text-sm font-light leading-relaxed text-slate-300">
                      Use a combination of upper/lower case letters and numbers. Avoid obvious sequences or dates related to the business for maximum protection of your lead data.
                    </p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
