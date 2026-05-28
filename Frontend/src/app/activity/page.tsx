'use client';

import { useState } from 'react';

interface ActivityLog {
  timestamp: string;
  id: string;
  userInitials: string;
  userName: string;
  userColor: string;
  action: string;
  module: 'Auth' | 'Sales' | 'Inventory' | 'Settings' | 'Partners';
  ipAddress: string;
  status: 'Success' | 'Failed';
  isAlert?: boolean;
}

const INITIAL_LOGS: ActivityLog[] = [
  { timestamp: 'Oct 12, 09:45:22', id: '#LG-10294', userInitials: 'AT', userName: 'Alex Tran', userColor: 'bg-primary/20 text-primary', action: 'User Login', module: 'Auth', ipAddress: '192.168.1.45', status: 'Success' },
  { timestamp: 'Oct 12, 09:30:15', id: '#LG-10293', userInitials: 'MH', userName: 'Minh Hoang', userColor: 'bg-secondary/20 text-secondary', action: 'Stock Update: iPhone 15 Pro', module: 'Inventory', ipAddress: '192.168.1.12', status: 'Success' },
  { timestamp: 'Oct 12, 09:15:00', id: '#LG-10292', userInitials: 'SY', userName: 'System', userColor: 'bg-surface-bright text-on-surface', action: 'DB Backup Automated', module: 'Settings', ipAddress: '127.0.0.1', status: 'Success' },
  { timestamp: 'Oct 12, 08:50:11', id: '#LG-10291', userInitials: 'LT', userName: 'Linh Tran', userColor: 'bg-primary/20 text-primary', action: 'Create Invoice #SO-9234', module: 'Sales', ipAddress: '192.168.1.18', status: 'Success' },
  { timestamp: 'Oct 12, 08:22:45', id: '#LG-10290', userInitials: 'UN', userName: 'Unknown', userColor: 'bg-error/20 text-error', action: 'Failed Login Attempt', module: 'Auth', ipAddress: '45.22.11.9', status: 'Failed', isAlert: true },
  { timestamp: 'Oct 12, 07:12:30', id: '#LG-10289', userInitials: 'TL', userName: 'Thao Le', userColor: 'bg-tertiary/20 text-tertiary', action: 'Edit Partner Info', module: 'Partners', ipAddress: '192.168.1.22', status: 'Success' },
];

