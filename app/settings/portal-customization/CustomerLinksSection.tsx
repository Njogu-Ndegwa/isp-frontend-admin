'use client';

import { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { PORTAL_URL } from '../../lib/livePortalPreview';
import { useAlert } from '../../context/AlertContext';
import type { Router } from '../../lib/types';

// Links a reseller hands to customers, per router: the plans page (works from
// any phone that already has internet, e.g. to buy for a TV) and the device
// page (adds a TV to a plan the customer already paid for).

export function plansLink(identity: string): string {
  return `${PORTAL_URL}/?router=${encodeURIComponent(identity)}`;
}

export function devicesLink(origin: string, identity: string): string {
  return `${origin.replace(/\/+$/, '')}/r/${encodeURIComponent(identity)}/share`;
}

export function customerMessage(plans: string, devices: string, supportPhone?: string | null): string {
  const lines = [
    'Buy internet or pay for your TV / other device:',
    plans,
    '',
    'Already paid for a plan that covers 2 or more devices? Add your TV here with your M-Pesa code or access code:',
    devices,
  ];
  if (supportPhone && supportPhone.trim()) lines.push('', `Help: ${supportPhone.trim()}`);
  return lines.join('\n');
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function LinkRow({ label, hint, url, onCopy }: { label: string; hint: string; url: string; onCopy: (t: string) => void }) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-medium text-foreground-muted">{label}</p>
      <div className="flex items-stretch gap-2">
        <input readOnly value={url} className="input flex-1 min-w-0 text-xs font-mono" onFocus={(e) => e.target.select()} />
        <button type="button" className="btn btn-secondary px-3 text-xs shrink-0" onClick={() => onCopy(url)}>
          Copy
        </button>
      </div>
      <p className="text-xs text-foreground-muted">{hint}</p>
    </div>
  );
}

export default function CustomerLinksSection({ supportPhone }: { supportPhone?: string | null }) {
  const { showAlert } = useAlert();
  const [routers, setRouters] = useState<Router[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    api.getRouters()
      .then((list) => { if (!cancelled) setRouters(list.filter((r) => !!r.identity)); })
      .catch(() => { if (!cancelled) setRouters([]); });
    return () => { cancelled = true; };
  }, []);

  const copy = async (text: string) => {
    const ok = await copyText(text);
    showAlert(ok ? 'success' : 'error', ok ? 'Copied' : 'Could not copy. Select the link and copy it by hand.');
  };

  return (
    <section className="rounded-2xl bg-background-secondary border border-border overflow-hidden">
      <div className="p-5 border-b border-border">
        <h2 className="text-base font-semibold text-foreground">Customer Links</h2>
        <p className="text-xs text-foreground-muted mt-0.5">
          Send these to customers. They always show your current plans, so they never need updating.
        </p>
      </div>
      <div className="p-5 space-y-6">
        {routers === null && <p className="text-sm text-foreground-muted">Loading…</p>}
        {routers !== null && routers.length === 0 && (
          <p className="text-sm text-foreground-muted">Add a router to get its customer links.</p>
        )}
        {routers?.map((router) => {
          const plans = plansLink(router.identity);
          // Rendered only after the routers load in the browser, so window exists.
          const devices = devicesLink(window.location.origin, router.identity);
          const message = customerMessage(plans, devices, supportPhone);
          return (
            <div key={router.id} className="space-y-3">
              {routers.length > 1 && <p className="text-sm font-semibold text-foreground">{router.name}</p>}
              <LinkRow
                label="Plans page"
                hint="Opens your plans from any phone with internet, even one already connected. For a TV, tap Connect a TV / Device, enter the TV's MAC and pay."
                url={plans}
                onCopy={copy}
              />
              <LinkRow
                label="Add a TV to a paid plan"
                hint="For plans that cover 2 or more devices: the customer enters their M-Pesa code or access code, then the TV's MAC. No extra payment."
                url={devices}
                onCopy={copy}
              />
              <div className="flex flex-wrap gap-2">
                <button type="button" className="btn btn-primary text-xs px-3" onClick={() => copy(message)}>
                  Copy message with instructions
                </button>
                <a
                  className="btn btn-secondary text-xs px-3"
                  href={`https://wa.me/?text=${encodeURIComponent(message)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Share on WhatsApp
                </a>
              </div>
            </div>
          );
        })}
        <p className="text-xs text-foreground-muted">
          Changing your business name is safe. Changing a router&apos;s identity changes these links.
        </p>
      </div>
    </section>
  );
}
