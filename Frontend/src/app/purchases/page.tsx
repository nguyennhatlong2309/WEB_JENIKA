'use client';

import { useState, useEffect } from 'react';

interface PurchaseDevice {
  name: string;
  price: number;
}

interface PurchaseOrder {
  id: string;
  supplier: string;
  date: string;
  devices: string;
  total: number;
  status: 'Completed' | 'Pending' | 'Cancelled';
}

const SUPPLIERS = [
  'Apple Distro South',
  'Samsung Vina',
  'Sony Electronics VN',
  'Dell Tech Hub',
  'Logitech G Store',
];

const DEVICE_ITEMS: Record<string, PurchaseDevice> = {
  iphone: { name: 'iPhone 15 Pro', price: 28500000 },
  galaxy: { name: 'Galaxy S24 Ultra', price: 26000000 },
  macbook: { name: 'MacBook Air M3', price: 32000000 },
};

export default function PurchasesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form states
  const [selectedSupplier, setSelectedSupplier] = useState(SUPPLIERS[0]);
  const [dueDate, setDueDate] = useState('');
  const [selectedDevices, setSelectedDevices] = useState<Record<string, boolean>>({ iphone: true });
  const [deviceQuantities, setDeviceQuantities] = useState<Record<string, number>>({ iphone: 10, galaxy: 0, macbook: 0 });
  const [markAsPaid, setMarkAsPaid] = useState(false);

  // Tab filter
  const [statusFilter, setStatusFilter] = useState<'All' | 'Completed' | 'Pending' | 'Cancelled'>('All');

  // Data states
  const [orders, setOrders] = useState<PurchaseOrder[]>([
    { id: '#PO-2401', supplier: 'Apple Distro South', date: 'Oct 24, 2023', devices: '20x iPhone 15 Pro, 10x iPad Air', total: 540000000, status: 'Completed' },
    { id: '#PO-2402', supplier: 'Samsung Vina', date: 'Nov 02, 2023', devices: '15x Galaxy S24 Ultra, 5x Tab S9', total: 325500000, status: 'Pending' },
    { id: '#PO-2403', supplier: 'Logitech G Store', date: 'Nov 05, 2023', devices: '50x G502 Hero, 20x MX Master 3S', total: 85000000, status: 'Cancelled' },
    { id: '#PO-2404', supplier: 'Dell Tech Hub', date: 'Nov 08, 2023', devices: '8x XPS 13, 4x Precision 5570', total: 212000000, status: 'Completed' },
    { id: '#PO-2405', supplier: 'Sony Electronics VN', date: 'Nov 12, 2023', devices: '12x WH-1000XM5, 10x PS5 Slim', total: 165000000, status: 'Pending' },
    { id: '#PO-2406', supplier: 'Apple Distro South', date: 'Nov 15, 2023', devices: '10x MacBook Air M3', total: 245000000, status: 'Pending' },
  ]);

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

  const handleDeviceToggle = (key: string) => {
    setSelectedDevices((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleQuantityChange = (key: string, qty: number) => {
    setDeviceQuantities((prev) => ({
      ...prev,
      [key]: Math.max(0, qty),
    }));
  };

  const calculateTotal = () => {
    return Object.keys(DEVICE_ITEMS).reduce((sum, key) => {
      if (selectedDevices[key]) {
        return sum + (deviceQuantities[key] || 0) * DEVICE_ITEMS[key].price;
      }
      return sum;
    }, 0);
  };

  const handleCreatePurchaseOrder = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedKeys = Object.keys(DEVICE_ITEMS).filter((key) => selectedDevices[key] && (deviceQuantities[key] || 0) > 0);
    if (selectedKeys.length === 0) return;

    const deviceText = selectedKeys
      .map((key) => `${deviceQuantities[key]}x ${DEVICE_ITEMS[key].name}`)
      .join(', ');

    const newOrder: PurchaseOrder = {
      id: `#PO-${Math.floor(2407 + Math.random() * 1000)}`,
      supplier: selectedSupplier,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      devices: deviceText,
      total: calculateTotal(),
      status: markAsPaid ? 'Completed' : 'Pending',
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Reset
    setSelectedSupplier(SUPPLIERS[0]);
    setSelectedDevices({ iphone: true });
    setDeviceQuantities({ iphone: 10, galaxy: 0, macbook: 0 });
    setMarkAsPaid(false);
    setIsModalOpen(false);
  };

  const formatVND = (num: number) => {
    return num.toLocaleString('vi-VN') + ' VND';
  };

  const filteredOrders = orders.filter((o) => {
    if (statusFilter === 'All') return true;
    return o.status === statusFilter;
  });

  return (
    <div className="p-8 space-y-6 max-w-[1600px] mx-auto w-full relative">
      {/* Page Header */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white">Purchase Orders</h2>
          <p className="text-text-variant text-sm mt-1">Manage and track your device sales and fulfillment status.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-primary text-on-primary px-5 py-2.5 rounded-lg font-semibold glow-teal transition-all active:scale-95 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]">add</span>
          Create Purchase Order
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-surface p-6 rounded-xl group hover:border-primary/40 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <span className="text-on-surface-variant text-sm font-semibold">Total Procurement</span>
            <span className="material-symbols-outlined text-primary">account_balance_wallet</span>
          </div>
          <div className="text-xl font-bold text-white">
            1,265,000,000 <span className="text-xs font-normal text-on-surface-variant">VND</span>
          </div>
          <div className="mt-2 flex items-center gap-1 text-xs text-success">
            <span className="material-symbols-outlined text-sm">trending_up</span>
            <span>+12.4% from last month</span>
          </div>
        </div>

        <div className="glass-surface p-6 rounded-xl group hover:border-warning/40 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <span className="text-on-surface-variant text-sm font-semibold">Pending Shipments</span>
            <span className="material-symbols-outlined text-warning">local_shipping</span>
          </div>
          <div className="text-xl font-bold text-white">3</div>
          <div className="mt-2 flex items-center gap-1 text-xs text-on-surface-variant">
            <span>Awaiting supplier confirmation</span>
          </div>
        </div>

        <div className="glass-surface p-6 rounded-xl group hover:border-primary/40 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <span className="text-on-surface-variant text-sm font-semibold">Suppliers</span>
            <span className="material-symbols-outlined text-primary">handshake</span>
          </div>
          <div className="text-xl font-bold text-white">14</div>
          <div className="mt-2 flex items-center gap-1 text-xs text-on-surface-variant">
            <span>2 new onboarded recently</span>
          </div>
        </div>

        <div className="glass-surface p-6 rounded-xl group hover:border-primary/40 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <span className="text-on-surface-variant text-sm font-semibold">Budget Spent</span>
            <span className="material-symbols-outlined text-primary">pie_chart</span>
          </div>
          <div className="text-xl font-bold text-white">74%</div>
          <div className="mt-2 w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
            <div className="bg-primary h-full rounded-full" style={{ width: '74%' }}></div>
          </div>
        </div>
      </div>

      {/* Main Table Section */}
      <div className="glass-surface rounded-2xl overflow-hidden">
        {/* Table Toolbar */}
        <div className="p-6 border-b border-border-glass flex justify-between items-center bg-white/[0.02]">
          <div className="flex items-center gap-2 bg-surface-low p-1 rounded-lg">
            {(['All', 'Completed', 'Pending', 'Cancelled'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setStatusFilter(tab)}
                className={`px-4 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                  statusFilter === tab
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 text-xs font-medium text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-[18px]">filter_list</span>
              More Filters
            </button>
            <button className="flex items-center gap-2 text-xs font-medium text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-[18px]">download</span>
              Export CSV
            </button>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/[0.03] text-on-surface-variant uppercase text-[10px] tracking-widest font-bold">
              <tr>
                <th className="px-6 py-4 border-b border-border-glass">Purchase ID</th>
                <th className="px-6 py-4 border-b border-border-glass">Supplier</th>
                <th className="px-6 py-4 border-b border-border-glass">Date</th>
                <th className="px-6 py-4 border-b border-border-glass">Devices</th>
                <th className="px-6 py-4 border-b border-border-glass text-right">Total Cost</th>
                <th className="px-6 py-4 border-b border-border-glass text-center">Status</th>
                <th className="px-6 py-4 border-b border-border-glass text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-6 py-4 font-mono text-primary text-sm">{order.id}</td>
                  <td className="px-6 py-4 font-medium">{order.supplier}</td>
                  <td className="px-6 py-4 text-on-surface-variant text-sm">{order.date}</td>
                  <td className="px-6 py-4 text-sm">{order.devices}</td>
                  <td className="px-6 py-4 text-right font-semibold text-white">
                    {formatVND(order.total)}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                        order.status === 'Completed'
                          ? 'bg-success/10 border-success/30 text-success'
                          : order.status === 'Pending'
                          ? 'bg-warning/10 border-warning/30 text-warning'
                          : 'bg-error/10 border-error/30 text-error'
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 hover:bg-white/10 rounded-lg transition-colors cursor-pointer text-on-surface-variant">
                      <span className="material-symbols-outlined text-[18px]">more_vert</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Dialogue */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-8 bg-black/80 backdrop-blur-md">
          {/* Backdrop click close */}
          <div className="absolute inset-0" onClick={() => setIsModalOpen(false)}></div>

          <div className="relative w-full max-w-2xl bg-[#0A0E17] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="p-6 border-b border-border-glass flex justify-between items-center bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">add_shopping_cart</span>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">New Purchase Order</h2>
                  <p className="text-xs text-on-surface-variant">Draft a procurement request for suppliers</p>
                </div>
              </div>
              <button
                className="p-2 hover:bg-white/10 rounded-full transition-colors text-on-surface-variant cursor-pointer"
                onClick={() => setIsModalOpen(false)}
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleCreatePurchaseOrder}>
              {/* Modal Content */}
              <div className="p-8 space-y-6 max-h-[500px] overflow-y-auto">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Supplier</label>
                    <select
                      value={selectedSupplier}
                      onChange={(e) => setSelectedSupplier(e.target.value)}
                      className="w-full bg-surface-low border border-border-glass rounded-lg py-2.5 px-4 text-sm focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none text-white cursor-pointer"
                    >
                      {SUPPLIERS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Due Date</label>
                    <input
                      required
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      className="w-full bg-surface-low border border-border-glass rounded-lg py-2.5 px-4 text-sm focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none text-white cursor-pointer"
                      type="date"
                    />
                  </div>
                </div>

                {/* Device selection */}
                <div className="space-y-4">
                  <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Select Devices</label>
                  <div className="grid grid-cols-1 gap-3">
                    {Object.keys(DEVICE_ITEMS).map((key) => {
                      const device = DEVICE_ITEMS[key];
                      const isSelected = !!selectedDevices[key];
                      return (
                        <div
                          key={key}
                          className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                            isSelected ? 'bg-white/[0.04] border-primary/40' : 'bg-white/[0.01] border-border-glass'
                          }`}
                        >
                          <label className="flex items-center gap-3 cursor-pointer select-none">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => handleDeviceToggle(key)}
                              className="rounded border-border-glass bg-transparent text-primary focus:ring-primary cursor-pointer"
                            />
                            <div>
                              <p className="text-sm font-semibold text-white">{device.name}</p>
                              <p className="text-[10px] text-on-surface-variant">Unit Cost: {formatVND(device.price)}</p>
                            </div>
                          </label>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-on-surface-variant">Qty:</span>
                            <input
                              disabled={!isSelected}
                              value={deviceQuantities[key]}
                              onChange={(e) => handleQuantityChange(key, parseInt(e.target.value) || 0)}
                              className="w-16 bg-surface-lowest border border-border-glass rounded-md py-1 px-2 text-xs text-center text-white focus:outline-none focus:border-primary disabled:opacity-40"
                              type="number"
                              min="0"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 border-t border-border-glass flex justify-between items-center">
                  <div>
                    <p className="text-xs text-on-surface-variant">Estimated Total</p>
                    <p className="text-lg font-bold text-primary">{formatVND(calculateTotal())}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 text-sm text-on-surface-variant cursor-pointer">
                      <input
                        type="checkbox"
                        checked={markAsPaid}
                        onChange={(e) => setMarkAsPaid(e.target.checked)}
                        className="rounded border-border-glass bg-transparent text-primary focus:ring-primary cursor-pointer"
                      />
                      Mark as Paid
                    </label>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-6 bg-white/[0.03] border-t border-border-glass flex justify-end gap-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2.5 rounded-lg text-sm font-semibold text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
                >
                  Discard
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg text-sm font-semibold bg-primary text-on-primary glow-teal transition-transform active:scale-95 cursor-pointer"
                >
                  Submit Purchase Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
