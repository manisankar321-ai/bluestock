import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Search, 
  Eye, 
  EyeOff, 
  LogOut, 
  Building2, 
  Calendar,
  DollarSign,
  Users,
  FileText,
  Save,
  X,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

interface IPO {
  id: string;
  companyName: string;
  sector: string;
  openDate: string;
  closeDate: string;
  priceRange: {
    min: number;
    max: number;
  };
  lotSize: number;
  issueSize: string;
  description: string;
  rhpLink: string;
  listingDate: string;
  leadManagers: string;
  registrar: string;
  status: 'upcoming' | 'open' | 'closing-soon' | 'closed' | 'listed';
  createdAt: string;
  updatedAt: string;
}

interface AdminDashboardProps {
  onLogout: () => void;
}

const initialIPOData: IPO[] = [
  {
    id: '1',
    companyName: 'TechVision Solutions',
    sector: 'Technology',
    openDate: '2025-02-15',
    closeDate: '2025-02-20',
    priceRange: { min: 250, max: 280 },
    lotSize: 50,
    issueSize: '1200',
    description: 'Leading AI and machine learning solutions provider with strong growth prospects in enterprise automation.',
    rhpLink: 'https://example.com/techvision-rhp.pdf',
    listingDate: '2025-02-25',
    leadManagers: 'ICICI Securities, Kotak Mahindra Capital',
    registrar: 'Link Intime India',
    status: 'upcoming',
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2025-01-15T10:00:00Z'
  },
  {
    id: '2',
    companyName: 'GreenEnergy Corp',
    sector: 'Energy',
    openDate: '2025-02-10',
    closeDate: '2025-02-15',
    priceRange: { min: 180, max: 220 },
    lotSize: 75,
    issueSize: '800',
    description: 'Renewable energy company focusing on solar and wind power generation across India.',
    rhpLink: 'https://example.com/greenenergy-rhp.pdf',
    listingDate: '2025-02-20',
    leadManagers: 'Axis Capital, SBI Capital Markets',
    registrar: 'KFin Technologies',
    status: 'open',
    createdAt: '2025-01-10T09:00:00Z',
    updatedAt: '2025-01-10T09:00:00Z'
  }
];

const sectors = [
  'Technology', 'Energy', 'Healthcare', 'Financial Services', 
  'Logistics', 'Education', 'Manufacturing', 'Retail', 'Real Estate'
];

