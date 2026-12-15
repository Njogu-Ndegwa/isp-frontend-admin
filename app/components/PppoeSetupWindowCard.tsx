'use client';

import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { useAlert } from '../context/AlertContext';
import { useT } from '../lib/i18n';
import { usePermissions } from '../hooks/usePermissions';
import { PERMISSIONS } from '../lib/permissions';
import type { PppoeSetupWindowSettings } from '../lib/types';

/**
 * Account-wide switch: "New PPPoE customers go online straight away".
 * When on, a PPPoE customer you create is online for the minutes set here,
 * free (setup / maintenance window, no payment recorded), then drops off
 * unless they have paid. Fetched once on open; no polling.
 */
export default function PppoeSetupWindowCard() {
  const t = useT();
  const { showAlert } = useAlert();
  const { can } = usePermissions();
  const [settings, setSettings] = useState<PppoeSetupWindowSettings | null>(null);
  const [minutes, setMinutes] = useState('60');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    api.getPppoeSetupWindow()
      .then((s) => { if (alive) { setSettings(s); setMinutes(String(s.minutes)); } })
      .catch((err) => { if (alive) setError(err instanceof Error ? err.message : t('Could not load the setting')); });
    return () => { alive = false; };
  }, [t]);

  if (!can(PERMISSIONS.customersManage)) return null;

  const min = settings?.min_minutes ?? 5;
  const max = settings?.max_minutes ?? 1440;
  const parsed = Number(minutes);
  const minutesValid = Number.isInteger(parsed) && parsed >= min && parsed <= max;

  const save = async (enabled: boolean) => {
    if (!minutesValid) {
      setError(t('Minutes must be between {min} and {max}', { min, max }));
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const res = await api.setPppoeSetupWindow(enabled, parsed);
      setSettings(res);
      setMinutes(String(res.minutes));
      showAlert('success', res.enabled
        ? t('New PPPoE customers will be online for {minutes} minutes for free', { minutes: res.minutes })
        : t('New PPPoE customers will stay offline until they pay'));
    } catch (err) {
      setError(err instanceof Error ? err.message : t('Could not save the setting'));
    } finally {
      setSaving(false);
    }
  };

  const enabled = settings?.enabled ?? false;

  return (
    <section className="rounded-2xl bg-background-secondary border border-border overflow-hidden" data-testid="pppoe-setup-window">
      <div className="p-5 border-b border-border">
        <h2 className="text-base font-semibold text-foreground">{t('New PPPoE customers')}</h2>
        <p className="text-xs text-foreground-muted mt-0.5">{t('Applies to all your routers')}</p>
      </div>
      <div className="p-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <label id="pppoe-setup-window-label" className="block text-sm font-medium text-foreground">
              {t('Go online straight away when created')}
            </label>
            <p className="text-xs text-foreground-muted mt-0.5">
              {enabled
                ? t('A new PPPoE customer is online for free for the minutes below, so you can test the line. After that they go offline unless they have paid. No payment is recorded.')
                : t('Off: a new PPPoE customer stays offline until they pay or you activate them.')}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={enabled}
            aria-labelledby="pppoe-setup-window-label"
            disabled={saving || settings === null}
            onClick={() => save(!enabled)}
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-60 ${enabled ? 'bg-accent-primary' : 'bg-background-tertiary border border-border'}`}
          >
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${enabled ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end gap-3">
          <div className="flex-1">
            <label htmlFor="pppoe-setup-window-minutes" className="block text-xs font-medium text-foreground-muted mb-1.5">
              {t('Free minutes ({min}-{max})', { min, max })}
            </label>
            <input
              id="pppoe-setup-window-minutes"
              type="number"
              inputMode="numeric"
              min={min}
              max={max}
              className="input"
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
              disabled={saving || settings === null}
            />
          </div>
          <button
            type="button"
            className="btn-primary min-h-[44px]"
            disabled={saving || settings === null || !minutesValid || parsed === settings?.minutes}
            onClick={() => save(enabled)}
          >
            {saving ? t('Saving...') : t('Save minutes')}
          </button>
        </div>
        {error && <p className="text-xs text-danger" role="alert">{error}</p>}
      </div>
    </section>
  );
}
