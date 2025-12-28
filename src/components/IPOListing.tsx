import React, { useState, useMemo } from 'react';
import { Search, Filter, Calendar, Building2, TrendingUp, Users, DollarSign, Clock, X, Star, ArrowRight, Download, Bell, Grid3X3, List } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import ThemeToggle from './ThemeToggle';

interface IPO {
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

interface User {
  email: string;
  name: string;
}

interface IPOListingProps {
  user: User;
  onLogout: () => void;
}

const mockIPOs: IPO[] = [
  {
    id: '1',
    companyName: 'TechVision Solutions Ltd',
    sector: 'Technology',
    openDate: '2025-02-15',
    closeDate: '2025-02-20',
    listingDate: '2025-02-25',
    priceRange: { min: 250, max: 280 },
    lotSize: 50,
    issueSize: '₹1,200 Cr',
    description: 'Leading AI and machine learning solutions provider with strong growth prospects in enterprise automation and digital transformation.',
    logo: 'https://brvs-group.com/images/techvision-img.jpg',
    status: 'upcoming',
    gmp: 45,
    leadManagers: ['ICICI Securities', 'Kotak Mahindra Capital'],
    registrar: 'Link Intime India',
    rhpLink: 'https://example.com/techvision-rhp.pdf',
    minInvestment: 14000,
    rating: 4.5,
    featured: true
  },
  {
    id: '2',
    companyName: 'GreenEnergy Corp',
    sector: 'Energy',
    openDate: '2025-02-10',
    closeDate: '2025-02-15',
    listingDate: '2025-02-20',
    priceRange: { min: 180, max: 220 },
    lotSize: 75,
    issueSize: '₹800 Cr',
    description: 'Renewable energy company focusing on solar and wind power generation across India with sustainable energy solutions.',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTq_3_Dr2ONoI6q-BEPZLEwnRYWEPutJm2xTxNyCiMXbUpqybJUGVYEWxifj9sHPcyJigY&usqp=CAU',
    status: 'open',
    subscriptionRatio: 2.5,
    gmp: 25,
    leadManagers: ['Axis Capital', 'SBI Capital Markets'],
    registrar: 'KFin Technologies',
    rhpLink: 'https://example.com/greenenergy-rhp.pdf',
    minInvestment: 16500,
    rating: 4.2
  },
  {
    id: '3',
    companyName: 'HealthCare Innovations',
    sector: 'Healthcare',
    openDate: '2025-02-05',
    closeDate: '2025-02-12',
    listingDate: '2025-02-17',
    priceRange: { min: 320, max: 350 },
    lotSize: 40,
    issueSize: '₹950 Cr',
    description: 'Pharmaceutical company specializing in generic medicines and innovative healthcare solutions for emerging markets.',
    logo: 'https://etimg.etb2bimg.com/photo/98524985.cms',
    status: 'closing-soon',
    subscriptionRatio: 1.8,
    gmp: 15,
    leadManagers: ['HDFC Bank', 'Yes Securities'],
    registrar: 'Bigshare Services',
    rhpLink: 'https://example.com/healthcare-rhp.pdf',
    minInvestment: 14000,
    rating: 4.0
  },
  {
    id: '4',
    companyName: 'FinTech Dynamics',
    sector: 'Financial Services',
    openDate: '2025-02-20',
    closeDate: '2025-02-25',
    listingDate: '2025-03-02',
    priceRange: { min: 400, max: 450 },
    lotSize: 25,
    issueSize: '₹1,500 Cr',
    description: 'Digital banking and payment solutions provider with a focus on SME lending and financial inclusion.',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXdM3I75U4GlzoD4u65q1XrEr_5z-LFBXUdQ&s',
    status: 'upcoming',
    gmp: 60,
    leadManagers: ['Morgan Stanley', 'Goldman Sachs'],
    registrar: 'Computershare',
    rhpLink: 'https://example.com/fintech-rhp.pdf',
    minInvestment: 11250,
    rating: 4.7,
    featured: true
  },
  {
    id: '5',
    companyName: 'Smart Logistics Ltd',
    sector: 'Logistics',
    openDate: '2025-02-18',
    closeDate: '2025-02-23',
    listingDate: '2025-02-28',
    priceRange: { min: 160, max: 190 },
    lotSize: 100,
    issueSize: '₹600 Cr',
    description: 'Technology-enabled logistics and supply chain management company with pan-India operations.',
    logo: 'https://img.freepik.com/free-vector/astronautics-equipment-isometric-illustration_1284-18261.jpg?semt=ais_items_boosted&w=740',
    status: 'upcoming',
    gmp: 20,
    leadManagers: ['Edelweiss', 'IIFL Securities'],
    registrar: 'Karvy Fintech',
    rhpLink: 'https://example.com/logistics-rhp.pdf',
    minInvestment: 19000,
    rating: 3.8
  },
  {
    id: '6',
    companyName: 'EduTech Solutions',
    sector: 'Education',
    openDate: '2025-02-08',
    closeDate: '2025-02-13',
    listingDate: '2025-02-18',
    priceRange: { min: 220, max: 260 },
    lotSize: 60,
    issueSize: '₹750 Cr',
    description: 'Online education platform providing skill development and certification courses for professional growth.',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTr1WoMqKx2FRhXCl2TPMw3lW-iIALM12_JqaheZOqeenRPn2_rWUh0O5pBpbBQzaPFi6M&usqp=CAU',
    status: 'open',
    subscriptionRatio: 3.2,
    gmp: 35,
    leadManagers: ['Motilal Oswal', 'JM Financial'],
    registrar: 'Skyline Financial',
    rhpLink: 'https://example.com/edutech-rhp.pdf',
    minInvestment: 15600,
    rating: 4.3
  }
];

const sectors = ['All', 'Technology', 'Energy', 'Healthcare', 'Financial Services', 'Logistics', 'Education'];
const statusFilters = ['All', 'Upcoming', 'Open', 'Closing Soon', 'Closed', 'Listed'];

export default function IPOListing({ user, onLogout }: IPOListingProps) {
  const { theme } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSector, setSelectedSector] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedIPO, setSelectedIPO] = useState<IPO | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredIPOs = useMemo(() => {
    return mockIPOs.filter(ipo => {
      const matchesSearch = ipo.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           ipo.sector.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSector = selectedSector === 'All' || ipo.sector === selectedSector;
      const matchesStatus = selectedStatus === 'All' || 
                           (selectedStatus === 'Upcoming' && ipo.status === 'upcoming') ||
                           (selectedStatus === 'Open' && ipo.status === 'open') ||
                           (selectedStatus === 'Closing Soon' && ipo.status === 'closing-soon') ||
                           (selectedStatus === 'Closed' && ipo.status === 'closed') ||
                           (selectedStatus === 'Listed' && ipo.status === 'listed');
      return matchesSearch && matchesSector && matchesStatus;
    });
  }, [searchTerm, selectedSector, selectedStatus]);

  const featuredIPOs = mockIPOs.filter(ipo => ipo.featured);

  const getStatusColor = (status: string) => {
    const baseClasses = 'border';
    switch (status) {
      case 'upcoming': return `${baseClasses} bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-700`;
      case 'open': return `${baseClasses} bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-700`;
      case 'closing-soon': return `${baseClasses} bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/30 dark:text-orange-300 dark:border-orange-700`;
      case 'closed': return `${baseClasses} bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600`;
      case 'listed': return `${baseClasses} bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-700`;
      default: return `${baseClasses} bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600`;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'upcoming': return 'Upcoming';
      case 'open': return 'Open';
      case 'closing-soon': return 'Closing Soon';
      case 'closed': return 'Closed';
      case 'listed': return 'Listed';
      default: return 'Unknown';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />);
    }

    if (hasHalfStar) {
      stars.push(<Star key="half" className="h-3 w-3 fill-yellow-400/50 text-yellow-400" />);
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="h-3 w-3 text-gray-300 dark:text-gray-600" />);
    }

    return stars;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-900 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="bg-blue-600 p-2 rounded-lg mr-2">
                <img 
                  src="/image.png" 
                  alt="Bluestock Logo" 
                  className="h-9 w-8 object-contain"
                />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">IPO Central</h1>
                <p className="text-xs text-gray-600 dark:text-gray-400">Upcoming IPO Listings</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-4">
                <span className="text-sm text-gray-600 dark:text-gray-400">Live IPOs</span>
                <span className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-2 py-1 rounded-full text-xs font-medium">
                  {mockIPOs.filter(ipo => ipo.status === 'open').length} Open
                </span>
              </div>
              <button className="flex items-center px-3 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors">
                <Bell className="h-4 w-4 mr-1" />
                <span className="hidden sm:inline">Alerts</span>
              </button>
              
              {/* User Menu */}
              <div className="flex items-center space-x-3">
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {user.name}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {user.email === 'guest@example.com' ? 'Guest User' : user.email}
                  </p>
                </div>
                <div className="relative">
                  <button
                    onClick={onLogout}
                    className="flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
                    title="Logout"
                  >
                    {user.name.charAt(0).toUpperCase()}
                  </button>
                </div>
              </div>
              
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-800 dark:to-purple-800 text-white py-12 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Discover Upcoming IPOs
            </h2>
            <p className="text-xl text-blue-100 dark:text-blue-200 mb-8 max-w-2xl mx-auto">
              Stay ahead of the market with comprehensive IPO listings, detailed analysis, and real-time updates
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                View All IPOs
              </button>
              <button className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                Download App
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured IPOs */}
      {featuredIPOs.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Featured IPOs</h3>
            <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium flex items-center transition-colors">
              View All <ArrowRight className="h-4 w-4 ml-1" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredIPOs.map((ipo) => (
              <div
                key={ipo.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-xl transition-all cursor-pointer"
                onClick={() => setSelectedIPO(ipo)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <img
                      src={ipo.logo}
                      alt={ipo.companyName}
                      className="w-12 h-12 rounded-lg object-cover mr-3"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">{ipo.companyName}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{ipo.sector}</p>
                      {ipo.rating && (
                        <div className="flex items-center mt-1">
                          {renderStars(ipo.rating)}
                          <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">({ipo.rating})</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(ipo.status)}`}>
                      {getStatusText(ipo.status)}
                    </span>
                    {ipo.gmp && (
                      <p className="text-xs text-green-600 dark:text-green-400 mt-1">GMP: +₹{ipo.gmp}</p>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Price Band:</span>
                    <p className="font-medium text-gray-900 dark:text-white">₹{ipo.priceRange.min} - ₹{ipo.priceRange.max}</p>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Issue Size:</span>
                    <p className="font-medium text-gray-900 dark:text-white">{ipo.issueSize}</p>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Open Date:</span>
                    <p className="font-medium text-gray-900 dark:text-white">{formatDate(ipo.openDate)}</p>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Min Investment:</span>
                    <p className="font-medium text-gray-900 dark:text-white">₹{ipo.minInvestment.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Search and Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-6 transition-colors duration-300">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
              <input
                type="text"
                placeholder="Search IPOs by company name or sector..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors"
              />
            </div>

            {/* Quick Filters */}
            <div className="flex gap-2 flex-wrap">
              <div className="min-w-[140px]">
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Sector
                </label>
                <select
                  value={selectedSector}
                  onChange={(e) => setSelectedSector(e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors text-sm"
                >
                  {sectors.map((sector) => (
                    <option key={sector} value={sector}>{sector}</option>
                  ))}
                </select>
              </div>
              <div className="min-w-[140px]">
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Status
                </label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors text-sm"
                >
                  {statusFilters.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* View Toggle */}
            <div className="flex border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-4 py-3 text-sm font-medium transition-colors ${
                  viewMode === 'grid' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
                }`}
              >
                <Grid3X3 className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-3 text-sm font-medium transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Showing {filteredIPOs.length} of {mockIPOs.length} IPOs
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              <span>Sort by:</span>
              <select className="border border-gray-300 dark:border-gray-600 rounded px-2 py-1 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                <option>Open Date</option>
                <option>Company Name</option>
                <option>Issue Size</option>
                <option>GMP</option>
              </select>
            </div>
          </div>
        </div>

        {/* IPO Grid/List */}
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
          {filteredIPOs.map((ipo) => (
            <div
              key={ipo.id}
              className={`bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all cursor-pointer ${
                viewMode === 'list' ? 'p-4' : 'p-6'
              }`}
              onClick={() => setSelectedIPO(ipo)}
            >
              {viewMode === 'grid' ? (
                // Grid View
                <>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <img
                        src={ipo.logo}
                        alt={ipo.companyName}
                        className="w-12 h-12 rounded-lg object-cover mr-3"
                      />
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{ipo.companyName}</h3>
                        <p className="text-xs text-gray-600 dark:text-gray-400">{ipo.sector}</p>
                        {ipo.rating && (
                          <div className="flex items-center mt-1">
                            {renderStars(ipo.rating)}
                          </div>
                        )}
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(ipo.status)}`}>
                      {getStatusText(ipo.status)}
                    </span>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400 flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        Open Date
                      </span>
                      <span className="font-medium text-gray-900 dark:text-white">{formatDate(ipo.openDate)}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400 flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        Close Date
                      </span>
                      <span className="font-medium text-gray-900 dark:text-white">{formatDate(ipo.closeDate)}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400 flex items-center">
                        <DollarSign className="h-3 w-3 mr-1" />
                        Price Band
                      </span>
                      <span className="font-medium text-gray-900 dark:text-white">₹{ipo.priceRange.min} - ₹{ipo.priceRange.max}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400 flex items-center">
                        <Users className="h-3 w-3 mr-1" />
                        Min Investment
                      </span>
                      <span className="font-medium text-gray-900 dark:text-white">₹{ipo.minInvestment.toLocaleString()}</span>
                    </div>
                    {ipo.gmp && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">GMP</span>
                        <span className="font-medium text-green-600 dark:text-green-400">+₹{ipo.gmp}</span>
                      </div>
                    )}
                    {ipo.subscriptionRatio && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Subscription</span>
                        <span className="font-medium text-green-600 dark:text-green-400">{ipo.subscriptionRatio}x</span>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm">
                      Apply Now
                    </button>
                    <button className="px-3 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                      <Star className="h-4 w-4" />
                    </button>
                  </div>
                </>
              ) : (
                // List View
                <div className="flex items-center justify-between">
                  <div className="flex items-center flex-1">
                    <img
                      src={ipo.logo}
                      alt={ipo.companyName}
                      className="w-10 h-10 rounded-lg object-cover mr-3"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 dark:text-white">{ipo.companyName}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{ipo.sector} • {ipo.issueSize}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="text-center">
                      <p className="text-gray-600 dark:text-gray-400">Price Band</p>
                      <p className="font-medium text-gray-900 dark:text-white">₹{ipo.priceRange.min}-{ipo.priceRange.max}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-gray-600 dark:text-gray-400">Open Date</p>
                      <p className="font-medium text-gray-900 dark:text-white">{formatDate(ipo.openDate)}</p>
                    </div>
                    {ipo.gmp && (
                      <div className="text-center">
                        <p className="text-gray-600 dark:text-gray-400">GMP</p>
                        <p className="font-medium text-green-600 dark:text-green-400">+₹{ipo.gmp}</p>
                      </div>
                    )}
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(ipo.status)}`}>
                      {getStatusText(ipo.status)}
                    </span>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                      Apply
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredIPOs.length === 0 && (
          <div className="text-center py-12">
            <Building2 className="h-12 w-12 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400 text-lg">No IPOs found matching your criteria.</p>
            <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">Try adjusting your search or filter options.</p>
          </div>
        )}
      </div>

      {/* Detailed View Modal */}
      {selectedIPO && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-gray-700">
            <div className="p-6">
              {/* Modal Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center">
                  <img
                    src={selectedIPO.logo}
                    alt={selectedIPO.companyName}
                    className="w-16 h-16 rounded-lg object-cover mr-4"
                  />
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{selectedIPO.companyName}</h2>
                    <p className="text-gray-600 dark:text-gray-400">{selectedIPO.sector}</p>
                    <div className="flex items-center mt-2 space-x-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedIPO.status)}`}>
                        {getStatusText(selectedIPO.status)}
                      </span>
                      {selectedIPO.rating && (
                        <div className="flex items-center">
                          {renderStars(selectedIPO.rating)}
                          <span className="text-sm text-gray-500 dark:text-gray-400 ml-1">({selectedIPO.rating})</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedIPO(null)}
                  className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* IPO Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Issue Details</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Issue Size</span>
                      <span className="font-medium text-gray-900 dark:text-white">{selectedIPO.issueSize}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Price Range</span>
                      <span className="font-medium text-gray-900 dark:text-white">₹{selectedIPO.priceRange.min} - ₹{selectedIPO.priceRange.max}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Lot Size</span>
                      <span className="font-medium text-gray-900 dark:text-white">{selectedIPO.lotSize} shares</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Min Investment</span>
                      <span className="font-medium text-gray-900 dark:text-white">₹{selectedIPO.minInvestment.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Timeline</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Open Date</span>
                      <span className="font-medium text-gray-900 dark:text-white">{formatDate(selectedIPO.openDate)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Close Date</span>
                      <span className="font-medium text-gray-900 dark:text-white">{formatDate(selectedIPO.closeDate)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Listing Date</span>
                      <span className="font-medium text-gray-900 dark:text-white">{formatDate(selectedIPO.listingDate)}</span>
                    </div>
                    {selectedIPO.subscriptionRatio && (
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Subscription</span>
                        <span className="font-medium text-green-600 dark:text-green-400">{selectedIPO.subscriptionRatio}x</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Market Info</h3>
                  <div className="space-y-2 text-sm">
                    {selectedIPO.gmp && (
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">GMP</span>
                        <span className="font-medium text-green-600 dark:text-green-400">+₹{selectedIPO.gmp}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Registrar</span>
                      <span className="font-medium text-gray-900 dark:text-white">{selectedIPO.registrar}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Lead Managers</span>
                      <span className="font-medium text-right text-gray-900 dark:text-white">{selectedIPO.leadManagers.join(', ')}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">About the Company</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{selectedIPO.description}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                  Apply Now
                </button>
                <button className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-3 px-6 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium">
                  Add to Watchlist
                </button>
                <button 
                  onClick={() => window.open(selectedIPO.rhpLink, '_blank')}
                  className="flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium"
                >
                  <Download className="h-4 w-4 mr-2" />
                  RHP
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}