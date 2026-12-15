'use client';

import { useState } from 'react';
import { api } from '../../lib/api';
import { PayoutReversalResult, PayoutReversalUploadResponse } from '../../lib/types';
import { useAuth } from '../../context/AuthContext';
import Header from '../../components/Header';
import ConfirmDialog from '../../components/ConfirmDialog';
import { formatKES } from '../../lib/format';

const OUTCOME_LABEL: Record<PayoutReversalResult['outcome'], string> = {
  matched: 'Will be re-owed',
  applied: 'Re-owed',
  already_reversed: 'Already recorded',
  not_found: 'Not our payout',
  not_completed: 'Needs review',
  amount_mismatch: 'Needs review',
  party_mismatch: 'Needs review',
  no_principal_row: 'Needs review',
  receipt_conflict: 'Needs review',
};

function outcomeClass(outcome: PayoutReversalResult['outcome']): string {
  if (outcome === 'matched') return 'bg-amber-500/15 text-amber-600 dark:text-amber-400';
  if (outcome === 'applied') return 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400';
  if (outcome === 'already_reversed' || outcome === 'not_found') return 'bg-foreground/10 text-foreground-muted';
  return 'bg-red-500/15 text-red-600 dark:text-red-400';
}

function money(value: number | null | undefined): string {
  return value === null || value === undefined ? '-' : formatKES(value);
}

export default function PayoutReversalsClient() {
  const { user } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<PayoutReversalUploadResponse | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  if (user?.role !== 'admin') {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="card p-8 text-center">
          <h2 className="text-lg font-semibold mb-2">Admin Access Required</h2>
          <p className="text-foreground-muted text-sm">You need admin privileges to view this page.</p>
        </div>
      </div>
    );
  }

  const run = async (apply: boolean) => {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      setResult(await api.uploadPayoutReversalStatement(file, apply));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Upload failed');
    } finally {
      setBusy(false);
      setConfirmOpen(false);
    }
  };

  const canApply = !!result && !result.applied && result.to_apply > 0;

  return (
    <div className="space-y-6">
      <Header
        title="Payout reversals"
        subtitle="Find reseller payouts that the receiving paybill or till sent back"
      />

      <div className="card p-5 sm:p-6 space-y-4">
        <p className="text-sm text-foreground-muted">
          Safaricom does not tell us when a business reverses a payout. Download the org statement
          for shortcode 4159825 from the M-Pesa portal (.xls) and upload it here. You will see a
          preview first; nothing changes until you apply. Applied reversals are added back to the
          reseller&apos;s balance and go out with their next normal payout. No money is sent from
          this page.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
          <input
            type="file"
            accept=".xls,.csv"
            onChange={(e) => {
              setFile(e.target.files?.[0] || null);
              setResult(null);
              setError(null);
            }}
            className="text-sm min-w-0"
          />
          <button
            onClick={() => run(false)}
            disabled={!file || busy}
            className="btn-primary px-5 py-2.5 text-sm w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {busy ? 'Checking...' : 'Check statement'}
          </button>
        </div>
        {error && <p className="text-sm text-red-500">{error}</p>}
      </div>

      {result && (
        <div className="card p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="text-sm">
              <p className="font-semibold">
                {result.reversals_found === 0
                  ? 'No reversals on this statement.'
                  : `${result.reversals_found} reversal(s) on this statement`}
              </p>
              <p className="text-foreground-muted">
                {result.applied
                  ? `Applied. ${formatKES(result.requeued_total)} added back to reseller balances.`
                  : `${result.to_apply} to apply, ${result.needs_review} need review.`}
              </p>
            </div>
            {canApply && (
              <button
                onClick={() => setConfirmOpen(true)}
                disabled={busy}
                className="btn-primary px-5 py-2.5 text-sm w-full sm:w-auto disabled:opacity-50"
              >
                Apply {result.to_apply} reversal(s)
              </button>
            )}
          </div>

          {result.results.length > 0 && (
            <div className="space-y-3">
              {result.results.map((r) => (
                <div
                  key={`${r.reversal_receipt}-${r.original_receipt}`}
                  className="rounded-lg border border-border p-3 text-sm space-y-1"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-medium break-words">
                      {r.reseller_name ? `${r.reseller_name} (#${r.reseller_id})` : r.other_party || 'Unknown'}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${outcomeClass(r.outcome)}`}>
                      {OUTCOME_LABEL[r.outcome] || r.outcome}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-foreground-muted">
                    <span>Payout: <span className="font-mono">{r.original_receipt}</span></span>
                    <span>Reversal: <span className="font-mono">{r.reversal_receipt}</span></span>
                    <span>Returned: {money(r.statement_amount)}</span>
                    <span>We sent (net): {money(r.recorded_net_amount)}</span>
                    <span>Reversed by: {r.other_party || '-'}</span>
                    <span>When (EAT): {r.completion_time || '-'}</span>
                    {r.requeued_amount ? <span>Added back: {money(r.requeued_amount)}</span> : null}
                  </div>
                  <p className="text-xs text-foreground-muted">{r.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <ConfirmDialog
        isOpen={confirmOpen}
        title="Apply payout reversals?"
        message={`This marks ${result?.to_apply ?? 0} payout(s) as reversed and adds the money back to each reseller's balance. It will go out with their next normal payout. If a reseller's paybill or till is wrong, fix it first or the next payout may bounce too.`}
        confirmLabel="Apply"
        variant="warning"
        loading={busy}
        onConfirm={() => run(true)}
        onClose={() => setConfirmOpen(false)}
      />
    </div>
  );
}
