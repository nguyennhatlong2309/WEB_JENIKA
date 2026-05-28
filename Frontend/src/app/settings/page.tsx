'use client';

import { useState } from 'react';

interface Employee {
  email: string;
  name: string;
  role: string;
  lastActive: string;
  status: 'Active' | 'Inactive';
}

const INITIAL_EMPLOYEES: Employee[] = [
  { name: 'Alex Murphy', email: 'alex@jenika.store', role: 'Admin', lastActive: 'Now', status: 'Active' },
  { name: 'Sarah Jenkins', email: 'sarah@jenika.store', role: 'Store Manager', lastActive: '2h ago', status: 'Active' },
  { name: 'Tom Lee', email: 'tom@jenika.store', role: 'Sales Staff', lastActive: 'Yesterday', status: 'Active' },
];

export default function SettingsPage() {
  // Store form states
  const [storeName, setStoreName] = useState('Jenika Electronics');
  const [supportEmail, setSupportEmail] = useState('support@jenika.store');
  const [hotline, setHotline] = useState('+84 123 456 789');
  const [currency, setCurrency] = useState('VND (₫)');
  const [address, setAddress] = useState('123 Digital Avenue, High-Tech District, Ho Chi Minh City, Vietnam');

  // Design system settings states
  const [selectedAccent, setSelectedAccent] = useState('#03DFC3');
  const [selectedTheme, setSelectedTheme] = useState('Dark Glass');

  // Employee data list state
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);

  const handleAddEmployee = () => {
    const randomNames = ['John Doe', 'Jane Smith', 'David Kim', 'Emily Watson'];
    const selectedName = randomNames[Math.floor(Math.random() * randomNames.length)];
    const newEmp: Employee = {
      name: selectedName,
      email: `${selectedName.toLowerCase().replace(' ', '')}@jenika.store`,
      role: 'Sales Staff',
      lastActive: 'Just now',
      status: 'Active',
    };
    setEmployees((prev) => [...prev, newEmp]);
  };

  const handleDeleteEmployee = (email: string) => {
    setEmployees((prev) => prev.filter((e) => e.email !== email));
  };

  const handleSave = () => {
    alert('Configurations successfully saved!');
  };

  const handleBackupAction = (action: string) => {
    alert(`Database action: "${action}" initiated successfully.`);
  };

  return (
    <div className="p-8 space-y-6 max-w-[1600px] mx-auto w-full relative">
      {/* Top Header Buttons */}
      <div className="flex justify-between items-end mb-4">
        <div>
          <h2 className="text-3xl font-bold text-white">System Configurations</h2>
          <p className="text-on-surface-variant text-sm">Manage your store identity, team access, and technical environment.</p>
        </div>
        <div className="flex gap-4">
          <button 
            type="button"
            onClick={() => {
              setStoreName('Jenika Electronics');
              setSupportEmail('support@jenika.store');
              setHotline('+84 123 456 789');
              setCurrency('VND (₫)');
              setAddress('123 Digital Avenue, High-Tech District, Ho Chi Minh City, Vietnam');
            }}
            className="px-6 py-2.5 rounded-lg border border-border-glass text-on-surface hover:bg-surface-highest/50 transition-colors font-semibold text-xs cursor-pointer outline-none"
          >
            Discard Changes
          </button>
          <button 
            type="button"
            onClick={handleSave}
            className="px-8 py-2.5 rounded-lg bg-primary text-on-primary font-bold glow-teal transition-transform active:scale-95 text-xs cursor-pointer outline-none"
          >
            Save Configuration
          </button>
        </div>
      </div>

      {/* Grid panels layout */}
      <div className="grid grid-cols-12 gap-6">
        {/* Card 1: Store Information */}
        <section className="col-span-12 lg:col-span-7 glass-card rounded-2xl p-6 flex flex-col gap-6">
          <div className="flex items-center gap-3 border-b border-border-glass pb-4">
            <span className="material-symbols-outlined text-primary">store</span>
            <h3 className="text-lg font-bold text-on-surface">Store Information</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-on-surface-variant ml-1">Store Name</label>
              <input
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary/50 outline-none text-white transition-all"
                type="text"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-on-surface-variant ml-1">Support Email</label>
              <input
                value={supportEmail}
                onChange={(e) => setSupportEmail(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary/50 outline-none text-white transition-all"
                type="email"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-on-surface-variant ml-1">Hotline</label>
              <input
                value={hotline}
                onChange={(e) => setHotline(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary/50 outline-none text-white transition-all"
                type="text"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-on-surface-variant ml-1">Default Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary/50 outline-none text-white transition-all appearance-none cursor-pointer"
              >
                <option value="VND (₫)">VND (₫)</option>
                <option value="USD ($)">USD ($)</option>
                <option value="EUR (€)">EUR (€)</option>
              </select>
            </div>
            <div className="col-span-1 md:col-span-2 space-y-2">
              <label className="text-xs font-semibold text-on-surface-variant ml-1">Physical Address</label>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary/50 outline-none text-white transition-all resize-none"
                rows={3}
              ></textarea>
            </div>
          </div>
          <div className="mt-2">
            <button 
              type="button"
              onClick={() => handleBackupAction('Store Details Updated')}
              className="px-6 py-3 rounded-xl bg-primary text-on-primary font-bold glow-teal w-fit flex items-center gap-2 transition-transform active:scale-95 cursor-pointer text-xs"
            >
              <span className="material-symbols-outlined text-sm">save</span>
              Update Details
            </button>
          </div>
        </section>

        {/* Card 2: Interface & Accents */}
        <section className="col-span-12 lg:col-span-5 glass-card rounded-2xl p-6 flex flex-col gap-6">
          <div className="flex items-center gap-3 border-b border-border-glass pb-4">
            <span className="material-symbols-outlined text-primary">palette</span>
            <h3 className="text-lg font-bold text-on-surface">Interface &amp; Accents</h3>
          </div>
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-on-surface-variant">Brand Accent Color</p>
              <div className="flex flex-wrap gap-3">
                {['#03DFC3', '#47d6ff', '#ffba4e', '#EF4444'].map((color) => {
                  const isSel = selectedAccent === color;
                  return (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedAccent(color)}
                      className="w-10 h-10 rounded-full cursor-pointer hover:scale-105 transition-all outline-none"
                      style={{
                        backgroundColor: color,
                        boxShadow: isSel ? `0 0 0 2px #0A0E17, 0 0 0 4px ${color}` : 'none',
                      }}
                    ></button>
                  );
                })}
              </div>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-semibold text-on-surface-variant">System Theme</p>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedTheme('Dark Glass')}
                  className={`flex items-center justify-center gap-3 p-4 rounded-xl border transition-all cursor-pointer ${
                    selectedTheme === 'Dark Glass'
                      ? 'bg-surface-highest/40 border-primary text-primary font-bold shadow-[0_0_10px_rgba(73,252,223,0.2)]'
                      : 'bg-black/20 border-white/5 text-on-surface-variant hover:bg-surface-highest/20'
                  }`}
                >
                  <span className="material-symbols-outlined">dark_mode</span>
                  <span className="text-xs font-semibold">Dark Glass</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedTheme('Light Frosted')}
                  className={`flex items-center justify-center gap-3 p-4 rounded-xl border transition-all cursor-pointer ${
                    selectedTheme === 'Light Frosted'
                      ? 'bg-surface-highest/40 border-primary text-primary font-bold shadow-[0_0_10px_rgba(73,252,223,0.2)]'
                      : 'bg-black/20 border-white/5 text-on-surface-variant hover:bg-surface-highest/20'
                  }`}
                >
                  <span className="material-symbols-outlined">light_mode</span>
                  <span className="text-xs font-semibold">Light Frosted</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Card 3: Employee Accounts */}
        <section className="col-span-12 glass-card rounded-2xl p-6">
          <div className="flex justify-between items-center border-b border-border-glass pb-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">badge</span>
              <h3 className="text-lg font-bold text-on-surface">Employee Accounts &amp; Access</h3>
            </div>
            <button
              type="button"
              onClick={handleAddEmployee}
              className="px-4 py-2 rounded-lg bg-surface-highest/40 hover:bg-surface-highest border border-border-glass text-primary transition-all flex items-center gap-2 text-xs font-semibold cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">person_add</span>
              Add Staff Member
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border-glass text-on-surface-variant text-xs uppercase tracking-wider">
                  <th className="px-4 py-3">Employee</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Last Active</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {employees.map((emp) => (
                  <tr key={emp.email} className="hover:bg-white/5 transition-colors group">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs uppercase">
                          {emp.name.split(' ').map((n) => n[0]).join('')}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-on-surface">{emp.name}</p>
                          <p className="text-[11px] text-on-surface-variant">{emp.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-secondary">{emp.role}</td>
                    <td className="px-4 py-4 text-on-surface-variant text-sm">{emp.lastActive}</td>
                    <td className="px-4 py-4">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-tight bg-success/10 border border-success text-success">
                        {emp.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <button
                        onClick={() => handleDeleteEmployee(emp.email)}
                        className="text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-lg">delete</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Card 4: Database & Backup Management */}
        <section className="col-span-12 glass-card rounded-2xl p-6 border-t-2 border-t-error/30">
          <div className="flex items-center gap-3 border-b border-border-glass pb-4 mb-6">
            <span className="material-symbols-outlined text-error">database</span>
            <h3 className="text-lg font-bold text-on-surface">Database &amp; Backup Management</h3>
          </div>
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1 space-y-4">
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Maintain the integrity of your store&apos;s data. We recommend backing up your database daily to prevent data loss. 
                Backups are stored as compressed SQL files containing all transaction, inventory, and customer records.
              </p>
              <div className="p-4 bg-error/5 border border-error/20 rounded-xl flex gap-3">
                <span className="material-symbols-outlined text-error">warning</span>
                <p className="text-xs text-error/95 uppercase tracking-wide">
                  <strong>Danger Zone:</strong> Clearing tables is permanent and cannot be undone. Always export a ZIP backup before performing structural changes.
                </p>
              </div>
            </div>
            <div className="w-full md:w-fit flex flex-col gap-3">
              <button
                type="button"
                onClick={() => handleBackupAction('Export ZIP Backup')}
                className="flex items-center justify-between gap-6 px-6 py-3 rounded-xl bg-surface-highest/20 hover:bg-surface-highest/40 border border-border-glass transition-all w-full md:w-64 group cursor-pointer text-xs font-semibold"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary group-hover:scale-110 transition-transform">folder_zip</span>
                  <span>Export ZIP</span>
                </div>
                <span className="material-symbols-outlined text-xs">download</span>
              </button>
              <button
                type="button"
                onClick={() => handleBackupAction('Import SQL Backup')}
                className="flex items-center justify-between gap-6 px-6 py-3 rounded-xl bg-surface-highest/20 hover:bg-surface-highest/40 border border-border-glass transition-all w-full md:w-64 group cursor-pointer text-xs font-semibold"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary group-hover:scale-110 transition-transform">upload_file</span>
                  <span>Import SQL</span>
                </div>
                <span className="material-symbols-outlined text-xs">upload</span>
              </button>
              <button
                type="button"
                onClick={() => handleBackupAction('Clear All Tables')}
                className="flex items-center justify-center gap-3 px-6 py-3 rounded-xl bg-error/10 hover:bg-error text-error hover:text-on-error border border-error/30 transition-all w-full md:w-64 font-bold active:scale-95 cursor-pointer text-xs"
              >
                <span className="material-symbols-outlined">delete_forever</span>
                Clear All Tables
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
