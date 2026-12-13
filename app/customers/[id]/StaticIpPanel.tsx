'use client';

import { useCallback, useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { useAlert } from '../../context/AlertContext';
import ConfirmDialog from '../../components/ConfirmDialog';
import { formatAmount } from '../../lib/format';
import { formatBps, formatBytes } from '../../lib/live';
import type { ActivatePPPoERequest, Customer, StaticActionResponse, StaticStatusResponse } from '../../lib/types';
import { staticFindings, staticRate, staticTraffic, type StaticTone } from './staticIp';
import {
  activationConfirmLabel,
  activationConflict,
  activationConflictHint,
  activationConflictMessage,
  isNoPayment,
  manualPaymentHint,
  manualPaymentOptions,
  type ActivationConflict,
} from '../../lib/manualActivation';
import { useT } from '../../lib/i18n';
import { PERMISSIONS } from '../../lib/permissions';
import { usePermissions } from '../../hooks/usePermissions';
import ModalPortal from '../../components/ModalPortal';

const TONE_CLASS: Record<StaticTone, string> = {
  success: 'bg-success/10 border-success/20 text-success',
  warning: 'bg-warning/10 border-warning/30 text-warning',
  danger: 'bg-danger/10 border-danger/30 text-danger',
  neutral: 'bg-background-tertiary border-border text-foreground-muted',
};

/**
 * Router control for a static-IP customer: what the router is doing for this
 * IP right now, plus record-payment, suspend, re-sync and device-pin actions.
 * Status is read when the card opens and after every action — not on a timer.
 */
export default function StaticIpPanel({ customer, onChanged }: { customer: Customer; onChanged: () => void }) {
  const { showAlert } = useAlert();
  const [status, setStatus] = useState<StaticStatusResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [confirmSuspend, setConfirmSuspend] = useState(false);
  const [confirmUnpin, setConfirmUnpin] = useState(false);
  const [payOpen, setPayOpen] = useState(false);
  const [payForm, setPayForm] = useState<ActivatePPPoERequest>({ payment_method: 'cash' });
  // Set when the backend refused because the customer already paid / is active.
  const [payConflict, setPayConflict] = useState<ActivationConflict | null>(null);
  const t = useT();
  // Recording a payment / activating needs customers.manage, as on the list.
  const { can } = usePermissions();
  const canManageCustomers = can(PERMISSIONS.customersManage);
  const noPayment = isNoPayment(payForm.payment_method);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setStatus(await api.getStaticStatus(customer.id));
    } catch (err) {
      showAlert('error', err instanceof Error ? err.message : 'Could not read the router');
    } finally {
      setLoading(false);
    }
  }, [customer.id, showAlert]);

  useEffect(() => { void load(); }, [load]);

  const run = async (name: string, action: () => Promise<StaticActionResponse>, success: string) => {
    setBusy(name);
    try {
      const result = await action();
      if (result.router_result === 'ok') {
        showAlert('success', success);
      } else {
        showAlert('warning', `Saved, but the router was not updated yet: ${result.router_error || 'unreachable'}. It will retry automatically.`);
      }
      if (result.mac_mismatch) {
        showAlert('warning', `Another device (${result.observed_mac}) is using this IP and is being blocked.`);
      }
      onChanged();
      await load();
    } catch (err) {
      showAlert('error', err instanceof Error ? err.message : 'Action failed');
    } finally {
      setBusy(null);
    }
  };

  const closePay = () => {
    setPayOpen(false);
    setPayConflict(null);
  };

  // Record payment keeps the modal open on a 409 so the reseller sees the
  // customer already paid, and can still confirm a genuine second payment.
  const recordPayment = async () => {
    const force = !!payConflict;
    setBusy('pay');
    try {
      const result = await api.activateStatic(customer.id, force ? { ...payForm, force: true } : payForm);
      closePay();
      if (result.router_result === 'ok') {
        showAlert('success', noPayment ? t('Activated without payment and access opened') : 'Payment recorded and access opened');
      } else {
        showAlert('warning', `Saved, but the router was not updated yet: ${result.router_error || 'unreachable'}. It will retry automatically.`);
      }
      onChanged();
      await load();
    } catch (err) {
      const conflict = activationConflict(err);
      if (conflict) {
        setPayConflict(conflict);
        onChanged();
        return;
      }
      closePay();
      showAlert('error', err instanceof Error ? err.message : 'Action failed');
    } finally {
      setBusy(null);
    }
  };

  const findings = status ? staticFindings(status) : [];
  const r = status?.router;
  const pinned = status?.static_mac || r?.pinned_mac || null;
  const observed = r?.reachable && !r.error ? r.observed_mac || r.host?.mac || null : null;
  const traffic = status ? staticTraffic(status) : null;
  const rate = status ? staticRate(status) : null;
  const access = status?.actual_access ?? null;
  const canResume = (status?.status ?? customer.status) === 'inactive'
    && !!(status?.expiry ?? customer.expiry)
    && new Date(`${(status?.expiry ?? customer.expiry).replace(/Z$/, '')}Z`).getTime() > Date.now();

  return (
    <div className="card p-5 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-foreground-muted uppercase tracking-wider">Connection &amp; devices</h3>
          <p className="text-xs text-foreground-muted mt-0.5">
            Static IP {customer.static_ip || '—'} on {status?.router_name || customer.router?.name || 'assigned router'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => void load()}
          disabled={loading}
          className="text-xs text-foreground-muted hover:text-foreground disabled:opacity-50"
        >
          {loading ? 'Reading router…' : 'Refresh'}
        </button>
      </div>

      <div className="rounded-lg border border-border p-3 space-y-2" data-testid="static-device-usage">
        <div className="flex items-center justify-between gap-2 text-sm">
          <span className="font-medium text-foreground">
            {!status ? 'Checking device status…' : r?.reachable === false || r?.error ? 'Device status unavailable' : observed ? '1 device seen by access router' : 'No device seen by access router'}
          </span>
          {r?.reachable === false || r?.error ? <span className="text-warning text-xs">Router unavailable</span> : null}
        </div>
        {observed && <p className="font-mono text-xs text-foreground-muted break-all">{observed}</p>}
        {traffic ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div><span className="text-foreground-muted">Downloaded</span><p className="font-medium text-foreground">{formatBytes(traffic.download)}</p></div>
            <div><span className="text-foreground-muted">Uploaded</span><p className="font-medium text-foreground">{formatBytes(traffic.upload)}</p></div>
            {rate && <>
              <div><span className="text-foreground-muted">Download now</span><p className="font-medium text-foreground">{formatBps(rate.download)}</p></div>
              <div><span className="text-foreground-muted">Upload now</span><p className="font-medium text-foreground">{formatBps(rate.upload)}</p></div>
            </>}
          </div>
        ) : (
          <p className="text-xs text-foreground-muted">{!status ? 'Checking traffic counters…' : 'Device traffic counters are unavailable from this router.'}</p>
        )}
        <p className="text-xs text-foreground-muted">
          {traffic?.source === 'queue' ? 'Traffic for this static IP since its router queue was created or reset.' :
            traffic?.source === 'host' ? 'Traffic recorded for this router host session.' :
              'No per-device counter is available on the access router.'}
        </p>
        <p className="text-xs text-foreground-muted">The access router sees the customer router; phones and laptops behind its Wi-Fi or NAT need customer-router management to appear individually.</p>
      </div>

      <dl className="grid grid-cols-2 gap-3 text-sm">
        <div className="bg-background-tertiary rounded-lg p-3">
          <dt className="text-xs text-foreground-muted uppercase tracking-wider">IP address</dt>
          <dd className="font-mono text-foreground mt-1">{customer.static_ip || '—'}</dd>
        </div>
        <div className="bg-background-tertiary rounded-lg p-3">
          <dt className="text-xs text-foreground-muted uppercase tracking-wider">Router access</dt>
          <dd className="mt-1">
            {access === 'enabled' && <span className="badge badge-success">Enabled</span>}
            {access === 'suspended' && <span className="badge badge-danger">Suspended</span>}
            {access === null && <span className="text-foreground-muted">{loading ? '…' : 'Unknown'}</span>}
          </dd>
        </div>
        <div className="bg-background-tertiary rounded-lg p-3">
          <dt className="text-xs text-foreground-muted uppercase tracking-wider">Speed limit</dt>
          <dd className="font-mono text-foreground mt-1">{r?.queue?.max_limit || '—'}</dd>
        </div>
        <div className="bg-background-tertiary rounded-lg p-3">
          <dt className="text-xs text-foreground-muted uppercase tracking-wider">Device seen</dt>
          <dd className="mt-1 text-foreground">
            {observed ? (
              <span className="font-mono text-xs">{observed}{r?.host?.idle_time ? ` · idle ${r.host.idle_time}` : ''}</span>
            ) : (
              <span className="text-foreground-muted">{loading ? '…' : r?.reachable === false || r?.error ? 'Unknown' : 'Not seen'}</span>
            )}
          </dd>
        </div>
        <div className="bg-background-tertiary rounded-lg p-3 col-span-2">
          <dt className="text-xs text-foreground-muted uppercase tracking-wider">Pinned device</dt>
          <dd className="font-mono text-foreground mt-1 flex items-center justify-between gap-2">
            <span>{pinned || 'Not pinned yet'}</span>
            {typeof r?.pin_hits === 'number' && r.pin_hits > 0 && (
              <span className="text-xs text-warning font-sans">{r.pin_hits} blocked packets</span>
            )}
          </dd>
          <p className="text-xs text-foreground-muted mt-1">Any other device using this IP is blocked.</p>
        </div>
      </dl>

      {findings.length > 0 && (
        <ul className="space-y-2">
          {findings.map((f) => (
            <li key={f.text} className={`text-xs rounded-lg border p-3 ${TONE_CLASS[f.tone]}`}>{f.text}</li>
          ))}
        </ul>
      )}

      <div className="grid grid-cols-2 gap-2">
        {canResume && (
          <button type="button" className="btn-secondary col-span-2" disabled={!!busy}
            onClick={() => void run('resume', () => api.resumeStatic(customer.id), 'Access resumed; expiry and payments unchanged')}>
            {busy === 'resume' ? 'Resuming…' : 'Resume remaining access'}
          </button>
        )}
        {canManageCustomers && (
          <button type="button" className="btn-primary col-span-2" disabled={!!busy} onClick={() => setPayOpen(true)}>
            Record payment &amp; activate
          </button>
        )}
        <button
          type="button"
          className="btn-secondary"
          disabled={!!busy}
          onClick={() => void run('sync', () => api.syncStatic(customer.id), 'Router updated')}
        >
          {busy === 'sync' ? 'Syncing…' : 'Re-sync router'}
        </button>
        <button
          type="button"
          className="px-4 py-2 rounded-lg text-sm font-medium border border-danger/30 text-danger hover:bg-danger/10 transition-colors disabled:opacity-50"
          disabled={!!busy || access === 'suspended'}
          onClick={() => setConfirmSuspend(true)}
        >
          Suspend now
        </button>
        {r?.observed_mac && r.observed_mac !== pinned && (
          <button
            type="button"
            className="btn-secondary col-span-2"
            disabled={!!busy}
            onClick={() => void run('pin', () => api.pinStatic(customer.id, r.observed_mac ?? null), `Pinned to ${r.observed_mac}`)}
          >
            Pin to the device seen now ({r.observed_mac})
          </button>
        )}
        {pinned && (
          <button
            type="button"
            className="btn-secondary col-span-2"
            disabled={!!busy}
            onClick={() => setConfirmUnpin(true)}
          >
            Reset device pin
          </button>
        )}
      </div>

      <ConfirmDialog
        isOpen={confirmSuspend}
        onClose={() => setConfirmSuspend(false)}
        onConfirm={() => {
          setConfirmSuspend(false);
          void run('suspend', () => api.suspendStatic(customer.id), 'Suspended: the device now sees the payment page');
        }}
        title="Suspend static IP"
        message={`${customer.name || 'This customer'} loses internet now and sees the payment page until a payment is recorded.`}
        confirmLabel="Suspend"
        variant="danger"
        loading={busy === 'suspend'}
      />
      <ConfirmDialog
        isOpen={confirmUnpin}
        onClose={() => setConfirmUnpin(false)}
        onConfirm={() => {
          setConfirmUnpin(false);
          void run('unpin', () => api.pinStatic(customer.id, null), 'Pin cleared: the next device seen while paid up will be pinned');
        }}
        title="Reset device pin"
        message="Use this when the customer replaced their router. Until the new device is seen, anyone who types in this IP can use it."
        confirmLabel="Reset pin"
        variant="warning"
        loading={busy === 'unpin'}
      />

      {payOpen && (
        <ModalPortal>
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/50" onClick={closePay}>
            <div className="card p-6 w-full max-w-sm space-y-4" style={{ maxHeight: '90dvh', overflowY: 'auto', overscrollBehavior: 'contain' }} onClick={(e) => e.stopPropagation()}>
              <h3 className="text-lg font-semibold text-foreground">{noPayment ? t('Activate without payment') : 'Record payment'}</h3>
              {noPayment ? (
                <p className="text-sm text-foreground-muted">
                  {t('Activates {plan} for its full period without recording a payment, and opens access on the router.', {
                    plan: customer.plan?.name || t('the plan'),
                  })}
                </p>
              ) : (
                <p className="text-sm text-foreground-muted">
                  Records {customer.plan?.price != null ? formatAmount(customer.plan.price) : 'the plan price'} for{' '}
                  {customer.plan?.name || 'the plan'}, extends the expiry and opens access on the router.
                </p>
              )}
              <div>
                <label htmlFor="static-payment-method" className="block text-sm font-medium text-foreground-muted mb-1.5">Payment method</label>
                <select
                  id="static-payment-method"
                  className="select"
                  value={payForm.payment_method}
                  onChange={(e) => setPayForm({ ...payForm, payment_method: e.target.value as ActivatePPPoERequest['payment_method'] })}
                >
                  {manualPaymentOptions(canManageCustomers).map((o) => (
                    <option key={o.value} value={o.value}>{t(o.label)}</option>
                  ))}
                </select>
                <p className="text-xs text-foreground-muted mt-1" data-testid="activate-payment-hint">
                  {t(manualPaymentHint(payForm.payment_method))}
                </p>
              </div>
              <div>
                <label htmlFor="static-payment-reference" className="block text-sm font-medium text-foreground-muted mb-1.5">Reference (optional)</label>
                <input
                  id="static-payment-reference"
                  className="input"
                  value={payForm.payment_reference || ''}
                  onChange={(e) => setPayForm({ ...payForm, payment_reference: e.target.value })}
                  placeholder="Receipt number (optional)"
                />
              </div>
              <div>
                <label htmlFor="static-payment-notes" className="block text-sm font-medium text-foreground-muted mb-1.5">Notes (optional)</label>
                <input
                  id="static-payment-notes"
                  className="input"
                  value={payForm.notes || ''}
                  onChange={(e) => setPayForm({ ...payForm, notes: e.target.value })}
                />
              </div>
              {payConflict && (
                <div role="alert" data-testid="activate-conflict" className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-sm space-y-1">
                  <p className="font-medium text-foreground">{activationConflictMessage(payConflict)}</p>
                  <p className="text-foreground-muted">{t(activationConflictHint(payForm.payment_method))}</p>
                </div>
              )}
              <div className="flex gap-3 pt-2">
                <button type="button" className="btn-secondary flex-1" onClick={closePay}>Cancel</button>
                <button
                  type="button"
                  className="btn-primary flex-1"
                  disabled={!!busy}
                  onClick={() => { void recordPayment(); }}
                >
                  {busy === 'pay'
                    ? 'Saving…'
                    : payConflict
                      ? t(activationConfirmLabel(payForm.payment_method))
                      : noPayment ? t('Activate without payment') : 'Record payment'}
                </button>
              </div>
            </div>
          </div>
        </ModalPortal>
      )}
    </div>
  );
}
