'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

interface DeviceItem {
  id: string;
  name: string;
  price: number;
}

interface OrderItem {
  id: string;
  customerName: string;
  date: string;
  devices: string;
  total: number;
  payment: 'Paid' | 'Partial' | 'Unpaid' | 'Cancelled';
  fulfillment: 'Completed' | 'Processing' | 'Cancelled';
}

const AVAILABLE_DEVICES: DeviceItem[] = [
  { id: '1', name: 'iPhone 15 Pro Max - 256GB', price: 34900000 },
  { id: '2', name: 'AirPods Pro 2', price: 5900000 },
  { id: '3', name: 'Apple Watch Ultra 2', price: 21900000 },
];

function SalesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  // Form states
  const [customerName, setCustomerName] = useState('');
  const [selectedDevices, setSelectedDevices] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'Bank Transfer' | 'Cash'>('Bank Transfer');
  const [orderStatus, setOrderStatus] = useState<'Processing' | 'Completed' | 'Pending Payment'>('Processing');

  // Filter states
  const [fulfillmentFilter, setFulfillmentFilter] = useState<'All' | 'Processing' | 'Completed'>('All');
  const [paymentFilter, setPaymentFilter] = useState<'All' | 'Paid' | 'Unpaid'>('All');

  // Data states
  const [orders, setOrders] = useState<OrderItem[]>([
    { id: '#SO-9234', customerName: 'Hoang Minh Duc', date: 'Oct 12, 2023', devices: '1x iPhone 15 Pro Max, 2x AirPods Pro 2', total: 42900000, payment: 'Paid', fulfillment: 'Completed' },
    { id: '#SO-9235', customerName: 'Nguyen Thi Lan', date: 'Oct 12, 2023', devices: '1x MacBook Air M2', total: 28500000, payment: 'Partial', fulfillment: 'Processing' },
    { id: '#SO-9236', customerName: 'Tran Van Nam', date: 'Oct 11, 2023', devices: '3x iPad Pro 11-inch, 3x Apple Pencil 2', total: 67200000, payment: 'Unpaid', fulfillment: 'Processing' },
    { id: '#SO-9237', customerName: 'Le Van Cuong', date: 'Oct 11, 2023', devices: '1x Apple Watch Ultra 2', total: 21990000, payment: 'Paid', fulfillment: 'Completed' },
    { id: '#SO-9238', customerName: 'Pham Minh Anh', date: 'Oct 10, 2023', devices: '2x iPhone 15, 2x MagSafe Case', total: 48400000, payment: 'Paid', fulfillment: 'Completed' },
    { id: '#SO-9239', customerName: 'Vu Hoang Yen', date: 'Oct 10, 2023', devices: '1x AirPods Max', total: 13900000, payment: 'Cancelled', fulfillment: 'Cancelled' },
  ]);

  // Open modal if search query contains create=true
  useEffect(() => {
    if (searchParams.get('create') === 'true') {
      setIsPanelOpen(true);
    }
  }, [searchParams]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closePanel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const closePanel = () => {
    setIsPanelOpen(false);
    // Clear query parameter
    router.replace('/sales');
  };

  // Estimate total cost based on checkboxes
  const calculateTotal = () => {
    const itemTotal = AVAILABLE_DEVICES.filter((d) => selectedDevices.includes(d.id)).reduce(
      (sum, d) => sum + d.price,
      0
    );
    return itemTotal * quantity;
  };

  const handleDeviceToggle = (id: string) => {
    setSelectedDevices((prev) =>
      prev.includes(id) ? prev.filter((dId) => dId !== id) : [...prev, id]
    );
  };

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || selectedDevices.length === 0) return;

    const deviceText = AVAILABLE_DEVICES.filter((d) => selectedDevices.includes(d.id))
      .map((d) => `${quantity}x ${d.name}`)
      .join(', ');

    const newOrder: OrderItem = {
      id: `#SO-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      devices: deviceText,
      total: calculateTotal(),
      payment: orderStatus === 'Completed' ? 'Paid' : orderStatus === 'Pending Payment' ? 'Unpaid' : 'Partial',
      fulfillment: orderStatus === 'Completed' ? 'Completed' : 'Processing',
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Reset Form
    setCustomerName('');
    setSelectedDevices([]);
    setQuantity(1);
    closePanel();
  };

  const formatVND = (num: number) => {
    return num.toLocaleString('vi-VN') + ' ₫';
  };

  // Filter list
  const filteredOrders = orders.filter((order) => {
    if (fulfillmentFilter !== 'All' && order.fulfillment !== fulfillmentFilter) return false;
    if (paymentFilter === 'Paid' && order.payment !== 'Paid') return false;
    if (paymentFilter === 'Unpaid' && order.payment !== 'Unpaid' && order.payment !== 'Partial') return false;
    return true;
  });

  return (
    <div className="p-8 space-y-6 max-w-[1600px] mx-auto w-full relative">
      {/* Header Section */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white">Sales Orders</h2>
          <p className="text-text-variant text-sm mt-1">Manage and track your device sales and fulfillment status.</p>
        </div>
        <button
          onClick={() => setIsPanelOpen(true)}
          className="glow-button flex items-center bg-primary text-on-primary font-bold px-6 py-3 rounded-lg transition-all glow-teal active:scale-95 cursor-pointer"
        >
          <span className="material-symbols-outlined mr-2">add</span>
          Create Sales Order
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-surface p-5 rounded-xl">
          <p className="text-text-variant text-xs uppercase tracking-wider mb-2">Total Sales Revenue</p>
          <div className="flex items-end justify-between">
            <h3 className="text-2xl font-bold text-white">
              384,500,000 <span className="text-xs font-normal opacity-60">VND</span>
            </h3>
            <span className="text-success text-xs font-bold flex items-center mb-1">
              <span className="material-symbols-outlined text-sm mr-1">trending_up</span> +12%
            </span>
          </div>
        </div>

        <div className="glass-surface p-5 rounded-xl">
          <p className="text-text-variant text-xs uppercase tracking-wider mb-2">Active Invoices</p>
          <div className="flex items-end justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white">
                18 <span className="text-xs font-normal opacity-60">Invoices</span>
              </h3>
              <p className="text-[10px] text-text-variant mt-1">4 processing, 2 unpaid</p>
            </div>
            <span className="material-symbols-outlined text-primary opacity-40">receipt_long</span>
          </div>
        </div>

        <div className="glass-surface p-5 rounded-xl">
          <p className="text-text-variant text-xs uppercase tracking-wider mb-2">Avg. Order Value</p>
          <div className="flex items-end justify-between">
            <h3 className="text-2xl font-bold text-white">
              13,730,000 <span className="text-xs font-normal opacity-60">VND</span>
            </h3>
            <span className="material-symbols-outlined text-secondary opacity-40">analytics</span>
          </div>
        </div>

        <div className="glass-surface p-5 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-text-variant text-xs uppercase tracking-wider mb-2">Completion Rate</p>
            <h3 className="text-2xl font-bold text-white">88%</h3>
          </div>
          <div className="relative w-12 h-12">
            <svg className="w-full h-full transform -rotate-90">
              <circle className="text-white/10" cx="24" cy="24" fill="transparent" r="20" stroke="currentColor" strokeWidth="4"></circle>
              <circle className="text-primary" cx="24" cy="24" fill="transparent" r="20" stroke="currentColor" strokeDasharray="125.6" strokeDashoffset="15" strokeWidth="4"></circle>
            </svg>
          </div>
        </div>
      </div>

      {/* Orders Table Container */}
      <section className="glass-surface rounded-2xl overflow-hidden">
        {/* Filter Bar */}
        <div className="p-6 border-b border-border-glass flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">
                filter_list
              </span>
              <select
                value={fulfillmentFilter}
                onChange={(e) => setFulfillmentFilter(e.target.value as any)}
                className="bg-surface-lowest border border-border-glass rounded-lg pl-9 pr-8 py-2 text-sm appearance-none focus:outline-none focus:ring-1 focus:ring-primary/50 text-white cursor-pointer outline-none"
              >
                <option value="All">All Fulfillment</option>
                <option value="Processing">Processing</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div className="relative">
              <select
                value={paymentFilter}
                onChange={(e) => setPaymentFilter(e.target.value as any)}
                className="bg-surface-lowest border border-border-glass rounded-lg px-4 py-2 text-sm appearance-none focus:outline-none focus:ring-1 focus:ring-primary/50 text-white cursor-pointer outline-none"
              >
                <option value="All">Payment: All</option>
                <option value="Paid">Payment: Paid</option>
                <option value="Unpaid">Payment: Unpaid</option>
              </select>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-xs text-text-variant">Showing {filteredOrders.length} of {orders.length} orders</span>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-text-variant text-xs uppercase tracking-wider border-b border-border-glass">
                <th className="px-6 py-4 font-semibold">Order ID</th>
                <th className="px-6 py-4 font-semibold">Customer Name</th>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Devices Purchased</th>
                <th className="px-6 py-4 font-semibold">Total Amount</th>
                <th className="px-6 py-4 font-semibold">Payment</th>
                <th className="px-6 py-4 font-semibold">Fulfillment</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-glass">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-white/[0.03] transition-colors group">
                  <td className="px-6 py-5 font-mono text-sm text-primary">{order.id}</td>
                  <td className="px-6 py-5 font-medium">{order.customerName}</td>
                  <td className="px-6 py-5 text-sm text-text-variant">{order.date}</td>
                  <td className="px-6 py-5 text-sm">{order.devices}</td>
                  <td className="px-6 py-5 font-bold text-white">{formatVND(order.total)}</td>
                  <td className="px-6 py-5">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase border ${
                        order.payment === 'Paid'
                          ? 'bg-success/10 border-success text-success'
                          : order.payment === 'Partial'
                          ? 'bg-warning/10 border-warning text-warning'
                          : 'bg-error/10 border-error text-error'
                      }`}
                    >
                      {order.payment}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase border ${
                        order.fulfillment === 'Completed'
                          ? 'bg-success/10 border-success text-success'
                          : order.fulfillment === 'Processing'
                          ? 'bg-secondary-container/10 border-secondary-container text-secondary-container'
                          : 'bg-error/10 border-error text-error'
                      }`}
                    >
                      {order.fulfillment}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="p-2 hover:bg-primary/10 rounded-lg text-on-surface-variant group-hover:text-primary transition-colors cursor-pointer">
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Side Panel Drawer Overlay */}
      {isPanelOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm transition-opacity" onClick={closePanel}></div>

          {/* Panel */}
          <div className="relative w-full md:w-[450px] bg-[#0A0E17]/95 border-l border-white/10 backdrop-blur-[12px] h-screen p-8 flex flex-col shadow-2xl z-50">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold text-white">Create New Sales Order</h3>
              <button className="p-2 hover:bg-white/10 rounded-full text-on-surface-variant cursor-pointer" onClick={closePanel}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <form onSubmit={handleCreateOrder} className="flex-1 overflow-y-auto space-y-6 pr-2">
              {/* Customer */}
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-text-variant mb-2">Customer Name</label>
                <input
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-surface-low border border-border-glass rounded-xl px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary/50 outline-none text-white transition-all"
                  placeholder="Enter customer name..."
                  type="text"
                />
              </div>

              {/* Devices */}
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-text-variant mb-3">Device Selection</label>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                  {AVAILABLE_DEVICES.map((device) => (
                    <label
                      key={device.id}
                      onClick={() => handleDeviceToggle(device.id)}
                      className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all ${
                        selectedDevices.includes(device.id)
                          ? 'bg-primary/10 border-primary/50 text-white'
                          : 'bg-white/5 border-white/5 text-on-surface-variant hover:border-primary/30'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedDevices.includes(device.id)}
                        onChange={() => {}} // handled by click
                        className="rounded border-border-glass bg-transparent text-primary focus:ring-primary mr-3"
                      />
                      <span className="flex-1 text-sm">{device.name}</span>
                      <span className="text-xs font-mono text-text-variant">{formatVND(device.price)}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Qty & Price override */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-text-variant mb-2">Quantity</label>
                  <input
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full bg-surface-low border border-border-glass rounded-xl px-4 py-3 text-sm outline-none text-white"
                    type="number"
                    min="1"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-text-variant mb-2">Price Override</label>
                  <input
                    disabled
                    placeholder="Auto-calculated"
                    className="w-full bg-surface-low border border-border-glass rounded-xl px-4 py-3 text-sm outline-none text-on-surface-variant cursor-not-allowed"
                    type="text"
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-text-variant mb-2">Payment Method</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('Bank Transfer')}
                    className={`py-3 rounded-xl text-sm font-bold border transition-all cursor-pointer ${
                      paymentMethod === 'Bank Transfer'
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border-glass text-white hover:bg-white/5'
                    }`}
                  >
                    Bank Transfer
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('Cash')}
                    className={`py-3 rounded-xl text-sm font-bold border transition-all cursor-pointer ${
                      paymentMethod === 'Cash'
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border-glass text-white hover:bg-white/5'
                    }`}
                  >
                    Cash
                  </button>
                </div>
              </div>

              {/* Status */}
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-text-variant mb-2">Status</label>
                <select
                  value={orderStatus}
                  onChange={(e) => setOrderStatus(e.target.value as any)}
                  className="w-full bg-surface-low border border-border-glass rounded-xl px-4 py-3 text-sm outline-none text-white appearance-none cursor-pointer"
                >
                  <option value="Processing">Processing</option>
                  <option value="Completed">Completed</option>
                  <option value="Pending Payment">Pending Payment</option>
                </select>
              </div>

              {/* Bottom total and submit */}
              <div className="pt-8 border-t border-border-glass flex flex-col gap-3">
                <div className="flex justify-between items-center px-2">
                  <span className="text-text-variant">Estimated Total</span>
                  <span className="text-xl font-bold text-primary">{formatVND(calculateTotal())}</span>
                </div>
                <button
                  type="submit"
                  className="glow-button w-full bg-primary text-on-primary font-bold py-4 rounded-xl transition-all glow-teal active:scale-95 cursor-pointer"
                >
                  Confirm &amp; Print Invoice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function SalesPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-white text-sm">Loading...</div>}>
      <SalesContent />
    </Suspense>
  );
}
