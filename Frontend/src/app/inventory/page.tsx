'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

interface DeviceProduct {
  code: string;
  name: string;
  subtitle: string;
  category: 'Smartphones' | 'Laptops' | 'Tablets' | 'Audio' | 'Accessories';
  stock: number;
  maxStock: number;
  cost: number;
  selling: number;
  icon: string;
}

const INITIAL_DEVICES: DeviceProduct[] = [
  { code: '#JK-00124', name: 'iPhone 15 Pro Max', subtitle: 'Natural Titanium / 256GB', category: 'Smartphones', stock: 24, maxStock: 30, cost: 28500, selling: 34990, icon: 'smartphone' },
  { code: '#JK-00582', name: 'MacBook Air M2', subtitle: 'Midnight / 16GB / 512GB', category: 'Laptops', stock: 3, maxStock: 20, cost: 24200, selling: 29990, icon: 'laptop_mac' },
  { code: '#JK-00219', name: 'AirPods Max', subtitle: 'Space Gray', category: 'Audio', stock: 12, maxStock: 25, cost: 11500, selling: 14990, icon: 'headphones' },
  { code: '#JK-00331', name: 'Samsung Tab S9', subtitle: 'Graphite / 128GB', category: 'Tablets', stock: 8, maxStock: 25, cost: 15800, selling: 19990, icon: 'tablet_android' },
  { code: '#JK-00902', name: 'Apple Watch Ultra 2', subtitle: 'Alpine Loop Blue', category: 'Accessories', stock: 15, maxStock: 30, cost: 18200, selling: 21990, icon: 'watch' },
];

function InventoryContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Form fields
  const [productCode, setProductCode] = useState('');
  const [category, setCategory] = useState<'Smartphones' | 'Laptops' | 'Tablets' | 'Audio' | 'Accessories'>('Smartphones');
  const [productName, setProductName] = useState('');
  const [subDetails, setSubDetails] = useState('');
  const [costPrice, setCostPrice] = useState<number>(0);
  const [sellingPrice, setSellingPrice] = useState<number>(0);
  const [initialStock, setInitialStock] = useState<number>(10);
  const [maxStock, setMaxStock] = useState<number>(30);

  // Data list
  const [devices, setDevices] = useState<DeviceProduct[]>(INITIAL_DEVICES);

  // Open modal if query is add=true
  useEffect(() => {
    if (searchParams.get('add') === 'true') {
      setIsModalOpen(true);
    }
  }, [searchParams]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const closeModal = () => {
    setIsModalOpen(false);
    router.replace('/inventory');
  };

  const handleCreateDevice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName.trim()) return;

    let defaultIcon = 'inventory_2';
    if (category === 'Smartphones') defaultIcon = 'smartphone';
    if (category === 'Laptops') defaultIcon = 'laptop_mac';
    if (category === 'Tablets') defaultIcon = 'tablet_android';
    if (category === 'Audio') defaultIcon = 'headphones';
    if (category === 'Accessories') defaultIcon = 'watch';

    const newCode = productCode.trim() || `#JK-00${Math.floor(100 + Math.random() * 900)}`;

    const newDevice: DeviceProduct = {
      code: newCode,
      name: productName,
      subtitle: subDetails || 'Standard Package',
      category,
      stock: initialStock,
      maxStock: maxStock || 30,
      cost: costPrice,
      selling: sellingPrice,
      icon: defaultIcon,
    };

    setDevices((prev) => [newDevice, ...prev]);

    // Reset
    setProductCode('');
    setProductName('');
    setSubDetails('');
    setCostPrice(0);
    setSellingPrice(0);
    setInitialStock(10);
    closeModal();
  };

  // Calculations
  const totalItems = devices.reduce((sum, d) => sum + d.stock, 0);
  const lowStockCount = devices.filter((d) => d.stock <= 5).length;
  const totalValue = devices.reduce((sum, d) => sum + d.stock * d.selling, 0);

  // Filter
  const filteredDevices = devices.filter((device) => {
    const matchesTab = activeTab === 'All' || device.category === activeTab;
    const matchesSearch =
      device.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      device.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      device.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="p-8 space-y-6 max-w-[1600px] mx-auto w-full relative">
      {/* Top Header Controls */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-8 flex-1">
          <div className="max-w-md w-full relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-60">
              search
            </span>
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface-lowest border border-border-glass rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all text-white outline-none"
              placeholder="Search devices, serial numbers..."
              type="text"
            />
          </div>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-primary text-on-primary px-5 py-2.5 rounded-lg font-semibold flex items-center gap-2 glow-button transition-all active:scale-95 cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          <span>Add New Device</span>
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-6 rounded-xl flex flex-col justify-between hover:border-primary/30 transition-all">
          <div className="flex justify-between items-start mb-4">
            <p className="text-on-surface-variant text-xs uppercase tracking-wider">Total Devices</p>
            <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-lg">inventory_2</span>
          </div>
          <div>
            <h3 className="text-xl font-bold text-on-surface">{totalItems.toLocaleString()} Items</h3>
            <p className="text-success text-xs mt-1 flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              <span>+12% from last month</span>
            </p>
          </div>
        </div>

        <div className="glass-card p-6 rounded-xl flex flex-col justify-between hover:border-primary/30 transition-all">
          <div className="flex justify-between items-start mb-4">
            <p className="text-on-surface-variant text-xs uppercase tracking-wider">Catalog Value</p>
            <span className="material-symbols-outlined text-secondary bg-secondary/10 p-2 rounded-lg">
              account_balance_wallet
            </span>
          </div>
          <div>
            <h3 className="text-xl font-bold text-on-surface">{(totalValue / 1000).toFixed(0)}M VND</h3>
            <p className="text-on-surface-variant text-xs mt-1">Est. Liquidation Value</p>
          </div>
        </div>

        <div className={`glass-card p-6 rounded-xl flex flex-col justify-between transition-all ${lowStockCount > 0 ? 'border-error/30 hover:border-error/50' : 'hover:border-primary/30'}`}>
          <div className="flex justify-between items-start mb-4">
            <p className="text-on-surface-variant text-xs uppercase tracking-wider">Low Stock Alert</p>
            <span className={`material-symbols-outlined p-2 rounded-lg ${lowStockCount > 0 ? 'text-error bg-error/10' : 'text-primary bg-primary/10'}`}>
              warning
            </span>
          </div>
          <div>
            <h3 className={`text-xl font-bold ${lowStockCount > 0 ? 'text-error' : 'text-on-surface'}`}>{lowStockCount} Devices</h3>
            <p className={`text-xs mt-1 ${lowStockCount > 0 ? 'text-error/70' : 'text-on-surface-variant'}`}>
              {lowStockCount > 0 ? 'Require immediate restock' : 'Stock level is healthy'}
            </p>
          </div>
        </div>

        <div className="glass-card p-6 rounded-xl flex flex-col justify-between hover:border-primary/30 transition-all">
          <div className="flex justify-between items-start mb-4">
            <p className="text-on-surface-variant text-xs uppercase tracking-wider">Active Categories</p>
            <span className="material-symbols-outlined text-tertiary bg-tertiary/10 p-2 rounded-lg">category</span>
          </div>
          <div>
            <h3 className="text-xl font-bold text-on-surface">5 Active Classes</h3>
            <p className="text-on-surface-variant text-xs mt-1">Across 12 brands</p>
          </div>
        </div>
      </div>

      {/* Main Table Section */}
      <div className="glass-card rounded-xl overflow-hidden">
        {/* Filter Tabs */}
        <div className="flex items-center justify-between p-6 border-b border-border-glass">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
            {['All', 'Smartphones', 'Laptops', 'Tablets', 'Audio', 'Accessories'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-primary/20 text-primary border border-primary/30'
                    : 'text-on-surface-variant hover:bg-white/5 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 text-on-surface-variant hover:text-on-surface hover:bg-white/5 rounded-lg border border-border-glass transition-all cursor-pointer">
              <span className="material-symbols-outlined">filter_list</span>
            </button>
            <button className="p-2 text-on-surface-variant hover:text-on-surface hover:bg-white/5 rounded-lg border border-border-glass transition-all cursor-pointer">
              <span className="material-symbols-outlined">download</span>
            </button>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-white/2">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-on-surface-variant uppercase tracking-widest border-b border-border-glass">
                  Item Code
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-on-surface-variant uppercase tracking-widest border-b border-border-glass">
                  Device Name
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-on-surface-variant uppercase tracking-widest border-b border-border-glass">
                  Category
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-on-surface-variant uppercase tracking-widest border-b border-border-glass">
                  Stock Level
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-on-surface-variant uppercase tracking-widest border-b border-border-glass">
                  Cost Price
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-on-surface-variant uppercase tracking-widest border-b border-border-glass">
                  Selling Price
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-on-surface-variant uppercase tracking-widest border-b border-border-glass text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-glass">
              {filteredDevices.map((device) => {
                const isLow = device.stock <= 5;
                const stockPercentage = Math.min(100, (device.stock / device.maxStock) * 100);

                return (
                  <tr
                    key={device.code}
                    className={`hover:bg-white/5 transition-all group ${isLow ? 'bg-error/5' : ''}`}
                  >
                    <td className="px-6 py-4 font-mono text-xs text-primary">{device.code}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-surface-high flex items-center justify-center">
                          <span className="material-symbols-outlined text-on-surface-variant">
                            {device.icon}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-on-surface group-hover:text-primary transition-colors">
                            {device.name}
                          </p>
                          <p className="text-[10px] text-on-surface-variant">{device.subtitle}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-secondary/10 text-secondary border border-secondary/20 px-3 py-1 rounded-full text-xs font-medium">
                        {device.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="w-32">
                        <div className="flex justify-between items-center mb-1">
                          <span className={`text-xs font-medium ${isLow ? 'text-error font-bold' : 'text-on-surface'}`}>
                            {device.stock} units
                            {isLow && <span className="text-[8px] bg-error text-white px-1 ml-1.5 rounded uppercase font-bold">Low</span>}
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-surface-high rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${isLow ? 'bg-error' : 'bg-success'}`}
                            style={{ width: `${stockPercentage}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium">{(device.cost).toLocaleString()}k</td>
                    <td className="px-6 py-4 text-sm font-bold text-on-surface">{(device.selling).toLocaleString()}k</td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
                        <span className="material-symbols-outlined">edit</span>
                      </button>
                      <button className="p-2 text-on-surface-variant hover:text-success transition-colors cursor-pointer">
                        <span className="material-symbols-outlined">add_circle</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md">
          {/* Backdrop */}
          <div className="absolute inset-0" onClick={closeModal}></div>

          <div className="relative glass-card w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-border-glass flex justify-between items-center bg-white/2">
              <div>
                <h3 className="text-lg font-bold text-primary">Register New Device</h3>
                <p className="text-xs text-on-surface-variant">Enter the specific details for the inventory catalog.</p>
              </div>
              <button
                className="p-2 rounded-full hover:bg-white/5 text-on-surface-variant hover:text-error transition-all cursor-pointer"
                onClick={closeModal}
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <form onSubmit={handleCreateDevice}>
              <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[400px] overflow-y-auto">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Product Code</label>
                  <input
                    value={productCode}
                    onChange={(e) => setProductCode(e.target.value)}
                    className="w-full bg-surface-low border border-border-glass rounded-lg py-2.5 px-4 focus:ring-1 focus:ring-primary focus:outline-none text-white transition-all outline-none"
                    placeholder="#JK-XXXX"
                    type="text"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full bg-surface-low border border-border-glass rounded-lg py-2.5 px-4 focus:ring-1 focus:ring-primary focus:outline-none text-white transition-all appearance-none cursor-pointer outline-none"
                  >
                    <option value="Smartphones">Smartphones</option>
                    <option value="Laptops">Laptops</option>
                    <option value="Tablets">Tablets</option>
                    <option value="Audio">Audio</option>
                    <option value="Accessories">Accessories</option>
                  </select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Product Name</label>
                  <input
                    required
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    className="w-full bg-surface-low border border-border-glass rounded-lg py-2.5 px-4 focus:ring-1 focus:ring-primary focus:outline-none text-white transition-all outline-none"
                    placeholder="e.g. MacBook Pro 14 (M3 Max)"
                    type="text"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Model Details / Specs</label>
                  <input
                    value={subDetails}
                    onChange={(e) => setSubDetails(e.target.value)}
                    className="w-full bg-surface-low border border-border-glass rounded-lg py-2.5 px-4 focus:ring-1 focus:ring-primary focus:outline-none text-white transition-all outline-none"
                    placeholder="e.g. Space Gray / 16GB / 512GB"
                    type="text"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Cost Price (k VND)</label>
                  <input
                    value={costPrice}
                    onChange={(e) => setCostPrice(parseInt(e.target.value) || 0)}
                    className="w-full bg-surface-low border border-border-glass rounded-lg py-2.5 px-4 focus:ring-1 focus:ring-primary focus:outline-none text-white transition-all outline-none"
                    placeholder="e.g. 28,500"
                    type="number"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Selling Price (k VND)</label>
                  <input
                    value={sellingPrice}
                    onChange={(e) => setSellingPrice(parseInt(e.target.value) || 0)}
                    className="w-full bg-surface-low border border-border-glass rounded-lg py-2.5 px-4 focus:ring-1 focus:ring-primary focus:outline-none text-white transition-all outline-none"
                    placeholder="e.g. 34,990"
                    type="number"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Initial Stock</label>
                  <input
                    value={initialStock}
                    onChange={(e) => setInitialStock(parseInt(e.target.value) || 0)}
                    className="w-full bg-surface-low border border-border-glass rounded-lg py-2.5 px-4 focus:ring-1 focus:ring-primary focus:outline-none text-white transition-all outline-none"
                    type="number"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Max Stock capacity</label>
                  <input
                    value={maxStock}
                    onChange={(e) => setMaxStock(parseInt(e.target.value) || 0)}
                    className="w-full bg-surface-low border border-border-glass rounded-lg py-2.5 px-4 focus:ring-1 focus:ring-primary focus:outline-none text-white transition-all outline-none"
                    type="number"
                  />
                </div>
              </div>

              {/* Modal Actions */}
              <div className="p-6 bg-white/2 border-t border-border-glass flex justify-end gap-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-6 py-2.5 rounded-lg text-sm font-semibold text-on-surface hover:bg-white/5 transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-primary text-on-primary px-8 py-2.5 rounded-lg text-sm font-semibold glow-button font-bold cursor-pointer"
                >
                  Save Device
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function InventoryPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-white text-sm">Loading...</div>}>
      <InventoryContent />
    </Suspense>
  );
}
