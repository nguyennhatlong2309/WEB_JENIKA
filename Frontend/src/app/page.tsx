import Link from "next/link";

export default function Home() {
  return (
    <div className="p-8 space-y-6 max-w-[1600px] mx-auto w-full">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {/* Card 1: Revenue */}
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">payments</span>
            </div>
            <div className="flex items-center gap-1 text-primary text-xs font-bold">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              +12.5%
            </div>
          </div>
          <div className="mt-4">
            <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider">Today's Revenue</p>
            <h3 className="text-2xl font-bold text-white mt-1">
              45,200,000 <span className="text-xs font-normal text-on-surface-variant">VND</span>
            </h3>
          </div>
        </div>

        {/* Card 2: Sales Orders */}
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined">shopping_cart</span>
            </div>
            <span className="bg-tertiary-container/20 text-tertiary-container px-3 py-1 rounded-full text-[10px] font-bold uppercase">
              4 Pending
            </span>
          </div>
          <div className="mt-4">
            <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider">Sales Orders</p>
            <h3 className="text-2xl font-bold text-white mt-1">
              28 <span className="text-xs font-normal text-on-surface-variant">Orders</span>
            </h3>
          </div>
        </div>

        {/* Card 3: Device Stock */}
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">inventory_2</span>
            </div>
            <div className="flex items-center gap-1 text-error text-[10px] font-bold animate-pulse">
              <span className="material-symbols-outlined text-sm">warning</span>
              8 LOW STOCK
            </div>
          </div>
          <div className="mt-4">
            <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider">Device Stock</p>
            <h3 className="text-2xl font-bold text-white mt-1">
              1,420 <span className="text-xs font-normal text-on-surface-variant">Items</span>
            </h3>
          </div>
        </div>

        {/* Card 4: Monthly Expenses */}
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="w-12 h-12 bg-tertiary/10 rounded-xl flex items-center justify-center text-tertiary">
              <span className="material-symbols-outlined">account_balance_wallet</span>
            </div>
            <div className="flex items-center -space-x-2">
              <div className="w-6 h-6 rounded-full bg-blue-500 border-2 border-surface flex items-center justify-center text-[8px] text-white">R</div>
              <div className="w-6 h-6 rounded-full bg-teal-500 border-2 border-surface flex items-center justify-center text-[8px] text-white">A</div>
              <div className="w-6 h-6 rounded-full bg-orange-500 border-2 border-surface flex items-center justify-center text-[8px] text-white">U</div>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider">Monthly Expenses</p>
            <h3 className="text-2xl font-bold text-white mt-1">
              12,800,000 <span className="text-xs font-normal text-on-surface-variant">VND</span>
            </h3>
          </div>
        </div>
      </div>

      {/* Analytics Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Sales Analytics Chart */}
        <div className="xl:col-span-2 glass-card p-8 rounded-2xl">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h4 className="text-lg font-bold text-white">Sales Analytics</h4>
              <p className="text-on-surface-variant text-sm">Weekly revenue performance overview</p>
            </div>
            <select className="bg-black/20 border border-white/10 rounded-lg text-xs font-bold px-4 py-2 focus:ring-primary/50 text-on-surface outline-none">
              <option className="bg-[#0A0E17]">Last 7 Days</option>
              <option className="bg-[#0A0E17]">Last 30 Days</option>
            </select>
          </div>
          <div className="relative h-[300px] w-full">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 1000 300">
              <defs>
                <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop className="chart-gradient-primary" offset="0%"></stop>
                  <stop className="chart-gradient-transparent" offset="100%"></stop>
                </linearGradient>
              </defs>
              {/* Grid Lines */}
              <line stroke="rgba(255,255,255,0.05)" strokeWidth="1" x1="0" x2="1000" y1="50" y2="50"></line>
              <line stroke="rgba(255,255,255,0.05)" strokeWidth="1" x1="0" x2="1000" y1="125" y2="125"></line>
              <line stroke="rgba(255,255,255,0.05)" strokeWidth="1" x1="0" x2="1000" y1="200" y2="200"></line>
              <line stroke="rgba(255,255,255,0.1)" strokeWidth="1" x1="0" x2="1000" y1="275" y2="275"></line>
              {/* Area Path */}
              <path d="M0,275 L0,200 L150,150 L300,180 L450,100 L600,140 L750,60 L900,110 L1000,90 L1000,275 Z" fill="url(#chartGradient)"></path>
              {/* Line Path */}
              <path className="drop-shadow-[0_0_10px_rgba(73,252,223,0.5)]" d="M0,200 L150,150 L300,180 L450,100 L600,140 L750,60 L900,110 L1000,90" fill="none" stroke="#49fcdf" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4"></path>
              {/* Data Points */}
              <circle cx="150" cy="150" fill="#49fcdf" r="6"></circle>
              <circle cx="450" cy="100" fill="#49fcdf" r="6"></circle>
              <circle className="animate-pulse" cx="750" cy="60" fill="#49fcdf" r="8"></circle>
            </svg>
            <div className="flex justify-between mt-4 text-[10px] text-on-surface-variant font-bold px-2">
              <span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span>
            </div>
          </div>
        </div>

        {/* Recent Sales Orders Table */}
        <div className="glass-card p-8 rounded-2xl flex flex-col justify-between">
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Recent Sales Orders</h4>
            <div className="space-y-4">
              {/* Order Row 1 */}
              <div className="group flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-all border-b border-white/5 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-sm">person</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Minh Hoang</p>
                    <p className="text-[11px] text-on-surface-variant">iPhone 15 Pro Max</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-white">34.5M</p>
                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">COMPLETED</span>
                </div>
              </div>
              {/* Order Row 2 */}
              <div className="group flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-all border-b border-white/5 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-secondary text-sm">person</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Linh Tran</p>
                    <p className="text-[11px] text-on-surface-variant">Apple Watch S9</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-white">10.2M</p>
                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-tertiary-container/10 text-tertiary-container border border-tertiary-container/20">PROCESSING</span>
                </div>
              </div>
              {/* Order Row 3 */}
              <div className="group flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-all border-b border-white/5 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-error/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-error text-sm">person</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Kiet Nguyen</p>
                    <p className="text-[11px] text-on-surface-variant">Sony WH-1000XM5</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-white">8.5M</p>
                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-error/10 text-error border border-error/20">CANCELLED</span>
                </div>
              </div>
              {/* Order Row 4 */}
              <div className="group flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-all border-b border-white/5 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-sm">person</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Thao Le</p>
                    <p className="text-[11px] text-on-surface-variant">iPad Pro M2</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-white">28.9M</p>
                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">COMPLETED</span>
                </div>
              </div>
            </div>
          </div>
          <Link href="/sales" className="w-full mt-6 py-2 text-center text-primary text-xs font-semibold hover:bg-primary/5 transition-all rounded-lg border border-primary/10">
            View All Orders
          </Link>
        </div>
      </div>

      {/* Insights & Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
        {/* Low Stock Alerts */}
        <div className="glass-card p-8 rounded-2xl">
          <div className="flex justify-between items-center mb-6">
            <h4 className="text-lg font-bold text-white">Low Stock Alerts</h4>
            <span className="material-symbols-outlined text-error">notification_important</span>
          </div>
          <div className="space-y-6">
            {/* Alert Item 1 */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-white font-medium">Apple iPad Pro M2 (12.9&quot;)</span>
                <span className="text-error font-bold">2 left</span>
              </div>
              <div className="h-2 w-full bg-black/20 rounded-full overflow-hidden">
                <div className="h-full bg-error w-[15%] rounded-full shadow-[0_0_10px_rgba(255,180,171,0.5)]"></div>
              </div>
              <div className="flex justify-end">
                <Link href="/purchases" className="mt-2 flex items-center gap-1 text-[10px] font-bold text-primary hover:neon-text-glow transition-all">
                  <span className="material-symbols-outlined text-sm">refresh</span> REORDER NOW
                </Link>
              </div>
            </div>
            {/* Alert Item 2 */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-white font-medium">Asus ROG Ally (Z1 Extreme)</span>
                <span className="text-error font-bold">1 left</span>
              </div>
              <div className="h-2 w-full bg-black/20 rounded-full overflow-hidden">
                <div className="h-full bg-error w-[8%] rounded-full shadow-[0_0_10px_rgba(255,180,171,0.5)]"></div>
              </div>
              <div className="flex justify-end">
                <Link href="/purchases" className="mt-2 flex items-center gap-1 text-[10px] font-bold text-primary hover:neon-text-glow transition-all">
                  <span className="material-symbols-outlined text-sm">refresh</span> REORDER NOW
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass-card p-8 rounded-2xl">
          <h4 className="text-lg font-bold text-white mb-6">Quick Actions</h4>
          <div className="grid grid-cols-2 gap-4">
            <Link href="/sales?create=true" className="flex flex-col items-center justify-center p-6 bg-primary/10 border border-primary/20 rounded-2xl hover:bg-primary/20 hover:neon-glow transition-all group">
              <span className="material-symbols-outlined text-primary mb-2 text-3xl group-hover:scale-110 transition-transform">add_shopping_cart</span>
              <span className="text-xs font-semibold text-white text-center">Create Sales Order</span>
            </Link>
            <Link href="/inventory?add=true" className="flex flex-col items-center justify-center p-6 bg-secondary/10 border border-secondary/20 rounded-2xl hover:bg-secondary/20 transition-all group">
              <span className="material-symbols-outlined text-secondary mb-2 text-3xl group-hover:scale-110 transition-transform">add_to_photos</span>
              <span className="text-xs font-semibold text-white text-center">Add New Device</span>
            </Link>
            <Link href="/expenses?log=true" className="flex flex-col items-center justify-center p-6 bg-tertiary/10 border border-tertiary/20 rounded-2xl hover:bg-tertiary/20 transition-all group">
              <span className="material-symbols-outlined text-tertiary mb-2 text-3xl group-hover:scale-110 transition-transform">receipt_long</span>
              <span className="text-xs font-semibold text-white text-center">Log Expense</span>
            </Link>
            <Link href="/settings" className="flex flex-col items-center justify-center p-6 bg-surface-highest border border-white/5 rounded-2xl hover:bg-white/10 transition-all group">
              <span className="material-symbols-outlined text-on-surface-variant mb-2 text-3xl group-hover:scale-110 transition-transform">settings_suggest</span>
              <span className="text-xs font-semibold text-white text-center">View Settings</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

