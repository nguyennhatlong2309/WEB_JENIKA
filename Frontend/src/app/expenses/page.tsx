'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

interface ExpenseItem {
  id: string;
  name: string;
  category: 'Rent' | 'Marketing' | 'Utilities' | 'Payroll' | 'Software';
  date: string;
  amount: number;
  method: string;
  methodIcon: string;
  status: 'Paid' | 'Processing';
}

const INITIAL_EXPENSES: ExpenseItem[] = [
  { id: '#EXP-8402', name: 'Facebook Ads', category: 'Marketing', date: '24 May 2024', amount: 4200000, method: 'Visa ·· 4421', methodIcon: 'credit_card', status: 'Paid' },
  { id: '#EXP-8401', name: 'Office Rent', category: 'Rent', date: '01 May 2024', amount: 15000000, method: 'Bank Transfer', methodIcon: 'account_balance', status: 'Paid' },
  { id: '#EXP-8399', name: 'Electricity Bill', category: 'Utilities', date: '28 May 2024', amount: 3200000, method: 'E-Wallet', methodIcon: 'payments', status: 'Processing' },
  { id: '#EXP-8395', name: 'High-speed Internet', category: 'Utilities', date: '20 May 2024', amount: 1200000, method: 'Visa ·· 4421', methodIcon: 'credit_card', status: 'Paid' },
  { id: '#EXP-8390', name: 'ERP Software Subscription', category: 'Software', date: '15 May 2024', amount: 2400000, method: 'Visa ·· 4421', methodIcon: 'credit_card', status: 'Paid' },
  { id: '#EXP-8388', name: 'Staff Salary', category: 'Payroll', date: '30 May 2024', amount: 8200000, method: 'Bank Transfer', methodIcon: 'account_balance', status: 'Processing' },
];

function ExpensesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Form states
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'Rent' | 'Marketing' | 'Utilities' | 'Payroll' | 'Software'>('Rent');
  const [date, setDate] = useState('');
  const [amount, setAmount] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<string>('Cash');
  const [notes, setNotes] = useState('');

  // Data states
  const [expenses, setExpenses] = useState<ExpenseItem[]>(INITIAL_EXPENSES);

  // Open modal if query is log=true
  useEffect(() => {
    if (searchParams.get('log') === 'true') {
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
    router.replace('/expenses');
  };

  const handleCreateExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || amount <= 0) return;

    let icon = 'payments';
    if (paymentMethod.includes('Visa') || paymentMethod.includes('Card')) icon = 'credit_card';
    if (paymentMethod.includes('Transfer')) icon = 'account_balance';

    const formattedDate = date
      ? new Date(date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
      : new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

    const newExpense: ExpenseItem = {
      id: `#EXP-${Math.floor(8403 + Math.random() * 1000)}`,
      name: title,
      category,
      date: formattedDate,
      amount,
      method: paymentMethod,
      methodIcon: icon,
      status: 'Paid',
    };

    setExpenses((prev) => [newExpense, ...prev]);

    // Reset
    setTitle('');
    setCategory('Rent');
    setDate('');
    setAmount(0);
    setPaymentMethod('Cash');
    setNotes('');
    closeModal();
  };

  // Calculations
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const rentExpenses = expenses.filter((e) => e.category === 'Rent').reduce((sum, e) => sum + e.amount, 0);
  const marketingExpenses = expenses.filter((e) => e.category === 'Marketing').reduce((sum, e) => sum + e.amount, 0);
  const utilitiesExpenses = expenses.filter((e) => e.category === 'Utilities').reduce((sum, e) => sum + e.amount, 0);
  const softwareExpenses = expenses.filter((e) => e.category === 'Software').reduce((sum, e) => sum + e.amount, 0);
  const payrollExpenses = expenses.filter((e) => e.category === 'Payroll').reduce((sum, e) => sum + e.amount, 0);

  const formatVND = (num: number) => {
    return num.toLocaleString('vi-VN') + ' VND';
  };

  // Filter
  const filteredExpenses = expenses.filter((expense) => {
    const matchesTab = activeTab === 'All' || expense.category === activeTab;
    const matchesSearch =
      expense.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      expense.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      expense.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="p-8 space-y-6 max-w-[1600px] mx-auto w-full relative">
      {/* Top Header Controls */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-6">
          <div className="relative w-80">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-xl">
              search
            </span>
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface-glass border border-border-glass rounded-full py-2 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-white outline-none"
              placeholder="Search expenses..."
              type="text"
            />
          </div>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-primary text-on-primary font-bold px-6 py-2.5 rounded-full flex items-center gap-2 glow-teal active:scale-95 transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]">add</span>
          Log Expense
        </button>
      </div>

      {/* Stats Row */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-6 border-l-4 border-primary">
          <p className="text-on-surface-variant text-sm font-medium mb-1">Total Monthly Expenses</p>
          <h3 className="text-2xl font-bold text-white">
            {formatVND(totalExpenses)}
          </h3>
          <div className="mt-3 flex items-center gap-1 text-success text-xs">
            <span className="material-symbols-outlined text-sm">trending_up</span>
            <span>12.5% from last month</span>
          </div>
        </div>

        <div className="glass-card p-6">
          <p className="text-on-surface-variant text-sm font-medium mb-1">Fixed Rent</p>
          <h3 className="text-2xl font-bold text-white">
            {formatVND(rentExpenses)}
          </h3>
          <div className="mt-3 w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
            <div className="bg-primary h-full rounded-full" style={{ width: '100%' }}></div>
          </div>
        </div>

        <div className="glass-card p-6">
          <p className="text-on-surface-variant text-sm font-medium mb-1">Marketing &amp; Ads</p>
          <h3 className="text-2xl font-bold text-white">
            {formatVND(marketingExpenses)}
          </h3>
          <div className="mt-3 w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
            <div className="bg-secondary h-full rounded-full" style={{ width: '65%' }}></div>
          </div>
        </div>

        <div className="glass-card p-6">
          <p className="text-on-surface-variant text-sm font-medium mb-1">Utilities &amp; Other</p>
          <h3 className="text-2xl font-bold text-white">
            {formatVND(utilitiesExpenses + softwareExpenses + payrollExpenses)}
          </h3>
          <div className="mt-3 w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
            <div className="bg-tertiary h-full rounded-full" style={{ width: '42%' }}></div>
          </div>
        </div>
      </section>

      {/* Expense Log Table Container */}
      <section className="glass-card overflow-hidden">
        {/* Filter Bar */}
        <div className="px-6 py-5 border-b border-border-glass flex flex-wrap items-center justify-between gap-4 bg-white/5">
          <div className="flex items-center gap-4">
            <span className="text-white font-semibold">Expense Log</span>
            <div className="h-6 w-[1px] bg-border-glass"></div>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {['All', 'Rent', 'Marketing', 'Utilities', 'Payroll', 'Software'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    activeTab === tab
                      ? 'bg-primary text-on-primary font-bold'
                      : 'bg-white/5 border border-border-glass text-on-surface-variant hover:border-primary'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 glass-card hover:border-primary transition-all text-on-surface-variant cursor-pointer">
              <span className="material-symbols-outlined">filter_list</span>
            </button>
            <button className="p-2 glass-card hover:border-primary transition-all text-on-surface-variant cursor-pointer">
              <span className="material-symbols-outlined">download</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/[0.02] text-on-surface-variant text-xs uppercase tracking-wider font-semibold border-b border-border-glass">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4 text-right">Amount</th>
                <th className="px-6 py-4">Method</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-glass/50">
              {filteredExpenses.map((expense) => (
                <tr key={expense.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4 text-xs text-on-surface-variant font-mono">{expense.id}</td>
                  <td className="px-6 py-4 text-white font-medium">{expense.name}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`border px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        expense.category === 'Marketing'
                          ? 'bg-secondary/10 border-secondary/30 text-secondary'
                          : expense.category === 'Rent'
                          ? 'bg-primary/10 border-primary/30 text-primary'
                          : expense.category === 'Utilities'
                          ? 'bg-tertiary/10 border-tertiary/30 text-tertiary'
                          : expense.category === 'Payroll'
                          ? 'bg-inverse-primary/10 border-inverse-primary/30 text-inverse-primary'
                          : 'bg-outline/10 border-outline/30 text-outline'
                      }`}
                    >
                      {expense.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-on-surface-variant">{expense.date}</td>
                  <td className="px-6 py-4 text-right font-bold text-white">
                    {formatVND(expense.amount)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                      <span className="material-symbols-outlined text-base">{expense.methodIcon}</span>
                      {expense.method}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                        expense.status === 'Paid'
                          ? 'bg-success/10 text-success border-success/40 glow-success'
                          : 'bg-warning/10 text-warning border-warning/40 glow-warning'
                      }`}
                    >
                      <span
                        className={`w-1 h-1 rounded-full ${expense.status === 'Paid' ? 'bg-success' : 'bg-warning'}`}
                      ></span>
                      {expense.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="text-on-surface-variant hover:text-primary cursor-pointer">
                      <span className="material-symbols-outlined text-xl">more_vert</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Log New Expense Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md">
          {/* Backdrop */}
          <div className="absolute inset-0" onClick={closeModal}></div>

          {/* Modal Card */}
          <div className="relative w-full max-w-xl glass-card overflow-hidden shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-200">
            <div className="px-8 py-6 border-b border-border-glass flex justify-between items-center bg-white/5">
              <h2 className="text-lg font-bold text-white flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">add_circle</span>
                Log New Expense
              </h2>
              <button
                className="text-on-surface-variant hover:text-error transition-all cursor-pointer"
                onClick={closeModal}
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleCreateExpense}>
              <div className="p-8 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="col-span-2 space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant">Expense Title</label>
                    <input
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full bg-surface-low border border-border-glass rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-all outline-none"
                      placeholder="e.g., Monthly Fiber Internet"
                      type="text"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant">Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as any)}
                      className="w-full bg-surface-low border border-border-glass rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-all appearance-none cursor-pointer outline-none"
                    >
                      <option value="Rent">Rent</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Utilities">Utilities</option>
                      <option value="Payroll">Payroll</option>
                      <option value="Software">Software</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant">Date</label>
                    <input
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-surface-low border border-border-glass rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-all outline-none cursor-pointer"
                      type="date"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant">Amount (VND)</label>
                    <input
                      required
                      value={amount}
                      onChange={(e) => setAmount(parseInt(e.target.value) || 0)}
                      className="w-full bg-surface-low border border-border-glass rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-all outline-none"
                      placeholder="0"
                      type="number"
                      min="0"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant">Payment Method</label>
                    <select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-full bg-surface-low border border-border-glass rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-all appearance-none cursor-pointer outline-none"
                    >
                      <option value="Cash">Cash</option>
                      <option value="Bank Transfer">Bank Transfer</option>
                      <option value="Visa Card">Visa Card</option>
                      <option value="E-Wallet">E-Wallet</option>
                    </select>
                  </div>
                  <div className="col-span-2 space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant">Notes</label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-surface-low border border-border-glass rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-all resize-none outline-none"
                      placeholder="Optional expense details..."
                      rows={3}
                    ></textarea>
                  </div>
                </div>
                <div className="flex items-center justify-end gap-4 pt-4 border-t border-border-glass">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-6 py-2.5 rounded-full text-on-surface-variant font-bold hover:bg-white/5 transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-primary text-on-primary font-bold px-10 py-2.5 rounded-full glow-teal active:scale-95 transition-transform cursor-pointer"
                  >
                    Save Expense
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ExpensesPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-white text-sm">Loading...</div>}>
      <ExpensesContent />
    </Suspense>
  );
}
