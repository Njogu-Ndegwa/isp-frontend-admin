'use client';

import type { Plan } from '../../lib/types';

// Which hotspot plans "Count only time online" applies to.
// null = every hotspot plan (the default); a list = only those plans.

export function toggleId(ids: number[], id: number, on: boolean): number[] {
  const set = new Set(ids);
  if (on) set.add(id);
  else set.delete(id);
  return Array.from(set).sort((a, b) => a - b);
}

export default function OnlineTimePlanPicker({
  plans,
  value,
  onChange,
}: {
  plans: Plan[];
  value: number[] | null | undefined;
  onChange: (ids: number[] | null) => void;
}) {
  const allPlans = value == null;
  const chosen = value ?? [];

  return (
    <div className="ml-1 pl-3 border-l-2 border-border space-y-2">
      <p className="text-xs font-medium text-foreground-muted">Apply to</p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onChange(null)}
          className={`px-3 py-1.5 rounded-lg border text-xs font-medium ${allPlans ? 'border-accent-primary text-accent-primary' : 'border-border text-foreground-muted'}`}
        >
          All plans
        </button>
        <button
          type="button"
          onClick={() => onChange(allPlans ? [] : chosen)}
          className={`px-3 py-1.5 rounded-lg border text-xs font-medium ${!allPlans ? 'border-accent-primary text-accent-primary' : 'border-border text-foreground-muted'}`}
        >
          Only plans I choose
        </button>
      </div>
      {!allPlans && (
        <div className="space-y-1">
          {plans.length === 0 && <p className="text-xs text-foreground-muted">No hotspot plans yet.</p>}
          {plans.map((plan) => (
            <label key={plan.id} className="flex items-center gap-2 min-h-[36px] text-sm text-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={chosen.includes(plan.id)}
                onChange={(e) => onChange(toggleId(chosen, plan.id, e.target.checked))}
                className="w-4 h-4 rounded border-border text-accent-primary focus:ring-accent-primary"
              />
              <span className="truncate">{plan.name}</span>
            </label>
          ))}
          {plans.length > 0 && chosen.length === 0 && (
            <p className="text-xs text-warning">No plan chosen: every plan runs on clock time until you tick at least one.</p>
          )}
        </div>
      )}
    </div>
  );
}
