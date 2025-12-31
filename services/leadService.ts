
import { Property } from '../types';

export interface AppraisalLead {
  id: string;
  firstName: string;
  lastName: string;
  address: string;
  email: string;
  phone: string;
  status: 'New' | 'Contacted';
  timestamp: string;
}

const STORAGE_KEY = '8miles_leads_db';
const ADMIN_EMAIL = 'admin@8milesestate.com.au';

export const leadService = {
  init: () => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    }
  },

  getAll: (): AppraisalLead[] => {
    leadService.init();
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveLead: (lead: Omit<AppraisalLead, 'id' | 'status' | 'timestamp'>) => {
    const all = leadService.getAll();
    const newLead: AppraisalLead = {
      ...lead,
      id: Date.now().toString(),
      status: 'New',
      timestamp: new Date().toISOString()
    };
    all.unshift(newLead); // Add to top
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    return newLead;
  },

  generateAdminMailto: (lead: Omit<AppraisalLead, 'id' | 'status' | 'timestamp'>) => {
    const subject = encodeURIComponent(`New Appraisal Request: ${lead.address}`);
    const body = encodeURIComponent(
      `New Lead Captured for 8 Miles Estate\n\n` +
      `Property Address: ${lead.address}\n` +
      `Client Name: ${lead.firstName} ${lead.lastName}\n` +
      `Email: ${lead.email}\n` +
      `Phone: ${lead.phone}\n\n` +
      `Request Time: ${new Date().toLocaleString()}\n\n` +
      `--- Internal System Log ---`
    );
    return `mailto:${ADMIN_EMAIL}?subject=${subject}&body=${body}`;
  },

  updateStatus: (id: string, status: 'New' | 'Contacted') => {
    const all = leadService.getAll();
    const index = all.findIndex(l => l.id === id);
    if (index !== -1) {
      all[index].status = status;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    }
  },

  delete: (id: string) => {
    const all = leadService.getAll().filter(l => l.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  }
};
