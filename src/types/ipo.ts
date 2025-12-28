export interface IPO {
  id: string;
  companyName: string;
  sector: string;
  openDate: string;
  closeDate: string;
  listingDate: string;
  priceRange: {
    min: number;
    max: number;
  };
  lotSize: number;
  issueSize: string;
  description: string;
  logo: string;
  status: 'upcoming' | 'open' | 'closing-soon' | 'closed' | 'listed';
  subscriptionRatio?: number;
  gmp?: number; // Grey Market Premium
  leadManagers: string[];
  registrar: string;
  rhpLink: string;
  minInvestment: number;
  rating?: number;
  featured?: boolean;
}

export interface FilterState {
  searchTerm: string;
  selectedSector: string;
  selectedStatus: string;
}

export type ViewMode = 'grid' | 'list';