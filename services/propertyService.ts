
import { Property } from '../types';
import { properties as initialProperties } from '../data/mockProperties';

// Updated key to 'v2' to ensure old mock data is cleared from user browsers
const STORAGE_KEY = '8miles_properties_db_v2';

export const propertyService = {
  // Initialize data in local storage if not present
  init: () => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProperties));
    }
  },

  getAll: (): Property[] => {
    propertyService.init();
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  getById: (id: string): Property | undefined => {
    return propertyService.getAll().find(p => p.id === id);
  },

  save: (property: Property) => {
    const all = propertyService.getAll();
    const index = all.findIndex(p => p.id === property.id);
    
    if (index !== -1) {
      all[index] = property; // Update
    } else {
      all.push(property); // Add new
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  },

  delete: (id: string) => {
    const all = propertyService.getAll().filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  }
};