export default function ActivityPage() {
  const [severityFilter, setSeverityFilter] = useState<'All' | 'Info' | 'Warning' | 'Error'>('All');
  const [moduleFilter, setModuleFilter] = useState<string>('All Modules');
  const [searchQuery, setSearchQuery] = useState('');

  const [logs] = useState<ActivityLog[]>(INITIAL_LOGS);

  // Filters
  const filteredLogs = logs.filter((log) => {
    // Severity mapping
    if (severityFilter === 'Error' && log.status !== 'Failed') return false;
    if (severityFilter === 'Warning' && log.isAlert) return false; // mockup warnings logic
    if (severityFilter === 'Info' && (log.status === 'Failed' || log.isAlert)) return false;

    // Module
    if (moduleFilter !== 'All Modules' && log.module !== moduleFilter) return false;

    // Search
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      log.id.toLowerCase().includes(query) ||
      log.userName.toLowerCase().includes(query) ||
      log.action.toLowerCase().includes(query) ||
      log.ipAddress.includes(query);
    
    return matchesSearch;
  });

  return (
    <div className="p-8 space-y-6 max-w-[1600px] mx-auto w-full relative">
      {/* Top Header Section */}
      <div className="flex justify-between items-center h-16">
        <div className="flex items-center gap-6 flex-1">
          <div className="relative w-full max-w-md group">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors">
              search
            </span>
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface-lowest border border-border-glass rounded-lg py-2 pl-10 pr-4 text-on-surface text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all outline-none"
              placeholder="Search logs by ID, user, or action..."
              type="text"
            />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="bg-primary text-on-primary px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 glow-primary hover:opacity-90 active:scale-95 transition-all cursor-pointer">
            <span className="material-symbols-outlined text-[20px]">download</span>
            Export Logs
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card rounded-xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-white/[0.03] rounded-lg flex items-center justify-center text-primary border border-primary/20">
            <span className="material-symbols-outlined">history</span>
          </div>
          <div>
            <p className="text-on-surface-variant text-xs uppercase tracking-wider">Total Log Entries</p>
            <p className="text-xl font-bold text-primary">
              14,285 <span className="text-xs font-medium opacity-60 text-white">Logs</span>
            </p>
          </div>
        </div>

        <div className="glass-card rounded-xl p-6 flex items-center gap-4 border-success/25">
          <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center text-success border border-success/30 glow-success">
            <span className="material-symbols-outlined">security</span>
          </div>
          <div>
            <p className="text-on-surface-variant text-xs uppercase tracking-wider">Security Warnings</p>
            <p className="text-xl font-bold text-success">
              0 <span className="text-xs font-medium opacity-80 text-white">Warnings</span>
            </p>
          </div>
        </div>

        <div className="glass-card rounded-xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center text-secondary border border-secondary/30">
            <span className="material-symbols-outlined">group</span>
          </div>
          <div>
            <p className="text-on-surface-variant text-xs uppercase tracking-wider">Active Sessions</p>
            <p className="text-xl font-bold text-secondary">
              5 <span className="text-xs font-medium opacity-60 text-white">Staff Online</span>
            </p>
          </div>
        </div>

        <div className="glass-card rounded-xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-white/[0.03] rounded-lg flex items-center justify-center text-on-surface-variant border border-border-glass">
            <span className="material-symbols-outlined">cloud_done</span>
          </div>
          <div>
            <p className="text-on-surface-variant text-xs uppercase tracking-wider">DB Sync Status</p>
            <p className="text-sm text-on-surface font-semibold">
              Verified Backup <span className="block text-xs font-normal opacity-60">2 hrs ago</span>
            </p>
          </div>
        </div>
      </div>

      {/* Logs Viewer Section */}
      <div className="glass-card rounded-2xl overflow-hidden shadow-2xl">
        {/* Table Toolbar */}
        <div className="p-6 border-b border-border-glass bg-white/[0.02] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-on-surface-variant text-xs uppercase">Severity:</span>
              <div className="flex bg-surface-lowest border border-border-glass rounded-lg p-1">
                {(['All', 'Info', 'Warning', 'Error'] as const).map((sev) => (
                  <button
                    key={sev}
                    onClick={() => setSeverityFilter(sev)}
                    className={`px-3 py-1 rounded-md text-xs transition-all cursor-pointer ${
                      severityFilter === sev
                        ? 'bg-primary text-on-primary font-bold shadow-[0_0_10px_rgba(73,252,223,0.3)]'
                        : 'text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    {sev}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-on-surface-variant text-xs uppercase">Module:</span>
              <select
                value={moduleFilter}
                onChange={(e) => setModuleFilter(e.target.value)}
                className="bg-surface-lowest border border-border-glass rounded-lg py-1 px-3 text-xs text-white focus:outline-none focus:border-primary/50 cursor-pointer outline-none"
              >
                <option value="All Modules">All Modules</option>
                <option value="Auth">Auth</option>
                <option value="Sales">Sales</option>
                <option value="Inventory">Inventory</option>
                <option value="Settings">Settings</option>
                <option value="Partners">Partners</option>
              </select>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-on-surface-variant">Showing {filteredLogs.length} of 14,285</span>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-glass bg-white/[0.01] text-xs text-on-surface-variant uppercase tracking-wider">
                <th className="px-6 py-4">Timestamp</th>
                <th className="px-6 py-4">Log ID</th>
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Action</th>
                <th className="px-6 py-4">Module</th>
                <th className="px-6 py-4">IP Address</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.03]">
              {filteredLogs.map((log) => {
                const isError = log.status === 'Failed';
                return (
                  <tr key={log.id} className="hover:bg-white/[0.03] transition-colors group">
                    <td className="px-6 py-4 text-sm text-on-surface-variant group-hover:text-on-surface">
                      {log.timestamp}
                    </td>
                    <td className="px-6 py-4 text-sm text-on-surface opacity-80">{log.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className={`w-6 h-6 rounded-full text-[9px] flex items-center justify-center font-bold ${log.userColor}`}>
                          {log.userInitials}
                        </div>
                        <span className="text-sm text-on-surface">{log.userName}</span>
                      </div>
                    </td>
                    <td className={`px-6 py-4 text-sm ${isError ? 'text-error font-medium' : 'text-on-surface'}`}>
                      {log.action}
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-surface-low px-2.5 py-1 rounded text-xs border border-border-glass">
                        {log.module}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-on-surface-variant font-mono">{log.ipAddress}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                          isError
                            ? 'bg-error/10 text-error border-error/40 glow-error'
                            : 'bg-success/10 text-success border-success/40 glow-success'
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${isError ? 'bg-error' : 'bg-success animate-pulse'}`}></span>
                        {log.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
