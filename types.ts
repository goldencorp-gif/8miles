export interface Property {
  id: string;
  title: string;
  address: string;
  price: string;
  type: 'Residential' | 'Commercial';
  status: 'Lease' | 'Sale';
  bedrooms?: number;
  bathrooms?: number;
  parking?: number;
  imageUrl: string;
  description: string;
  inspectionTimes?: string;
  auctionDetail?: string;
}

export interface NavItem {
  label: string;
  path?: string;
  children?: NavItem[];
}