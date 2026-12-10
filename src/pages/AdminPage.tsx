import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  ExternalLink,
  Film,
  LogOut,
  Phone,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { useSiteData } from '../context/SiteDataContext';
import {
  isAdminAuthenticated,
  logoutAdmin,
  refreshAdminSession,
} from '../utils/adminAuth';
import { AdminLoginGate } from '../components/admin/AdminLoginGate';
import { AdminSeriesManager } from '../components/admin/AdminSeriesManager';
import { AdminGalleryManager } from '../components/admin/AdminGalleryManager';
import { AdminContactManager } from '../components/admin/AdminContactManager';
import { AdminLeadsManager } from '../components/admin/AdminLeadsManager';

type AdminTab = 'series' | 'gallery' | 'contact' | 'leads';

export function AdminPage() {
  const [authenticated, setAuthenticated] = useState(() => isAdminAuthenticated());
  const [activeTab, setActiveTab] = useState<AdminTab>('series');
  const { seriesList, galleryItems, leads, syncMode, refreshLeads } = useSiteData();

  // Prevent search engine indexing of the admin panel
  useEffect(() => {
    document.title = `Admin Panel | ${BUSINESS_CONFIG.companyName}`;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const hadMeta = Boolean(meta);
    const prevContent = meta?.content ?? '';
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'robots';
      document.head.appendChild(meta);
    }
    meta.content = 'noindex, nofollow';

    return () => {
      if (meta) {
        if (hadMeta) meta.content = prevContent;
        else meta.remove();
      }
    };
  }, []);

  // Refresh idle timeout on activity & enforce auto-lock
  useEffect(() => {
    if (!authenticated) return;

    const onActivity = () => refreshAdminSession();
    window.addEventListener('pointerdown', onActivity);
    window.addEventListener('keydown', onActivity);

    const checkInterval = window.setInterval(() => {
      if (!isAdminAuthenticated()) {
        setAuthenticated(false);
      }
    }, 15000);

    return () => {
      window.removeEventListener('pointerdown', onActivity);
      window.removeEventListener('keydown', onActivity);
      window.clearInterval(checkInterval);
    };
  }, [authenticated]);

  useEffect(() => {
    if (authenticated) {
      void refreshLeads();
    }
  }, [authenticated, refreshLeads]);

  if (!authenticated) {
    return <AdminLoginGate onAuthenticated={() => setAuthenticated(true)} />;
  }

  const newLeadsCount = leads.filter((l) => l.status === 'New').length;

  const tabs: {
    id: AdminTab;
    label: string;
    badge: string;
    icon: typeof BookOpen;
  }[] = [
    {
      id: 'series',
      label: 'Series & Downloads',
      badge: `${seriesList.length}`,
      icon: BookOpen,
    },
    {
      id: 'gallery',
      label: 'Gallery (Video/Img)',
      badge: `${galleryItems.length}`,
      icon: Film,
    },
    {
      id: 'contact',
      label: 'Bottom Contact',
      badge: 'Edit',
      icon: Phone,
    },
    {
      id: 'leads',
      label: 'Popup Leads',
      badge: newLeadsCount > 0 ? `${newLeadsCount} New` : `${leads.length}`,
      icon: Users,
    },
  ];

  const handleLogout = () => {
    logoutAdmin();
    setAuthenticated(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <div className="rainbow-strip h-1.5 w-full" aria-hidden="true" />

      {/* Top Admin Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E3A8A] text-white shadow-2xs">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="font-display text-lg font-bold leading-tight text-[#111827] sm:text-xl">
                Kwality Publications — Admin Panel
              </h1>
              <div className="mt-0.5 flex flex-wrap items-center gap-2">
                <p className="text-[11px] font-semibold text-[#64748B]">
                  Scoped Editor: Series, Gallery, Bottom Contact &amp; Popup Leads
                </p>
                <span
                  className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    syncMode === 'cloud' || syncMode === 'local-file'
                      ? 'bg-[#DCFCE7] text-[#15803D]'
                      : syncMode === 'unconfigured'
                        ? 'bg-[#FEF3C7] text-[#B45309]'
                        : 'bg-[#F1F5F9] text-[#475569]'
                  }`}
                >
                  {syncMode === 'cloud'
                    ? 'Cloud Sync Active'
                    : syncMode === 'local-file'
                      ? 'Local Network Sync'
                      : syncMode === 'unconfigured'
                        ? 'Browser-Only (Add Upstash Redis on Vercel for Cross-Device Sync)'
                        : 'Checking Sync...'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to="/"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#1E3A8A] hover:bg-[#EFF6FF]"
            >
              <span>View Website</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#B91C1C] px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-[#991B1B]"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Lock / Sign Out</span>
            </button>
          </div>
        </div>

        {/* 4-Section Navigation Tabs */}
        <div className="mx-auto max-w-7xl px-4 pb-3 sm:px-6 lg:px-8">
          <nav aria-label="Admin sections" className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex min-h-[42px] items-center justify-between gap-2 rounded-2xl px-3.5 py-2 text-xs font-extrabold transition-all sm:justify-start ${
                    active
                      ? 'bg-[#1E3A8A] text-white shadow-xs'
                      : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#1E3A8A]/40 hover:bg-white'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                      active ? 'bg-white/20 text-white' : 'bg-white text-[#1E3A8A]'
                    }`}
                  >
                    {tab.badge}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Active Section Workspace */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {activeTab === 'series' && <AdminSeriesManager />}
        {activeTab === 'gallery' && <AdminGalleryManager />}
        {activeTab === 'contact' && <AdminContactManager />}
        {activeTab === 'leads' && <AdminLeadsManager />}
      </main>
    </div>
  );
}
