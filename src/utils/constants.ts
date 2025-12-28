export const SECTORS = [
  'All',
  'Technology',
  'Energy', 
  'Healthcare',
  'Financial Services',
  'Logistics',
  'Education',
  'Manufacturing',
  'Retail',
  'Real Estate'
];

export const STATUS_FILTERS = [
  'All',
  'Upcoming',
  'Open', 
  'Closing Soon',
  'Closed',
  'Listed'
];

export const IPO_STATUS = {
  UPCOMING: 'upcoming',
  OPEN: 'open',
  CLOSING_SOON: 'closing-soon',
  CLOSED: 'closed',
  LISTED: 'listed'
} as const;

export const STATUS_COLORS = {
  [IPO_STATUS.UPCOMING]: 'bg-blue-100 text-blue-800 border-blue-200',
  [IPO_STATUS.OPEN]: 'bg-green-100 text-green-800 border-green-200',
  [IPO_STATUS.CLOSING_SOON]: 'bg-orange-100 text-orange-800 border-orange-200',
  [IPO_STATUS.CLOSED]: 'bg-gray-100 text-gray-800 border-gray-200',
  [IPO_STATUS.LISTED]: 'bg-purple-100 text-purple-800 border-purple-200'
};

export const STATUS_LABELS = {
  [IPO_STATUS.UPCOMING]: 'Upcoming',
  [IPO_STATUS.OPEN]: 'Open',
  [IPO_STATUS.CLOSING_SOON]: 'Closing Soon',
  [IPO_STATUS.CLOSED]: 'Closed',
  [IPO_STATUS.LISTED]: 'Listed'
};