const statusOptions = [
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'open', label: 'Open' },
  { value: 'closing-soon', label: 'Closing Soon' },
  { value: 'closed', label: 'Closed' },
  { value: 'listed', label: 'Listed' }
];

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [ipos, setIpos] = useState<IPO[]>(initialIPOData);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingIPO, setEditingIPO] = useState<IPO | null>(null);
  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const [formData, setFormData] = useState<Partial<IPO>>({
    companyName: '',
    sector: '',
    openDate: '',
    closeDate: '',
    priceRange: { min: 0, max: 0 },
    lotSize: 0,
    issueSize: '',
    description: '',
    rhpLink: '',
    listingDate: '',
    leadManagers: '',
    registrar: '',
    status: 'upcoming'
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const filteredIPOs = ipos.filter(ipo =>
    ipo.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ipo.sector.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.companyName?.trim()) {
      errors.companyName = 'Company name is required';
    }

    if (!formData.sector) {
      errors.sector = 'Sector is required';
    }

    if (!formData.openDate) {
      errors.openDate = 'Open date is required';
    }

    if (!formData.closeDate) {
      errors.closeDate = 'Close date is required';
    }

    if (formData.openDate && formData.closeDate && formData.openDate >= formData.closeDate) {
      errors.closeDate = 'Close date must be after open date';
    }

    if (!formData.priceRange?.min || formData.priceRange.min <= 0) {
      errors.priceMin = 'Minimum price must be greater than 0';
    }

    if (!formData.priceRange?.max || formData.priceRange.max <= 0) {
      errors.priceMax = 'Maximum price must be greater than 0';
    }

    if (formData.priceRange?.min && formData.priceRange?.max && formData.priceRange.min >= formData.priceRange.max) {
      errors.priceMax = 'Maximum price must be greater than minimum price';
    }

    if (!formData.lotSize || formData.lotSize <= 0) {
      errors.lotSize = 'Lot size must be greater than 0';
    }

    if (!formData.issueSize?.trim()) {
      errors.issueSize = 'Issue size is required';
    }

    if (!formData.description?.trim()) {
      errors.description = 'Description is required';
    }

    if (!formData.rhpLink?.trim()) {
      errors.rhpLink = 'RHP link is required';
    } else if (!isValidUrl(formData.rhpLink)) {
      errors.rhpLink = 'Please enter a valid URL';
    }

    if (!formData.listingDate) {
      errors.listingDate = 'Listing date is required';
    }

    if (!formData.leadManagers?.trim()) {
      errors.leadManagers = 'Lead managers are required';
    }

    if (!formData.registrar?.trim()) {
      errors.registrar = 'Registrar is required';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const isValidUrl = (string: string): boolean => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const resetForm = () => {
    setFormData({
      companyName: '',
      sector: '',
      openDate: '',
      closeDate: '',
      priceRange: { min: 0, max: 0 },
      lotSize: 0,
      issueSize: '',
      description: '',
      rhpLink: '',
      listingDate: '',
      leadManagers: '',
      registrar: '',
      status: 'upcoming'
    });
    setFormErrors({});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      showNotification('error', 'Please fix the validation errors');
      return;
    }

    const now = new Date().toISOString();

    if (editingIPO) {
      // Update existing IPO
      const updatedIPO: IPO = {
        ...editingIPO,
        ...formData,
        updatedAt: now
      } as IPO;

      setIpos(prev => prev.map(ipo => ipo.id === editingIPO.id ? updatedIPO : ipo));
      showNotification('success', 'IPO updated successfully');
      setEditingIPO(null);
    } else {
      // Add new IPO
      const newIPO: IPO = {
        id: Date.now().toString(),
        ...formData,
        createdAt: now,
        updatedAt: now
      } as IPO;

      setIpos(prev => [...prev, newIPO]);
      showNotification('success', 'IPO added successfully');
      setShowAddForm(false);
    }

    resetForm();
  };

  const handleEdit = (ipo: IPO) => {
    setFormData(ipo);
    setEditingIPO(ipo);
    setShowAddForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this IPO?')) {
      setIpos(prev => prev.filter(ipo => ipo.id !== id));
      showNotification('success', 'IPO deleted successfully');
    }
  };

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 5000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'bg-blue-100 text-blue-800';
      case 'open': return 'bg-green-100 text-green-800';
      case 'closing-soon': return 'bg-orange-100 text-orange-800';
      case 'closed': return 'bg-gray-100 text-gray-800';
      case 'listed': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Building2 className="h-8 w-8 text-blue-600 mr-2" />
              <h1 className="text-xl font-bold text-gray-900">IPO Admin Dashboard</h1>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center px-4 py-2 text-gray-700 hover:text-gray-900 transition-colors"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Notification */}
      {notification && (
        <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg ${
          notification.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          <div className="flex items-center">
            {notification.type === 'success' ? (
              <CheckCircle className="h-5 w-5 mr-2" />
            ) : (
              <AlertCircle className="h-5 w-5 mr-2" />
            )}
            {notification.message}
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Controls */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search IPOs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Add Button */}
            <button
              onClick={() => {
                resetForm();
                setEditingIPO(null);
                setShowAddForm(true);
              }}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add IPO
            </button>
          </div>
        </div>

        {/* IPO Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Company
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Sector
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Dates
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Price Range
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredIPOs.map((ipo) => (
                  <tr key={ipo.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{ipo.companyName}</div>
                        <div className="text-sm text-gray-500">₹{ipo.issueSize} Cr</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {ipo.sector}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <div>
                        <div>Open: {formatDate(ipo.openDate)}</div>
                        <div>Close: {formatDate(ipo.closeDate)}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ₹{ipo.priceRange.min} - ₹{ipo.priceRange.max}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(ipo.status)}`}>
                        {ipo.status.charAt(0).toUpperCase() + ipo.status.slice(1).replace('-', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(ipo)}
                          className="text-blue-600 hover:text-blue-900 transition-colors"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(ipo.id)}
                          className="text-red-600 hover:text-red-900 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredIPOs.length === 0 && (
            <div className="text-center py-12">
              <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No IPOs found.</p>
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Form Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {editingIPO ? 'Edit IPO' : 'Add New IPO'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingIPO(null);
                    resetForm();
                  }}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Company Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      value={formData.companyName || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, companyName: e.target.value }))}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        formErrors.companyName ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter company name"
                    />
                    {formErrors.companyName && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.companyName}</p>
                    )}
                  </div>

                  {/* Sector */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Sector *
                    </label>
                    <select
                      value={formData.sector || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, sector: e.target.value }))}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        formErrors.sector ? 'border-red-500' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Select sector</option>
                      {sectors.map(sector => (
                        <option key={sector} value={sector}>{sector}</option>
                      ))}
                    </select>
                    {formErrors.sector && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.sector}</p>
                    )}
                  </div>

                  {/* Open Date */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Open Date *
                    </label>
                    <input
                      type="date"
                      value={formData.openDate || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, openDate: e.target.value }))}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        formErrors.openDate ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {formErrors.openDate && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.openDate}</p>
                    )}
                  </div>

                  {/* Close Date */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Close Date *
                    </label>
                    <input
                      type="date"
                      value={formData.closeDate || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, closeDate: e.target.value }))}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        formErrors.closeDate ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {formErrors.closeDate && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.closeDate}</p>
                    )}
                  </div>

                  {/* Price Range Min */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Minimum Price (₹) *
                    </label>
                    <input
                      type="number"
                      value={formData.priceRange?.min || ''}
                      onChange={(e) => setFormData(prev => ({ 
                        ...prev, 
                        priceRange: { ...prev.priceRange, min: Number(e.target.value) } 
                      }))}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        formErrors.priceMin ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter minimum price"
                      min="1"
                    />
                    {formErrors.priceMin && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.priceMin}</p>
                    )}
                  </div>

                  {/* Price Range Max */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Maximum Price (₹) *
                    </label>
                    <input
                      type="number"
                      value={formData.priceRange?.max || ''}
                      onChange={(e) => setFormData(prev => ({ 
                        ...prev, 
                        priceRange: { ...prev.priceRange, max: Number(e.target.value) } 
                      }))}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        formErrors.priceMax ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter maximum price"
                      min="1"
                    />
                    {formErrors.priceMax && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.priceMax}</p>
                    )}
                  </div>

                  {/* Lot Size */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Lot Size *
                    </label>
                    <input
                      type="number"
                      value={formData.lotSize || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, lotSize: Number(e.target.value) }))}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        formErrors.lotSize ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter lot size"
                      min="1"
                    />
                    {formErrors.lotSize && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.lotSize}</p>
                    )}
                  </div>

                  {/* Issue Size */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Issue Size (₹ Cr) *
                    </label>
                    <input
                      type="text"
                      value={formData.issueSize || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, issueSize: e.target.value }))}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        formErrors.issueSize ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter issue size"
                    />
                    {formErrors.issueSize && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.issueSize}</p>
                    )}
                  </div>

                  {/* Listing Date */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Listing Date *
                    </label>
                    <input
                      type="date"
                      value={formData.listingDate || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, listingDate: e.target.value }))}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        formErrors.listingDate ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {formErrors.listingDate && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.listingDate}</p>
                    )}
                  </div>

                  {/* Status */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Status *
                    </label>
                    <select
                      value={formData.status || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as IPO['status'] }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {statusOptions.map(option => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                      ))}
                    </select>
                  </div>

                  {/* Lead Managers */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Lead Managers *
                    </label>
                    <input
                      type="text"
                      value={formData.leadManagers || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, leadManagers: e.target.value }))}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        formErrors.leadManagers ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter lead managers (comma separated)"
                    />
                    {formErrors.leadManagers && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.leadManagers}</p>
                    )}
                  </div>

                  {/* Registrar */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Registrar *
                    </label>
                    <input
                      type="text"
                      value={formData.registrar || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, registrar: e.target.value }))}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        formErrors.registrar ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter registrar name"
                    />
                    {formErrors.registrar && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.registrar}</p>
                    )}
                  </div>

                  {/* RHP Link */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      RHP Link *
                    </label>
                    <input
                      type="url"
                      value={formData.rhpLink || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, rhpLink: e.target.value }))}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        formErrors.rhpLink ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter RHP document URL"
                    />
                    {formErrors.rhpLink && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.rhpLink}</p>
                    )}
                  </div>

                  {/* Description */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description *
                    </label>
                    <textarea
                      value={formData.description || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                      rows={4}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        formErrors.description ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter company description"
                    />
                    {formErrors.description && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.description}</p>
                    )}
                  </div>
                </div>

                {/* Form Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t">
                  <button
                    type="submit"
                    className="flex-1 flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    {editingIPO ? 'Update IPO' : 'Add IPO'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddForm(false);
                      setEditingIPO(null);
                      resetForm();
                    }}
                    className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}