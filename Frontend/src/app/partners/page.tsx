'use client';

import { useState, useEffect } from 'react';

interface BusinessPartner {
  id: string;
  name: string;
  type: 'Customer' | 'Supplier';
  contact: string;
  email: string;
  address: string;
  balance: number; // positive = customer owes us, negative = we owe supplier
}

const INITIAL_PARTNERS: BusinessPartner[] = [
  { id: '#PT-001', name: 'Apple Distro South', type: 'Supplier', contact: '0901234567', email: 'contact@apple-south.vn', address: 'District 1, HCMC', balance: -150000000 },
  { id: '#PT-002', name: 'Hoang Minh Duc', type: 'Customer', contact: '0912345678', email: 'minhduc@gmail.com', address: 'District 7, HCMC', balance: 8500000 },
  { id: '#PT-003', name: 'Samsung Vina', type: 'Supplier', contact: '0289876543', email: 'b2b@samsung.vn', address: 'Thu Duc City, HCMC', balance: 0 },
  { id: '#PT-004', name: 'Nguyen Thi Lan', type: 'Customer', contact: '0987654321', email: 'lanthi@yahoo.com', address: 'District 3, HCMC', balance: 2400000 },
  { id: '#PT-005', name: 'Sony Electronics', type: 'Supplier', contact: '0281112223', email: 'sales@sony.com.vn', address: 'District 10, HCMC', balance: -12000000 },
  { id: '#PT-006', name: 'Tran Van Nam', type: 'Customer', contact: '0933445566', email: 'namtran@gmail.com', address: 'Binh Thanh, HCMC', balance: 0 },
];

