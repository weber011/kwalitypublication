import { useState } from 'react';
import {
  AlertTriangle,
  Building2,
  Download,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  Trash2,
  User,
  Users,
} from 'lucide-react';
import { type LeadStatus, useSiteData } from '../../context/SiteDataContext';

const STATUS_BADGE: Record<LeadStatus, string> = {
  New: 'bg-[#FEF3C7] text-[#92400E] border-[#FCD34D]',
  Contacted: 'bg-[#DBEAFE] text-[#1E40AF] border-[#93C5FD]',
  Converted: 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]',
};

export function AdminLeadsManager() {
  const {
    leads,
    leadsLoading,
    syncMode,
    refreshLeads,
    updateLeadStatus,
    updateLeadNotes,
    deleteLead,
    clearAllLeads,
  } = useSiteData();
  const [roleFilter, setRoleFilter] = useState<'All' | 'School' | 'Distributor' | 'Seller'>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | LeadStatus>('All');
  const [search, setSearch] = useState('');

  const filtered = leads.filter((lead) => {
    const matchRole = roleFilter === 'All' || lead.role === roleFilter;
    const matchStatus = statusFilter === 'All' || lead.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      lead.name.toLowerCase().includes(q) ||
      lead.organizationName.toLowerCase().includes(q) ||
      lead.phone.includes(q);
    return matchRole && matchStatus && matchSearch;
  });

  const exportCsv = () => {
    const header = ['Date', 'Category', 'Organization/School', 'Contact Name', 'Phone', 'Status', 'Notes'];
    const rows = filtered.map((l) => [
      new Date(l.createdAt).toLocaleString(),
      l.role,
      l.organizationName,
      l.name,
      l.phone,
      l.status,
      l.notes || '',
    ]);
    const csv = [header, ...rows]
      .map((cols) => cols.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kwality-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const counts = {
    total: leads.length,
    newCount: leads.filter((l) => l.status === 'New').length,
    contacted: leads.filter((l) => l.status === 'Contacted').length,
    converted: leads.filter((l) => l.status === 'Converted').length,
  };

  return (
    <div className="space-y-5">
      {syncMode === 'unconfigured' && (
        <div className="flex items-start gap-3 rounded-2xl border border-[#F59E0B] bg-[#FFFBEB] p-4 text-xs text-[#92400E]">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
          <div>
            <p className="font-bold">Cross-device cloud database is not connected on Vercel yet.</p>
            <p className="mt-1 font-medium">
              To view leads submitted from other devices on Vercel, open{' '}
              <span className="font-bold">Vercel Dashboard → Storage → Add Upstash Redis</span>{' '}
              (connects <code className="font-mono">KV_REST_API_URL</code> &amp;{' '}
              <code className="font-mono">KV_REST_API_TOKEN</code> automatically) and redeploy.
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-lg font-bold text-[#111827] sm:text-xl">
            Popup Enquiry Leads
          </h2>
          <p className="text-xs font-medium text-[#4B5563]">
            Every enquiry submitted in the first-visit welcome popup is captured automatically here.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void refreshLeads()}
            disabled={leadsLoading}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-bold text-[#0F172A] hover:bg-[#F8FAFC] disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${leadsLoading ? 'animate-spin' : ''}`} />
            {leadsLoading ? 'Syncing...' : 'Refresh'}
          </button>
          <button
            type="button"
            onClick={exportCsv}
            disabled={filtered.length === 0}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#1E3A8A] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#1D4ED8] disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export CSV</span>
          </button>
          {leads.length > 0 && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Delete all saved leads? This cannot be undone.')) {
                  clearAllLeads();
                }
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2 text-xs font-extrabold text-[#B91C1C] hover:bg-[#FEE2E2]"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear All</span>
            </button>
          )}
        </div>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-3.5">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">
            Total Leads
          </p>
          <p className="mt-1 font-display text-2xl font-bold text-[#111827]">{counts.total}</p>
        </div>
        <div className="rounded-2xl border border-[#FCD34D] bg-[#FFFBEB] p-3.5">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#92400E]">New</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#92400E]">{counts.newCount}</p>
        </div>
        <div className="rounded-2xl border border-[#93C5FD] bg-[#EFF6FF] p-3.5">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#1E40AF]">
            Contacted
          </p>
          <p className="mt-1 font-display text-2xl font-bold text-[#1E40AF]">{counts.contacted}</p>
        </div>
        <div className="rounded-2xl border border-[#86EFAC] bg-[#F0FDF4] p-3.5">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#166534]">
            Converted
          </p>
          <p className="mt-1 font-display text-2xl font-bold text-[#166534]">{counts.converted}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          <select
            aria-label="Filter by role"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as typeof roleFilter)}
            className="rounded-full border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-extrabold text-[#1E293B]"
          >
            <option value="All">All Categories</option>
            <option value="School">School</option>
            <option value="Distributor">Distributor</option>
            <option value="Seller">Seller</option>
          </select>

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
            className="rounded-full border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-extrabold text-[#1E293B]"
          >
            <option value="All">All Statuses</option>
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Converted">Converted</option>
          </select>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, school, phone..."
            className="w-full rounded-full border border-[#CBD5E1] bg-white py-2 pl-9 pr-3.5 text-xs font-semibold text-[#0F172A] focus:border-[#1E3A8A] focus:outline-none"
          />
        </div>
      </div>

      {/* Leads List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-white p-10 text-center">
          <Users className="mx-auto h-10 w-10 text-[#94A3B8]" />
          <p className="mt-3 font-display text-base font-bold text-[#334155]">No leads captured yet</p>
          <p className="mt-1 text-xs font-medium text-[#64748B]">
            Submissions from the first-visit website enquiry popup will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((lead) => (
            <div
              key={lead.id}
              className="rounded-2xl border-2 border-[#E2E8F0] bg-white p-4 shadow-2xs"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#1E3A8A]">
                      {lead.role}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold ${STATUS_BADGE[lead.status]}`}
                    >
                      {lead.status}
                    </span>
                    <span className="text-[11px] font-semibold text-[#64748B]">
                      {new Date(lead.createdAt).toLocaleString()}
                    </span>
                  </div>

                  <p className="flex items-center gap-1.5 font-display text-base font-bold text-[#111827]">
                    <Building2 className="h-4 w-4 text-[#1E3A8A]" />
                    <span>{lead.organizationName}</span>
                  </p>
                  <p className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#334155]">
                    <span className="inline-flex items-center gap-1">
                      <User className="h-3.5 w-3.5 text-[#64748B]" />
                      {lead.name}
                    </span>
                    <span className="inline-flex items-center gap-1 font-extrabold text-[#111827]">
                      <Phone className="h-3.5 w-3.5 text-[#15803D]" />
                      {lead.phone}
                    </span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`tel:+91${lead.phone}`}
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-1 text-xs font-extrabold text-[#1E293B] hover:border-[#1E3A8A]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call</span>
                  </a>
                  <a
                    href={`https://wa.me/91${lead.phone}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-full bg-[#15803D] px-3 py-1 text-xs font-extrabold text-white hover:bg-[#166534]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                  <select
                    aria-label={`Status for ${lead.name}`}
                    value={lead.status}
                    onChange={(e) => updateLeadStatus(lead.id, e.target.value as LeadStatus)}
                    className="min-h-[36px] rounded-full border border-[#CBD5E1] bg-white px-3 py-1 text-xs font-extrabold text-[#1E293B]"
                  >
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Converted">Converted</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => deleteLead(lead.id)}
                    aria-label={`Delete lead ${lead.name}`}
                    className="inline-flex min-h-[36px] items-center justify-center rounded-full border border-[#FECACA] bg-[#FEF2F2] px-2.5 text-[#B91C1C] hover:bg-[#FEE2E2]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-3">
                <input
                  type="text"
                  value={lead.notes ?? ''}
                  onChange={(e) => updateLeadNotes(lead.id, e.target.value)}
                  placeholder="Add follow-up note..."
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#334155] focus:border-[#1E3A8A] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
