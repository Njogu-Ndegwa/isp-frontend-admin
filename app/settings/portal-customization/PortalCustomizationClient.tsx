'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { api } from '../../lib/api';
import {
  FeedAd,
  Plan,
  PortalSettingsResponse,
  PortalColorTheme,
  PortalHeaderStyle,
  PortalLanguage,
  PortalPlanSortOrder,
  ROUTER_THEME_FIELDS,
  RouterThemeField,
  RouterThemeSummary,
  UpdatePortalSettingsRequest,
  UpdateRouterThemeRequest,
} from '../../lib/types';
import { getThemePalette } from '../../lib/portalThemes';
import { isCustomHeaderPhoto, isPortalMediaUrl } from '../../lib/portalMedia';
import MediaUploadField from '../../ads/components/MediaUploadField';
import PortalPreview, { PreviewAd, PreviewPlan } from '../../components/PortalPreview';
import { PageLoader } from '../../components/LoadingSpinner';
import { useAlert } from '../../context/AlertContext';
import { useAuth } from '../../context/AuthContext';
import { previewAdsFor } from './previewAds';
import OnlineTimePlanPicker from './OnlineTimePlanPicker';
import CustomerLinksSection from './CustomerLinksSection';

const THEME_OPTIONS: { value: PortalColorTheme; label: string; color: string }[] = [
  { value: 'sunset_orange', label: 'Sunset Orange', color: '#E85D04' },
  { value: 'ocean_blue', label: 'Ocean Blue', color: '#3b82f6' },
  { value: 'emerald_green', label: 'Emerald Green', color: '#10b981' },
  { value: 'bright_violet', label: 'Bright Violet', color: '#8B5CF6' },
  { value: 'rose_gold', label: 'Rose Gold', color: '#e11d48' },
  { value: 'slate_gray', label: 'Slate Gray', color: '#475569' },
  { value: 'teal_lagoon', label: 'Teal Lagoon', color: '#0D9488' },
  { value: 'royal_blue', label: 'Royal Blue', color: '#1D4ED8' },
  { value: 'cherry_red', label: 'Cherry Red', color: '#DC2626' },
  { value: 'amber_gold', label: 'Amber Gold', color: '#B45309' },
  { value: 'hot_pink', label: 'Hot Pink', color: '#DB2777' },
  { value: 'charcoal_black', label: 'Charcoal Black', color: '#1F2937' },
];

const HEADER_STYLE_OPTIONS: {
  value: PortalHeaderStyle;
  label: string;
  thumbnail: React.ReactNode;
}[] = [
  {
    value: 'standard',
    label: 'Standard',
    thumbnail: (
      <div className="w-full h-8 rounded-md border border-border bg-background-tertiary/50 flex flex-col gap-1 p-1">
        <div className="flex items-center justify-between">
          <div className="w-10 h-2 rounded bg-foreground/20" />
          <div className="w-6 h-2 rounded bg-foreground/20" />
        </div>
        <div className="w-full h-2 rounded bg-foreground/10" />
      </div>
    ),
  },
  {
    value: 'hero',
    label: 'Hero',
    thumbnail: (
      <div className="w-full h-8 rounded-md border border-border overflow-hidden">
        <div className="w-full h-full bg-accent-primary/30" />
      </div>
    ),
  },
];

const LANGUAGE_OPTIONS: { value: PortalLanguage; label: string }[] = [
  { value: 'en', label: 'English' },
  { value: 'sw', label: 'Swahili' },
  { value: 'fr', label: 'French' },
];

// How the portal lists packages. 'default' is what every existing reseller has:
// the merchandised order (bestseller/popular pinned, then most expensive first).
const PLAN_SORT_OPTIONS: { value: PortalPlanSortOrder; label: string; desc: string }[] = [
  { value: 'default', label: 'Recommended first', desc: 'Best sellers pinned, then most expensive first' },
  { value: 'price_asc', label: 'Cheapest first', desc: 'Smallest package to largest, by price' },
  { value: 'price_desc', label: 'Most expensive first', desc: 'Largest package to smallest, by price' },
  { value: 'duration_asc', label: 'Shortest first', desc: 'Smallest package to largest, by time' },
  { value: 'duration_desc', label: 'Longest first', desc: 'Largest package to smallest, by time' },
];