export default function PartnersPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'All' | 'Customer' | 'Supplier'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Form states
  const [partnerId, setPartnerId] = useState('');
  const [partnerName, setPartnerName] = useState('');
  const [partnerType, setPartnerType] = useState<'Customer' | 'Supplier'>('Customer');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [openingBalance, setOpeningBalance] = useState<number>(0);

  // Data state
  const [partners, setPartners] = useState<BusinessPartner[]>(INITIAL_PARTNERS);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleCreatePartner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerName.trim()) return;

    const newId = partnerId.trim() || `#PT-00${Math.floor(7 + Math.random() * 90)}`;
    const finalBalance = partnerType === 'Supplier' ? -Math.abs(openingBalance) : Math.abs(openingBalance);

    const newPartner: BusinessPartner = {
      id: newId,
      name: partnerName,
      type: partnerType,
      contact: phone,
      email,
      address,
      balance: finalBalance,
    };

    setPartners((prev) => [newPartner, ...prev]);

    // Reset
    setPartnerId('');
    setPartnerName('');
    setPartnerType('Customer');
    setPhone('');
    setEmail('');
    setAddress('');
    setOpeningBalance(0);
    setIsModalOpen(false);
  };

  const handleDeletePartner = (id: string) => {
    setPartners((prev) => prev.filter((p) => p.id !== id));
  };

  // Calculations
  const customerCount = partners.filter((p) => p.type === 'Customer').length;
  const supplierCount = partners.filter((p) => p.type === 'Supplier').length;
  const netOutstanding = partners.reduce((sum, p) => sum + p.balance, 0);

  const formatVND = (num: number) => {
    const isNeg = num < 0;
    const absVal = Math.abs(num).toLocaleString('vi-VN');
    return `${isNeg ? '-' : '+'} ${absVal} VND`;
  };

  // Filters
  const filteredPartners = partners.filter((partner) => {
    const matchesTab = activeTab === 'All' || partner.type === activeTab;
    const matchesSearch =
      partner.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      partner.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      partner.contact.includes(searchQuery) ||
      partner.email.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="p-8 space-y-6 max-w-[1600px] mx-auto w-full relative">
      {/* Top Bar Navigation */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-8 flex-1">
          <div className="relative w-96 group">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary">
              search
            </span>
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface-lowest border border-border-glass rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-white outline-none"
              placeholder="Search partners..."
              type="text"
            />
          </div>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-primary text-on-primary px-6 py-2 rounded-lg font-semibold glow-teal flex items-center transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <span className="material-symbols-outlined mr-2 text-lg">add</span>
          Add New Partner
        </button>
      </div>

      {/* Partners Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-6 rounded-xl flex items-center space-x-4">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined">group</span>
          </div>
          <div>
            <p className="text-xs text-on-surface-variant uppercase tracking-wider">Total Partners</p>
            <p className="text-xl font-bold text-white">{partners.length} Accounts</p>
          </div>
        </div>

        <div className="glass-card p-6 rounded-xl flex items-center space-x-4">
          <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center text-success">
            <span className="material-symbols-outlined">person_pin_circle</span>
          </div>
          <div>
            <p className="text-xs text-on-surface-variant uppercase tracking-wider">Active Customers</p>
            <p className="text-xl font-bold text-white">{customerCount} Customers</p>
          </div>
        </div>

        <div className="glass-card p-6 rounded-xl flex items-center space-x-4">
          <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
            <span className="material-symbols-outlined">local_shipping</span>
          </div>
          <div>
            <p className="text-xs text-on-surface-variant uppercase tracking-wider">Verified Suppliers</p>
            <p className="text-xl font-bold text-white">{supplierCount} Distributors</p>
          </div>
        </div>

        <div className="glass-card p-6 rounded-xl flex items-center space-x-4">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${netOutstanding < 0 ? 'bg-error/10 text-error' : 'bg-success/10 text-success'}`}>
            <span className="material-symbols-outlined">account_balance</span>
          </div>
          <div>
            <p className="text-xs text-on-surface-variant uppercase tracking-wider">Net Outstanding</p>
            <p className={`text-xl font-bold ${netOutstanding < 0 ? 'text-error' : 'text-success'}`}>
              {formatVND(netOutstanding)}
            </p>
          </div>
        </div>
      </div>

      {/* Partners List Section */}
      <div className="glass-card rounded-xl overflow-hidden">
        {/* Toolbar Tabs */}
        <div className="p-6 border-b border-border-glass flex justify-between items-center">
          <div className="flex space-x-6">
            <button
              onClick={() => setActiveTab('All')}
              className={`font-bold relative pb-2 transition-all cursor-pointer ${
                activeTab === 'All'
                  ? 'text-primary after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary'
                  : 'text-on-surface-variant hover:text-white'
              }`}
            >
              All Partners
            </button>
            <button
              onClick={() => setActiveTab('Customer')}
              className={`font-bold relative pb-2 transition-all cursor-pointer ${
                activeTab === 'Customer'
                  ? 'text-primary after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary'
                  : 'text-on-surface-variant hover:text-white'
              }`}
            >
              Customers
            </button>
            <button
              onClick={() => setActiveTab('Supplier')}
              className={`font-bold relative pb-2 transition-all cursor-pointer ${
                activeTab === 'Supplier'
                  ? 'text-primary after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary'
                  : 'text-on-surface-variant hover:text-white'
              }`}
            >
              Suppliers
            </button>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center px-4 py-2 border border-border-glass rounded-lg text-sm text-on-surface-variant hover:bg-white/5 transition-all cursor-pointer">
              <span className="material-symbols-outlined mr-2 text-sm">filter_list</span>
              Filters
            </button>
            <button className="flex items-center px-4 py-2 border border-border-glass rounded-lg text-sm text-on-surface-variant hover:bg-white/5 transition-all cursor-pointer">
              <span className="material-symbols-outlined mr-2 text-sm">download</span>
              Export
            </button>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/5 text-xs text-on-surface-variant uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">Partner ID</th>
                <th className="px-6 py-4 font-semibold">Name</th>
                <th className="px-6 py-4 font-semibold">Type</th>
                <th className="px-6 py-4 font-semibold">Contact</th>
                <th className="px-6 py-4 font-semibold">Email</th>
                <th className="px-6 py-4 font-semibold">Address</th>
                <th className="px-6 py-4 font-semibold text-right">Balance</th>
                <th className="px-6 py-4 font-semibold text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-glass">
              {filteredPartners.map((partner) => (
                <tr key={partner.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4 font-mono text-sm text-secondary">{partner.id}</td>
                  <td className="px-6 py-4 font-bold text-white">{partner.name}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] uppercase font-bold border ${
                        partner.type === 'Customer'
                          ? 'bg-success/10 text-success border-success/20'
                          : 'bg-secondary/10 text-secondary border-secondary/20'
                      }`}
                    >
                      {partner.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">{partner.contact}</td>
                  <td className="px-6 py-4 text-sm text-on-surface-variant">{partner.email}</td>
                  <td className="px-6 py-4 text-sm">{partner.address}</td>
                  <td
                    className={`px-6 py-4 text-right font-bold ${
                      partner.balance < 0
                        ? 'text-error'
                        : partner.balance > 0
                        ? 'text-warning'
                        : 'text-success'
                    }`}
                  >
                    {partner.balance === 0 ? '0 VND' : formatVND(partner.balance)}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="p-1 hover:text-primary transition-all cursor-pointer text-on-surface-variant mr-2">
                      <span className="material-symbols-outlined text-lg">edit</span>
                    </button>
                    <button
                      onClick={() => handleDeletePartner(partner.id)}
                      className="p-1 hover:text-error transition-all cursor-pointer text-on-surface-variant"
                    >
                      <span className="material-symbols-outlined text-lg">delete</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Partner Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-background/85 backdrop-blur-md">
          {/* Backdrop click close */}
          <div className="absolute inset-0" onClick={() => setIsModalOpen(false)}></div>

          <div className="glass-card w-full max-w-2xl rounded-2xl p-8 relative z-50 animate-in fade-in zoom-in-95 duration-200">
            <button
              className="absolute right-6 top-6 text-on-surface-variant hover:text-white cursor-pointer"
              onClick={() => setIsModalOpen(false)}
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <h3 className="text-xl font-bold text-primary mb-6">Add New Partner</h3>
            <form onSubmit={handleCreatePartner} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Partner ID</label>
                  <input
                    value={partnerId}
                    onChange={(e) => setPartnerId(e.target.value)}
                    className="w-full bg-surface-lowest border border-border-glass rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all outline-none"
                    placeholder="Auto-generated if blank"
                    type="text"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Partner Name</label>
                  <input
                    required
                    value={partnerName}
                    onChange={(e) => setPartnerName(e.target.value)}
                    className="w-full bg-surface-lowest border border-border-glass rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all outline-none"
                    placeholder="Enter partner name..."
                    type="text"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Type</label>
                  <select
                    value={partnerType}
                    onChange={(e) => setPartnerType(e.target.value as any)}
                    className="w-full bg-surface-lowest border border-border-glass rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all cursor-pointer outline-none"
                  >
                    <option value="Customer">Customer</option>
                    <option value="Supplier">Supplier</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Phone Number</label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-surface-lowest border border-border-glass rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all outline-none"
                    placeholder="0xxx-xxx-xxx"
                    type="tel"
                  />
                </div>
                <div className="col-span-1 md:col-span-2 space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Email Address</label>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-surface-lowest border border-border-glass rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all outline-none"
                    placeholder="email@example.com"
                    type="email"
                  />
                </div>
                <div className="col-span-1 md:col-span-2 space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Office Address</label>
                  <input
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-surface-lowest border border-border-glass rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all outline-none"
                    placeholder="Street, Ward, District, City"
                    type="text"
                  />
                </div>
                <div className="col-span-1 md:col-span-2 space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Opening Balance (VND)</label>
                  <input
                    value={openingBalance}
                    onChange={(e) => setOpeningBalance(parseInt(e.target.value) || 0)}
                    className="w-full bg-surface-lowest border border-border-glass rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all outline-none"
                    placeholder="0"
                    type="number"
                  />
                </div>
              </div>
              <div className="flex space-x-4 pt-6">
                <button
                  type="submit"
                  className="flex-1 bg-primary text-on-primary font-bold py-3 rounded-xl glow-teal hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
                >
                  Save Partner
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 bg-white/5 border border-border-glass text-white font-bold py-3 rounded-xl hover:bg-white/10 transition-all cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
