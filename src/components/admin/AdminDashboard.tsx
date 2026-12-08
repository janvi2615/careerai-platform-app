import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Users, 
  UserCheck, 
  UserX, 
  Activity, 
  Search, 
  RefreshCw, 
  AlertTriangle, 
  Ban, 
  CheckCircle2, 
  FileText, 
  ChevronLeft, 
  ChevronRight,
  ShieldAlert,
  Clock,
  Sparkles,
  Award,
  Key
} from 'lucide-react';
import { 
  fetchPlatformStats, 
  fetchAdminUsers, 
  suspendUser, 
  reactivateUser, 
  verifyUserManual, 
  updateUserRole, 
  fetchAuditLogs 
} from '../../services/authApi';
import { AdminUserItem, PlatformStats, AuditLogRecord } from '../../types';
import { useCareer } from '../../context/CareerContext';

export const AdminDashboard: React.FC = () => {
  const { authUser, setCurrentScreen } = useCareer();
  const [activeTab, setActiveTab] = useState<'users' | 'audit_logs'>('users');

  // Stats State
  const [stats, setStats] = useState<PlatformStats | null>(null);
  const [statsLoading, setStatsLoading] = useState(true);

  // Users State
  const [users, setUsers] = useState<AdminUserItem[]>([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('');
  const [verifiedFilter, setVerifiedFilter] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<string>('');

  // Suspension Modal State
  const [suspendModalUser, setSuspendModalUser] = useState<AdminUserItem | null>(null);
  const [suspendReason, setSuspendReason] = useState('');
  const [actionLoading, setActionLoading] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Audit Logs State
  const [auditLogs, setAuditLogs] = useState<AuditLogRecord[]>([]);
  const [auditLogsLoading, setAuditLogsLoading] = useState(false);
  const [auditPage, setAuditPage] = useState(1);
  const [auditTotal, setAuditTotal] = useState(0);

  // Guard: if user is not admin, deny access
  if (!authUser || authUser.role !== 'admin') {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 space-y-4">
        <div className="h-16 w-16 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
          <ShieldAlert className="h-8 w-8" />
        </div>
        <h2 className="text-xl font-bold text-white">Administrator Access Denied</h2>
        <p className="text-sm text-slate-400 max-w-md">
          You are currently signed in as a student. This area requires server-verified administrator privileges.
        </p>
        <button
          onClick={() => setCurrentScreen('dashboard')}
          className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-500 transition-colors"
        >
          Return to Student Dashboard
        </button>
      </div>
    );
  }

  const loadStats = async () => {
    setStatsLoading(true);
    try {
      const data = await fetchPlatformStats();
      setStats(data);
    } catch (err: any) {
      console.error('Stats loading failed:', err);
    } finally {
      setStatsLoading(false);
    }
  };

  const loadUsers = async () => {
    setUsersLoading(true);
    try {
      const data = await fetchAdminUsers({
        page,
        limit: 10,
        search: search.trim() || undefined,
        role: roleFilter || undefined,
        is_verified: verifiedFilter === '' ? undefined : verifiedFilter === 'true',
        is_active: activeFilter === '' ? undefined : activeFilter === 'true',
      });
      setUsers(data.users);
      setTotalPages(data.total_pages);
    } catch (err: any) {
      setFeedbackMsg({ type: 'error', text: err.message || 'Failed to load user directory.' });
    } finally {
      setUsersLoading(false);
    }
  };

  const loadAuditLogs = async () => {
    setAuditLogsLoading(true);
    try {
      const data = await fetchAuditLogs({ page: auditPage, limit: 15 });
      setAuditLogs(data.logs);
      setAuditTotal(data.total);
    } catch (err: any) {
      setFeedbackMsg({ type: 'error', text: err.message || 'Failed to load audit logs.' });
    } finally {
      setAuditLogsLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  useEffect(() => {
    if (activeTab === 'users') {
      loadUsers();
    } else {
      loadAuditLogs();
    }
  }, [activeTab, page, roleFilter, verifiedFilter, activeFilter, auditPage]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    loadUsers();
  };

  const handleSuspendSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!suspendModalUser || !suspendReason.trim()) return;

    setActionLoading(true);
    try {
      const res = await suspendUser(suspendModalUser.id, suspendReason.trim());
      setFeedbackMsg({ type: 'success', text: res.message });
      setSuspendModalUser(null);
      setSuspendReason('');
      loadUsers();
      loadStats();
    } catch (err: any) {
      setFeedbackMsg({ type: 'error', text: err.message || 'Failed to suspend account.' });
    } finally {
      setActionLoading(false);
    }
  };

  const handleReactivate = async (u: AdminUserItem) => {
    if (!confirm(`Reactivate account for ${u.email}?`)) return;
    try {
      const res = await reactivateUser(u.id);
      setFeedbackMsg({ type: 'success', text: res.message });
      loadUsers();
      loadStats();
    } catch (err: any) {
      setFeedbackMsg({ type: 'error', text: err.message || 'Reactivation failed.' });
    }
  };

  const handleManualVerify = async (u: AdminUserItem) => {
    if (!confirm(`Manually mark ${u.email} as verified?`)) return;
    try {
      const res = await verifyUserManual(u.id);
      setFeedbackMsg({ type: 'success', text: res.message });
      loadUsers();
      loadStats();
    } catch (err: any) {
      setFeedbackMsg({ type: 'error', text: err.message || 'Verification override failed.' });
    }
  };

  const handleToggleRole = async (u: AdminUserItem) => {
    const newRole = u.role === 'admin' ? 'student' : 'admin';
    if (!confirm(`Change role of ${u.email} to '${newRole}'?`)) return;
    try {
      const res = await updateUserRole(u.id, newRole);
      setFeedbackMsg({ type: 'success', text: res.message });
      loadUsers();
      loadStats();
    } catch (err: any) {
      setFeedbackMsg({ type: 'error', text: err.message || 'Role update failed.' });
    }
  };

  return (
    <div className="space-y-6 pb-12 w-full max-w-none">
      {/* Admin Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">CareerAI Administration Console</h1>
            <span className="rounded-full bg-rose-500/10 px-2.5 py-0.5 text-xs font-semibold text-rose-400 border border-rose-500/30">
              Admin Role Verified
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Strict multi-user monitoring, email verification audit, user suspensions, and security compliance logs.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              loadStats();
              if (activeTab === 'users') loadUsers();
              else loadAuditLogs();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-700 bg-slate-800 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Global Feedback Banner */}
      {feedbackMsg && (
        <div className={`p-3 rounded-xl border flex items-center justify-between text-xs font-medium animate-in fade-in ${
          feedbackMsg.type === 'success' 
            ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300' 
            : 'bg-rose-950/60 border-rose-500/40 text-rose-300'
        }`}>
          <div className="flex items-center gap-2">
            {feedbackMsg.type === 'success' ? <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" /> : <AlertTriangle className="h-4 w-4 text-rose-400 shrink-0" />}
            <span>{feedbackMsg.text}</span>
          </div>
          <button onClick={() => setFeedbackMsg(null)} className="text-slate-400 hover:text-white px-1">✕</button>
        </div>
      )}

      {/* Metric Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {[
          { label: 'Total Users', value: stats?.total_users ?? 0, icon: Users, color: 'text-indigo-400' },
          { label: 'Verified Accounts', value: stats?.verified_users ?? 0, icon: UserCheck, color: 'text-emerald-400' },
          { label: 'Unverified Accounts', value: stats?.unverified_users ?? 0, icon: UserX, color: 'text-amber-400' },
          { label: 'Active Students', value: stats?.active_users ?? 0, icon: Activity, color: 'text-cyan-400' },
          { label: 'Suspended Accounts', value: stats?.suspended_users ?? 0, icon: Ban, color: 'text-rose-400' },
          { label: 'Platform Admins', value: stats?.admin_users ?? 0, icon: ShieldCheck, color: 'text-purple-400' },
        ].map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={i} className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-sm">
              <div className="flex items-center justify-between text-slate-400 mb-2">
                <span className="text-xs font-medium">{card.label}</span>
                <Icon className={`h-4 w-4 ${card.color}`} />
              </div>
              <div className="text-2xl font-extrabold text-white tracking-tight">
                {statsLoading ? '...' : card.value}
              </div>
              {card.label === 'Verified Accounts' && stats && (
                <div className="mt-1 text-[11px] text-emerald-400/80 font-medium">
                  {stats.verification_rate_percent}% verified rate
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('users')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            activeTab === 'users'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Users className="h-4 w-4" />
          <span>User Directory & Status</span>
        </button>
        <button
          onClick={() => setActiveTab('audit_logs')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            activeTab === 'audit_logs'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <FileText className="h-4 w-4" />
          <span>Security & Audit Trail</span>
        </button>
      </div>

      {/* TAB 1: USER DIRECTORY */}
      {activeTab === 'users' && (
        <div className="space-y-4">
          {/* Filters Bar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-slate-900/60 p-3 rounded-2xl border border-slate-800">
            <form onSubmit={handleSearchSubmit} className="flex-1 max-w-md relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search by student name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-800/90 pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
              />
            </form>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={roleFilter}
                onChange={(e) => {
                  setRoleFilter(e.target.value);
                  setPage(1);
                }}
                className="rounded-xl border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500"
              >
                <option value="">All Roles</option>
                <option value="student">Students</option>
                <option value="admin">Admins</option>
              </select>

              <select
                value={verifiedFilter}
                onChange={(e) => {
                  setVerifiedFilter(e.target.value);
                  setPage(1);
                }}
                className="rounded-xl border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500"
              >
                <option value="">Verification: All</option>
                <option value="true">Verified Only</option>
                <option value="false">Unverified Only</option>
              </select>

              <select
                value={activeFilter}
                onChange={(e) => {
                  setActiveFilter(e.target.value);
                  setPage(1);
                }}
                className="rounded-xl border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500"
              >
                <option value="">Status: All</option>
                <option value="true">Active Only</option>
                <option value="false">Suspended Only</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-800/80 text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-700">
                  <tr>
                    <th className="py-3 px-4">User</th>
                    <th className="py-3 px-4">Role</th>
                    <th className="py-3 px-4">Email Status</th>
                    <th className="py-3 px-4">Account Status</th>
                    <th className="py-3 px-4">Target Career</th>
                    <th className="py-3 px-4">CGPA</th>
                    <th className="py-3 px-4 text-right">Administrative Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {usersLoading ? (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-slate-400">
                        <div className="flex items-center justify-center gap-2">
                          <RefreshCw className="h-4 w-4 animate-spin text-indigo-400" />
                          <span>Loading registered user accounts...</span>
                        </div>
                      </td>
                    </tr>
                  ) : users.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-slate-500">
                        No registered user accounts found matching your query.
                      </td>
                    </tr>
                  ) : (
                    users.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3 px-4">
                          <div className="font-semibold text-white">{u.full_name || 'No Profile'}</div>
                          <div className="text-[11px] text-slate-400 font-mono">{u.email}</div>
                          <div className="text-[10px] text-slate-500">ID: #{u.id}</div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                            u.role === 'admin'
                              ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                              : 'bg-slate-800 text-slate-400 border border-slate-700'
                          }`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          {u.is_verified ? (
                            <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              <span>Verified</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-amber-400 font-medium">
                              <AlertTriangle className="h-3.5 w-3.5" />
                              <span>Unverified</span>
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          {u.is_active ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 text-emerald-400 px-2 py-0.5 text-[10px] font-semibold border border-emerald-500/30">
                              Active
                            </span>
                          ) : (
                            <div>
                              <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/10 text-rose-400 px-2 py-0.5 text-[10px] font-semibold border border-rose-500/30">
                                Suspended
                              </span>
                              {u.suspended_reason && (
                                <p className="text-[10px] text-rose-400/80 mt-0.5 truncate max-w-[140px]" title={u.suspended_reason}>
                                  {u.suspended_reason}
                                </p>
                              )}
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-4 text-slate-300">
                          {u.target_role || 'Not specified'}
                        </td>
                        <td className="py-3 px-4 text-slate-300 font-semibold">
                          {u.cgpa ? `${u.cgpa}/10` : '—'}
                        </td>
                        <td className="py-3 px-4 text-right space-x-1.5 whitespace-nowrap">
                          {!u.is_verified && (
                            <button
                              onClick={() => handleManualVerify(u)}
                              className="px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20 text-[11px] font-medium"
                              title="Override verification manually"
                            >
                              Verify
                            </button>
                          )}

                          {u.is_active ? (
                            u.id !== authUser.id && (
                              <button
                                onClick={() => setSuspendModalUser(u)}
                                className="px-2 py-1 rounded bg-rose-500/10 border border-rose-500/30 text-rose-300 hover:bg-rose-500/20 text-[11px] font-medium"
                              >
                                Suspend
                              </button>
                            )
                          ) : (
                            <button
                              onClick={() => handleReactivate(u)}
                              className="px-2 py-1 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20 text-[11px] font-medium"
                            >
                              Reactivate
                            </button>
                          )}

                          {u.id !== authUser.id && (
                            <button
                              onClick={() => handleToggleRole(u)}
                              className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 text-[11px]"
                              title={u.role === 'admin' ? 'Demote to Student' : 'Promote to Admin'}
                            >
                              {u.role === 'admin' ? 'Demote' : 'Make Admin'}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Bar */}
            <div className="flex items-center justify-between p-3 border-t border-slate-800 bg-slate-800/40 text-xs text-slate-400">
              <span>Page {page} of {totalPages}</span>
              <div className="flex items-center gap-1">
                <button
                  disabled={page <= 1}
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  className="p-1 rounded bg-slate-800 border border-slate-700 disabled:opacity-40 hover:bg-slate-700"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  disabled={page >= totalPages}
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  className="p-1 rounded bg-slate-800 border border-slate-700 disabled:opacity-40 hover:bg-slate-700"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: AUDIT LOGS */}
      {activeTab === 'audit_logs' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-800/80 text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-700">
                  <tr>
                    <th className="py-3 px-4">Timestamp</th>
                    <th className="py-3 px-4">Action</th>
                    <th className="py-3 px-4">Actor</th>
                    <th className="py-3 px-4">Target User</th>
                    <th className="py-3 px-4">Event Details</th>
                    <th className="py-3 px-4">Origin IP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {auditLogsLoading ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-400">
                        <div className="flex items-center justify-center gap-2">
                          <RefreshCw className="h-4 w-4 animate-spin text-indigo-400" />
                          <span>Loading security audit records...</span>
                        </div>
                      </td>
                    </tr>
                  ) : auditLogs.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-500">
                        No security audit logs recorded yet.
                      </td>
                    </tr>
                  ) : (
                    auditLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-800/40 font-mono text-[11px]">
                        <td className="py-2.5 px-4 text-slate-400 whitespace-nowrap">
                          {log.created_at ? new Date(log.created_at).toLocaleString() : '—'}
                        </td>
                        <td className="py-2.5 px-4 font-bold text-indigo-300">
                          {log.action}
                        </td>
                        <td className="py-2.5 px-4 text-slate-300">
                          {log.user_id ? `User #${log.user_id}` : 'System / Guest'}
                        </td>
                        <td className="py-2.5 px-4 text-slate-300">
                          {log.target_user_id ? `User #${log.target_user_id}` : '—'}
                        </td>
                        <td className="py-2.5 px-4 font-sans text-slate-200">
                          {log.details || '—'}
                        </td>
                        <td className="py-2.5 px-4 text-slate-500 whitespace-nowrap">
                          {log.ip_address || '—'}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Account Suspension Modal */}
      {suspendModalUser && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md rounded-2xl border border-rose-500/30 bg-slate-900 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                <Ban className="h-4 w-4" />
                <span>Suspend User Account</span>
              </div>
              <button onClick={() => setSuspendModalUser(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <p className="text-xs text-slate-300">
              You are suspending account for <strong className="text-white">{suspendModalUser.email}</strong> (User ID: #{suspendModalUser.id}). This immediately revokes their session and prevents platform access.
            </p>

            <form onSubmit={handleSuspendSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Suspension Justification (Required for Audit Log)
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="e.g. Terms violation, suspicious activity, academic review..."
                  value={suspendReason}
                  onChange={(e) => setSuspendReason(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSuspendModalUser(null)}
                  className="px-3.5 py-1.5 rounded-xl border border-slate-700 text-xs text-slate-300 hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading || !suspendReason.trim()}
                  className="px-4 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold disabled:opacity-50"
                >
                  {actionLoading ? 'Suspending...' : 'Confirm Suspension'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