const IMAGE_PRESETS: { key: string; label: string }[] = [
  { key: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=750&h=370&fit=crop&q=80', label: 'City' },
  { key: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=750&h=370&fit=crop&q=80', label: 'People' },
  { key: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=750&h=370&fit=crop&q=80', label: 'Nature' },
  { key: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=750&h=370&fit=crop&q=80', label: 'Café' },
  { key: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=750&h=370&fit=crop&q=80', label: 'Tech' },
];

/** The built-in photo the hero falls back to (also what picking Hero selects). */
const DEFAULT_HERO_PRESET = IMAGE_PRESETS[2].key;

// Minutes per duration unit, so "180 minutes" sorts below "1 day".
// Mirrors plan_duration_minutes() in the backend (app/services/plan_cache.py)
// and convertToHours() in the portal client.
const DURATION_UNIT_MINUTES: Record<string, number> = {
  MINUTES: 1,
  HOURS: 60,
  DAYS: 60 * 24,
  WEEKS: 60 * 24 * 7,
  MONTHS: 60 * 24 * 30,
};

function durationMinutes(plan: Plan): number {
  const unit = String(plan.duration_unit || '').toUpperCase();
  return (Number(plan.duration_value) || 0) * (DURATION_UNIT_MINUTES[unit] ?? 1);
}

/** Order two plans the way the live portal would, for the preview pane. */
function comparePreviewPlans(a: Plan, b: Plan, sortOrder: PortalPlanSortOrder): number {
  // No special-offer grouping here, unlike the portal and the API payload: this
  // preview already drops emergency plans, and the admin Plan type has no
  // special_offer variant to group on.
  let diff = 0;
  if (sortOrder === 'price_asc') diff = a.price - b.price;
  else if (sortOrder === 'price_desc') diff = b.price - a.price;
  else if (sortOrder === 'duration_asc') diff = durationMinutes(a) - durationMinutes(b);
  else if (sortOrder === 'duration_desc') diff = durationMinutes(b) - durationMinutes(a);
  // 'default' leaves the server order alone, same as the portal client does.
  return diff !== 0 ? diff : a.id - b.id;
}

export default function PortalCustomizationPage() {
  const { showAlert } = useAlert();
  const { user } = useAuth();
  // A Bitwave admin's manage list is every reseller's ads, none of them theirs.
  const listsOwnAds = user?.role !== 'admin';

  const [data, setData] = useState<PortalSettingsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [changed, setChanged] = useState<UpdatePortalSettingsRequest>({});
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [plans, setPlans] = useState<Plan[]>([]);
  const [previewAds, setPreviewAds] = useState<PreviewAd[]>([]);
  // One 503 from the upload endpoint switches both picture fields to paste mode.
  const [uploadsOff, setUploadsOff] = useState(false);
  // Which portal is being edited: null is the account default every router
  // uses; a router id edits that router's own look.
  const [routers, setRouters] = useState<RouterThemeSummary[]>([]);
  const [selectedRouterId, setSelectedRouterId] = useState<number | null>(null);
  const [overriddenFields, setOverriddenFields] = useState<RouterThemeField[]>([]);
  const [switchingRouter, setSwitchingRouter] = useState(false);
  const isRouter = selectedRouterId !== null;
  const selectedRouter = routers.find((r) => r.router_id === selectedRouterId) ?? null;

  const loadRouterList = useCallback(async () => {
    try {
      const resp = await api.getRouterThemes();
      setRouters(Array.isArray(resp?.routers) ? resp.routers : []);
    } catch {
      // An older backend has no per-router themes, so the picker stays hidden.
      setRouters([]);
    }
  }, []);

  const loadSettings = useCallback(async () => {
    try {
      setLoading(true);
      const resp = await api.getPortalSettings();
      setData(resp);
      setChanged({});
    } catch (err) {
      showAlert('error', err instanceof Error ? err.message : 'Failed to load portal settings');
    } finally {
      setLoading(false);
    }
    // Real plans feed the live preview; on failure it falls back to sample plans
    try {
      setPlans(await api.getPlans(undefined, 'hotspot'));
    } catch {
      setPlans([]);
    }
  }, [showAlert]);

  useEffect(() => {
    loadSettings();
    loadRouterList();
  }, [loadSettings, loadRouterList]);

  const selectRouter = async (routerId: number | null) => {
    if (routerId === selectedRouterId) return;
    if (Object.keys(changed).length > 0 && !confirm('Discard your unsaved changes?')) return;
    try {
      setSwitchingRouter(true);
      if (routerId === null) {
        const resp = await api.getPortalSettings();
        setData(resp);
        setOverriddenFields([]);
      } else {
        const resp = await api.getRouterTheme(routerId);
        setData((prev) => (prev ? { ...prev, settings: resp.settings } : prev));
        setOverriddenFields(resp.overridden_fields);
      }
      setSelectedRouterId(routerId);
      setChanged({});
    } catch (err) {
      showAlert('error', err instanceof Error ? err.message : 'Failed to load that router’s portal');
    } finally {
      setSwitchingRouter(false);
    }
  };

  // What the portal would show: this reseller's live ads plus Bitwave's
  // network-wide ones. If a call fails, the preview simply has fewer or no offers.
  useEffect(() => {
    let cancelled = false;
    Promise.allSettled([
      listsOwnAds ? api.getManagedAds({ status: 'approved' }) : Promise.resolve({ ads: [] }),
      api.getNetworkPortalAds(),
    ]).then(([own, network]) => {
      if (cancelled) return;
      const ownAds: FeedAd[] = own.status === 'fulfilled' ? own.value.ads : [];
      const networkAds: FeedAd[] = network.status === 'fulfilled' ? network.value.ads : [];
      setPreviewAds(previewAdsFor(ownAds, networkAds));
    });
    return () => {
      cancelled = true;
    };
  }, [listsOwnAds]);

  const markChange = <K extends keyof UpdatePortalSettingsRequest>(
    key: K,
    value: UpdatePortalSettingsRequest[K]
  ) => {
    setChanged((prev) => ({ ...prev, [key]: value }));
  };

  const hasChanges = Object.keys(changed).length > 0;

  const handleSave = async () => {
    if (!hasChanges) return;
    if (selectedRouterId !== null) {
      try {
        setSaving(true);
        // Only the look is per router; the form hides everything else.
        const body: UpdateRouterThemeRequest = {};
        for (const field of ROUTER_THEME_FIELDS) {
          if (field in changed) (body as Record<string, unknown>)[field] = changed[field];
        }
        const resp = await api.updateRouterTheme(selectedRouterId, body);
        setData((prev) => (prev ? { ...prev, settings: resp.settings } : prev));
        setOverriddenFields(resp.overridden_fields);
        setChanged({});
        loadRouterList();
        showAlert('success', `Saved the portal for ${resp.router_name}`);
      } catch (err) {
        showAlert('error', err instanceof Error ? err.message : 'Failed to save this router’s portal');
      } finally {
        setSaving(false);
      }
      return;
    }
    try {
      setSaving(true);
      const resp = await api.updatePortalSettings(changed);
      setData((prev) =>
        prev ? { ...prev, settings: resp.settings } : prev
      );
      setChanged({});
      showAlert('success', 'Portal settings saved successfully');
    } catch (err) {
      showAlert('error', err instanceof Error ? err.message : 'Failed to save portal settings');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (selectedRouterId !== null) {
      const name = selectedRouter?.router_name ?? 'this router';
      if (!confirm(`Make ${name} use the default portal look again? Its own theme will be removed.`)) return;
      try {
        setResetting(true);
        const resp = await api.resetRouterTheme(selectedRouterId);
        setData((prev) => (prev ? { ...prev, settings: resp.settings } : prev));
        setOverriddenFields(resp.overridden_fields);
        setChanged({});
        loadRouterList();
        showAlert('success', `${resp.router_name} now uses the default portal look`);
      } catch (err) {
        showAlert('error', err instanceof Error ? err.message : 'Failed to reset this router');
      } finally {
        setResetting(false);
      }
      return;
    }
    if (!confirm('Reset all portal customizations to defaults? This cannot be undone.')) return;
    try {
      setResetting(true);
      const resp = await api.resetPortalSettings();
      setData((prev) =>
        prev ? { ...prev, settings: resp.settings } : prev
      );
      setChanged({});
      showAlert('success', 'Portal settings reset to defaults');
    } catch (err) {
      showAlert('error', err instanceof Error ? err.message : 'Failed to reset portal settings');
    } finally {
      setResetting(false);
    }
  };

  if (loading) return <PageLoader />;
  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <svg className="w-12 h-12 text-danger mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
        </svg>
        <p className="text-foreground-muted mb-4">Failed to load portal settings</p>
        <button onClick={loadSettings} className="btn-primary">Try Again</button>
      </div>
    );
  }

  const s = data.settings;
  const current = (key: keyof UpdatePortalSettingsRequest) =>
    (changed[key] !== undefined ? changed[key] : s[key as keyof typeof s]) as unknown;

  // Build merged settings for live preview
  // Hardcode defaults for features hidden from the UI
  const previewSettings = {
    ...s,
    ...changed,
    show_reconnect_button: true,
    show_ads: changed.show_ads ?? s.show_ads,
    show_ratings: false,
    show_social_links: false,
    show_announcement: false,
    show_welcome_banner: false,
  } as typeof s;

  const palette = getThemePalette(previewSettings.color_theme);

  // Map the reseller's real hotspot plans into the preview's card shape,
  // pinning featured plans first like the live portal does
  const featuredIds = String(previewSettings.featured_plan_ids ?? '')
    .split(',')
    .map(Number)
    .filter(Boolean);
  const sortOrder = (previewSettings.plan_sort_order ?? 'default') as PortalPlanSortOrder;
  const previewPlans: PreviewPlan[] = plans
    .filter((p) => !p.is_hidden && p.plan_type !== 'emergency')
    .sort((a, b) => comparePreviewPlans(a, b, sortOrder))
    .sort(
      (a, b) =>
        Number(featuredIds.includes(b.id)) - Number(featuredIds.includes(a.id))
    )
    .map((p) => {
      const unit = String(p.duration_unit || '').toLowerCase();
      const label =
        p.duration_value === 1 && unit.endsWith('s') ? unit.slice(0, -1) : unit;
      return {
        id: p.id,
        name: p.name,
        price: p.price,
        free: p.plan_type === 'free_trial',
        duration: `${p.duration_value} ${label}`.toUpperCase(),
        speed: p.speed || `${p.download_speed}M/${p.upload_speed}M`,
        popular: featuredIds.includes(p.id),
      };
    });

  const savedHeaderPhoto = (current('header_bg_image_url') as string | null) ?? null;
  const customHeaderPhoto = isCustomHeaderPhoto(savedHeaderPhoto) ? (savedHeaderPhoto as string) : '';
  const logoUrl = (current('company_logo_url') as string | null) ?? '';

  const SettingsForm = (
    <div className="space-y-6">
      {/* Section header */}
      <div>
        <h2 className="text-lg font-semibold text-foreground">Portal Customization</h2>
        <p className="text-xs text-foreground-muted mt-0.5">Configure how your captive portal looks and behaves</p>
      </div>

      {/* Which portal: the account default, or one router's own look */}
      {routers.length > 0 && (
        <div className="rounded-2xl bg-background-secondary border border-border p-4 space-y-2">
          <label htmlFor="portal-router" className="block text-xs font-medium text-foreground-muted">
            Router
          </label>
          <select
            id="portal-router"
            className="input"
            value={selectedRouterId ?? ''}
            disabled={switchingRouter || saving || resetting}
            onChange={(e) => selectRouter(e.target.value === '' ? null : Number(e.target.value))}
          >
            <option value="">All routers (default)</option>
            {routers.map((r) => (
              <option key={r.router_id} value={r.router_id}>
                {r.has_override ? `${r.router_name} · own theme` : r.router_name}
              </option>
            ))}
          </select>
          <p className="text-xs text-foreground-muted">
            {!isRouter
              ? 'Every router uses this look unless you give it its own.'
              : overriddenFields.length > 0
                ? `${selectedRouter?.router_name ?? 'This router'} has its own look. Anything you have not changed here follows the default.`
                : `${selectedRouter?.router_name ?? 'This router'} uses the default look. Change anything below to give it its own.`}
          </p>
          {isRouter && (
            <p className="text-xs text-foreground-muted">
              Only the theme, header and branding can differ per router. Ads, package order, support contacts and
              language are shared by all routers. Choose{' '}
              <span className="font-semibold text-foreground">All routers (default)</span> to change them.
            </p>
          )}
        </div>
      )}

      {/* Action bar */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex-1" />
        <div className="flex items-center gap-3">
          <button
            onClick={handleReset}
            disabled={resetting || (isRouter && overriddenFields.length === 0)}
            className="btn-danger text-xs px-3 py-1.5"
          >
            {resetting ? 'Resetting...' : isRouter ? 'Reset to Default' : 'Reset to Defaults'}
          </button>
          <button
            onClick={handleSave}
            disabled={!hasChanges || saving}
            className="btn-primary text-xs px-3 py-1.5"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      {/* Theme */}
      <section className="rounded-2xl bg-background-secondary border border-border overflow-hidden">
        <div className="p-5 border-b border-border">
          <h2 className="text-base font-semibold text-foreground">Theme</h2>
          <p className="text-xs text-foreground-muted mt-0.5">Choose the colour theme for your captive portal</p>
        </div>
        <div className="p-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {THEME_OPTIONS.map((theme) => {
              const isActive = current('color_theme') === theme.value;
              return (
                <button
                  key={theme.value}
                  onClick={() => markChange('color_theme', theme.value)}
                  className={`flex items-center gap-3 p-3 rounded-xl border transition-all text-left ${
                    isActive
                      ? 'border-accent-primary bg-accent-primary/5'
                      : 'border-border hover:bg-background-tertiary'
                  }`}
                >
                  <span
                    className="w-6 h-6 rounded-full flex-shrink-0 border-2 border-white/20 shadow-sm"
                    style={{ backgroundColor: theme.color }}
                  />
                  <span className={`text-sm font-medium ${isActive ? 'text-accent-primary' : 'text-foreground'}`}>
                    {theme.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Header Layout */}
      <section className="rounded-2xl bg-background-secondary border border-border overflow-hidden">
        <div className="p-5 border-b border-border">
          <h2 className="text-base font-semibold text-foreground">Header Layout</h2>
          <p className="text-xs text-foreground-muted mt-0.5">How the top section of the portal is displayed</p>
        </div>
        <div className="p-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {HEADER_STYLE_OPTIONS.map((style) => {
              const isActive = current('header_style') === style.value;
              return (
                <button
                  key={style.value}
                  onClick={() => {
                    markChange('header_style', style.value);
                    if (style.value === 'hero' && !current('header_bg_image_url')) {
                      markChange('header_bg_image_url', DEFAULT_HERO_PRESET);
                    }
                  }}
                  className={`p-3 rounded-xl border transition-all text-center space-y-2 ${
                    isActive
                      ? 'border-accent-primary bg-accent-primary/5'
                      : 'border-border hover:bg-background-tertiary'
                  }`}
                >
                  {style.thumbnail}
                  <span className={`text-sm font-medium ${isActive ? 'text-accent-primary' : 'text-foreground'}`}>
                    {style.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Branding */}
      <section className="rounded-2xl bg-background-secondary border border-border overflow-hidden">
        <div className="p-5 border-b border-border">
          <h2 className="text-base font-semibold text-foreground">Branding</h2>
          <p className="text-xs text-foreground-muted mt-0.5">Logo, header photo, titles and welcome message</p>
        </div>
        <div className="p-5 space-y-4">
          {current('header_style') !== 'hero' && (
            <p className="text-xs text-foreground-muted rounded-xl bg-background-tertiary/50 p-3">
              Choose the <span className="font-semibold text-foreground">Hero</span> header layout to add your logo
              and a header photo.
            </p>
          )}
          {current('header_style') === 'hero' && (
            <>
              {/* Hero Background Presets */}
              <div>
                <label className="block text-xs font-medium text-foreground-muted mb-2">Hero Background</label>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                  {IMAGE_PRESETS.map((preset) => {
                    const currentPreset = (current('header_bg_image_url') as string | null) ?? null;
                    const isActive = currentPreset === preset.key;
                    return (
                      <button
                        key={preset.key}
                        onClick={() => markChange('header_bg_image_url', preset.key)}
                        className={`flex flex-col items-center gap-1 p-2 rounded-lg border transition-all ${
                          isActive
                            ? 'border-accent-primary bg-accent-primary/5'
                            : 'border-border hover:bg-background-tertiary'
                        }`}
                      >
                        <div
                          className="w-full h-10 rounded-md"
                          style={{
                            backgroundImage: `linear-gradient(135deg, ${palette.primary}bb 0%, ${palette.primaryDark}88 100%), url(${preset.key})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                          }}
                        />
                        <span className={`text-[0.6rem] font-medium ${isActive ? 'text-accent-primary' : 'text-foreground-muted'}`}>
                          {preset.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Own header photo: replaces the preset above when set */}
              <div>
                <MediaUploadField
                  kind="image"
                  inputId="portal-header-photo"
                  label="Or use your own header photo"
                  hint="Shown behind your title at the top of the login page, instead of the photo above."
                  value={customHeaderPhoto}
                  onChange={(url) => markChange('header_bg_image_url', url || DEFAULT_HERO_PRESET)}
                  uploadsOff={uploadsOff}
                  onUploadsOff={() => setUploadsOff(true)}
                />
                {customHeaderPhoto && !isPortalMediaUrl(customHeaderPhoto) && (
                  <p className="mt-1 text-xs text-warning" role="alert">
                    This photo is on another website, so the login page can’t load it before customers pay.
                    The portal will show a built-in photo instead. Upload the photo here to use it.
                  </p>
                )}
              </div>

              {/* Logo: replaces the Wi-Fi icon above the title */}
              <div>
                <MediaUploadField
                  kind="image"
                  inputId="portal-logo"
                  label="Your logo"
                  hint="Shown above your title instead of the Wi-Fi icon."
                  limitsText="JPG, PNG or WebP · up to 2 MB · square works best"
                  value={logoUrl}
                  onChange={(url) => markChange('company_logo_url', url || null)}
                  uploadsOff={uploadsOff}
                  onUploadsOff={() => setUploadsOff(true)}
                />
                {logoUrl && !isPortalMediaUrl(logoUrl) && (
                  <p className="mt-1 text-xs text-warning" role="alert">
                    This logo is on another website, so the login page can’t load it before customers pay.
                    The portal will show the Wi-Fi icon instead. Upload the logo here to use it.
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground-muted mb-1.5">Welcome Title</label>
                <input
                  type="text"
                  className="input"
                  value={(current('welcome_title') as string | null) ?? ''}
                  onChange={(e) => markChange('welcome_title', e.target.value || null)}
                  placeholder="Welcome to My WiFi"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground-muted mb-1.5">Welcome Subtitle</label>
                <input
                  type="text"
                  className="input"
                  value={(current('welcome_subtitle') as string | null) ?? ''}
                  onChange={(e) => markChange('welcome_subtitle', e.target.value || null)}
                  placeholder="Affordable internet for everyone"
                />
              </div>
            </>
          )}
          {!isRouter && (
          <>
          <div>
            <label className="block text-xs font-medium text-foreground-muted mb-1.5">Plans Section Title</label>
            <input
              type="text"
              className="input"
              value={(current('plans_section_title') as string | null) ?? ''}
              onChange={(e) => markChange('plans_section_title', e.target.value || null)}
              placeholder="Choose Your Plan"
            />
          </div>
          <div>
            <label
              htmlFor="plan-sort-order"
              className="block text-xs font-medium text-foreground-muted mb-1.5"
            >
              Package Order
            </label>
            <select
              id="plan-sort-order"
              className="input"
              value={(current('plan_sort_order') as PortalPlanSortOrder) ?? 'default'}
              onChange={(e) => markChange('plan_sort_order', e.target.value as PortalPlanSortOrder)}
            >
              {PLAN_SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <p className="text-xs text-foreground-muted mt-1.5">
              {PLAN_SORT_OPTIONS.find(
                (o) => o.value === ((current('plan_sort_order') as PortalPlanSortOrder) ?? 'default')
              )?.desc}
              {' '}Limited-time offers always stay at the top.
            </p>
          </div>
          </>
          )}
        </div>
      </section>

      {!isRouter && (
      <>

      {/* Features */}
      <section className="rounded-2xl bg-background-secondary border border-border overflow-hidden">
        <div className="p-5 border-b border-border">
          <h2 className="text-base font-semibold text-foreground">Features</h2>
          <p className="text-xs text-foreground-muted mt-0.5">Show or hide portal sections</p>
        </div>
        <div className="p-5 space-y-3">
          {[
            {
              key: 'show_ads' as const,
              label: 'Show Ads',
              desc: 'Show ads in your portal’s top photo, while customers wait for M-Pesa, and after they pay.',
              link: { href: '/ads', text: 'Manage your ads' },
            },
            { key: 'show_plan_speed' as const, label: 'Show Plan Speed', desc: 'Display download/upload speed on each plan card' },
            {
              key: 'count_online_time_only' as const,
              label: 'Count only time online',
              desc: 'Hotspot plans use time only while the customer is connected. If they leave and come back, the rest of their time is still there. Off: plans run on the clock from payment.',
            },
          ].map((toggle) => (
            <label
              key={toggle.key}
              className="flex items-center justify-between gap-3 p-3 rounded-xl bg-background-tertiary/50 cursor-pointer"
            >
              <div>
                <div className="text-sm font-medium text-foreground">{toggle.label}</div>
                <div className="text-xs text-foreground-muted">{toggle.desc}</div>
                {'link' in toggle && toggle.link && (
                  <Link
                    href={toggle.link.href}
                    onClick={(e) => e.stopPropagation()}
                    className="mt-1 inline-flex min-h-[32px] items-center text-xs font-semibold text-accent-primary hover:underline"
                  >
                    {toggle.link.text} →
                  </Link>
                )}
              </div>
              <input
                type="checkbox"
                checked={!!current(toggle.key)}
                onChange={(e) => markChange(toggle.key, e.target.checked)}
                className="w-5 h-5 rounded border-border text-accent-primary focus:ring-accent-primary"
              />
            </label>
          ))}
          {!!current('count_online_time_only') && (
            <OnlineTimePlanPicker
              plans={plans}
              value={current('online_time_plan_ids') as number[] | null | undefined}
              onChange={(ids) => markChange('online_time_plan_ids', ids)}
            />
          )}
        </div>
      </section>

      {/* Support Contacts */}
      <section className="rounded-2xl bg-background-secondary border border-border overflow-hidden">
        <div className="p-5 border-b border-border">
          <h2 className="text-base font-semibold text-foreground">Support Contacts</h2>
          <p className="text-xs text-foreground-muted mt-0.5">Phone numbers shown on the portal</p>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <label className="block text-xs font-medium text-foreground-muted mb-1.5">Support Phone</label>
            <input
              type="tel"
              className="input"
              value={(current('portal_support_phone') as string | null) ?? ''}
              onChange={(e) => markChange('portal_support_phone', e.target.value || null)}
              placeholder="+254700000000"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-foreground-muted mb-1.5">Support WhatsApp</label>
            <input
              type="tel"
              className="input"
              value={(current('portal_support_whatsapp') as string | null) ?? ''}
              onChange={(e) => markChange('portal_support_whatsapp', e.target.value || null)}
              placeholder="+254700000000"
            />
            <p className="text-xs text-foreground-muted mt-1">
              Used for WhatsApp support after customers are online. The login page always shows Call Support,
              because WhatsApp cannot open before a customer has internet.
            </p>
          </div>
        </div>
      </section>

      {/* Customer links */}
      <CustomerLinksSection supportPhone={current('portal_support_phone') as string | null} />

      {/* Language */}
      <section className="rounded-2xl bg-background-secondary border border-border overflow-hidden">
        <div className="p-5 border-b border-border">
          <h2 className="text-base font-semibold text-foreground">Language</h2>
          <p className="text-xs text-foreground-muted mt-0.5">Portal display language</p>
        </div>
        <div className="p-5">
          <div className="flex flex-wrap gap-3">
            {LANGUAGE_OPTIONS.map((lang) => {
              const isActive = current('portal_language') === lang.value;
              return (
                <button
                  key={lang.value}
                  onClick={() => markChange('portal_language', lang.value)}
                  className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${
                    isActive
                      ? 'border-accent-primary bg-accent-primary/5 text-accent-primary'
                      : 'border-border text-foreground hover:bg-background-tertiary'
                  }`}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      </>
      )}

      {/* Save / Reset sticky on mobile */}
      <div className="md:hidden flex items-center gap-3 pt-2 pb-6">
        <button
          onClick={handleReset}
          disabled={resetting || (isRouter && overriddenFields.length === 0)}
          className="btn-danger flex-1 text-sm"
        >
          {resetting ? 'Resetting...' : 'Reset'}
        </button>
        <button
          onClick={handleSave}
          disabled={!hasChanges || saving}
          className="btn-primary flex-1 text-sm"
        >
          {saving ? 'Saving...' : 'Save'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col xl:flex-row gap-6 xl:gap-8">
      {/* Settings form */}
      <div className="flex-1 min-w-0 max-w-3xl">
        {SettingsForm}
      </div>

      {/* Desktop preview — sticky side panel (xl+) */}
      <div className="hidden xl:block w-[420px] flex-shrink-0">
        <div className="sticky top-8 space-y-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-sm font-semibold text-foreground">Live Preview</h3>
            <span className="text-xs text-foreground-muted">Updates as you edit</span>
          </div>
          <PortalPreview settings={previewSettings} palette={palette} plans={previewPlans} ads={previewAds} />
        </div>
      </div>

      {/* FAB toggle — preview open: close icon; preview closed: preview icon + label */}
      <button
        onClick={() => setShowPreviewModal((v) => !v)}
        aria-label={showPreviewModal ? 'Close preview' : 'Open preview'}
        className="xl:hidden fixed z-[9999] flex items-center justify-center shadow-xl transition-all active:scale-95"
        style={{
          bottom: 'calc(5rem + env(safe-area-inset-bottom, 0px))',
          right: '16px',
          background: showPreviewModal ? 'rgba(28,25,23,0.85)' : 'var(--accent-primary)',
          color: showPreviewModal ? '#fff' : '#1c1917',
          fontWeight: 700,
          fontSize: '0.875rem',
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
          borderRadius: showPreviewModal ? '50%' : '9999px',
          width: showPreviewModal ? '44px' : 'auto',
          height: showPreviewModal ? '44px' : 'auto',
          padding: showPreviewModal ? '0' : '10px 18px',
          gap: showPreviewModal ? '0' : '8px',
        }}
      >
        {showPreviewModal ? (
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 8.25h3m-3 3.75h3m-3 3.75H12" />
            </svg>
            Preview
          </>
        )}
      </button>

      {/* Full-screen portal preview — no phone chrome, fills the entire screen */}
      {showPreviewModal && (
        <div
          className="xl:hidden fixed inset-0 z-[9997] overflow-y-auto overflow-x-hidden"
          style={{ background: palette.background, scrollbarWidth: 'none' }}
        >
          <PortalPreview settings={previewSettings} palette={palette} plans={previewPlans} ads={previewAds} fullscreen />
        </div>
      )}
    </div>
  );
}
