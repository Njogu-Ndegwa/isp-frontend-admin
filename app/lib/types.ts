// Dashboard Analytics Types
export interface AnalyticsSummary {
  totalTransactions: number;
  totalRevenue: number;
  totalUniqueUsers: number;
  uniqueCustomers: number;
  avgRevenuePerDay: number;
  avgTransactionsPerDay: number;
}

export interface TodayStats {
  date: string;
  revenue: number;
  transactions: number;
  hourlyCumulative: HourlyCumulative[];
}

export interface Averages {
  dailyRevenue: number;
  dailyTransactions: number;
  transactionValue: number;
  revenuePerCustomer: number;
  downloadSpeedMbps: number;
  uploadSpeedMbps: number;
}

export interface DailyTrend {
  date: string;
  label: string;
  transactions: number;
  revenue: number;
  users: number;
}

export interface HourlyPattern {
  hour: number;
  transactions: number;
  revenue: number;
}

export interface HourlyCumulative {
  hour: number;
  hourLabel: string;
  revenue: number;
  transactions: number;
  cumulativeRevenue: number;
  cumulativeTransactions: number;
}

export interface PlanPerformance {
  name: string;
  count: number;
  revenue: number;
  color?: string;
}

export interface TopSpender {
  phone: string;
  amount: number;
}

export interface UserPurchaseCounts {
  "1_purchase": number;
  "2_purchases": number;
  "3_purchases": number;
  "4plus_purchases": number;
}

export interface DayDetail {
  date: string;
  dateLabel: string;
  totalTransactions: number;
  totalRevenue: number;
  uniqueUsers: number;
  avgDailySpendPerUser: number;
  repeatCustomers: number;
  repeatCustomerPercent: number;
  plans: PlanPerformance[];
  hourlyActivity: Record<string, number>;
  hourlyRevenue: Record<string, number>;
  hourlyCumulative: HourlyCumulative[];
  hourlyByPlan: Record<string, Record<string, number>>;
  topSpenders: TopSpender[];
  firstTransaction: string;
  lastTransaction: string;
  userPurchaseCounts: UserPurchaseCounts;
}

export interface DashboardAnalytics {
  extractedAt: string;
  periodDays: number;
  summary: AnalyticsSummary;
  today: TodayStats;
  averages: Averages;
  activeCustomers: number;
  dailyTrend: DailyTrend[];
  hourlyPattern: HourlyPattern[];
  planPerformance: PlanPerformance[];
  days: Record<string, DayDetail>;
  mikrotik?: unknown;
}

// Revenue Over Time Chart
export type RevenueOverTimePeriod = '7d' | '30d' | '90d' | '6m' | '1y' | 'custom';

export interface RevenueDataPoint {
  date: string;
  label: string;
  revenue: number;
  transactions: number;
}

export interface RevenueOverTimeResponse {
  period: string;
  group_by: 'daily' | 'weekly' | 'monthly';
  start_date: string;
  end_date: string;
  router_id: number | null;
  data: RevenueDataPoint[];
  totals: {
    revenue: number;
    transactions: number;
    avg_per_period: number;
  };
}

// Daily Transactions Chart - GET /api/dashboard/transactions-daily
export type DailyTransactionsPeriod = '7d' | '30d' | '90d' | '6m' | '1y' | 'custom';

export type TransactionPaymentMethod =
  | 'mobile_money'
  | 'cash'
  | 'card'
  | 'bank_transfer'
  | 'other';

export type TransactionStatusFilter =
  | 'completed'
  | 'pending'
  | 'failed'
  | 'refunded'
  | 'all';

export interface DailyTransactionPoint {
  date: string;
  label: string;
  transactions: number;
  revenue: number;
  /** Present when by_port=true: revenue split by recorded router port. */
  by_port?: Record<string, number>;
}

export interface DailyTransactionsResponse {
  period: string;
  start_date: string;
  end_date: string;
  router_id: number | null;
  payment_method: TransactionPaymentMethod | null;
  status: TransactionStatusFilter;
  by_port?: boolean;
  /** Ordered stacking keys ("unattributed" last) when by_port=true. */
  port_keys?: string[];
  data: DailyTransactionPoint[];
  totals: {
    transactions: number;
    revenue: number;
    active_days: number;
    avg_transactions_per_day: number;
    avg_transactions_per_active_day: number;
  };
  generated_at: string;
}

// DB Pool Monitoring - GET /api/admin/db-pool
export type DbPoolPressureLevel = 'healthy' | 'watch' | 'warning' | 'critical';

export type DbPoolPattern =
  | 'normal_pool_pressure'
  | 'moderate_pool_checkout'
  | 'high_pool_checkout'
  | 'very_high_pool_checkout'
  | 'low_checkout_headroom'
  | 'very_low_checkout_headroom'
  | 'overflow_connections_in_use'
  | 'pool_exhausted'
  | string;

export interface DbPoolPressure {
  level: DbPoolPressureLevel;
  patterns: DbPoolPattern[];
  read: string;
}

export interface DbPoolSnapshot {
  status: string;
  configured_pool_size: number;
  configured_max_overflow: number;
  configured_max_app_connections: number;
  checked_out: number;
  checkout_headroom: number;
  checked_out_percent: number;
  pressure: DbPoolPressure;
}

export interface DbConnectionStateCount {
  state: string;
  count: number;
}

export interface DbWaitEventCount {
  wait_event_type: string;
  wait_event: string;
  count: number;
}

export interface DbPostgresActivity {
  skipped?: boolean;
  reason?: string;
  // Present when include_activity=true succeeds (the backend returns arrays of
  // grouped rows from pg_stat_activity, not maps).
  states?: DbConnectionStateCount[];
  wait_events?: DbWaitEventCount[];
  total_connections?: number;
  // Present when the pg_stat_activity query itself failed.
  error?: string;
  detail?: string;
}

export interface DbLongRunningConnection {
  pid?: number;
  usename?: string | null;
  application_name?: string | null;
  client_addr?: string | null;
  state?: string;
  wait_event_type?: string | null;
  wait_event?: string | null;
  age_seconds?: number;
  query_preview?: string;
  // backend tolerates additional fields
  [key: string]: unknown;
}

// GET /api/admin/router-cpu/by-model. Each point is over routers (each router's
// mean in the interval), not over samples. p50/p90 are upper edges of 10% bins.
export interface RouterCpuPoint {
  t: string;
  routers: number;
  avg: number;
  p50: number | null;
  p90: number | null;
  max: number;
  pct_over_80: number;
  pct_peaked_95: number;
  samples: number;
}

export interface RouterCpuModelSeries {
  board_name: string;
  ros_major: string | null;
  routers_now: number;
  avg_now: number | null;
  points: RouterCpuPoint[];
}

export interface RouterCpuByModelResponse {
  from: string;
  to: string;
  step_seconds: number;
  bucket_seconds: number;
  split_version: boolean;
  models: RouterCpuModelSeries[];
  deploys: { at: string; version: string | null; runtime_mode: string | null }[];
}

export interface DbPoolResponse {
  generated_at: string;
  pool_snapshot_timing: string;
  pool: DbPoolSnapshot;
  postgres_activity: DbPostgresActivity;
  long_running_connections: DbLongRunningConnection[];
}

// Operations health - GET /api/admin/ops-health (+ /history?hours=N)
// Field names mirror the backend contract exactly (ops-health-spec.md, 2026-09-22).
export type OpsHealthStatus = 'healthy' | 'watch' | 'warning' | 'critical' | 'unknown';

export type OpsHealthAlertSeverity = 'warning' | 'critical';

export interface OpsHealthAlert {
  key: string;
  severity: OpsHealthAlertSeverity;
  title: string;
  message: string;
  value: number | null;
  threshold: number | null;
  since: string | null;
}

/** p50/p95 in seconds plus a ratio against the 7-day baseline (null when the baseline is thin). */
export interface OpsHealthLatency {
  p50: number | null;
  p95: number | null;
  samples: number;
  baseline_p95: number | null;
  ratio: number | null;
}

export interface OpsHealthProvisioningCounts {
  scheduled: number;
  in_progress: number;
  retry_pending: number;
  router_updated: number;
  failed: number;
}

/** Management tunnel a router is reached over: its stored IP range, unless the
 * backend's routers.management_tunnel flag overrides it (e.g. SSTP). */
export type OpsHealthTunnel = 'wireguard' | 'l2tp' | 'sstp' | 'wg2_insurance' | 'aws_insurance' | 'other';

export interface OpsHealthProvisioningTopRouter {
  router_id: number;
  router_name: string | null;
  pending: number;
  last_error: string | null;
  tunnel?: OpsHealthTunnel | string;
}

export interface OpsHealthTunnelBacklog {
  routers: number;
  pending: number;
  routers_with_backlog: number;
}

export interface OpsHealthTunnelLatency {
  end_to_end: OpsHealthLatency | null;
  router_call: OpsHealthLatency | null;
  routers: number;
}

export interface OpsHealthProvisioningSection {
  status: OpsHealthStatus;
  window_minutes: number;
  counts: OpsHealthProvisioningCounts;
  success_ratio: number | null;
  routers_with_backlog: number;
  backlog_by_tunnel?: Partial<Record<string, OpsHealthTunnelBacklog>>;
  top_routers: OpsHealthProvisioningTopRouter[];
  latency: {
    end_to_end: OpsHealthLatency;
    router_call: OpsHealthLatency;
    by_tunnel?: Partial<Record<string, OpsHealthTunnelLatency>>;
  };
}

export interface OpsHealthPaymentsCounts {
  created: number;
  completed: number;
  failed: number;
  pending: number;
  pending_over_5m: number;
}

export interface OpsHealthPaymentsSection {
  status: OpsHealthStatus;
  window_minutes: number;
  counts: OpsHealthPaymentsCounts;
  callback_latency: OpsHealthLatency;
  minutes_since_last_completed: number | null;
}

export interface OpsHealthCleanupJob {
  last_finished_at: string | null;
  last_duration_seconds: number | null;
  skipped_runs_last_hour: number;
  last_error: string | null;
}

export interface OpsHealthExpirySection {
  status: OpsHealthStatus;
  expired_active_total: number;
  expired_active_hot: number;
  expired_active_quarantined: number;
  /** Expired-but-active customers on routers of suspended/inactive resellers (cut off at the platform level, not a live backlog). */
  expired_active_suspended_owner?: number;
  oldest_hot_expired_minutes: number | null;
  hot_by_tunnel?: Partial<Record<string, { routers: number; customers: number }>>;
  removal_latency: OpsHealthLatency;
  removal_latency_by_tunnel?: Partial<Record<string, OpsHealthLatency>>;
  cleanup_job: OpsHealthCleanupJob;
}

export interface OpsHealthTunnelCounts {
  online: number;
  offline: number;
  stale: number;
  total: number;
  /** Not heard from in 24h+ (active resellers only) — "probably down". Fleet counts only. */
  silent_24h?: number;
}

export type OpsHealthProblemState = 'attention' | 'recovering' | 'fixed';

export interface OpsHealthProblemWindow {
  payments: number;
  lost: number;
  first_try_pct: number | null;
  reach_pct: number | null;
  drops: number;
}

export interface OpsHealthProblemRouter {
  router_id: number;
  router_name: string | null;
  reseller: string | null;
  tunnel: string | null;
  state: OpsHealthProblemState;
  /** One plain-language line naming what triggered the state. */
  reason: string;
  /** Present when the router's management tunnel was changed in the last 7 days. */
  fix: { tunnel: string; label: string; at: string; at_short: string } | null;
  /** since_fix: judged since a tunnel change; last_24h: snapshot; last_window: the chosen window. */
  window: 'since_fix' | 'last_24h' | 'last_window';
  after: OpsHealthProblemWindow;
  before: OpsHealthProblemWindow;
  last_online_at: string | null;
  /** Paid customers not yet connected on this router right now (older than the 5-min grace). */
  waiting?: number;
  oldest_waiting_at?: string | null;
  /** Live "what is ailing it" from the router-diagnosis probe; absent/null until probed. */
  diagnosis?: OpsHealthRouterDiagnosis | null;
}

export type OpsHealthRouterAilment =
  | 'overloaded'
  | 'isp_blocks_server'
  | 'replaced_router'
  | 'congested_line'
  | 'lossy_line'
  | 'udp_blocked'
  | 'tunnel_down'
  | 'offline'
  | 'healthy_now'
  | 'login_rejected'
  | 'inconclusive';

/** Admin-only inference (the reseller UI shows facts, not verdicts). */
export interface OpsHealthRouterDiagnosis {
  /** Unknown values from a newer backend render as a neutral chip. */
  ailment: OpsHealthRouterAilment;
  /** Short plain-English label, e.g. "ISP blocks our server". Older backends omit it. */
  title?: string;
  /** Short human evidence, e.g. "TCP 5/5, API login timed out, CPU 100% (push 3 min ago)". */
  evidence: string;
  /** The same evidence as separate facts. */
  facts?: string[];
  /** Suggested next step. */
  action: string;
  /** Why, when known, e.g. "RouterOS 7 too heavy for this board (hAP lite, 7.24.1)". */
  hints?: string[];
  /** True when moving management to SSTP is the likely fix. */
  sstp_candidate: boolean;
  tcp_ok?: number;
  login?: 'ok' | 'timeout' | 'rejected' | 'error' | 'skipped' | 'spared';
  probed_at?: string;
}

export interface OpsHealthProblemRoutersSection {
  status: OpsHealthStatus;
  counts: Record<OpsHealthProblemState, number>;
  paid_not_connected_24h: number;
  paid_not_connected_daily_avg_before: number;
  /** Live: paid customers still waiting to be connected, and on how many routers. */
  waiting_now?: number;
  waiting_routers?: number;
  routers: OpsHealthProblemRouter[];
  routers_total: number;
  /** Present on GET /admin/ops-health/problem-routers?hours=N (a chosen window). */
  window_hours?: number;
  window_label?: string;
  paid_not_connected_window?: number;
  /** Average lost per window-length over the rest of the week. */
  paid_not_connected_avg_before?: number;
  /** The rules the routers were judged by, in plain words. */
  criteria?: string[];
  generated_at?: string;
}

export interface OpsHealthControlPath {
  available: boolean;
  native: number | null;
  transit_fallback: number | null;
  unrouted: number | null;
  checked_at: string | null;
}

export interface OpsHealthTunnelsSection {
  status: OpsHealthStatus;
  counts: OpsHealthTunnelCounts;
  by_tunnel?: Partial<Record<string, OpsHealthTunnelCounts>>;
  recent_drops_10m: number;
  platform_event: boolean;
  control_path: OpsHealthControlPath;
}

export interface OpsHealthInstance {
  instance_id: string;
  hostname: string | null;
  runtime_mode: string | null;
  scheduler_enabled: boolean;
  db_identity: string | null;
  app_version: string | null;
  last_seen_at: string | null;
}

export interface OpsHealthControlPlaneSection {
  status: OpsHealthStatus;
  active_writers: number;
  instances: OpsHealthInstance[];
  db_identity_mismatch: boolean;
}

export interface OpsHealthSafetyNetSection {
  status: OpsHealthStatus;
  removals_last_hour: number;
  baseline_per_hour: number | null;
  last_removal_at: string | null;
}

export interface OpsHealthJobItem {
  id: string;
  interval_seconds: number | null;
  last_started_at: string | null;
  last_finished_at: string | null;
  last_duration_seconds: number | null;
  last_error: string | null;
  missed_or_skipped_last_hour: number;
  stale: boolean;
}

export interface OpsHealthJobsSection {
  status: OpsHealthStatus;
  items: OpsHealthJobItem[];
}

export interface OpsHealthDbPoolSection {
  status: OpsHealthStatus;
  pressure_level: DbPoolPressureLevel | string;
  checked_out: number;
  pool_size: number;
  max_overflow: number;
}

export interface OpsHealthSections {
  provisioning: OpsHealthProvisioningSection;
  payments: OpsHealthPaymentsSection;
  expiry: OpsHealthExpirySection;
  tunnels: OpsHealthTunnelsSection;
  control_plane: OpsHealthControlPlaneSection;
  safety_net: OpsHealthSafetyNetSection;
  /** Absent on snapshots taken before the backend shipped it. */
  problem_routers?: OpsHealthProblemRoutersSection;
  jobs: OpsHealthJobsSection;
  db_pool: OpsHealthDbPoolSection;
}

/** One 5-minute sample; every metric may be null when the snapshot lacked data. */
export interface OpsHealthHistoryPoint {
  t: string;
  provisioning_retry_pending: number | null;
  provisioning_p95_end_to_end: number | null;
  payments_p95_callback: number | null;
  expiry_active_hot: number | null;
  expiry_p95_removal: number | null;
  tunnels_offline: number | null;
  safety_net_removals: number | null;
  active_writers: number | null;
}

// Look-back report - GET /api/admin/ops-health/window?start=&end=&router_id=
export interface OpsHealthWindowStats {
  p50: number | null;
  p95: number | null;
  max: number | null;
  samples: number;
}

export interface OpsHealthWindowTunnel {
  attempts: number;
  delivered: number;
  not_delivered: number;
  end_to_end: OpsHealthWindowStats;
  router_call: OpsHealthWindowStats;
}

export interface OpsHealthWindowRouter {
  router_id: number;
  router_name: string | null;
  tunnel: string;
  attempts: number;
  delivered: number;
  not_delivered: number;
  end_to_end_p95: number | null;
  router_call_p95: number | null;
  last_error: string | null;
}

export interface OpsHealthWindowUnenforcedRouter {
  router_id: number;
  router_name: string | null;
  tunnel: string;
  still_active: number;
  oldest_expired_minutes: number | null;
  reason: string;
  reason_label: string;
  router_last_status: boolean | null;
  router_last_online_at: string | null;
  owner_status: string | null;
}

/** Of the customers whose plan expired inside the slice, how many were actually removed from the router. */
export interface OpsHealthWindowEnforcement {
  expired: number;
  removed: number;
  still_active: number;
  pct_removed: number | null;
  by_reason: Partial<Record<string, number>>;
  routers: OpsHealthWindowUnenforcedRouter[];
  routers_total: number;
}

export interface OpsHealthWindowOwnerRouter {
  router_id: number;
  router_name: string | null;
  tunnel: string;
  last_status: boolean | null;
  last_online_at: string | null;
  last_checked_at: string | null;
  router_agent_enabled: boolean;
}

/** Present when the report is scoped to one reseller: every router they own, active or not. */
export interface OpsHealthWindowOwner {
  user_id: number;
  email: string | null;
  organization_name: string | null;
  subscription_status: string | null;
  routers: OpsHealthWindowOwnerRouter[];
  routers_total: number;
}

export interface OpsHealthWindowReport {
  window: { start: string; end: string; hours: number };
  router: { router_id: number; router_name: string | null; tunnel: string } | null;
  owner?: OpsHealthWindowOwner | null;
  provisioning: {
    counts: Partial<Record<string, number>>;
    success_ratio: number | null;
    end_to_end: OpsHealthWindowStats;
    router_call: OpsHealthWindowStats;
    retries_per_delivery: { p50: number | null; max: number | null };
    by_tunnel: Partial<Record<string, OpsHealthWindowTunnel>>;
    routers: OpsHealthWindowRouter[];
    routers_total: number;
  };
  expiry: {
    enforcement: OpsHealthWindowEnforcement;
    removals: number;
    removal_latency: OpsHealthWindowStats;
    by_tunnel: Partial<Record<string, OpsHealthWindowStats>>;
  };
  payments: {
    counts: { created: number; completed: number; failed: number; pending: number };
    callback_latency: OpsHealthWindowStats;
  } | null;
  timeline: { bucket_seconds: number; points: OpsHealthTimelinePoint[] };
  truncated: boolean;
}

export interface OpsHealthTimelinePoint {
  t: string;
  delivered: number;
  not_delivered: number;
  pending: number;
  expired: number;
  removed: number;
  e2e_p95: number | null;
}

export interface OpsHealthHistory {
  points: OpsHealthHistoryPoint[];
}

export interface OpsHealthResponse {
  generated_at: string;
  snapshot_age_seconds: number;
  overall_status: OpsHealthStatus;
  alerts: OpsHealthAlert[];
  sections: OpsHealthSections;
  history: OpsHealthHistory;
}

// Legacy Dashboard Types (kept for compatibility)
export interface Revenue {
  today: number;
  this_week: number;
  this_month: number;
  all_time: number;
}

export interface CustomerStats {
  total: number;
  active: number;
  inactive: number;
}

export interface RevenueByRouter {
  router_id: number;
  router_name: string;
  transaction_count: number;
  revenue: number;
}

export interface RevenueByPlan {
  plan_id: number;
  plan_name: string;
  plan_price: number;
  sales_count: number;
  revenue: number;
}

export interface RecentTransaction {
  payment_id: number;
  amount: number;
  customer_name: string;
  customer_phone: string;
  plan_name: string;
  payment_date: string;
  payment_method: string;
}

export interface ExpiringCustomer {
  id: number;
  name: string;
  phone: string;
  expiry: string;
  plan_name: string;
}

export interface DashboardOverview {
  revenue: Revenue;
  customers: CustomerStats;
  revenue_by_router: RevenueByRouter[];
  revenue_by_plan: RevenueByPlan[];
  recent_transactions: RecentTransaction[];
  expiring_soon: ExpiringCustomer[];
  generated_at: string;
}

// Customer Types
/** How a customer connects. static_ip = a device with a fixed address on the router's LAN. */
export type ConnectionType = 'hotspot' | 'pppoe' | 'static_ip';

export interface CustomerPlan {
  id: number;
  name: string;
  price: number;
  connection_type?: ConnectionType;
}

export interface CustomerRouter {
  id: number;
  name: string;
}

export type PayByMpesaUnavailableReason =
  | 'hotspot'
  | 'no_plan'
  | 'no_router'
  | 'no_pppoe_login'
  | 'no_account_number'
  | 'no_paybill';

export interface PayByMpesa {
  paybill: string | null;
  account_number: string | null;
  amount: number | null;
  unavailable_reason: PayByMpesaUnavailableReason | null;
}

export interface Customer {
  id: number;
  name: string;
  phone: string;
  mac_address: string;
  status: 'active' | 'inactive' | 'expired';
  expiry: string;
  hours_remaining?: number;
  plan: CustomerPlan;
  plan_id?: number;
  router: CustomerRouter;
  router_id?: number;
  connection_type?: ConnectionType;
  pppoe_username?: string;
  static_ip?: string;
  /** Static-IP customers: the device MAC the IP is pinned to (anti-spoofing). */
  static_mac?: string | null;
  account_number?: string;
  /**
   * The paybill this customer pays into with `account_number`, resolved by the
   * backend from the customer's router payment method: the reseller's own
   * C2B-registered paybill, else the platform paybill when the money is
   * platform-collected. null = no account-number paybill on that router
   * (settles straight to the reseller, or outside Kenya). Absent on older
   * backends and in demo mode.
   */
  payment_paybill?: string | null;
  /**
   * The "Pay by M-Pesa" card: the paybill, account number and amount the C2B
   * handler matches and renews this customer with, or why there is none.
   * Absent on older backends and in demo mode (see payByMpesaFor()).
   */
  pay_by_mpesa?: PayByMpesa | null;
  wallet_credit_kes?: number;
  /** Standing grace: access continues this long past `expiry`. 0 = none. */
  grace_period_minutes?: number;
  /** When access actually ends (expiry + grace). */
  effective_expiry?: string | null;
  /** Paid time has ended but the grace window is still open. */
  in_grace?: boolean;
  /**
   * Subscription paused (PPPoE / static IP). While paused the customer is
   * `inactive`, `expiry` is frozen at the pause moment and the unused paid
   * time is `paused_remaining_seconds`. Absent on older backends.
   */
  is_paused?: boolean;
  paused_at?: string | null;
  paused_remaining_seconds?: number | null;
  /** Optional time the backend resumes the customer automatically. */
  pause_resume_at?: string | null;
  // Set on companion devices (TV, console…) that ride another customer's
  // subscription instead of paying for their own.
  subscription_owner_id?: number | null;
  created_at?: string | null;
  // Register details (all optional; see lib/customerProfile.ts). Lists carry
  // the ID / passport number masked only; `national_id` is present only on
  // the single-customer endpoint (GET /customers/{id}) and register / edit.
  national_id?: string | null;
  national_id_masked?: string | null;
  email?: string | null;
  alt_phone?: string | null;
  /** House / unit. */
  address_line?: string | null;
  /** Building / estate. */
  building?: string | null;
  /** YYYY-MM-DD */
  installation_date?: string | null;
  notes?: string | null;
  // Install location (see lib/customerLocation.ts). Single-customer endpoints
  // only (detail, register, edit); lists do not carry it.
  latitude?: number | null;
  longitude?: number | null;
  location_captured_at?: string | null;
}

/** Register details a form sends. On an edit, '' clears a field. */
export interface CustomerProfileFields {
  national_id?: string;
  email?: string;
  alt_phone?: string;
  address_line?: string;
  building?: string;
  installation_date?: string;
  notes?: string;
}

export interface PauseCustomerResponse {
  success: boolean;
  customer_id: number;
  status: Customer['status'];
  expiry: string | null;
  is_paused: boolean;
  paused_at: string | null;
  paused_remaining_seconds: number | null;
  pause_resume_at: string | null;
  /** Pause: true when the customer was already paused (nothing changed). */
  already_paused?: boolean;
  /** Resume: true when the customer was already active and not paused. */
  already_active?: boolean;
  /** ok | unchanged | retry_pending | failed | fup_blocked | in_progress | skipped */
  router_result?: string;
  router_error?: string | null;
}

export interface SetCustomerGraceResponse {
  success: boolean;
  customer_id: number;
  status: Customer['status'];
  expiry: string | null;
  grace_period_minutes: number;
  effective_expiry: string | null;
  in_grace: boolean;
  access_until: string | null;
  /** The new grace reopened access for a customer who had been cut off. */
  restored: boolean;
  companions_updated: number;
}

/** Install location a form sends: both or neither. */
export interface CustomerLocationFields {
  latitude?: number;
  longitude?: number;
  /** Edit only: remove the stored location. */
  clear_location?: boolean;
}

export interface UpdateCustomerRequest extends CustomerProfileFields, CustomerLocationFields {
  name?: string;
  phone?: string;
  plan_id?: number;
  router_id?: number;
  mac_address?: string;
  pppoe_username?: string;
  pppoe_password?: string;
  static_ip?: string;
  /** Static IP only. Empty string clears the pin (re-learned on next sighting). */
  static_mac?: string;
  expiry?: string;
  /**
   * PPPoE only: activate an inactive customer as already paid until `expiry`
   * (migrated customers). No payment or revenue is recorded.
   */
  activate_paid_until?: boolean;
}

export interface UpdateCustomerResponse {
  success: boolean;
  customer: Customer;
  /** retry_pending: the router was not updated yet; the server retries it. */
  pppoe_reprovisioned: 'ok' | 'retry_pending' | 'in_progress' | 'failed' | null;
  pppoe_provision_error?: string | null;
  activated_paid_until?: boolean;
  static_reprovisioned?: 'ok' | 'failed' | null;
}

export interface DeleteCustomerResponse {
  success: boolean;
  message: string;
  customer_id: number;
  pppoe_deprovisioned: 'ok' | 'failed' | null;
}

// PPPoE Types
export interface RegisterCustomerRequest extends CustomerProfileFields, Omit<CustomerLocationFields, 'clear_location'> {
  name: string;
  phone: string;
  plan_id: number;
  router_id: number;
  pppoe_username?: string;
  pppoe_password?: string;
  mac_address?: string | null;
  static_ip?: string | null;
  /** Static-IP plans: device MAC to pin the IP to (optional). */
  static_mac?: string | null;
}

/**
 * Manual activations record money taken outside the system (see lib/manualActivation).
 * 'none' activates without recording any payment.
 */
export type ManualPaymentMethod = 'cash' | 'other' | 'none';

export interface ActivatePPPoERequest {
  payment_method?: ManualPaymentMethod;
  payment_reference?: string;
  notes?: string;
  /** Record another payment although the customer is already active / just paid (after a 409). */
  force?: boolean;
}

/** Result of a static-IP router action (activate, suspend, sync, pin). */
export interface StaticActionResponse {
  success: boolean;
  customer_id: number;
  status?: string;
  expiry?: string | null;
  access?: 'enabled' | 'suspended';
  static_mac?: string | null;
  provision_result?: 'ok' | 'retry_pending';
  router_result: 'ok' | 'failed';
  router_error: string | null;
  changes: string[];
  gateway_ok: boolean | null;
  pinned_mac: string | null;
  observed_mac: string | null;
  mac_mismatch: boolean;
}

/** What the router has for a static-IP customer right now. */
export interface StaticRouterState {
  success?: boolean;
  error?: string;
  reachable: boolean;
  gateway_ok?: boolean;
  binding?: { enabled: boolean; type: string; comment: string } | null;
  queue?: {
    name: string; max_limit: string; rate: string | null; bytes: string | null;
    disabled: boolean; shadowed: boolean;
  } | null;
  pinned_mac?: string | null;
  pin_hits?: number;
  observed_mac?: string | null;
  host?: {
    mac: string; bypassed: boolean; idle_time: string | null; uptime: string | null;
    bytes_in: string | null; bytes_out: string | null;
  } | null;
}

export interface StaticStatusResponse {
  customer_id: number;
  static_ip: string;
  static_mac: string | null;
  status: string;
  expiry: string | null;
  expected_access: 'enabled' | 'suspended';
  actual_access: 'enabled' | 'suspended' | null;
  in_sync: boolean;
  plan_speed: string;
  router_id: number;
  router_name: string;
  router: StaticRouterState;
}

export interface PPPoECredentials {
  pppoe_username: string;
  pppoe_password: string;
  customer_name: string;
  status: string;
}

export interface PPPoESession {
  user: string;
  address: string;
  uptime: string;
  bytes_in: number;
  bytes_out: number;
  caller_id?: string;
  service?: string;
}

export interface PPPoEActiveResponse {
  router_id: number;
  router_name: string;
  sessions: PPPoESession[];
  total_sessions: number;
}

export interface RouterInterfaceInfo {
  name: string;
  type: string;
  running: boolean;
  disabled: boolean;
  comment?: string;
  mac_address?: string;
  default_name?: string;
}

export interface RouterInterfacesResponse {
  router_id: number;
  router_name: string;
  interfaces: RouterInterfaceInfo[];
  pppoe_ports: string[];
  plain_ports?: string[];
  dual_ports?: string[];
}

export interface UpdatePPPoEPortsRequest {
  ports: string[];
}

export interface UpdatePPPoEPortsResponse {
  router_id: number;
  router_name: string;
  pppoe_ports: string[];
  message: string;
  warnings?: string[];
}

export interface UpdatePlainPortsRequest {
  ports: string[];
}

export interface UpdatePlainPortsResponse {
  success: boolean;
  router_id: number;
  plain_ports: string[];
  warnings: string[];
  message: string;
}

// A port-mode change still running on the router after the inline wait.
export interface PortConfigJob<T> {
  job_id: string;
  router_id: number;
  mode: 'pppoe' | 'plain' | 'dual';
  status: 'applying' | 'done' | 'failed';
  elapsed_seconds: number;
  result?: T;
  status_code?: number;
  error?: string | { message?: string; [key: string]: unknown };
}

export interface UpdateDualPortsRequest {
  ports: string[];
}

export interface UpdateDualPortsResponse {
  success: boolean;
  router_id: number;
  dual_ports: string[];
  warnings: string[];
  message: string;
  migrated_from_pppoe?: string[];
  pppoe_ports?: string[];
  migrated_from_plain?: string[];
  plain_ports?: string[] | null;
}

// Load Balancing (Multi-WAN) — combine 2+ internet lines on one router with
// PCC balancing + automatic failover. Mirrors /routers/{id}/load-balancing/*.
export interface LoadBalancingConfig {
  wan_ports: string[];
  applied_at?: string;
}

export interface LoadBalancingStatus {
  success: boolean;
  router_id: number;
  enabled: boolean;
  config: LoadBalancingConfig | null;
  applied_at: string | null;
}

export interface LoadBalancingPreflightRequest {
  wan_ports: string[];
}

/** Per-port pre-check exactly as the backend sends it (RouterOS strings). */
export interface LoadBalancingPortCheckRaw {
  wan_index?: number;
  link?: string | boolean | null;
  in_bridge?: string | boolean | null;
  macs_learned?: string[];
  dhcp?: { status?: string | null; address?: string | null; gateway?: string | null } | null;
  upstream_devices?: { mac: string; addresses: string[] }[];
}

/** Normalised per-port pre-check for display. */
export interface LoadBalancingPortCheck {
  link?: boolean;
  in_bridge?: boolean;
  client_macs?: number;
  upstream_devices?: number;
  dhcp_bound?: boolean;
}

export interface LoadBalancingStep {
  step: string;
  ok: boolean;
  detail?: unknown;
}

/** Detailed preflight sub-report. Sub-fields can be partial — read defensively. */
export interface LoadBalancingPreflightReport {
  steps?: LoadBalancingStep[];
  per_port?: Record<string, LoadBalancingPortCheckRaw>;
  version?: string;
  hotspot?: unknown;
  fasttrack?: unknown;
  existing_pcc_rules?: unknown;
  wg_peers?: unknown;
  [key: string]: unknown;
}

export interface LoadBalancingPreflightResponse {
  /** true when there are no blockers */
  success: boolean;
  router_id?: number;
  wan_ports?: string[];
  blockers: string[];
  warnings: string[];
  verdict: string;
  preflight?: LoadBalancingPreflightReport;
}

export interface LoadBalancingEnableRequest {
  wan_ports: string[];
  confirm: true;
}

/** Generic step report wrapper ({"steps": [...]}). */
export interface LoadBalancingStepReport {
  steps?: LoadBalancingStep[];
  [key: string]: unknown;
}

export interface LoadBalancingSeedReport {
  added?: unknown[];
  skipped?: unknown[];
  [key: string]: unknown;
}

export interface LoadBalancingVerifyReport {
  counters?: Record<string, unknown>;
  flow_attribution?: Record<string, unknown>;
  lb_paid?: Array<Record<string, unknown>>;
  hosts?: unknown;
  active_managed_routes?: unknown;
  wg?: unknown;
  warnings?: string[];
  wan_ips?: Record<string, string>;
  [key: string]: unknown;
}

export interface LoadBalancingEnableResponse {
  success: boolean;
  router_id?: number;
  enabled?: boolean;
  wan_ports?: string[];
  converted_ports?: string[];
  dormant_ports?: string[];
  applied_at?: string | null;
  warnings?: string[];
  preflight?: LoadBalancingPreflightReport;
  apply?: LoadBalancingStepReport;
  convert?: Record<string, LoadBalancingStepReport>;
  seed?: LoadBalancingSeedReport;
  verify?: LoadBalancingVerifyReport;
  message?: string;
}

export interface LoadBalancingDisableResponse {
  success: boolean;
  router_id?: number;
  enabled?: boolean;
  config?: LoadBalancingConfig | null;
  rollback?: LoadBalancingStepReport;
  message?: string;
}

export interface LoadBalancingVerifyResponse {
  success: boolean;
  router_id?: number;
  enabled: boolean;
  config?: LoadBalancingConfig | null;
  applied_at?: string | null;
  verify?: LoadBalancingVerifyReport;
}

export interface PPPoECustomerImportReport {
  success: boolean;
  has_errors: boolean;
  dry_run: boolean;
  total_rows: number;
  created: number;
  updated: number;
  skipped: number;
  missing_phone: number;
  created_plans: Array<Record<string, unknown>>;
  plan_mappings: Record<string, number>;
  statuses: Record<string, number>;
  packages: Record<string, number>;
  activities: Record<string, number>;
  errors: string[];
  warnings: string[];
  samples: Array<Record<string, unknown>>;
}

export interface PPPoECustomerImportResponse {
  success: boolean;
  stage: 'parse' | 'import';
  router_id: number;
  router_name: string;
  reseller_id?: number;
  source_file: string;
  dry_run: boolean;
  report?: PPPoECustomerImportReport;
  parse_report?: PPPoECustomerImportReport;
}

// Static-IP customer import — POST /routers/{router_id}/static-customers/import
// (multipart). apply=false is a dry-run preview; any row error means apply
// creates nothing.
export type StaticCustomerImportAction = 'create' | 'skip' | 'error';

export interface StaticCustomerImportRow {
  row: number;
  name: string | null;
  static_ip: string | null;
  mac: string | null;
  phone: string | null;
  plan_label: string | null;
  plan_id: number | null;
  plan_name: string | null;
  expiry: string | null;
  status: 'active' | 'inactive' | null;
  action: StaticCustomerImportAction;
  reason: string | null;
}

export interface StaticCustomerImportPlanToCreate {
  label: string;
  name: string;
  speed: string;
  price: number;
}

export interface StaticCustomerImportSummary {
  rows_total: number;
  to_create: number;
  skipped: number;
  errors: number;
  active: number;
  inactive: number;
  plans_to_create: number;
}

export interface StaticCustomerImportResponse {
  success: boolean;
  stage: 'parse' | 'import';
  router_id: number;
  router_name: string;
  source_file: string;
  dry_run: boolean;
  summary: StaticCustomerImportSummary;
  plans_to_create: StaticCustomerImportPlanToCreate[];
  rows: StaticCustomerImportRow[];
  warnings: Array<{ row: number | null; message: string }>;
  created_customer_ids: number[];
}

export interface StaticCustomerImportOptions {
  apply: boolean;
  createMissingPlans?: boolean;
  /** Required (> 0) when createMissingPlans is on. */
  defaultPlanPrice?: number;
  /** Sheet plan label → existing plan id. */
  planMapping?: Record<string, number>;
  sourceTimezone?: string;
}

// PPPoE Router Transfer — move PPPoE customers from one router to a replacement.
// Mirrors POST /routers/{source_router_id}/pppoe-customers/transfer.
export interface TransferPPPoERequest {
  target_router_id: number;
  apply?: boolean; // default false (preview)
  active_only?: boolean; // default false
  skip_target_provision?: boolean; // default false
  sample_limit?: number; // backend caps at 100
}

export interface TransferPPPoEProvisionFailure {
  customer_id: number | null;
  pppoe_username: string | null;
  error: string;
}

export interface TransferPPPoEReportSample {
  customer_id: number;
  name: string | null;
  phone: string;
  pppoe_username: string;
  status: 'active' | 'inactive' | 'pending' | string;
  expiry: string | null;
  plan_id: number | null;
  plan_name: string | null;
  plan_speed: string | null;
  password_present: boolean;
}

export interface TransferPPPoEReport {
  source_router_id: number;
  target_router_id: number;
  dry_run: boolean;
  active_only: boolean;
  source_router_name: string | null;
  target_router_name: string | null;
  selected: number;
  moved: number;
  active: number;
  inactive: number;
  pending: number;
  missing_passwords: number;
  missing_active_passwords: number;
  target_provision: boolean;
  target_provision_required: number;
  target_provisioned: number;
  target_provision_failed: number;
  target_provision_skipped: number;
  target_provision_failures: TransferPPPoEProvisionFailure[];
  usage_watch_states_updated: number;
  provisioning_attempts_updated: number;
  samples: TransferPPPoEReportSample[];
  warnings: string[];
  errors: string[];
  success: boolean;
  has_errors: boolean;
}

export interface TransferPPPoEResponse {
  success: boolean;
  stage: 'transfer';
  source_router_id: number;
  source_router_name: string;
  target_router_id: number;
  target_router_name: string;
  dry_run: boolean;
  report: TransferPPPoEReport;
}

export interface RebootRouterRequest {
  confirm: boolean;
  reason?: string | null;
}

export interface RebootRouterResponse {
  success: boolean;
  router_id: number;
  router_name: string;
  status: string;
  command_sent: boolean;
  connection_closed: boolean;
  message: string;
  reason?: string | null;
  requested_at: string;
}

// Plan Types
export type FupAction = 'throttle' | 'block' | 'notify_only';
/** Window the data cap covers: the whole paid period (default) or each day. */
export type FupPeriod = 'plan' | 'daily';

/**
 * free_trial plans cost 0 and are hotspot or PPPoE. Hotspot trials are claimed
 * from the captive portal; PPPoE trials are given by the reseller activating a
 * customer on the plan. Both are logged as KES 0 payments that do not count as
 * revenue.
 */
export type PlanType = 'regular' | 'emergency' | 'free_trial';

export interface Plan {
  id: number;
  name: string;
  price: number;
  duration_value: number;
  duration_unit: string;
  download_speed: string;
  upload_speed: string;
  speed?: string;
  /**
   * False when the router code cannot read `speed` (saved before speeds were
   * validated, e.g. "Unlimited"); such a plan is given 10M/10M on the router.
   * Absent on older backends.
   */
  speed_recognised?: boolean;
  connection_type?: string;
  router_profile?: string;
  user_id?: number;
  created_at?: string;
  is_hidden?: boolean;
  plan_type?: PlanType;
  badge_text?: string | null;
  original_price?: number | null;
  valid_until?: string | null;
  max_shared_users?: number;
  sharing_enabled?: boolean;
  // Free-trial plans only. true = a device can claim the trial once; false =
  // it can claim again each time its previous trial has ended.
  trial_once_per_customer?: boolean;
  // Routers this plan is offered on. null/undefined = every router you own.
  router_ids?: number[] | null;
  all_routers?: boolean;
  // FUP / per-period data cap
  data_cap_mb?: number | null;
  fup_action?: FupAction | null;
  fup_throttle_profile?: string | null;
  // 'plan' (default) = cap per paid period; 'daily' = cap per day, reset at midnight EAT.
  fup_period?: FupPeriod | null;
}

export interface RouterPlansResponse {
  router_id: number;
  router_name: string;
  emergency_active: boolean;
  plans: (Plan & { scoped_to_this_router?: boolean })[];
  total_plans: number;
  offered_here: number;
}

export interface CreatePlanRequest {
  name: string;
  speed: string;
  price: number;
  duration_value: number;
  duration_unit: 'HOURS' | 'DAYS' | 'MINUTES';
  connection_type: ConnectionType;
  router_profile?: string;
  user_id?: number;
  plan_type?: PlanType;
  is_hidden?: boolean;
  badge_text?: string | null;
  original_price?: number | null;
  valid_until?: string | null;
  max_shared_users?: number;
  // Free-trial plans only; the backend defaults it to true.
  trial_once_per_customer?: boolean;
  // Omit or send null to offer the plan on every router you own.
  router_ids?: number[] | null;
  data_cap_mb?: number | null;
  fup_action?: FupAction | null;
  fup_throttle_profile?: string | null;
  fup_period?: FupPeriod;
}

export interface PublicPortalSettings {
  color_theme?: PortalColorTheme;
  header_style?: PortalHeaderStyle;
  show_ads?: boolean;
  show_welcome_banner?: boolean;
  welcome_title?: string | null;
  welcome_subtitle?: string | null;
  company_logo_url?: string | null;
  header_bg_image_url?: string | null;
  footer_text?: string | null;
  portal_support_phone?: string | null;
  portal_support_whatsapp?: string | null;
  show_ratings?: boolean;
  show_reconnect_button?: boolean;
  show_social_links?: boolean;
  facebook_url?: string | null;
  whatsapp_group_url?: string | null;
  instagram_url?: string | null;
  show_announcement?: boolean;
  announcement_type?: PortalAnnouncementType;
  announcement_text?: string | null;
  portal_language?: PortalLanguage;
  plans_section_title?: string | null;
  featured_plan_ids?: string | null;
  show_plan_speed?: boolean;
  plan_sort_order?: PortalPlanSortOrder;
  count_online_time_only?: boolean;
  /** Plans online time applies to; null = every hotspot plan. */
  online_time_plan_ids?: number[] | null;
}

export interface PublicPortalResponse {
  router: {
    router_id: number;
    name: string;
    identity: string;
    user_id: number;
    auth_method?: string;
    business_name?: string | null;
    payment_methods?: string[];
    support_phone?: string | null;
  };
  plans: Plan[];
  ads?: unknown[];
  plan_flags?: {
    has_emergency_plans?: boolean;
    has_special_offers?: boolean;
    emergency_mode_active?: boolean;
    emergency_message?: string | null;
    sharing_enabled?: boolean;
    max_shared_users?: number;
  };
  portal_settings?: PublicPortalSettings;
}

export type ShareDeviceType = 'tv' | 'console' | 'laptop' | 'iot' | 'other';

export interface ShareSubscriptionRequest {
  /** Voucher, access code (ABC-DEF) or M-Pesa receipt that proves plan ownership. */
  access_code: string;
  /** @deprecated Ignored by the backend; ownership is proven by access_code. */
  owner_phone?: string | null;
  router_id: number;
  device_mac: string;
  owner_mac?: string | null;
  device_name?: string | null;
  device_type?: ShareDeviceType;
  device_owner_phone?: string | null;
  device_owner_name?: string | null;
}

export interface ShareSubscriptionCodeCreateRequest {
  access_code: string;
  /** @deprecated Ignored by the backend; ownership is proven by access_code. */
  owner_phone?: string | null;
  router_id: number;
  owner_mac?: string | null;
}

export interface ShareSubscriptionCodeResponse {
  success: boolean;
  code: string;
  raw_code: string;
  status?: string;
  router_id: number;
  owner_customer_id?: number;
  expires_at?: string | null;
  active_shared_devices: number;
  max_companion_devices: number;
  available_shared_devices: number;
  message?: string;
}

export interface ShareSubscriptionCodeRedeemRequest {
  code: string;
  router_id: number;
  device_mac: string;
  device_name?: string | null;
  device_type?: ShareDeviceType;
  device_owner_phone?: string | null;
  device_owner_name?: string | null;
}

export interface ShareSubscriptionDisconnectRequest {
  access_code: string;
  /** @deprecated Ignored by the backend; ownership is proven by access_code. */
  owner_phone?: string | null;
  router_id: number;
  pairing_id: number;
}

export interface ShareSubscriptionDisconnectResponse {
  success: boolean;
  pairing_id: number;
  customer_id?: number | null;
  device_mac: string;
  router_id: number;
  owner_customer_id?: number | null;
  active_shared_devices: number;
  cleanup_status: 'removed' | 'pending' | string;
  cleanup?: Record<string, unknown>;
  message: string;
}

export interface DeliveryAttemptStatus {
  attempt_id: number;
  delivery_status?: 'activating' | 'online' | 'access_ready' | 'needs_attention' | string | null;
  provisioning_state?: string | null;
  online_state?: string | null;
  attempt_count?: number;
  last_error?: string | null;
  last_attempt_at?: string | null;
  last_online_at?: string | null;
  external_reference?: string | null;
}

export interface ShareSubscriptionResponse {
  success: boolean;
  customer_id: number;
  owner_customer_id: number;
  pairing_id: number;
  device_mac: string;
  device_type: string;
  auth_method: 'DIRECT_API' | 'RADIUS' | string;
  radius_username?: string;
  radius_password?: string;
  expiry?: string | null;
  max_shared_users: number;
  active_shared_devices: number;
  attempt_id?: number;
  delivery?: DeliveryAttemptStatus | null;
  message: string;
}

export interface PublicDeviceStatusResponse {
  paired: boolean;
  message?: string;
  pairing?: {
    id: number;
    customer_id: number;
    device_mac: string;
    device_name?: string | null;
    device_type?: string | null;
    router_id: number;
    plan_id?: number | null;
    subscription_owner_customer_id?: number | null;
    is_subscription_share?: boolean;
    is_active?: boolean;
    provisioned_at?: string | null;
    expires_at?: string | null;
    created_at?: string | null;
  };
  customer?: {
    id: number;
    name?: string | null;
    status?: string;
    expiry?: string | null;
    plan_name?: string | null;
  } | null;
  delivery?: DeliveryAttemptStatus | null;
}

/**
 * Public owner-status lookup. The backend no longer returns devices, MACs or
 * owner ids here; use accessCodeDevices (proven by the plan code) for those.
 */
export interface ShareOwnerStatusResponse {
  router_id: number;
  has_active_subscription: boolean;
  sharing_enabled: boolean;
  max_shared_users?: number;
  requires_access_code?: boolean;
  message?: string;
}

// Access-code (voucher / ABC-DEF code / M-Pesa receipt) device management
export interface AccessCodeDevice {
  pairing_id: number | null;
  is_main_device: boolean;
  device_mac: string;
  device_name: string | null;
  device_type?: string | null;
  is_this_device: boolean;
  added_at: string | null;
}

export interface AccessCodeDevicesRequest {
  code: string;
  router_id: number;
  mac_address?: string | null;
}

export interface AccessCodeDevicesResponse {
  success: boolean;
  plan_name?: string | null;
  expires_at?: string | null;
  sharing_enabled: boolean;
  max_devices: number;
  share_code?: string | null;
  devices: AccessCodeDevice[];
  device_count: number;
  available_devices: number;
}

export interface AccessCodeDisconnectRequest {
  code: string;
  router_id: number;
  pairing_id?: number;
  main_device?: boolean;
  mac_address?: string | null;
}

export interface AccessCodeDisconnectResponse {
  success: boolean;
  message: string;
  cleanup_status?: 'removed' | 'pending' | string;
}

export interface AccessCodeRedeemRequest {
  code: string;
  router_id: number;
  mac_address: string;
  device_name?: string | null;
  device_type?: ShareDeviceType;
}

export interface AccessCodeRedeemResponse {
  success: boolean;
  outcome: 'plan_started' | 'device_added' | 'main_device' | string;
  message: string;
  plan_name?: string | null;
  expires_at?: string | null;
  max_devices?: number;
  sharing_enabled?: boolean;
  [key: string]: unknown;
}

/** 409 detail returned by /public/access-code/redeem when every slot is taken. */
export interface AccessCodeDeviceLimitDetail {
  error: 'device_limit_reached' | string;
  message: string;
  max_devices?: number;
  devices?: AccessCodeDevice[];
}

export interface UpdatePlanRequest extends Partial<CreatePlanRequest> {
  is_hidden?: boolean;
}

// FUP / per-customer usage tracking
export interface CustomerUsagePeriod {
  id: number;
  period_start: string;
  period_end: string;
  upload_mb: number;
  download_mb: number;
  total_mb: number;
  cap_mb: number | null;
  percent_used: number;
  fup_action: FupAction | null;
  fup_triggered_at: string | null;
  fup_action_taken: FupAction | null;
  fup_reverted_at: string | null;
  fup_active: boolean;
  closed_at: string | null;
  /** Daily-FUP plans only: usage since today's reset, which the cap is enforced against. */
  fup_window_start?: string | null;
  fup_window_used_mb?: number | null;
  fup_window_percent_used?: number | null;
}

/** One slot of a customer's usage chart: an hour, or a local (EAT) day. */
export interface CustomerUsageTimelinePoint {
  /** UTC start of the slot. */
  start: string;
  upload_mb: number;
  download_mb: number;
  total_mb: number;
}

export type UsageTimelineGranularity = 'hour' | 'day';

/** GET /customers/{id}/usage/timeline — zero-filled, oldest first. */
export interface CustomerUsageTimeline {
  customer_id: number;
  granularity: UsageTimelineGranularity;
  days: number;
  window_start: string;
  window_end: string;
  timezone_offset_hours: number;
  /** Earliest hour on record for this customer; null if nothing tracked yet. */
  history_since: string | null;
  retention_days: number;
  upload_mb: number;
  download_mb: number;
  total_mb: number;
  peak: CustomerUsageTimelinePoint | null;
  points: CustomerUsageTimelinePoint[];
}

export interface CustomerUsageResponse {
  customer_id: number;
  connection_type: ConnectionType | null;
  pppoe_username: string | null;
  plan_name: string | null;
  plan_data_cap_mb: number | null;
  plan_fup_action: FupAction | null;
  plan_fup_period?: FupPeriod | null;
  period: CustomerUsagePeriod | null;
  /** Seconds-fresh device state; only for routers on the real-time push pilot. */
  live?: CustomerUsageLive | null;
}

/** Why a device is (or is not) on its own speed limit, as the router sees it. */
export type LiveQueueStatus = 'ok' | 'shadowed' | 'no_limit' | 'offline';

export interface CustomerUsageLive {
  online: boolean;
  ip: string | null;
  rate_down_bps: number | null;
  rate_up_bps: number | null;
  seen_at: string;
  reported_at: string;
  report_age_seconds: number;
  interval_seconds: number;
  queue_status: LiveQueueStatus;
  max_limit: string | null;
}

export interface RouterLiveDevice {
  kind: 'hotspot' | 'pppoe';
  customer_id: number | null;
  customer_name: string | null;
  mac: string;
  ip: string | null;
  online: boolean;
  rate_down_bps: number | null;
  rate_up_bps: number | null;
  session_download_bytes: number;
  session_upload_bytes: number;
  seen_at: string;
  queue_status: LiveQueueStatus;
  max_limit: string | null;
}

export type HealthHistoryRange = '24h' | '7d';

/**
 * GET /api/routers/{id}/health-history. Column-wise: slot i covers
 * [start + i*step, start + (i+1)*step). `start` is naive UTC. null = the router
 * sent nothing in that slot (offline, or not reporting health then).
 */
export interface RouterHealthHistory {
  router_id: number;
  range: HealthHistoryRange;
  step_seconds: number;
  start: string;
  slots: number;
  cpu_avg: (number | null)[];
  cpu_max: (number | null)[];
  mem_avg: (number | null)[];
  mem_max: (number | null)[];
  reboots: number[];
  link_drops: number[];
  summary: RouterHealthSummary;
}

/**
 * Range totals. p95/p99 are taken over the range's slot averages (5-minute for
 * 24h, hourly for 7d); max is the highest single reading (one per report).
 */
export interface RouterHealthSummary {
  cpu_avg: number | null;
  cpu_p95: number | null;
  cpu_p99: number | null;
  cpu_max: number | null;
  mem_avg: number | null;
  mem_p95: number | null;
  mem_p99: number | null;
  mem_max: number | null;
  reboots: number;
  link_drops: number;
  buckets_with_data: number;
  /** Naive UTC. Null when the router has never sent a health reading. */
  last_report_at: string | null;
  /** A reading arrived in the last 15 minutes. */
  reporting: boolean;
  /** False: this router's agent does not send the WAN link-down counter, so drops are unknown (not zero). */
  link_drops_reported: boolean;
}

export interface RouterHealthRank extends RouterHealthSummary {
  router_id: number;
  name: string;
  owner_id: number;
  owner_name: string | null;
  online: boolean;
  board: string | null;
}

export interface RouterHealthRanking {
  range: HealthHistoryRange;
  step_seconds: number;
  start: string;
  /** Busiest first (CPU p95). */
  routers: RouterHealthRank[];
  /** Online routers with no health reading in the range (no graph). */
  not_reporting: RouterHealthRank[];
}

export interface RouterLive {
  router_id: number;
  reported_at: string;
  report_age_seconds: number;
  interval_seconds: number;
  pushes_since_restart: number;
  cpu_load: number | null;
  free_memory: number | null;
  total_memory: number | null;
  uptime: string;
  version: string;
  board: string;
  wan_rx_bps: number | null;
  wan_tx_bps: number | null;
  hotspot_active: number;
  pppoe_active: number;
  queue_count: number;
  orphan_queues: number;
  shadowed: number;
  no_limit: number;
  last_repair_at: string | null;
  last_repair_result: Record<string, unknown> | null;
  devices: RouterLiveDevice[];
  ports?: RouterLivePort[];
  bridge_hosts_at?: string | null;
  bindings_count?: number | null;
}

export interface RouterLivePort {
  name: string;
  running: boolean;
  disabled: boolean;
  rx_bps: number | null;
  tx_bps: number | null;
  link_downs: number;
  devices: number | null;
}

export interface ResellerTopUsageEntry {
  customer_id: number;
  customer_name: string | null;
  connection_type: ConnectionType | null;
  pppoe_username: string | null;
  identifier: string | null;
  plan_name: string;
  cap_mb: number | null;
  total_mb: number;
  percent_used: number | null;
  fup_active: boolean;
}

// Access Credentials (perpetual hotspot logins)
export type AccessCredStatus = 'active' | 'revoked';
export type AccessCredFilterStatus = AccessCredStatus | 'in_use' | 'idle';

export interface AccessCredentialLive {
  is_online: boolean;
  bound_mac_address: string | null;
  bound_ip_address: string | null;
  uptime_this_session: string | null;
  idle_time: string | null;
  current_rx_rate_bps: number | null;
  current_tx_rate_bps: number | null;
}

export interface AccessCredential {
  id: number;
  router_id: number;
  username: string;
  password?: string;
  rate_limit: string | null;
  data_cap_mb: number | null;
  label: string | null;
  status: AccessCredStatus;
  bound_mac_address: string | null;
  bound_at: string | null;
  last_login_at: string | null;
  last_seen_at: string | null;
  last_seen_ip: string | null;
  total_bytes_in: number;
  total_bytes_out: number;
  created_at: string;
  updated_at: string;
  revoked_at: string | null;
  live: AccessCredentialLive | null;
  /** Router change still owed (router was unreachable): add / remove / delete. */
  router_sync?: AccessCredRouterSync | null;
  router_sync_since?: string | null;
  router_sync_error?: string | null;
  router_pending?: boolean;
  /** Set on create / change / revoke responses. */
  pending?: boolean;
  provisioned?: boolean;
  router_removed?: boolean;
  warning?: string | null;
}

export type AccessCredRouterSync = 'add' | 'remove' | 'delete';

export interface DeleteAccessCredentialResponse {
  success: boolean;
  id: number;
  /** false = revoked now; deleted once the router has confirmed the removal. */
  deleted?: boolean;
  revoked?: boolean;
  pending?: boolean;
  warning?: string | null;
}

export interface CreateAccessCredentialRequest {
  router_id: number;
  username?: string;
  password?: string;
  rate_limit?: string | null;
  data_cap_mb?: number | null;
  label?: string | null;
}

export interface CreateAccessCredentialResponse extends AccessCredential {
  warning?: string | null;
}

export interface UpdateAccessCredentialRequest {
  rate_limit?: string | null;
  data_cap_mb?: number | null;
  label?: string | null;
  clear_rate_limit?: boolean;
  clear_data_cap?: boolean;
  clear_label?: boolean;
}

export interface AccessCredentialsListResponse {
  items: AccessCredential[];
  total: number;
  page: number;
  per_page: number;
  pages: number;
}

export interface AccessCredentialFilters {
  status?: AccessCredFilterStatus;
  router_id?: number;
  q?: string;
  page?: number;
  per_page?: number;
}

export interface PlanPerformanceDetail {
  plan_id: number;
  plan_name: string;
  plan_price: number;
  duration: string;
  total_customers: number;
  total_sales: number;
  total_revenue: number;
  average_revenue_per_sale: number;
  active_customers: number;
}

export interface PlanPerformanceResponse {
  plans: PlanPerformanceDetail[];
  period: {
    start_date: string;
    end_date: string;
  };
}

// Generic pagination wrapper
export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
}

// Transaction Types
export interface TransactionCustomer {
  id: number;
  name: string;
  phone: string;
  mac_address: string;
  status: string;
}

export interface TransactionRouter {
  id: number;
  name: string;
  ip_address: string;
  auth_method: 'DIRECT_API' | 'RADIUS' | null;
}

export interface TransactionPlan {
  id: number;
  name: string;
  price: number;
  duration_value: number;
  duration_unit: string;
  connection_type: 'hotspot' | 'pppoe' | 'static_ip' | null;
}

export interface MpesaTransaction {
  transaction_id: number;
  checkout_request_id: string | null;
  phone_number: string;
  amount: number;
  reference: string | null;
  lipay_tx_no: string | null;
  status: 'pending' | 'completed' | 'failed' | 'expired';
  payment_method: 'mobile_money' | 'cash' | 'card' | 'bank_transfer' | 'other';
  payment_reference: string | null;
  mpesa_receipt_number: string | null;
  transaction_date: string | null;
  created_at: string;
  failure_source?: 'client' | 'server' | 'timeout' | 'mpesa' | string | null;
  result_code?: string | null;
  result_desc?: string | null;
  customer: TransactionCustomer;
  router: TransactionRouter;
  plan: TransactionPlan;
  manual_provision_supported: boolean;
  manual_provision_reason: string | null;
  counts_as_revenue?: boolean;
  // M-Pesa only: 'direct' = paid straight into the reseller's own account,
  // 'platform' = collected by Bitwave and paid out on schedule.
  settlement?: 'direct' | 'platform';
  // Where the payment came from; null for cash/bank/card entered by hand.
  source?: TransactionSource | null;
  days_paid_for?: number | null;
  notes?: string | null;
  delivery?: DeliveryAttemptStatus | null;
  // Paybill only: the customer's wallet credit before/after this payment was
  // applied. Estimated for payments from before the balances were stored.
  wallet_before_kes?: number | null;
  wallet_after_kes?: number | null;
  wallet_estimated?: boolean;
}

export type TransactionSource =
  | 'mpesa_stk'
  | 'c2b_paybill'
  | 'voucher'
  | 'free_trial'
  | 'zenopay'
  | 'mtn_momo'
  | 'fapshi';

export interface CustomerOutageCredit {
  id: number;
  credited_at: string | null;
  seconds_credited: number;
  expiry_before: string | null;
  expiry_after: string | null;
  reprovision_state: string | null;
  reprovision_error: string | null;
  note: string | null;
}

export interface CustomerPaymentSummary {
  customer_id: number;
  total_paid: number;
  paid_count: number;
  last_paid_at: string | null;
  not_charged_total: number;
  not_charged_count: number;
  outage_credits: CustomerOutageCredit[];
}

export interface ManualProvisionResponse {
  success: boolean;
  payment_method: string;
  transaction_id: number;
  reference: string | null;
  customer_id: number;
  router_id: number;
  router_name: string;
  provisioning_error: string | null;
  provisioning_result: {
    message: string;
    user_details: {
      username: string;
      mac_address: string;
      time_limit: string;
      bandwidth_limit: string;
      rate_limit: string;
      profile: string;
    };
    success: boolean;
    provisioning_error: string | null;
  } | null;
}

export interface StatusBreakdown {
  count: number;
  amount: number;
}

export interface RouterBreakdown {
  count: number;
  amount: number;
  router_id: number;
}

export interface TransactionSummary {
  total_transactions: number;
  total_amount: number;
  status_breakdown: {
    completed?: StatusBreakdown;
    pending?: StatusBreakdown;
    failed?: StatusBreakdown;
    expired?: StatusBreakdown;
  };
  method_breakdown?: Record<string, StatusBreakdown>;
  connection_type_breakdown?: {
    hotspot?: StatusBreakdown;
    pppoe?: StatusBreakdown;
  };
  router_breakdown: Record<string, RouterBreakdown>;
  compensation_total?: number;
  settlement_breakdown?: {
    direct: StatusBreakdown;
    platform: StatusBreakdown;
  };
  period: {
    date?: string;
    start_date: string;
    end_date: string;
  };
}

// Payment Method Configuration Types (Settings CRUD)
export type PaymentMethodType = 'bank_account' | 'mpesa_paybill' | 'mpesa_till' | 'mpesa_paybill_with_keys' | 'zenopay' | 'mtn_momo' | 'fapshi';

export interface PaymentMethodConfig {
  id: number;
  user_id: number;
  method_type: PaymentMethodType;
  label: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  // bank_account fields
  bank_paybill_number?: string;
  bank_account_number?: string;
  // mpesa_paybill fields
  mpesa_paybill_number?: string;
  // mpesa_till fields (Buy Goods payout destination)
  mpesa_till_number?: string;
  // mpesa_paybill_with_keys fields
  mpesa_shortcode?: string;
  mpesa_passkey?: string;
  mpesa_consumer_key?: string;
  mpesa_consumer_secret?: string;
  // zenopay fields
  zenopay_api_key?: string;
  zenopay_account_id?: string;
  // mtn_momo fields
  mtn_api_user?: string;
  mtn_api_key?: string;
  mtn_subscription_key?: string;
  mtn_target_environment?: string;
  mtn_base_url?: string;
  mtn_currency?: string;
  // fapshi fields
  fapshi_api_user?: string;
  fapshi_api_key?: string;
  fapshi_environment?: 'sandbox' | 'live';
  // C2B registration
  c2b_registered_at?: string | null;
}

export interface CreatePaymentMethodRequest {
  method_type: PaymentMethodType;
  label: string;
  bank_paybill_number?: string;
  bank_account_number?: string;
  mpesa_paybill_number?: string;
  mpesa_till_number?: string;
  mpesa_shortcode?: string;
  mpesa_passkey?: string;
  mpesa_consumer_key?: string;
  mpesa_consumer_secret?: string;
  zenopay_api_key?: string;
  zenopay_account_id?: string;
  mtn_api_user?: string;
  mtn_api_key?: string;
  mtn_subscription_key?: string;
  mtn_target_environment?: string;
  mtn_base_url?: string;
  mtn_currency?: string;
  fapshi_api_user?: string;
  fapshi_api_key?: string;
  fapshi_environment?: 'sandbox' | 'live';
}

export interface UpdatePaymentMethodRequest {
  label?: string;
  is_active?: boolean;
  bank_paybill_number?: string;
  bank_account_number?: string;
  mpesa_paybill_number?: string;
  mpesa_till_number?: string;
  mpesa_shortcode?: string;
  mpesa_passkey?: string;
  mpesa_consumer_key?: string;
  mpesa_consumer_secret?: string;
  zenopay_api_key?: string;
  zenopay_account_id?: string;
  mtn_api_user?: string;
  mtn_api_key?: string;
  mtn_subscription_key?: string;
  mtn_target_environment?: string;
  mtn_base_url?: string;
  mtn_currency?: string;
  fapshi_api_user?: string;
  fapshi_api_key?: string;
  fapshi_environment?: 'sandbox' | 'live';
}

export interface PaymentMethodTestResult {
  status: 'success' | 'failed';
  message: string;
}

// Router Types
export type PaymentMethod = 'mpesa' | 'voucher';

export type RouterStatus = 'online' | 'offline' | 'unknown';

export type RouterAlertDelayMinutes = 5 | 10 | 15 | 30 | 60;

export interface Router {
  id: number;
  name: string;
  identity: string;
  ip_address: string;
  port: number;
  auth_method: string;
  payment_methods?: PaymentMethod[];
  payment_method_id?: number | null;
  pppoe_ports?: string[];
  plain_ports?: string[];
  dual_ports?: string[] | null;
  status?: RouterStatus;
  status_is_stale?: boolean;
  status_age_seconds?: number;
  status_last_checked_at?: string;
  last_online_at?: string;
  status_source?: string;
  availability_checks?: number;
  availability_successes?: number;
  emergency_active?: boolean;
  emergency_message?: string | null;
  hotspot_sharing_blocked?: boolean;
  status_alerts_enabled?: boolean;
  status_alert_delay_minutes?: RouterAlertDelayMinutes;
  /** Expired PPPoE customers are walled and redirected to the payment page. */
  pppoe_expired_redirect?: boolean;
  /** New PPPoE customers on this router start with the device lock on. */
  pppoe_lock_new_customers?: boolean;
  token_vpn_type?: 'wireguard' | 'l2tp' | null;
  planned_insurance_tunnel_type?: 'wireguard' | 'l2tp' | 'auto';
  owner_user_id?: number | null;
  owner_name?: string | null;
  owner_role?: 'admin' | 'reseller' | string | null;
  owner_subscription_status?: 'active' | 'trial' | 'inactive' | 'suspended' | string | null;
  backup_ip?: string | null;
  backup_ip_error?: string | null;
  insurance_backup_status?: 'unknown' | 'verified' | 'registered' | 'configured' | 'standby' | 'missing' | 'unavailable' | 'partial' | 'failed' | 'skipped' | 'queued' | 'running' | 'invalid_ip' | string | null;
  insurance_backup_source?: 'batch' | 'manager' | 'derived_ip' | 'l2tp' | string | null;
  insurance_backup_active?: boolean | null;
  insurance_backup_checked_at?: string | null;
  insurance_backup_error?: string | null;
  insurance_backup_job_id?: string | null;
  insurance_backup_verification?: InsuranceWireGuardVerification;
  lb_enabled?: boolean;
  lb_config?: { wan_ports: string[]; applied_at?: string } | null;
  lb_applied_at?: string | null;
}

export interface UptimeCheck {
  checked_at: string;
  is_online: boolean;
  source: string;
  /** False for a failed connection made while the router was reporting: it cost no uptime. */
  counted_as_outage?: boolean;
  /** Failed while the management tunnel was down but the site was online. */
  in_tunnel_outage?: boolean;
}

export interface UptimeStats {
  total_checks: number;
  online_checks: number;
  /** Share of TIME the router was up, over the part of the window with data. */
  uptime_percentage: number | null;
  measured_seconds?: number;
  downtime_seconds?: number;
  outage_count?: number;
}

export interface UptimeOutage {
  started_at: string;
  ended_at: string | null;
  duration_seconds: number;
}

/** Bitwave could not reach the router, but it kept calling over the internet: the site was online. */
export interface UptimeTunnelOutage extends UptimeOutage {
  public_contacts: number;
  first_contact_at: string;
  last_contact_at: string;
}

export interface UptimeTimelineSlice {
  from: string;
  to: string;
  status: 'up' | 'partial' | 'down' | 'no_data';
  downtime_seconds: number;
}

export interface RouterUptimeResponse {
  router_id: number;
  router_name: string;
  generated_at: string;
  current_status: {
    status: RouterStatus;
    status_is_stale: boolean;
    status_age_seconds: number;
    status_last_checked_at: string;
    last_online_at: string;
    status_source: string;
    availability_checks: number;
    availability_successes: number;
  };
  method?: 'time';
  /** "router_reports": judged by the router's own reports; "server_checks": by our connection checks. */
  judged_by?: 'router_reports' | 'server_checks' | null;
  overall: UptimeStats & { days?: number };
  window: UptimeStats & {
    hours: number;
    from: string;
    to: string;
    first_check_at: string | null;
    last_check_at: string | null;
  };
  outages?: UptimeOutage[];
  /** Not counted against uptime: the site was online, only the tunnel was down. */
  tunnel_outages?: UptimeTunnelOutage[];
  timeline?: UptimeTimelineSlice[];
  recent_checks: UptimeCheck[];
}

export interface RouterWebFigOpenResponse {
  success: boolean;
  router_id: number;
  router_name: string;
  management_ip: string;
  proxy_path: string;
  proxy_url?: string;
  expires_at: string;
  message: string;
  remote_access?: Record<string, unknown>;
}

export interface RouterWebFigCloseResponse {
  success: boolean;
  router_id: number;
  router_name: string;
  revoked_sessions: number;
  message: string;
  remote_access?: Record<string, unknown>;
}

export interface InsuranceWireGuardVerification {
  ip: string;
  port: number;
  mode?: 'configured_standby' | string;
  active?: boolean;
  reason?: string;
  ping_success: boolean;
  ping_stdout?: string;
  ping_stderr?: string;
  tcp_success: boolean;
  tcp_error?: string | null;
}

export interface InsuranceWireGuardStatus {
  success: boolean;
  active: boolean;
  router_id: number;
  router_name: string;
  current_ip: string;
  backup_ip: string;
  tunnel_type?: 'wireguard' | 'l2tp' | 'auto' | null;
  token_vpn_type?: 'wireguard' | 'l2tp' | null;
  missing_settings?: string[];
  error?: string;
  verification?: InsuranceWireGuardVerification;
}

export interface InsuranceWireGuardPlanResponse {
  success: boolean;
  applied: false;
  router_id: number;
  router_name: string;
  current_ip: string;
  backup_ip: string;
  tunnel_type?: 'wireguard' | 'l2tp' | 'auto';
  token_vpn_type?: 'wireguard' | 'l2tp' | null;
  missing_settings: string[];
  plan: string[];
}

export interface InsuranceWireGuardApplyResponse {
  success: boolean;
  applied: true;
  router_id: number;
  router_name: string;
  current_ip: string;
  backup_ip: string;
  tunnel_type?: 'wireguard' | 'l2tp';
  token_vpn_type?: 'wireguard' | 'l2tp' | null;
  routeros_version?: string;
  router_public_key?: string;
  l2tp_username?: string;
  router_actions: string[];
  manager: Record<string, unknown>;
  verification: InsuranceWireGuardVerification;
}

export type InsuranceWireGuardConfigureResponse =
  | InsuranceWireGuardPlanResponse
  | InsuranceWireGuardApplyResponse;

export interface InsuranceTunnelBatchItem {
  router_id: number;
  router_name: string;
  current_ip: string;
  backup_ip: string | null;
  owner_user_id?: number | null;
  owner_role?: 'admin' | 'reseller' | string | null;
  owner_subscription_status?: 'active' | 'trial' | 'inactive' | 'suspended' | string | null;
  token_vpn_type?: 'wireguard' | 'l2tp' | null;
  planned_tunnel_type?: 'wireguard' | 'l2tp' | 'auto';
  tunnel_type?: 'wireguard' | 'l2tp';
  routeros_version?: string;
  router_status?: RouterStatus;
  recently_offline?: boolean;
  has_known_backup?: boolean;
  eligible?: boolean;
  status: 'queued' | 'running' | 'standby' | 'verified' | 'partial' | 'failed' | 'skipped';
  error?: string | null;
  verification?: InsuranceWireGuardVerification;
  verification_attempts?: Array<{
    attempt: number;
    verified: boolean;
    verification: InsuranceWireGuardVerification;
  }>;
}

export interface InsuranceTunnelBatchPreview {
  success: boolean;
  applied: false;
  options?: {
    router_ids?: number[] | null;
    limit?: number | null;
    selection_mode?: 'all' | 'online' | 'online_missing_backup' | 'paid_reseller_online_missing_backup';
    tunnel_type?: 'wireguard' | 'l2tp' | 'auto' | null;
    default_start_limit?: number;
    max_limit?: number;
    max_concurrency?: number;
    skips_recently_offline?: boolean;
    eligible_owner_subscription_statuses?: string[];
    paid_owner_subscription_statuses?: string[];
  };
  total: number;
  eligible: number;
  skipped: number;
  missing_wireguard_settings: string[];
  missing_l2tp_settings: string[];
  items: InsuranceTunnelBatchItem[];
}

export interface InsuranceTunnelBatchJob {
  job_id: string;
  status: 'queued' | 'running' | 'completed' | 'failed';
  created_at: string;
  started_at?: string | null;
  finished_at?: string | null;
  updated_at: string;
  total: number;
  summary: Record<string, number>;
  options: {
    router_ids?: number[] | null;
    limit?: number | null;
    selection_mode?: 'all' | 'online' | 'online_missing_backup' | 'paid_reseller_online_missing_backup';
    tunnel_type?: 'wireguard' | 'l2tp' | 'auto' | null;
    max_concurrency?: number;
    default_start_limit?: number;
    max_limit?: number;
    force_rotate?: boolean;
    skips_recently_offline?: boolean;
    eligible_owner_subscription_statuses?: string[];
    paid_owner_subscription_statuses?: string[];
    [key: string]: unknown;
  };
  items: InsuranceTunnelBatchItem[];
  error?: string;
}

export interface InsuranceTunnelBatchCurrentResponse {
  success: boolean;
  job: InsuranceTunnelBatchJob | null;
}

export interface CreateRouterRequest {
  name: string;
  identity: string;
  ip_address: string;
  username: string;
  password: string;
  port: number;
  payment_methods?: PaymentMethod[];
}

export interface UpdateRouterRequest {
  name?: string;
  ip_address?: string;
  // Router login credentials (username/password) are provisioned and managed
  // exclusively by the backend and are intentionally not editable here.
  port?: number;
  payment_methods?: PaymentMethod[];
  emergency_active?: boolean;
  emergency_message?: string | null;
}

export interface ActivateEmergencyRequest {
  router_id: number;
  message?: string;
}

export interface DeactivateEmergencyRequest {
  router_id: number;
}

export interface EmergencyModeResponse {
  success: boolean;
  message: string;
  router_id: number;
  emergency_message?: string;
  regular_plans_hidden?: number;
  emergency_plans_shown?: number;
  regular_plans_shown?: number;
  emergency_plans_hidden?: number;
}

export interface AntiTetherRequest {
  router_id: number;
}

export interface AntiTetherResponse {
  success: boolean;
  message: string;
  router_id: number;
  hotspot_sharing_blocked: boolean;
}

export interface HotspotSession {
  address: string;
  login_time: string;
  uptime: string;
  bytes_in: string;
  bytes_out: string;
}

export interface HotspotUser {
  username: string;
  profile: string;
  disabled: boolean;
  comment: string;
  uptime_limit: string;
  active: boolean;
  session?: HotspotSession;
}

export interface RouterUsersResponse {
  router_id: number;
  router_name: string;
  users: HotspotUser[];
  total_users: number;
  active_sessions: number;
}

// Provisioning Types
export type VpnType = 'wireguard' | 'l2tp';

export interface ProvisionTokenResponse {
  token: string;
  router_name: string;
  identity: string;
  vpn_type: VpnType;
  vpn_ip: string;
  /** Hotspot Wi-Fi name the setup script gives the router (older backends omit it). */
  ssid?: string | null;
  command: string;
  note: string;
  created_at: string;
  expires_in_hours: number;
}

export interface ProvisionToken {
  id: number;
  token: string;
  router_name: string;
  identity: string;
  vpn_type: VpnType;
  vpn_ip: string;
  status: 'pending' | 'provisioned' | 'expired';
  expired: boolean;
  command: string | null;
  created_at: string;
  provisioned_at: string | null;
  router_id: number | null;
}

// Auth Types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  role: 'reseller';
  organization_name: string;
  business_name: string;
  support_phone?: string;
  /**
   * First-touch acquisition data (utm_*, gclid, ttclid, referrer,
   * landing_path, seen_at) from app/lib/attribution.ts. Omitted entirely when
   * the visitor arrived untagged. The backend sanitizes and stores it on the
   * user row; unknown keys are kept, so a new platform's click id can ship
   * from here without waiting for a backend release.
   */
  attribution?: Record<string, string>;
}

export interface AuthUser {
  id: number;
  email: string;
  role: string;
  organization_name: string;
  business_name?: string;
  support_phone?: string;
  mpesa_shortcode?: string;
  subscription_status?: string;
  subscription_expires_at?: string | null;
  /** The reseller's country market: currency, language, subscription terms. */
  market?: ResellerMarket;
  preferred_language?: string | null;
  /** Backend feature gates (GET /api/profile, /api/staff/me). Absent on older
   *  backends. `ap_control` decides whether the Access points UI shows. */
  feature_flags?: { ap_control?: boolean } | null;
  /** Set when a staff sub-user is signed in: `id`/`organization_name`/... above
   *  then describe the OWNER's business. Null or absent for owners and admins
   *  (older backends never send it). */
  staff?: StaffIdentity | null;
  account_admin?: StaffIdentity | null;
}

/** The signed-in staff member (login payload `user.staff`, GET /api/staff/me). */
export interface StaffIdentity {
  is_account_admin?: boolean;
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  permissions: string[];
  parent_reseller_id?: number;
  business_name?: string | null;
}

/** GET /api/staff/me. Owners get every permission including `staff.manage`. */
export interface StaffMeResponse {
  is_staff: boolean;
  staff: StaffIdentity | null;
  permissions: string[];
}

/** A staff login as the owner sees it (GET /api/staff). Dates are ISO or null. */
export interface StaffMember {
  is_account_admin?: boolean;
  id: number;
  name: string;
  email: string;
  phone: string | null;
  permissions: string[];
  is_active: boolean;
  created_at: string | null;
  last_login_at: string | null;
  permissions_updated_at: string | null;
}

export interface StaffPermissionDef {
  key: string;
  label: string;
  description: string;
  group: string;
  sensitive: boolean;
}

export interface StaffPreset {
  key: string;
  label: string;
  description: string;
  permissions: string[];
}

/** GET /api/staff/permissions */
export interface StaffPermissionCatalog {
  account_admin_supported?: boolean;
  permissions: StaffPermissionDef[];
  presets: StaffPreset[];
  owner_only: string[];
}

export interface CreateStaffRequest {
  is_account_admin?: boolean;
  name: string;
  email: string;
  phone?: string;
  password: string;
  permissions: string[];
}

export interface UpdateStaffRequest {
  is_account_admin?: boolean;
  name?: string;
  email?: string;
  phone?: string;
  permissions?: string[];
  is_active?: boolean;
}

export interface StaffActivityItem {
  id: number;
  created_at: string | null;
  actor_type: 'staff' | 'owner' | string;
  staff_id: number | null;
  actor_label: string | null;
  action: string | null;
  permission: string | null;
  method: string | null;
  path: string | null;
  status_code: number | null;
  summary: string | null;
}

/** GET /api/staff/activity */
export interface StaffActivityResponse {
  items: StaffActivityItem[];
  total: number;
}

export interface SubscriptionAlert {
  status: string;
  message: string;
  current_invoice: SubscriptionInvoice | null;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  user: AuthUser;
  subscription_alert?: SubscriptionAlert;
}

/** POST /api/admin/impersonate/{reseller_id} — a read-only "View as reseller"
 *  session. The token authenticates as the reseller; every write is refused
 *  server-side with 403 `impersonation_read_only`. */
export interface ImpersonationResponse {
  access_token: string;
  token_type: 'bearer' | string;
  session_id: number;
  /** ISO UTC with a trailing Z. Sessions last 30 minutes. */
  expires_at: string;
  read_only: true;
  user: AuthUser;
  impersonator: { id: number; email: string };
}

export interface EndImpersonationResponse {
  ended: boolean;
}

export interface AuthState {
  token: string | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
}

// Profile Types
export interface UserProfile {
  id: number;
  user_code: number;
  email: string;
  role: string;
  organization_name: string;
  business_name: string;
  support_phone: string;
  mpesa_shortcode: string;
  created_at: string;
  last_login_at: string;
  preferred_language?: string | null;
  market?: ResellerMarket;
}

export interface UpdateProfileRequest {
  support_phone?: string;
  business_name?: string;
  organization_name?: string;
  mpesa_shortcode?: string;
  email?: string;
  /** One of the market's languages; "" resets to the market default. */
  preferred_language?: string;
}

export interface ChangePasswordRequest {
  current_password: string;
  new_password: string;
}

// MikroTik Types
export interface MikroTikSystem {
  uptime: string;
  version: string;
  platform: string;
  boardName: string;
  architecture: string;
  cpu: string;
  cpuCount: number;
  cpuFrequencyMhz: number;
}

export interface MikroTikMemory {
  totalBytes: number;
  freeBytes: number;
  usedBytes: number;
  usedPercent: number;
}

export interface MikroTikStorage {
  totalBytes: number;
  freeBytes: number;
  usedBytes: number;
  usedPercent: number;
}

export interface MikroTikInterface {
  name: string;
  type: string;
  running: boolean;
  disabled: boolean;
  rx_byte: number;
  tx_byte: number;
  rx_packet: number;
  tx_packet: number;
  rx_error: number;
  tx_error: number;
}

export interface MikroTikActiveSession {
  user: string;
  address: string;
  uptime: string;
  bytesIn: number;
  bytesOut: number;
  macAddress?: string;
  packetsIn?: number;
  packetsOut?: number;
  idleTime?: string;
}

export interface MikroTikPppoeSession {
  user: string;
  address: string;
  uptime: string;
  service?: string;
  callerId?: string;
  encoding?: string;
  sessionId?: string;
}

export interface MikroTikBandwidth {
  downloadMbps: number;
  uploadMbps: number;
}

export interface MikroTikMetrics {
  system: MikroTikSystem;
  cpuLoadPercent: number;
  memory: MikroTikMemory;
  storage: MikroTikStorage;
  healthSensors: Record<string, unknown>;
  activeSessions: MikroTikActiveSession[];
  /** Legacy alias of `activeHotspotUsers` (hotspot users only). Prefer `activeHotspotUsers` in new code. */
  activeSessionCount: number;
  /** Hotspot users only — persisted on the latest bandwidth snapshot. See `snapshotAgeSeconds` for freshness. */
  activeHotspotUsers: number;
  /** PPPoE users currently online — read live from the router on every request. */
  activePppoeUsers: number;
  /** Combined hotspot + PPPoE. Always equals `activeHotspotUsers + activePppoeUsers` (backend-computed, guaranteed consistent). */
  activeTotalUsers: number;
  /**
   * Per-session PPPoE detail. Only returned when the request was made with `includeSessions=true`,
   * and capped at 50 entries. Prefer `getPPPoEActiveSessions(routerId)` for drill-down tables.
   */
  activePppoeSessions: MikroTikPppoeSession[];
  /** Legacy alias of `activePppoeUsers`. */
  activePppoeCount: number;
  /** True when `includeSessions=true` and the router had more than 50 PPPoE sessions. */
  sessionsTruncated?: boolean;
  interfaces: MikroTikInterface[];
  generatedAt: string;
  /** Where CPU/memory/storage/uptime came from: the router's own report ('push' | 'snmp') or a direct login ('routeros'). */
  healthSource?: 'push' | 'snmp' | 'routeros';
  /** When the router's own report was taken (naive UTC ISO); absent for 'routeros'. */
  healthSampledAt?: string;
  uptime?: string;
  // Additional fields
  routerId?: number;
  routerName?: string;
  bandwidth?: MikroTikBandwidth;
  snapshotAgeSeconds?: number;
  cached?: boolean;
  cacheAgeSeconds?: number;
  stale?: boolean;
  live?: boolean;
  fallbackReason?: string;
  refreshInProgress?: boolean;
  retryAfterSeconds?: number;
}

// Bandwidth History Types
export interface BandwidthDataPoint {
  timestamp: string;
  totalUploadMbps: number;
  totalDownloadMbps: number;
  avgUploadMbps: number;
  avgDownloadMbps: number;
  activeQueues: number;
  activeSessions: number;
  activeHotspotUsers?: number;
  activePppoeUsers?: number;
  hotspotUploadMB?: number;
  hotspotDownloadMB?: number;
  hotspotTotalMB?: number;
  pppoeUploadMB?: number;
  pppoeDownloadMB?: number;
  pppoeTotalMB?: number;
  trackedUploadMB?: number;
  trackedDownloadMB?: number;
  trackedTotalMB?: number;
}

export interface BandwidthHistory {
  history: BandwidthDataPoint[];
  count: number;
  periodHours: number;
  generatedAt: string;
  // Calendar-window metadata (backend >= usage calendar-day filtering).
  // 'calendar' windows start at local midnight (EAT); 'rolling' is the legacy
  // "now minus N hours" window. Optional so older responses still type-check.
  periodMode?: 'calendar' | 'rolling';
  periodLabel?: string;
  periodDays?: number | null;
  periodStart?: string;
  periodEnd?: string;
  periodTruncated?: boolean;
  timezoneOffsetHours?: number;
}

// Top Users Types
export interface TopUser {
  name: string;
  target: string;
  mac: string;
  queueName?: string;
  connectionType?: 'hotspot' | 'pppoe' | string;
  serviceLabel?: string;
  identifier?: string | null;
  uploadBytes: number;
  downloadBytes: number;
  totalBytes: number;
  uploadMB: number;
  downloadMB: number;
  totalMB: number;
  downloadGB: number;
  maxLimit: string;
  currentRate: string;
  disabled: boolean;
  customerName: string;
  customerPhone: string;
  customerId: number;
}

export type TopUsersWindow = '1h' | 'today' | '7d' | '30d';

export interface TopUsersResponse {
  topUsers: TopUser[];
  totalQueues: number;
  generatedAt: string;
  window?: TopUsersWindow;
  windowLabel?: string;
  windowStart?: string;
  windowEnd?: string;
  /** First hour of per-customer history in scope; windows reaching further back are partial. */
  historySince?: string | null;
  windowFullyCovered?: boolean;
  totalTracked?: number;
}

// Advertiser Types (Bitwave admins only)
export interface Advertiser {
  id: number;
  name: string;
  business_name: string | null;
  phone_number: string;
  email: string | null;
  is_active: boolean;
  created_at: string;
}

export interface CreateAdvertiserRequest {
  name: string;
  business_name: string;
  phone_number: string;
  email: string;
}

// Ads (hero ads, 2026-10). Contract: isp-billing ADS_API.md.
/** "hero": the portal's photo hero + M-Pesa wait screen. "local": the shops row after payment. */
export type AdPlacement = 'hero' | 'local';
export type AdMediaType = 'image' | 'video';
/** "cover": photo fills the frame. "contain": product cut-out on a colour. */
export type AdImageFit = 'cover' | 'contain';
/** platform = Bitwave's; reseller = an ad a reseller sold; house = a reseller's own promo. */
export type AdSlot = 'platform' | 'reseller' | 'house';
export type AdReviewStatus = 'pending' | 'approved' | 'rejected';
/** Where a view or tap happened, as counted by the portal. */
export type AdEventPlacement = 'hero' | 'wait_screen' | 'success_page' | 'local';

/** One ad as the manage endpoints return it. Datetimes are naive UTC. */
export interface Ad {
  id: number;
  advertiser_id: number | null;
  title: string;
  description: string | null;
  seller_name: string;
  seller_location: string | null;
  phone_number: string;
  whatsapp_number: string | null;
  price: string | null;
  price_value: number | null;
  category: string | null;
  badge_type: string | null;
  badge_text: string | null;
  placement: AdPlacement;
  media_type: AdMediaType;
  image_url: string | null;
  video_url: string | null;
  poster_url: string | null;
  image_fit: AdImageFit;
  bg_color: string | null;
  slot: AdSlot;
  /** null = Bitwave. */
  owner_user_id: number | null;
  /** The reseller's business name, or "Bitwave". */
  owner_name: string | null;
  /** null = all the owner's routers (network-wide for Bitwave). */
  router_ids: number[] | null;
  status: AdReviewStatus;
  review_note: string | null;
  reviewed_at: string | null;
  is_active: boolean;
  priority: number;
  starts_at: string | null;
  expires_at: string | null;
  created_at: string | null;
  /** Unique phones per day, summed, last 30 days. */
  views_count: number;
  clicks_count: number;
  /** Sold ads only (slot "reseller"): payment status and the shop's link. */
  sale?: AdSaleSummary | null;
}

/** An ad in the public portal feed. It carries no review fields; feed ads are live by definition. */
export type FeedAd = Pick<
  Ad,
  'id' | 'title' | 'seller_name' | 'seller_location' | 'price' | 'placement' | 'image_url' | 'poster_url' | 'badge_type' | 'badge_text'
> & Partial<Pick<Ad, 'status' | 'is_active' | 'starts_at' | 'expires_at'>>;

/** Body of POST /api/ads and PUT /api/ads/{id} (PUT takes any subset plus is_active). */
export interface AdInput {
  title?: string;
  seller_name?: string;
  phone_number?: string;
  whatsapp_number?: string | null;
  description?: string | null;
  seller_location?: string | null;
  price?: string | null;
  placement?: AdPlacement;
  media_type?: AdMediaType;
  image_url?: string | null;
  video_url?: string | null;
  poster_url?: string | null;
  image_fit?: AdImageFit;
  bg_color?: string | null;
  slot?: AdSlot;
  router_ids?: number[] | null;
  starts_at?: string | null;
  expires_at?: string | null;
  advertiser_id?: number | null;
  is_active?: boolean;
}

export interface AdsManageResponse {
  ads: Ad[];
  pagination: {
    page: number;
    per_page: number;
    total: number;
    total_pages: number;
  };
}

export interface AdCounts {
  impressions: number;
  clicks: number;
}

export interface AdStats {
  ad_id: number;
  period_days: number;
  impressions: number;
  clicks: number;
  by_placement: Partial<Record<AdEventPlacement | string, AdCounts>>;
  daily: { day: string; impressions: number; clicks: number }[];
}

/** GET /api/ads/analytics: totals over the caller's ads (admin: all). */
export interface AdAnalytics {
  period_days: number;
  total_ads: number;
  /** Approved, switched on and not past their end date. */
  active_ads: number;
  total_clicks: number;
  clicks_by_type: Record<string, number>;
  total_impressions: number;
  by_placement: Partial<Record<AdEventPlacement | string, AdCounts>>;
  top_ads_by_clicks: { id: number; title: string | null; clicks_count: number; views_count: number }[];
}

export interface AdsManageParams {
  status?: AdReviewStatus;
  placement?: AdPlacement;
  /** Admin only: one reseller's ads. */
  owner_user_id?: number;
  /** Admin only: Bitwave's own ads. */
  bitwave_only?: boolean;
  /** Resellers' ads on portals now, newest go-live first. */
  newly_live?: boolean;
  page?: number;
  perPage?: number;
}

/** POST /api/ads/media/upload-url. PUT the file to upload_url, then save public_url. */
export interface AdMediaUploadTicket {
  upload_url: string;
  public_url: string;
  key: string;
  content_type: string;
  max_bytes: number;
  expires_in: number;
  method: 'PUT';
  headers: Record<string, string>;
}

// Rating Types
export interface Rating {
  id: number;
  phone: string;
  rating: number;
  comment?: string;
  latitude?: number;
  longitude?: number;
  created_at: string;
  customer_id?: number;
  customer_name?: string;
}

export interface RatingSummary {
  total_ratings: number;
  average_rating: number;
  rating_distribution: {
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
  };
  ratings_with_comments: number;
  ratings_with_location: number;
}

export interface CustomerMapData {
  id: number;
  phone: string;
  name?: string;
  latitude: number;
  longitude: number;
  rating?: number;
  last_rating_comment?: string;
  total_ratings?: number;
  average_rating?: number;
}

// Voucher Types
export interface VoucherPlan {
  id: number;
  name: string;
  price: number;
  speed?: string;
  duration?: string;
}

export interface VoucherRouter {
  id: number;
  name: string;
}

export interface Voucher {
  id: number;
  code: string;
  status: 'available' | 'used' | 'disabled' | 'expired';
  voucher_type?: 'sale' | 'compensation';
  plan_id?: number;
  plan?: VoucherPlan;
  router_id?: number;
  router?: VoucherRouter | null;
  batch_id?: string;
  redeemed_by?: string | null;
  redeemed_at?: string | null;
  expires_at?: string | null;
  used_at?: string | null;
  created_at: string;
}

export interface VoucherStats {
  total: number;
  available: number;
  used: number;
  disabled: number;
  expired: number;
}

export interface CompensationAllowance {
  daily_limit: number;
  used_today: number;
  remaining: number;
}

export interface GenerateVouchersRequest {
  plan_id: number;
  quantity: number;
  router_id?: number | null;
  voucher_type?: 'sale' | 'compensation';
}

export interface VouchersListResponse {
  vouchers: Voucher[];
  total: number;
  page: number;
  per_page: number;
  pages: number;
}

export interface VoucherFilters {
  status?: string;
  plan_id?: number;
  router_id?: number;
  batch_id?: string;
  page?: number;
  per_page?: number;
}

// Network Diagnostics Types

export interface HealthCheck {
  check: string;
  description: string;
  passed: boolean;
  detail: unknown;
  any_port_up?: boolean;
  specific_pppoe_rule?: boolean;
  any_masquerade?: boolean;
}

export interface DiagnosticIssue {
  severity: 'critical' | 'warning' | 'info';
  layer?: string;
  check?: string;
  message: string;
  recommendation?: string;
}

export interface LogEntry {
  time: string;
  topics: string;
  message: string;
}

export interface PPPoEOverviewResponse {
  router_id: number;
  router_name: string;
  generated_at: string;
  cached: boolean;
  cache_age_seconds?: number;
  stale?: boolean;
  success: boolean;
  healthy: boolean;
  active_sessions: number;
  checks: HealthCheck[];
}

export interface PPPoEDiagnoseCustomer {
  customer_id: number;
  name: string;
  phone: string;
  status: string;
  expiry: string | null;
  is_expired: boolean;
  plan: string | null;
  plan_speed: number | null;
}

export interface PPPoEDiagnoseResponse {
  router_id: number;
  router_name: string;
  generated_at: string;
  customer: PPPoEDiagnoseCustomer | null;
  success: boolean;
  username: string;
  status: string;
  issues_count: number;
  has_critical: boolean;
  issues: DiagnosticIssue[];
  info: Record<string, unknown>;
}

export interface PPPoEClientDetailsCauseHints {
  category: string;
  probable_cause: string;
  technician_action: string;
}

export interface PPPoEClientDetailsSummary {
  issues_count: number;
  has_critical: boolean;
  log_entries: number;
}

export interface PPPoEClientChecklistItem {
  severity: 'critical' | 'warning' | 'info';
  layer: string;
  action: string;
}

export interface PPPoEClientSecretInfo {
  name: string;
  last_disconnect_reason: string;
}

export interface PPPoEClientDiagnosticInfo {
  ports: Array<Record<string, unknown>>;
  pppoe_servers: Array<Record<string, unknown>>;
  pppoe_access: Record<string, unknown>;
  bridge_pppoe: Record<string, unknown> | null;
  pool: Array<Record<string, unknown>>;
  secret: PPPoEClientSecretInfo | null;
  active_session: Record<string, unknown> | null;
  status: string;
  last_disconnect_reason: string;
  recent_logs: LogEntry[];
}

export interface PPPoEClientDiagnostic {
  success: boolean;
  username: string;
  status: string;
  issues_count: number;
  has_critical: boolean;
  issues: DiagnosticIssue[];
  info: PPPoEClientDiagnosticInfo;
}

export interface PPPoEClientDetailsResponse {
  router_id: number;
  router_name: string;
  username: string;
  generated_at: string;
  connection_state: string;
  disconnect_reason: string;
  cause_hints: PPPoEClientDetailsCauseHints;
  summary: PPPoEClientDetailsSummary;
  technician_checklist: PPPoEClientChecklistItem[];
  diagnostic: PPPoEClientDiagnostic;
  recent_logs: LogEntry[];
}

export interface PPPoELogsResponse {
  router_id: number;
  router_name: string;
  filter_username: string | null;
  generated_at: string;
  notable_entries_persisted: number;
  success: boolean;
  data: LogEntry[];
  count: number;
}

export interface PPPoESecretEntry {
  name: string;
  service: string;
  profile: string;
  disabled: boolean;
  comment: string;
  last_logged_out: string;
  last_disconnect_reason: string;
  last_caller_id: string;
  online: boolean;
  session: Record<string, unknown> | null;
  profile_detail: Record<string, unknown> | null;
  db_customer: {
    id: number;
    name: string;
    status: string;
    expiry: string | null;
  } | null;
}

export interface PPPoESecretsResponse {
  router_id: number;
  router_name: string;
  generated_at: string;
  success: boolean;
  data: PPPoESecretEntry[];
  count: number;
}

// PPPoE User Monitoring
export interface PPPoEMonitorCustomer {
  id: number;
  name: string;
  phone: string;
  status: string;
  plan: string | null;
  plan_speed: string | null;
  expiry: string | null;
  account_number?: string;
}

/**
 * One device logged in under a PPPoE username. A username can hold several
 * sessions at once when its PPP profile has `only-one=no`; each gets its own
 * address and its own dynamic queue.
 */
export interface PPPoEDevice {
  /** RouterOS `/ppp/active` id, e.g. `*1A`. */
  id: string;
  address: string;
  /** For PPPoE this is the device's MAC address. */
  caller_id: string;
  uptime: string;
  upload_bytes: number;
  download_bytes: number;
  upload_rate: string;
  download_rate: string;
  max_limit: string;
  has_queue: boolean;
}

export interface PPPoEMonitorUser {
  username: string;
  service: string;
  profile: string;
  disabled: boolean;
  comment: string;
  online: boolean;
  address: string | null;
  uptime: string | null;
  caller_id: string | null;
  upload_bytes: number;
  download_bytes: number;
  upload_rate: string;
  download_rate: string;
  max_limit: string;
  last_logged_out: string;
  last_disconnect_reason: string;
  last_caller_id: string;
  customer: PPPoEMonitorCustomer | null;
  /** Every connected device, longest-connected first. The scalar address /
   *  uptime / caller_id above describe `sessions[0]`; bytes and rates are the
   *  total across all devices. Absent on older backends. */
  sessions?: PPPoEDevice[];
  session_count?: number;
  /** The secret's profile `only-one` setting: `yes` blocks a second device. */
  profile_only_one?: string;
}

export interface PPPoEMonitorSummary {
  total: number;
  online: number;
  offline: number;
  disabled: number;
  /** Connected devices; differs from `online` when a username is on several. */
  online_sessions?: number;
  multi_device_users?: number;
  total_upload_rate_bps: number;
  total_download_rate_bps: number;
}

/** One device on a hotspot customer's subscription (GET /api/customers/{id}/devices). */
export interface CustomerDevice {
  /** null for the paying customer's own (main) device. */
  pairing_id: number | null;
  is_main_device: boolean;
  device_mac: string;
  device_name: string | null;
  device_type: string;
  added_at: string | null;
  /** The device's own customer row (companion devices are customers too). */
  customer_id: number | null;
  period_usage_mb: number | null;
  live: {
    online: boolean;
    ip: string | null;
    uptime: string | null;
    idle_time: string | null;
    rate_down_bps: number | null;
    rate_up_bps: number | null;
    source: 'push' | 'router';
  } | null;
}

export interface CustomerDevicesResponse {
  owner_customer_id: number;
  owner_name: string;
  router_id: number | null;
  plan_name: string | null;
  /** The plan's allowance (total devices, including the main one). */
  plan_max_devices: number;
  /** This customer's override; null = use the plan's. */
  max_devices_override: number | null;
  /** Effective allowance. */
  max_devices: number;
  subscription_active: boolean;
  expiry: string | null;
  /** Data used this period by every device together. */
  pooled_usage_mb: number | null;
  /** Where live state came from; null when none was available. */
  live_source: 'push' | 'router' | null;
  live_error: string | null;
  devices: CustomerDevice[];
}

export interface CustomerDeviceLimitResponse {
  success: boolean;
  owner_customer_id: number;
  max_devices_override: number | null;
  max_devices: number;
  plan_max_devices: number;
  /** PPPoE only: whether the new limit was pushed to the router now. */
  router_update?: 'applied' | 'failed' | 'deferred' | null;
}

/** GET /api/pppoe/customers/{id}/presence — the fields the UI reads. */
export interface PPPoECustomerPresenceResponse {
  cached: boolean;
  success: boolean;
  generated_at: string;
  customer: {
    id: number;
    name: string;
    plan: string | null;
    plan_speed: string | null;
    pppoe_username: string;
    /** Billing status in the database: active | inactive | pending. */
    status?: string;
    expiry?: string | null;
    account_number?: string | null;
  };
  router: { id: number; name: string };
  speed_enforcement: {
    expected_rate_limit: string;
    profile_rate_limit: string;
  };
  /**
   * Live read of the router's PPPoE servers (absent on older backends).
   * `available` is null when the router did not answer that read.
   */
  pppoe_server?: {
    available: boolean | null;
    enabled_interfaces: string[];
    configured_pppoe_ports: string[];
    configured_dual_ports: string[];
  };
  /**
   * Recent "user <login> authentication failed" lines in the router log. Only
   * read when the login is missing or disabled on the router; null otherwise
   * and absent on older backends.
   */
  auth_failures?: {
    lookup_success: boolean;
    count: number;
    /** Router-local time (EAT) of the last failure, as RouterOS prints it. */
    last_at: string | null;
  } | null;
  /** Devices this login may use at once (absent on older backends). */
  device_limit?: {
    plan_max_devices: number;
    max_devices_override: number | null;
    max_devices: number;
  };
  mikrotik: {
    present_on_router: boolean;
    online: boolean | null;
    state: 'missing' | 'disabled' | 'online' | 'offline' | 'session_unknown';
    active_sessions?: PPPoEDevice[];
    session_count?: number;
    profile_detail: { name?: string; only_one?: string; rate_limit?: string } | null;
    secret?: { name: string; profile: string; disabled: boolean } | null;
  };
  verdict: { code: string; message: string; our_side_confirmed: boolean };
  /** Set when the login exists but nobody is connected and the router kept a reason. */
  last_disconnect?: {
    reason: string;
    /** Router-local time (EAT), as RouterOS prints it. */
    at: string;
    caller_id: string;
    category: string;
    probable_cause: string;
    technician_action: string;
  } | null;
}

/** Why a monitor response is not a live reading, when it isn't one. */
export type MonitorFallbackReason =
  | 'connect_failed'
  | 'timeout'
  | 'router_recently_offline'
  | 'db_pool_pressure'
  | (string & {});

/**
 * Freshness contract shared by the hotspot and PPPoE monitor endpoints.
 *
 * `router_reachable` is the field that matters: `false` means the router did
 * not answer, so every user in the payload has been forced offline server-side
 * and the UI must say so rather than show a stale "Online". `null` means we
 * did not check (the router is probably fine) and `live` is false only because
 * the data has an age.
 */
export interface MonitorFreshness {
  cached: boolean;
  stale?: boolean;
  live?: boolean;
  router_reachable?: boolean | null;
  cache_age_seconds: number | null;
  fallback_reason?: MonitorFallbackReason | null;
  router_last_online_at?: string | null;
}

export interface PPPoEMonitorResponse extends MonitorFreshness {
  router_id: number;
  router_name: string;
  generated_at: string;
  success: boolean;
  summary: PPPoEMonitorSummary;
  users: PPPoEMonitorUser[];
}

export interface HotspotMonitorUser {
  username: string;
  mac_address: string;
  profile: string;
  disabled: boolean;
  comment: string;
  online: boolean;
  online_source: 'active' | 'host' | null;
  address: string | null;
  uptime: string | null;
  idle_time: string | null;
  login_by: string;
  upload_bytes: number;
  download_bytes: number;
  upload_rate: string;
  download_rate: string;
  max_limit: string;
  binding_type: string;
  bypassed: boolean;
  authorized: boolean;
  has_queue: boolean;
  customer: PPPoEMonitorCustomer | null;
}

export type HotspotMonitorSummary = PPPoEMonitorSummary;

export interface HotspotMonitorResponse extends MonitorFreshness {
  router_id: number;
  router_name: string;
  generated_at: string;
  success: boolean;
  summary: HotspotMonitorSummary;
  users: HotspotMonitorUser[];
}

export interface PPPoECleanupResult {
  success?: boolean;
  disconnect_result?: {
    success?: boolean;
    disconnected?: number;
    message?: string;
  };
  remove_result?: {
    success?: boolean;
    action?: 'removed' | 'not_found' | string;
    message?: string;
  };
}

export interface PPPoECleanupResponse {
  success: boolean;
  router_id: number;
  router_name: string;
  username: string;
  customer_present: boolean;
  forced: boolean;
  cleanup: PPPoECleanupResult;
}

export interface PPPoECleanupConflictCustomer {
  id: number;
  name: string;
  phone?: string;
  status?: string;
  plan?: string | null;
  expiry?: string | null;
}

export interface PPPoECleanupConflictDetail {
  message: string;
  customer: PPPoECleanupConflictCustomer;
}

export class PPPoECleanupError extends Error {
  status: number;
  body: { detail?: string | PPPoECleanupConflictDetail | Record<string, unknown> };

  constructor(message: string, status: number, body: PPPoECleanupError['body']) {
    super(message);
    this.name = 'PPPoECleanupError';
    this.status = status;
    this.body = body;
  }
}

export interface HotspotOverviewResponse {
  router_id: number;
  router_name: string;
  generated_at: string;
  cached: boolean;
  cache_age_seconds?: number;
  stale?: boolean;
  success: boolean;
  healthy: boolean;
  active_sessions: number;
  checks: HealthCheck[];
}

export interface HotspotLogsResponse {
  router_id: number;
  router_name: string;
  filter_search: string | null;
  generated_at: string;
  notable_entries_persisted: number;
  success: boolean;
  data: LogEntry[];
  count: number;
}

export interface PortEntry {
  port: string;
  bridge: string;
  service: 'hotspot' | 'pppoe' | 'plain' | 'dual' | 'unassigned';
  link_up: boolean;
  disabled: boolean;
  rx_byte: number;
  tx_byte: number;
  rx_error: number;
  tx_error: number;
  rx_drop: number;
  tx_drop: number;
  link_downs: number;
  last_link_up_time: string;
  actual_mtu: number;
}

export interface BridgeEntry {
  name: string;
  running: boolean;
  disabled: boolean;
  port_count: number;
}

// Remote access-point control (log into a Tenda behind the router)
export interface ApStatus {
  model: string | null;
  firmware: string | null;
  ip: string | null;
  mode: 'ap' | 'router' | 'repeater' | 'wisp' | 'client' | 'unknown';
  mode_raw: string | null;
  dhcp_server_on: boolean | null;
  client_count: number | null;
  mac: string | null;
}

export interface ApDetectorFlags {
  needs_safe_ap: boolean;
  in_router_mode: boolean;
  dhcp_server_on: boolean;
  on_gateway: boolean;
}

export interface ApCredentialView {
  ap_mac: string;
  vendor: string;
  model: string | null;
  username: string;
  has_password: boolean;
  login_method: string | null;
  last_login_ok: boolean | null;
  locked: boolean;
  failed_login_count: number;
  last_error: string | null;
  last_status: ApStatus | null;
  last_status_at: string | null;
  last_action: string | null;
  last_action_at: string | null;
}

export interface AccessPoint {
  mac: string;
  ip: string | null;
  hostname: string | null;
  vendor: string;
  sources: string[];
  router_mode_suspect: boolean;
  on_gateway: boolean;
  offline?: boolean;
  credential: ApCredentialView | null;
  detector: ApDetectorFlags;
}

export interface AccessPointsResponse {
  router_id: number;
  router_name: string;
  gateway: string | null;
  subnet: string | null;
  ap_write_in_progress: boolean;
  access_points: AccessPoint[];
}

export interface ApActionResponse {
  success: boolean;
  message?: string;
  login_method?: string | null;
  new_ip?: string | null;
  gateway?: string | null;
  verified_safe?: boolean | null;
  status?: ApStatus | null;
  steps?: { step: string; ok: boolean }[];
}

export interface ApStatusResponse {
  success: boolean;
  status: ApStatus | null;
  login_method?: string | null;
}

// Remote control of a PPPoE customer's own router / CPE (a Tenda) -------------
// The device is reached by resolving the customer's live PPPoE session on the
// MikroTik, so the status also carries the current session address/uptime.
export interface CpeStatus extends ApStatus {
  session_address?: string | null;
  session_uptime?: string | null;
  detected_model?: string | null;
}

export interface CpeCredentialView {
  customer_id: number;
  vendor: string;
  model: string | null;
  username: string;
  port: number;
  device_mac: string | null;
  has_password: boolean;
  login_method: string | null;
  last_login_ok: boolean | null;
  locked: boolean;
  failed_login_count: number;
  last_error: string | null;
  last_ip: string | null;
  last_status: CpeStatus | null;
  last_status_at: string | null;
  last_action: string | null;
  last_action_at: string | null;
}

export interface CpeResponse {
  customer_id: number;
  is_pppoe: boolean;
  /** Static-IP customer: the device is reached on its fixed LAN address. */
  is_static?: boolean;
  static_ip?: string | null;
  /** Status/restart available (PPPoE or static IP). Older backends omit it. */
  controllable?: boolean;
  pppoe_username: string | null;
  suggested_wan_port: number;
  credential: CpeCredentialView | null;
}

export interface CpeStatusResponse {
  success: boolean;
  status: CpeStatus | null;
  login_method?: string | null;
}

export interface CpeActionResponse {
  success: boolean;
  message?: string;
  login_method?: string | null;
  disconnected?: number;
}

// Remote port restart (power-cycle / bounce the access point behind a LAN port)
export type PortRestartReasonCode =
  | 'not_found' | 'not_ethernet' | 'wan' | 'management' | 'api_ingress' | 'not_lan' | 'disabled';

export interface PortRestartOption {
  name: string;
  eligible: boolean;
  reason_code: PortRestartReasonCode | null;
  reason: string | null;
  /** 'poe' = PoE power-cycle, 'bounce' = port off/on. Null when not eligible. */
  method: 'poe' | 'bounce' | null;
  poe_out: string | null;
  bridge: string | null;
}

export interface PortRestartOptionsResponse {
  router_id: number;
  router_name: string;
  restart_in_progress: boolean;
  ports: PortRestartOption[];
}

export interface RestartPortResponse {
  success: boolean;
  router_id: number;
  router_name: string;
  interface: string;
  method: 'poe_power_cycle' | 'poe_toggle' | 'interface_bounce';
  method_label: string;
  restored: boolean;
  off_seconds: number | null;
  message: string;
  requested_at: string;
}

export interface PortStatusResponse {
  router_id: number;
  router_name: string;
  pppoe_ports: string[];
  plain_ports?: string[];
  dual_ports?: string[];
  generated_at: string;
  cached: boolean;
  cache_age_seconds?: number;
  stale?: boolean;
  ports: PortEntry[];
  bridges: BridgeEntry[];
}

// Port Analytics (GET /routers/{id}/port-analytics)
export interface RouterSystemSummary {
  version: string;
  board_name: string;
  architecture: string;
  uptime: string;
  cpu_load: number;
  free_memory: number;
  total_memory: number;
  free_hdd_space: number;
  total_hdd_space: number;
}

export interface PortAnalyticsTotals {
  interfaces: number;
  bridges: number;
  bridge_ports: number;
  bridge_hosts: number;
  neighbors: number;
  dhcp_leases: number;
  arp_entries: number;
  hotspot_hosts: number;
  hotspot_authorized: number;
  hotspot_bypassed: number;
  hotspot_active: number;
  ppp_active: number;
  db_customers_with_mac: number;
}

export interface InfrastructureDevice {
  port?: string;
  mac: string;
  name: string;
  ip: string;
  board: string;
  platform: string;
  version: string;
  source: 'neighbor' | 'dhcp/arp';
  last_seen: string;
  /** Vendor short-name from OUI/hostname classification. Absent on responses from older backends. */
  vendor?: string | null;
  /** True when the device claims a foreign gateway IP — signature of an AP left in router mode. Absent on older backends. */
  router_mode_suspect?: boolean;
}

export interface DownstreamDeviceSample {
  mac: string;
  kind: 'known_customer' | 'unknown_device' | 'infrastructure';
  name: string;
  ip: string;
  last_seen: string;
  hotspot_authorized: boolean;
  hotspot_bypassed: boolean;
  hotspot_active: boolean;
  ppp_active: boolean;
  customer_id?: number;
  customer_status?: string;
  /** All-time revenue from this customer (counts_as_revenue payments only). */
  revenue_total?: number;
  /** Computed classification (OUI + hostname + gateway-claim). Absent on responses from older backends. */
  device_class?: 'infrastructure' | 'customer';
  /** Vendor short-name from OUI/hostname classification. Absent on older backends. */
  vendor?: string | null;
  /** True when the device claims a foreign gateway IP — signature of an AP left in router mode. Absent on older backends. */
  router_mode_suspect?: boolean;
}

/**
 * Revenue recorded against one port. Attribution is stamped at payment time
 * (the port the paying customer's device was on when they paid), so these
 * numbers are stable — they do not move when devices roam.
 */
export interface PortRevenue {
  total: number;
  today: number;
  this_week: number;
  this_month: number;
  paying_customers: number;
}

/**
 * Router-wide revenue context. attributed_* sums payments stamped with a
 * port; unattributed covers customers offline at stamping time, customers
 * with no MAC on file, and payments made before port tracking existed.
 */
export interface PortAnalyticsRevenue {
  attribution?: 'recorded';
  attributed_total: number;
  attributed_today: number;
  attributed_this_week: number;
  attributed_this_month: number;
  router_total: number;
  router_today: number;
  router_this_week: number;
  router_this_month: number;
  unattributed_total: number;
  unattributed_this_month?: number;
}

export interface PortWarning {
  port: string;
  warnings: string[];
}

export interface PortAnalyticsPort {
  port: string;
  /** Enriched by the UI from the selected router's configured WAN ports. */
  uplink?: boolean;
  bridge: string;
  bridge_status: string;
  link: {
    up: boolean;
    status: string;
    rate: string;
    full_duplex: boolean;
    last_link_up_time: string;
    link_downs: number;
  };
  traffic: {
    rx_byte: number;
    tx_byte: number;
    rx_packet: number;
    tx_packet: number;
    rx_error: number;
    tx_error: number;
    rx_drop: number;
    tx_drop: number;
  };
  // Optional: absent from cached responses generated before the backend added it
  revenue?: PortRevenue;
  counts: {
    learned_macs: number;
    known_customers_seen: number;
    known_customers_connected: number;
    hotspot_hosts_seen: number;
    hotspot_authorized: number;
    hotspot_bypassed: number;
    active_hotspot_sessions: number;
    active_ppp_sessions: number;
    unknown_devices: number;
    infrastructure_devices: number;
  };
  health: {
    status: 'active' | 'silent_link' | 'down';
    warnings: string[];
  };
  infrastructure: InfrastructureDevice[];
  downstream_devices_sample: DownstreamDeviceSample[];
}

export interface PortAnalyticsResponse {
  success: boolean;
  router: {
    id: number;
    name: string;
    identity_db?: string | null;
    identity_live?: string;
    ip: string;
  };
  generated_at: string;
  cached: boolean;
  cache_age_seconds?: number;
  stale?: boolean;
  refresh_pending?: boolean;
  refresh_skipped?: boolean;
  refresh_skip_reason?: 'recent_cache' | 'db_pool_pressure' | 'refresh_already_running' | 'busy' | 'timeout';
  system: RouterSystemSummary;
  totals: PortAnalyticsTotals;
  warnings: PortWarning[];
  /**
   * Inferred hotspot /24 prefixes (e.g. "192.168.88") used for the
   * router-mode gateway-claim check. Absent on responses from older backends —
   * its presence marks a response that carries device classification.
   */
  hotspot_subnets_inferred?: string[];
  infrastructure_candidates: InfrastructureDevice[];
  // Optional: absent from cached responses generated before the backend added it
  revenue?: PortAnalyticsRevenue;
  ports: PortAnalyticsPort[];
}

// Walled Garden
export interface WalledGardenDomainEntry {
  '.id': string;
  'dst-host': string;
  action: string;
  comment?: string;
}

export interface WalledGardenIpEntry {
  '.id': string;
  'dst-address': string;
  action: string;
  comment?: string;
}

export interface WalledGardenResponse {
  domain_entries: WalledGardenDomainEntry[];
  ip_entries: WalledGardenIpEntry[];
}

export interface AddWalledGardenDomainRequest {
  router_id: number;
  dst_host: string;
  comment?: string;
}

export interface AddWalledGardenIpRequest {
  router_id: number;
  dst_address: string;
  comment?: string;
}

export interface MacDiagnoseResponse {
  mac_address: string;
  normalized: string;
  username_format: string;
  database_info: {
    customer_id: number;
    name: string;
    status: string;
    router_id: number;
    expiry: string | null;
    is_expired: boolean;
  } | null;
  infrastructure: Record<string, unknown>;
  infrastructure_issues: DiagnosticIssue[];
  router_entries: Record<string, unknown[]>;
  diagnosis: string[];
  recommendations: DiagnosticIssue[];
  can_access_internet: boolean;
  total_router_entries: number;
  total_issues: number;
}

// Admin Reseller Management Types

export interface AdminReseller {
  id: number;
  email: string;
  organization_name: string;
  business_name: string;
  support_phone: string;
  mpesa_shortcode: string;
  created_at: string;
  last_login_at: string | null;
  total_revenue: number;
  mpesa_revenue: number;
  total_customers: number;
  active_customers: number;
  last_payment_date: string | null;
  router_count: number;
  unpaid_balance: number;
  total_transaction_charges?: number;
  subscription_status?: string;
  subscription_expires_at?: string | null;
  /** Money on this row is in the reseller's own market currency. */
  currency?: string;
  market_code?: string;
}

export type AdminResellerFilter =
  | 'unpaid' | 'paid_up'
  | 'active' | 'inactive'
  | 'has_routers' | 'no_routers'
  | 'has_revenue' | 'no_revenue';

export type AdminResellerSortBy =
  | 'unpaid_balance' | 'revenue' | 'mpesa_revenue'
  | 'customers' | 'router_count' | 'created_at' | 'last_login';

export type AdminSortOrder = 'asc' | 'desc';

export interface AdminResellersParams {
  search?: string;
  filter?: AdminResellerFilter;
  sort_by?: AdminResellerSortBy;
  sort_order?: AdminSortOrder;
  date?: string;
  start_date?: string;
  end_date?: string;
}

export interface AdminResellersResponse {
  total: number;
  filters_applied?: {
    sort_by: string | null;
    sort_order: string | null;
    filter: string | null;
    search: string | null;
  };
  resellers: AdminReseller[];
  /** KES per 1 unit of each currency — convert rows before totalling. */
  kes_rates?: Record<string, number>;
  usd_rate?: number;
}

export interface AdminResellerRevenue {
  today?: number;
  today_mpesa?: number;
  this_week?: number;
  this_week_mpesa?: number;
  this_month?: number;
  this_month_mpesa?: number;
  all_time?: number;
  all_time_mpesa?: number;
  period?: number;
  period_mpesa?: number;
}

export interface AdminResellerCustomers {
  active: number;
  inactive: number;
  pending: number;
  total: number;
}

export interface AdminResellerRouter {
  id: number;
  name: string;
  identity: string;
  ip_address: string;
  is_online: boolean;
  last_checked_at: string | null;
}

export interface AdminResellerPayment {
  id: number;
  amount: number;
  payment_method: string;
  payment_reference?: string;
  customer_name: string;
  customer_phone: string;
  plan_name: string;
  created_at: string;
}

export interface AdminResellerPayoutsInfo {
  total_paid: number;
  last_payout_date: string | null;
  unpaid_balance: number;
  total_transaction_charges?: number;
}

export interface B2BFeePreview {
  [key: string]: unknown;
}

export interface B2BPayoutRequest {
  payment_method_id?: number;
}

export interface B2BPayoutResponse {
  [key: string]: unknown;
}

export type AdminPaymentMethodType = 'bank_account' | 'mpesa_paybill' | 'mpesa_till' | 'mpesa_paybill_with_keys' | 'zenopay' | 'mtn_momo' | 'fapshi';

export interface AdminPaymentMethod {
  id: number;
  method_type: AdminPaymentMethodType;
  label: string;
  is_active: boolean;
  bank_paybill_number?: string;
  bank_account_number?: string;
  mpesa_paybill_number?: string;
  mpesa_till_number?: string;
  mpesa_shortcode?: string;
  zenopay_account_id?: string;
  mtn_api_user?: string;
  mtn_target_environment?: string;
  mtn_currency?: string;
  fapshi_api_user?: string;
  fapshi_environment?: 'sandbox' | 'live';
}

export interface AdminResellerDetail {
  id: number;
  email: string;
  organization_name: string;
  business_name: string;
  support_phone: string;
  mpesa_shortcode: string;
  created_at: string;
  last_login_at: string | null;
  revenue: AdminResellerRevenue;
  customers: AdminResellerCustomers;
  routers: AdminResellerRouter[];
  recent_payments: AdminResellerPayment[];
  payouts: AdminResellerPayoutsInfo;
  recent_transaction_charges?: AdminTransactionCharge[];
  payment_methods?: AdminPaymentMethod[];
  /** Every amount on the detail is in this (the reseller's market) currency. */
  currency?: string;
  market_code?: string;
}

export interface AdminPaymentsResponse {
  reseller_id: number;
  page: number;
  per_page: number;
  total_count: number;
  total_pages: number;
  summary: {
    total_transactions: number;
    total_amount: number;
    mpesa_amount: number;
  };
  payments: AdminResellerPayment[];
  currency?: string;
}

export interface AdminRouterDetail {
  id: number;
  name: string;
  identity: string;
  ip_address: string;
  auth_method: string;
  is_online: boolean;
  last_checked_at: string | null;
  customer_count: number;
  total_revenue: number;
  token_vpn_type?: 'wireguard' | 'l2tp' | null;
  planned_insurance_tunnel_type?: 'wireguard' | 'l2tp' | 'auto';
}

export interface AdminRoutersResponse {
  reseller_id: number;
  total: number;
  routers: AdminRouterDetail[];
  currency?: string;
}

export interface AdminDashboardRevenue {
  today: number;
  today_mpesa: number;
  this_week: number;
  this_week_mpesa: number;
  this_month: number;
  this_month_mpesa: number;
  all_time: number;
  all_time_mpesa: number;
}

export interface AdminDashboard {
  resellers: {
    total: number;
    /** Login recency only — includes resellers signing in to suspended accounts. */
    active_last_30_days: number;
    /** Resellers on a paid, live subscription — the headline card value. */
    paying_subscriptions?: number;
    paying_subscriptions_prev_month?: number;
    /** All live subscriptions, trials included. */
    active_subscriptions?: number;
    active_subscriptions_prev_month?: number;
    subscription_active?: number;
    subscription_trial?: number;
    subscription_suspended?: number;
    subscription_inactive?: number;
  };
  revenue: AdminDashboardRevenue;
  customers: {
    total: number;
    active: number;
    inactive: number;
  };
  routers: {
    total: number;
    online: number;
    offline: number;
  };
  top_resellers_this_month: {
    id: number;
    email: string;
    organization_name: string;
    month_revenue: number;
  }[];
  payouts: {
    total_paid: number;
    total_transaction_charges?: number;
    total_unpaid: number;
  };
  recent_signups: {
    id: number;
    email: string;
    organization_name: string;
    created_at: string;
    last_login_at: string | null;
  }[];
  growth_deltas?: {
    revenue_change_percent: number;
    /** Tracks the paying base, matching the Paying Resellers card value. */
    resellers_change_percent: number;
    customers_change_percent: number;
    /** Cumulative registrations — only ever rises. */
    registered_resellers_change_percent?: number;
    /** All live subscriptions including trials. */
    active_subscribers_change_percent?: number;
    comparison_period: string;
  };
  signups_today?: number;
  signups_this_week?: number;
  signups_this_month?: number;
  generated_at: string;
  /** Platform totals are converted to this currency (KES). */
  reporting_currency?: string;
  /** KES per 1 USD — divide a KES total by this to show USD. */
  usd_rate?: number;
  /** KES per 1 unit of each currency, e.g. { USD: 129.5, XAF: 0.2268 }. */
  kes_rates?: Record<string, number>;
}

export interface AdminExpiredOnlineAudit {
  running: boolean;
  started_at: string | null;
  completed_at: string | null;
  candidate_routers: number;
  checked_routers: number;
  failed_router_ids: number[];
  count: number;
  error: string | null;
  customers: Array<{
    customer_id: number;
    customer_name: string;
    router_id: number;
    router_name: string;
    reseller_id: number;
    reseller_name: string;
    status: string;
    expiry: string;
    mac: string;
    uptime: string | null;
    hotspot_user_present: boolean | null;
  }>;
}

export interface AdminCreatePayoutRequest {
  amount: number;
  payment_method: string;
  reference?: string;
  notes?: string;
  period_start?: string;
  period_end?: string;
}

export interface AdminPayout {
  id: number;
  reseller_id: number;
  amount: number;
  payment_method: string;
  reference: string | null;
  notes: string | null;
  period_start: string | null;
  period_end: string | null;
  created_at: string;
}

export interface AdminPayoutResponse {
  payout: AdminPayout;
  unpaid_balance: number;
}

export interface AdminPayoutsResponse {
  reseller_id: number;
  page: number;
  per_page: number;
  total_count: number;
  total_pages: number;
  summary: {
    total_payouts: number;
    total_amount: number;
  };
  payouts: AdminPayout[];
  currency?: string;
}

// Transaction Charges

export interface AdminCreateTransactionChargeRequest {
  amount: number;
  description: string;
  reference?: string;
}

export interface AdminTransactionCharge {
  id: number;
  reseller_id: number;
  amount: number;
  description: string;
  reference: string | null;
  created_by: number;
  created_at: string;
}

export interface AdminTransactionChargeResponse {
  charge: AdminTransactionCharge;
  unpaid_balance: number;
}

export interface AdminTransactionChargesResponse {
  reseller_id: number;
  page: number;
  per_page: number;
  total_count: number;
  total_pages: number;
  summary: {
    total_charges: number;
    total_amount: number;
  };
  charges: AdminTransactionCharge[];
  currency?: string;
}

// Reseller Account Statement

export interface AccountStatementBalance {
  total_system_collected: number;
  total_paid_to_you: number;
  total_transaction_charges: number;
  unpaid_balance: number;
  // M-Pesa paid straight into the reseller's own account (never in the balance).
  total_direct_received?: number;
  // The reseller's 80% of ads sold through Bitwave (included in unpaid_balance).
  total_ad_revenue?: number;
}

export interface AccountStatementPeriodSummary {
  total_payouts: number;
  total_charges: number;
  net: number;
  direct_received?: number;
  system_collected?: number;
  ad_revenue?: number;
}

export interface AccountStatementEntry {
  type: 'payout' | 'charge' | 'ad_revenue';
  id: number;
  amount: number;
  description: string;
  reference: string | null;
  notes: string | null;
  date: string;
}

export interface ResellerAccountStatement {
  balance: AccountStatementBalance;
  period_summary: AccountStatementPeriodSummary;
  page: number;
  per_page: number;
  total_entries: number;
  total_pages: number;
  entries: AccountStatementEntry[];
}

// Reseller self-service withdrawals / payout schedule

export type PayoutFrequency = 'daily' | 'weekly' | 'monthly' | 'custom' | 'manual';

// 'direct': customer M-Pesa payments go straight into the reseller's own
// paybill/till/bank. 'platform': collected by Bitwave, paid out on schedule.
export type SettlementMode = 'direct' | 'platform';

export interface ResellerWithdrawalTxn {
  id: number;
  amount: number;
  fee: number;
  net_amount: number;
  status: string;
  transaction_id: string | null;
  created_at: string | null;
  completed_at: string | null;
}

export interface ResellerPayoutSettings {
  payout_frequency: PayoutFrequency;
  payout_interval_days: number | null;
  custom_interval_min_days: number;
  custom_interval_max_days: number;
  available_frequencies: PayoutFrequency[];
  unpaid_balance: number;
  minimum_withdrawal: number;
  cooldown_seconds_remaining: number;
  fee_preview: {
    safaricom_fee: number;
    kadogo_surcharge: number;
    total_fee: number;
    net_payout: number;
  };
  payment_method: {
    id: number;
    label: string;
    method_type: string;
    destination: string | null;
  } | null;
  can_withdraw: boolean;
  blocked_reason: 'pending_withdrawal' | 'no_payment_method' | 'balance_too_low' | 'cooldown' | null;
  pending_withdrawal: ResellerWithdrawalTxn | null;
  settlement_mode: SettlementMode;
  // True when payment_method can receive customer payments directly.
  direct_settlement_available: boolean;
  direct_received_30d: number;
}

export interface ResellerWithdrawTransfer extends ResellerWithdrawalTxn {
  router_id: number | null;
  destination_label: string;
}

export interface ResellerWithdrawResponse {
  transaction: ResellerWithdrawalTxn;
  balance_before: number;
  /** Totals across every transfer when the payout was split per router. */
  fee: number;
  net_payout: number;
  destination_label: string;
  /** One entry per transfer. A reseller who points routers at different
   *  destinations gets one per router; everyone else gets a single entry. */
  transfers?: ResellerWithdrawTransfer[];
  transfer_count?: number;
  split_by_router?: boolean;
}

// Admin Reseller Stats (Charts)

export type AdminResellerStatsPeriod = '7d' | '30d' | '90d' | '1y' | 'all';

export interface ResellerRevenueDataPoint {
  date: string;
  label: string;
  revenue: number;
  mpesa_revenue: number;
}

export interface ResellerSignupDataPoint {
  date: string;
  label: string;
  count: number;
}

/**
 * Bounds of the window a chart response actually covers.
 *
 * `period` alone cannot label a panned chart -- "30d" says nothing about
 * *which* 30 days -- so every offsettable endpoint echoes back the resolved
 * window. Optional throughout: a backend that predates the pan control simply
 * omits them and the UI falls back to describing the live window.
 */
export interface ChartWindow {
  /** Windows back from the present. 0 is the live window ending today. */
  offset?: number;
  window_start?: string;
  window_end?: string;
  /** Server-rendered human range, e.g. "Jul 01 – Jul 30, 2026". */
  window_label?: string;
  period_days?: number;
  max_offset?: number;
}

export interface AdminResellerStats extends ChartWindow {
  period: AdminResellerStatsPeriod;
  revenue_over_time: ResellerRevenueDataPoint[];
  signups_over_time: ResellerSignupDataPoint[];
  totals: {
    revenue: number;
    mpesa_revenue: number;
    new_resellers: number;
  };
  /** Platform totals are converted to this currency (KES). */
  reporting_currency?: string;
  /** KES per 1 USD — divide a KES total by this to show USD. */
  usd_rate?: number;
  /** KES per 1 unit of each currency, e.g. { USD: 129.5, XAF: 0.2268 }. */
  kes_rates?: Record<string, number>;
}

export interface DeleteResellerPreview {
  reseller_id: number;
  reseller_email: string;
  organization_name: string;
  dry_run: true;
  will_delete: Record<string, number>;
  message: string;
}

export interface DeleteResellerResponse {
  success: boolean;
  message: string;
  reseller_id: number;
  deleted: Record<string, number>;
}

// Subscription Types

export interface SubscriptionInvoice {
  id: number;
  user_id?: number;
  period_start?: string;
  period_end?: string;
  period_label: string;
  hotspot_revenue?: number;
  hotspot_charge?: number;
  pppoe_user_count?: number;
  pppoe_charge?: number;
  gross_charge?: number;
  final_charge: number;
  /** Currency of every amount on the invoice (KES for Kenya, USD for international). */
  currency?: string;
  /** Admin views: final_charge converted to KES. */
  final_charge_kes?: number;
  pricing_rule?: SubscriptionPricingRule | null;
  amount_paid?: number;
  balance_remaining?: number;
  status: string;
  due_date: string;
  paid_at?: string | null;
  days_until_due?: number;
  is_overdue?: boolean;
  is_due_soon?: boolean;
  human_message?: string;
  created_at?: string;
  payments?: SubscriptionPayment[];
}

export interface SubscriptionPayment {
  id: number;
  invoice_id?: number;
  amount: number;
  payment_method: string;
  payment_reference: string;
  phone_number?: string;
  currency?: string;
  /** Admin views: amount converted to KES. */
  amount_kes?: number;
  /** Hosted card checkout link, for reopening a pending card payment. */
  checkout_url?: string | null;
  status: string;
  created_at: string;
}

export interface SubscriptionPricingRule {
  kind: 'usage' | 'flat';
  currency: string;
  hotspot_rate: number;
  per_pppoe_user: number;
  minimum: number;
  flat_amount: number;
  /** Set on invoices: the reseller's own revenue before conversion. */
  revenue_currency?: string;
  hotspot_revenue_local?: number;
  /** Local currency units per 1 unit of the invoice currency. */
  fx_rate?: number;
}

/** The reseller's country market: currency, language and how they pay. */
export interface ResellerMarket {
  code: string;
  name: string;
  currency: string;
  language: string;
  languages: string[];
  timezone: string;
  subscription_currency: string;
  subscription_pricing: SubscriptionPricingRule;
  /** Local currency units per 1 unit of the subscription currency. */
  fx_rate?: number;
  subscription_payment_methods: string[];
}

export interface SubscriptionCardPayResponse {
  message: string;
  payment_id: number;
  invoice_id: number;
  amount: number;
  currency: string;
  payment_url: string;
  reference: string;
  provider_reference: string;
}

export interface SubscriptionOverview {
  status: string;
  expires_at: string | null;
  trial_ends_at: string | null;
  current_period_start: string | null;
  current_period_end: string | null;
  total_paid: number;
  total_paid_by_currency?: Record<string, number>;
  market?: ResellerMarket;
  invoice_count: number;
  pending_invoice: SubscriptionInvoice | null;
}

export interface SubscriptionInvoicesResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  invoices: SubscriptionInvoice[];
}

export interface SubscriptionPaymentsResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  payments: SubscriptionPayment[];
}

export interface SubscriptionPayRequest {
  invoice_id: number;
  phone_number: string;
  amount?: number;
}

export interface SubscriptionPayResponse {
  message: string;
  payment_id: number;
  checkout_request_id: string;
  amount: number;
  invoice_total: number;
  already_paid: number;
  balance_after_this: number;
  phone_number: string;
}

export interface AdminSubscription {
  id: number;
  email: string;
  organization_name: string;
  business_name?: string;
  subscription_status: string;
  subscription_expires_at: string | null;
  total_paid: number;
  outstanding: number;
  pending_invoice?: SubscriptionInvoice | null;
  created_at: string;
  last_login_at: string | null;
  /** Currency of total_paid / outstanding (KES or USD). */
  currency?: string;
  market_code?: string;
}

export interface AdminSubscriptionsResponse {
  total: number;
  subscriptions: AdminSubscription[];
}

export interface AdminSubscriptionRevenue {
  total_collected: number;
  this_month_collected: number;
  total_outstanding: number;
  total_invoices: number;
  overdue_invoices: number;
  paystack: PaystackSettlement & {
    this_month: PaystackSettlement;
  };
  resellers: {
    active: number;
    trial: number;
    suspended: number;
  };
  /** Platform totals are converted to this currency (KES). */
  reporting_currency?: string;
  /** KES per 1 USD — divide a KES total by this to show USD. */
  usd_rate?: number;
  /** KES per 1 unit of each currency, e.g. { USD: 129.5, XAF: 0.2268 }. */
  kes_rates?: Record<string, number>;
}

export interface AdminExpiringSoon {
  days_threshold: number;
  total: number;
  resellers: {
    id: number;
    email: string;
    organization_name: string;
    subscription_status: string;
    subscription_expires_at: string;
    days_until_expiry: number;
  }[];
}

/**
 * Reminder stage keys, persisted by the backend: ~3 days, ~24 h, ~2 h before expiry,
 * and `expired`, the one notice sent after the suspension run. `expired` only appears
 * in the sent log (`recent`), never in `upcoming` or `stages`.
 */
export type SubscriptionReminderStage = 't72' | 't24' | 't2' | 'expired';

/** sms_status: an SmsMessageStatus, or no_phone / not_sent for inbox-only reminders. */
export type SubscriptionReminderSmsStatus =
  | 'queued' | 'sent' | 'delivered' | 'failed' | 'no_phone' | 'not_sent';

export interface SubscriptionReminderUpcoming {
  reseller_id: number;
  organization_name: string;
  email: string;
  phone: string | null;
  subscription_status: string;
  market: string;
  subscription_expires_at: string;
  hours_until_expiry: number;
  stages_sent: { stage: SubscriptionReminderStage; label: string; sent_at: string | null }[];
  next_stage: SubscriptionReminderStage | null;
  next_stage_label: string | null;
  /** When the next reminder goes out (quiet hours applied). Equals generated_at when due now. */
  next_send_at: string | null;
}

export interface SubscriptionReminderLogEntry {
  id: number;
  reseller_id: number;
  organization_name: string;
  email: string;
  stage: SubscriptionReminderStage;
  stage_label: string;
  subscription_expires_at: string;
  sent_at: string | null;
  phone: string | null;
  sms_status: SubscriptionReminderSmsStatus;
  sms_error: string | null;
  inbox_sent: boolean;
}

export interface AdminSubscriptionReminders {
  enabled: boolean;
  days: number;
  generated_at: string;
  stages: { stage: SubscriptionReminderStage; label: string; hours_before: number }[];
  summary: {
    upcoming: number;
    upcoming_without_phone: number;
    sent_last_7_days: number;
    sms_sent_last_7_days: number;
    sms_failed_last_7_days: number;
    sms_pending_last_7_days: number;
    inbox_only_last_7_days: number;
  };
  upcoming: SubscriptionReminderUpcoming[];
  recent: SubscriptionReminderLogEntry[];
}

export interface AdminSubscriptionDetail {
  reseller: {
    id: number;
    email: string;
    organization_name: string;
    business_name?: string;
    market_code?: string;
    price_override?: number | null;
    preferred_language?: string | null;
  };
  subscription: SubscriptionOverview;
  invoices: SubscriptionInvoice[];
  payments: SubscriptionPayment[];
  free_setup?: FreeSetupStatus;
}

export interface FreeSetupWaivedInvoice {
  invoice_id: number;
  period_start: string;
  period_end: string;
  final_charge: number;
  amount_paid: number;
  balance_waived: number;
  currency: string;
  status_before: string;
}

export interface FreeSetupGrant {
  id: number;
  granted_by_email: string;
  granted_at: string | null;
  free_until: string;
  previous_status: string;
  new_status: string;
  previous_expires_at: string | null;
  new_expires_at: string;
  waived_invoices: FreeSetupWaivedInvoice[];
  is_override: boolean;
  override_reason: string | null;
}

export interface FreeSetupStatus {
  until: string | null;
  active: boolean;
  grants: FreeSetupGrant[];
}

export interface GrantFreeSetupResponse {
  message: string;
  grant: FreeSetupGrant;
}

export interface EditSubscriptionRequest {
  subscription_status?: string;
  subscription_expires_at?: string;
  adjust_days?: number;
  market_code?: string;
  price_override?: number;
  clear_price_override?: boolean;
  preferred_language?: string;
}

export interface RepriceInvoiceResponse {
  before: { final_charge: number; currency: string };
  invoice: SubscriptionInvoice;
}

export interface ConfirmCardPaymentResponse {
  message: string;
  payment_id: number;
  reseller_id: number;
  subscription_status: string;
  subscription_expires_at: string | null;
}

export interface EditSubscriptionResponse {
  message: string;
  reseller_id: number;
  subscription_status: string;
  subscription_expires_at: string;
  days_remaining: number;
}

export interface ActivateSubscriptionResponse {
  message: string;
  reseller_id: number;
  subscription_status: string;
  subscription_expires_at: string;
}

export interface DeactivateSubscriptionResponse {
  message: string;
  reseller_id: number;
  subscription_status: string;
}

export interface WaiveInvoiceResponse {
  message: string;
  invoice_id: number;
  reseller_id: number;
}

export interface GenerateInvoicesResponse {
  message: string;
  created: number;
  skipped: number;
  errors: string[];
}

export interface RequestInvoiceResponse {
  current_invoice: SubscriptionInvoice | null;
  generated: boolean;
}

export interface GeneratePreExpiryInvoicesResponse {
  message: string;
  created: number;
  skipped: number;
  errors: string[];
}

export interface VerifyPaymentsResponse {
  message: string;
  reseller_id: number;
  verified_count: number;
  payments: SubscriptionPayment[];
}

// Admin Dashboard Metrics (new endpoints)

export interface AdminMRRMetrics {
  current_mrr: number;
  previous_period_mrr: number;
  change_percent: number;
  currency: string;
  /** MRR is reported after assumed card-processing fees. */
  basis?: 'net_subscription_revenue' | string;
  /** Decimal rate applied to completed card subscription payments. */
  card_processing_fee_rate?: number;
  breakdown: {
    new_mrr: number;
    churned_mrr: number;
    expansion_mrr: number;
    contraction_mrr: number;
  };
  by_plan: { plan_name: string; reseller_count: number; mrr: number }[];
  period: string;
  calculated_at: string;
  /** Platform totals are converted to this currency (KES). */
  reporting_currency?: string;
  /** KES per 1 USD — divide a KES total by this to show USD. */
  usd_rate?: number;
  /** KES per 1 unit of each currency, e.g. { USD: 129.5, XAF: 0.2268 }. */
  kes_rates?: Record<string, number>;
}

export interface AdminChurnedReseller {
  id: number;
  organization_name: string;
  churned_at: string | null;
  signed_up_at?: string | null;
  reason: string;
}

export interface AdminChurnMetrics {
  /** Paying subscribers lost, over the paying cohort at period start. */
  churn_rate: number;
  churned_count: number;
  total_at_period_start: number;
  previous_period_churn_rate: number;
  /** Percentage POINTS, not a percentage change — see change_unit. */
  change_percent: number;
  change_unit?: string;
  net_reseller_growth: number;
  new_resellers?: number;
  paying_subscribers_now?: number;
  /** Trials that lapsed without ever paying — failed conversions, not churn. */
  trial_expiry_count?: number;
  trial_expiry_rate?: number;
  trials_at_period_start?: number;
  trials_at_risk?: number;
  subscribers_at_period_start?: number;
  previous_period_trial_expiries?: number;
  insufficient_data?: boolean;
  churned_resellers: AdminChurnedReseller[];
  trial_expiries?: AdminChurnedReseller[];
  period: string;
  comparison_basis?: string;
  calculated_at: string;
}

export interface AdminSignupsSummary {
  reseller_signups: {
    today: number;
    this_week: number;
    this_month: number;
    period_total: number;
    previous_period_total: number;
    change_percent: number;
  };
  customer_signups: {
    today: number;
    this_week: number;
    this_month: number;
    period_total: number;
    previous_period_total: number;
    change_percent: number;
  };
  period: string;
  calculated_at: string;
}

export interface AdminCustomerSignupsTimeSeries extends ChartWindow {
  period: string;
  customer_signups_over_time: { date: string; label: string; count: number }[];
  previous_period: { date: string; label: string; count: number }[];
}

export interface AdminSubscriptionRevenueHistory extends ChartWindow {
  period: string;
  granularity?: 'day' | 'week' | 'month';
  total_revenue?: number;
  previous_total_revenue?: number;
  change_percent?: number;
  average_revenue_per_bucket?: number;
  subscription_revenue_over_time: { date: string; label: string; revenue: number; cumulative_revenue?: number }[];
  previous_period: { date: string; label: string; revenue: number; cumulative_revenue?: number }[];
  /** Platform totals are converted to this currency (KES). */
  reporting_currency?: string;
  /** KES per 1 USD — divide a KES total by this to show USD. */
  usd_rate?: number;
  /** KES per 1 unit of each currency, e.g. { USD: 129.5, XAF: 0.2268 }. */
  kes_rates?: Record<string, number>;
}

/** Keys of the individual bands that stack into total earnings. */
export type AdminEarningsStreamKey =
  | 'saas_hotspot' | 'saas_pppoe' | 'saas_other' | 'sms_credits' | 'ad_commission' | 'reseller';

export interface AdminEarningsStream {
  key: AdminEarningsStreamKey;
  label: string;
  /** Which headline the stream rolls up into. */
  group: 'system' | 'reseller';
  total: number;
}

export type AdminEarningsPoint = {
  date: string;
  label: string;
  total: number;
  cumulative_total: number;
} & Record<AdminEarningsStreamKey, number>;

export type AdminEarningsTotals = Record<AdminEarningsStreamKey, number> & {
  system: number;
  reseller: number;
  combined: number;
};

export interface AdminEarningsAccount {
  id: number;
  organization_name: string | null;
  email: string;
}

export interface AdminEarnings {
  /** Calendar period-to-date, matching the rest of the admin dashboard. */
  period: 'week' | 'month' | 'quarter' | 'year';
  /** Days elapsed in the current period so far. */
  days: number;
  /** e.g. "vs same point last month" — the previous window is clipped to match. */
  comparison_label: string;
  granularity: 'day' | 'week' | 'month';
  start_date: string;
  end_date: string;
  /** Only the bands with something to show — `saas_other` is omitted when zero. */
  streams: AdminEarningsStream[];
  totals: AdminEarningsTotals;
  previous_totals: AdminEarningsTotals;
  change_percent: { combined: number; system: number; reseller: number };
  all_time: { system: number; reseller: number; combined: number };
  average_per_bucket: number;
  series: AdminEarningsPoint[];
  own_reseller_accounts: AdminEarningsAccount[];
  /** Platform totals are converted to this currency (KES). */
  reporting_currency?: string;
  /** KES per 1 USD — divide a KES total by this to show USD. */
  usd_rate?: number;
  /** KES per 1 unit of each currency, e.g. { USD: 129.5, XAF: 0.2268 }. */
  kes_rates?: Record<string, number>;
}

/** Income streams Bitwave itself earns (GET /admin/metrics/platform-earnings). */
export type PlatformEarningsStreamKey =
  | 'subscription_hotspot'
  | 'subscription_per_user'
  | 'subscription_minimum'
  | 'subscription_unattributed'
  | 'sms_credits'
  | 'ad_commission';

export interface PlatformEarningsStream {
  key: PlatformEarningsStreamKey;
  label: string;
  group: 'subscriptions' | 'sms' | 'ads';
  total: number;
  previous_total: number;
}

/**
 * Transaction volume (customer payments through Bitwave — the resellers'
 * money) next to what Bitwave itself earns, for one calendar period-to-date.
 * All money is KES.
 */
export interface AdminPlatformEarnings {
  period: 'week' | 'month' | 'quarter' | 'year';
  start_date: string;
  end_date: string;
  days: number;
  comparison_label: string;
  currency: string;
  transaction_volume: {
    total: number;
    previous_total: number;
    change_percent: number;
    payments: number;
    /** M-Pesa collected on the system paybill and paid out to resellers. */
    mpesa_platform_collected: number;
    /** M-Pesa that settled straight into the reseller's own account. */
    mpesa_direct_settled: number;
    /** Cash / bank / other payments resellers recorded themselves. */
    recorded_manually: number;
  };
  earnings: {
    /** Cash received in the window. */
    basis: 'collected';
    total: number;
    previous_total: number;
    change_percent: number;
    subscriptions: number;
    sms_credits: number;
    sms_orders: number;
    /** Bitwave's 20% of ads resellers sold, counted when the ad starts running. */
    ad_commission?: number;
    ad_payments?: number;
    streams: PlatformEarningsStream[];
  };
  /** What invoices issued in the window billed (waived ones excluded). */
  invoiced: {
    total: number;
    subscription_hotspot: number;
    subscription_per_user: number;
    subscription_minimum: number;
    invoices: number;
    paid_so_far: number;
    outstanding: number;
    waived: number;
    waived_invoices: number;
  };
  /** Earnings as a % of transaction volume; null when there was no volume. */
  take_rate_percent: number | null;
  /** Money that is reported but deliberately not counted as earnings. */
  not_counted: {
    shop_sales: number;
    reseller_transaction_charges: number;
    /** Ads paid by shops that haven't started running yet. */
    ads_paid_not_yet_running?: number;
    /** Ad payments waiting for an admin to refund by hand. */
    ad_refunds_due?: number;
  };
  excluded_own_accounts: AdminEarningsAccount[];
  reporting_currency?: string;
  usd_rate?: number;
  kes_rates?: Record<string, number>;
}

export interface AdminARPUMetrics {
  current_arpu: number;
  previous_period_arpu: number;
  change_percent: number;
  currency: string;
  /** Resellers with a paid, live subscription (same definition both periods). */
  active_resellers: number;
  paying_subscribers?: number;
  previous_paying_subscribers?: number;
  subscribers_including_trials?: number;
  arpu_including_trials?: number;
  total_revenue: number;
  transaction_charges?: number;
  arpu_incl_transaction_charges?: number;
  insufficient_data?: boolean;
  period: string;
  comparison_basis?: string;
  calculated_at: string;
  /** Platform totals are converted to this currency (KES). */
  reporting_currency?: string;
  /** KES per 1 USD — divide a KES total by this to show USD. */
  usd_rate?: number;
  /** KES per 1 unit of each currency, e.g. { USD: 129.5, XAF: 0.2268 }. */
  kes_rates?: Record<string, number>;
}

export interface AdminTrialConversion {
  conversion_rate: number;
  converted_count: number;
  total_trials_at_start: number;
  current_trials: number;
  previous_period_rate: number;
  change_percent: number;
  avg_days_to_convert: number;
  period: string;
  calculated_at: string;
}

export interface AdminActivationFunnel {
  funnel: {
    stage: string;
    label: string;
    count: number;
    percent: number;
  }[];
  conversion_rates: {
    signup_to_router: number;
    router_to_customer: number;
    customer_to_revenue: number;
    signup_to_revenue: number;
  };
  period: string;
  calculated_at: string;
}

export interface AdminRevenueConcentration {
  top_5_share_percent: number;
  top_10_share_percent: number;
  total_revenue: number;
  total_resellers_with_revenue: number;
  top_contributors: {
    id: number;
    organization_name: string;
    revenue: number;
    share_percent: number;
  }[];
  period: string;
  calculated_at: string;
  /** Platform totals are converted to this currency (KES). */
  reporting_currency?: string;
  /** KES per 1 USD — divide a KES total by this to show USD. */
  usd_rate?: number;
  /** KES per 1 unit of each currency, e.g. { USD: 129.5, XAF: 0.2268 }. */
  kes_rates?: Record<string, number>;
}

export interface AdminSmartAlert {
  id: string;
  type: 'milestone' | 'warning' | 'record' | 'info';
  severity: 'success' | 'warning' | 'danger' | 'info';
  title: string;
  message: string;
  timestamp: string;
  dismissed: boolean;
  action_url?: string;
}

export interface AdminSmartAlertsResponse {
  alerts: AdminSmartAlert[];
  generated_at: string;
}

export interface AdminRevenueForecast {
  forecast: {
    date: string;
    label: string;
    projected_revenue: number;
    lower_bound: number;
    upper_bound: number;
  }[];
  projected_period_end_total: number;
  growth_rate_percent: number;
  confidence: 'high' | 'medium' | 'low';
  based_on_days: number;
  calculated_at: string;
  /** Platform totals are converted to this currency (KES). */
  reporting_currency?: string;
  /** KES per 1 USD — divide a KES total by this to show USD. */
  usd_rate?: number;
  /** KES per 1 unit of each currency, e.g. { USD: 129.5, XAF: 0.2268 }. */
  kes_rates?: Record<string, number>;
}

export interface AdminGrowthTarget {
  id: string;
  label: string;
  current_value: number;
  target_value: number;
  progress_percent: number;
  unit: string;
  period: string;
  inverse?: boolean;
}

export interface AdminGrowthTargetsResponse {
  targets: AdminGrowthTarget[];
  updated_at: string;
  /** Platform totals are converted to this currency (KES). */
  reporting_currency?: string;
  /** KES per 1 USD — divide a KES total by this to show USD. */
  usd_rate?: number;
  /** KES per 1 unit of each currency, e.g. { USD: 129.5, XAF: 0.2268 }. */
  kes_rates?: Record<string, number>;
}

export interface GrowthTargetUpdatePayload {
  id: string;
  target_value: number;
  period?: string;
  label?: string;
  unit?: string;
  inverse?: boolean;
}

// ─── Admin Subscription Collections ─────────────────────────────────

export type SubscriptionPaymentStatus = 'pending' | 'completed' | 'failed';
export type BankSendStatus = 'sent' | 'partially_sent' | 'pending_send' | 'unsent' | 'not_applicable';

export interface PaystackSettlement {
  fee_rate: number;
  fee_assumed: boolean;
  currency: string;
  payment_count: number;
  gross_collected: number;
  processing_fees: number;
  net_settlement: number;
}

export interface AdminSubscriptionCollectionsSummary {
  /** Subscriptions + SMS credit sales: everything that landed in the platform paybill. */
  paybill_collected: number;
  total_collected: number;
  /** Optional until every backend serving this page sends them. */
  subscription_collected?: number;
  sms_collected?: number;
  sms_orders?: number;
  /** SMS sales taken out of the paybill by hand before the cutoff date; not sendable. */
  sms_withdrawn_manually?: number;
  sms_withdrawn_manually_orders?: number;
  /** ISO date (Kenya time) from which SMS sales count as sendable. */
  sms_withdrawn_manually_before?: string;
  completed_sent: number;
  pending_send: number;
  completed_bank_net: number;
  completed_fees: number;
  available_to_send: number;
  fee_preview: {
    safaricom_fee: number;
    kadogo_surcharge: number;
    total_fee: number;
    net_payout: number;
  };
  card_settlement: PaystackSettlement;
}

export interface AdminSubscriptionPaymentRow {
  id: number;
  invoice_id: number | null;
  reseller_id: number;
  reseller_email: string;
  reseller_name: string | null;
  amount: number;
  payment_method: string;
  payment_reference: string | null;
  mpesa_checkout_request_id: string | null;
  phone_number: string | null;
  status: SubscriptionPaymentStatus;
  send_status: BankSendStatus;
  sent_amount: number;
  pending_send_amount: number;
  unsent_amount: number;
  created_at: string | null;
  /** Currency of `amount` (KES for M-Pesa, USD for card). */
  currency?: string;
  /** `amount` converted to KES. */
  amount_kes?: number;
  processing_fee_rate?: number;
  processing_fee?: number;
  net_settlement?: number;
  processing_fee_kes?: number;
  net_settlement_kes?: number;
}

export interface AdminSubscriptionPaymentsResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  summary: AdminSubscriptionCollectionsSummary;
  payments: AdminSubscriptionPaymentRow[];
}

export interface OwnerBankDestination {
  id: number;
  user_id: number;
  method_type: 'bank_account' | 'mpesa_paybill';
  label: string;
  is_active: boolean;
  bank_paybill_number?: string;
  bank_account_number?: string;
  mpesa_paybill_number?: string;
  created_at: string | null;
  updated_at: string | null;
}

export interface CreateBankDestinationRequest {
  method_type: 'bank_account' | 'mpesa_paybill';
  label: string;
  bank_paybill_number?: string;
  bank_account_number?: string;
  mpesa_paybill_number?: string;
}

export interface SendToBankRequest {
  payment_method_id?: number;
}

export interface SendToBankResponse {
  message: string;
  balance_before: number;
  destination: {
    id: number;
    method_type: string;
    label: string;
  };
  transaction: {
    id: number;
    amount: number;
    fee: number;
    net_amount: number;
    party_a: string;
    party_b: string;
    account_reference: string;
    status: string;
    conversation_id: string;
    created_at: string;
  };
}

export interface B2BTransaction {
  id: number;
  reseller_id: number;
  amount: number;
  fee: number;
  net_amount: number;
  party_a: string;
  party_b: string;
  account_reference: string;
  status: string;
  result_code: string | null;
  result_desc: string | null;
  transaction_id: string | null;
  created_at: string;
  completed_at: string | null;
}

export interface B2BTransactionsResponse {
  transactions: B2BTransaction[];
}

// ─── Shop Types ──────────────────────────────────────────────────────

export interface ShopProductSpec {
  label: string;
  value: string;
}

export interface ShopProduct {
  id: number;
  name: string;
  description: string | null;
  price: number;
  stock_quantity: number;
  image_url: string | null;
  category: string | null;
  is_active: boolean;
  created_at: string;
  /* Extended fields (returned by GET /shop/products/{id} and optionally by list) */
  sku?: string;
  brand?: string;
  images?: string[];
  specifications?: ShopProductSpec[];
  highlights?: string[];
  original_price?: number;
  rating?: number;
  review_count?: number;
  weight_kg?: number;
  warranty_months?: number;
  tags?: string[];
}

export interface CreateProductRequest {
  name: string;
  description?: string | null;
  price: number;
  stock_quantity?: number;
  image_url?: string | null;
  category?: string | null;
  is_active?: boolean;
}

export interface UpdateProductRequest {
  name?: string;
  description?: string | null;
  price?: number;
  stock_quantity?: number;
  image_url?: string | null;
  category?: string | null;
  is_active?: boolean;
}

export type ShopOrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
export type ShopPaymentStatus = 'unpaid' | 'paid' | 'refunded';

export interface ShopOrderItem {
  id: number;
  product_id: number;
  product_name: string;
  product_price: number;
  quantity: number;
  subtotal: number;
}

export interface ShopTrackingEvent {
  id: number;
  status_label: string;
  note: string | null;
  created_at: string;
}

export interface ShopOrder {
  id: number;
  order_number: string;
  buyer_name: string;
  buyer_phone: string;
  buyer_email: string | null;
  delivery_address: string | null;
  total_amount: number;
  status: ShopOrderStatus;
  payment_status: ShopPaymentStatus;
  mpesa_receipt_number: string | null;
  notes: string | null;
  created_at: string;
  items?: ShopOrderItem[];
  tracking_history?: ShopTrackingEvent[];
}

export interface ShopDashboardRevenue {
  today: number;
  this_week: number;
  this_month: number;
  all_time: number;
}

export interface ShopDashboardOrderCounts {
  total: number;
  by_status: Record<ShopOrderStatus, number>;
  by_payment: Record<ShopPaymentStatus, number>;
  pending_payment: number;
  needs_fulfillment: number;
}

export interface ShopTopProduct {
  product_id: number;
  product_name: string;
  units_sold: number;
  revenue: number;
}

export interface ShopDashboard {
  revenue: ShopDashboardRevenue;
  orders: ShopDashboardOrderCounts;
  top_products: ShopTopProduct[];
  recent_orders: ShopOrder[];
  generated_at: string;
}

export interface ShopAnalyticsPeriod {
  label: string;
  start: string;
  end: string;
}

export interface ShopAnalyticsSummary {
  total_revenue: number;
  total_orders: number;
  unique_buyers: number;
  avg_order_value: number;
}

export interface ShopDailyTrend {
  date: string;
  label: string;
  orders: number;
  revenue: number;
}

export interface ShopAnalytics {
  period: ShopAnalyticsPeriod;
  summary: ShopAnalyticsSummary;
  daily_trend: ShopDailyTrend[];
  top_products: ShopTopProduct[];
  revenue_by_status: { status: string; orders: number; revenue: number }[];
  generated_at: string;
}

export interface AddTrackingEventRequest {
  status_label: string;
  note?: string;
}

export interface CartItem {
  product: ShopProduct;
  quantity: number;
}

export interface PlaceOrderRequest {
  buyer_name: string;
  buyer_phone: string;
  buyer_email?: string;
  delivery_address?: string;
  notes?: string;
  items: { product_id: number; quantity: number }[];
}

export interface PlaceOrderResponse {
  order_id: number;
  order_number: string;
  total_amount: number;
  status: ShopOrderStatus;
  payment_status: ShopPaymentStatus;
}

export interface InitiatePaymentResponse {
  message: string;
  checkout_request_id: string;
  order_number: string;
}

export interface ShopPaymentStatusResponse {
  payment_status: ShopPaymentStatus;
  status: ShopOrderStatus;
  mpesa_receipt_number: string | null;
}

// ─── Portal Customization ────────────────────────────────────────────

export type PortalColorTheme =
  | 'sunset_orange'
  | 'ocean_blue'
  | 'emerald_green'
  | 'bright_violet'
  | 'rose_gold'
  | 'slate_gray'
  | 'teal_lagoon'
  | 'royal_blue'
  | 'cherry_red'
  | 'amber_gold'
  | 'hot_pink'
  | 'charcoal_black';

export type PortalHeaderStyle = 'standard' | 'minimal' | 'hero' | 'compact';
export type PortalLanguage = 'en' | 'sw' | 'fr';
export type PortalAnnouncementType = 'info' | 'warning' | 'success';
/**
 * How the captive portal orders the packages it lists.
 * 'default' keeps the legacy merchandised order (bestseller/popular pinned,
 * then price high to low) and is what every existing reseller has.
 */
export type PortalPlanSortOrder =
  | 'default'
  | 'price_asc'
  | 'price_desc'
  | 'duration_asc'
  | 'duration_desc';

export interface PortalThemePalette {
  primary: string;
  primaryLight: string;
  primaryDark: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  textInverse: string;
  border: string;
  success: string;
  error: string;
  info: string;
  warning: string;
}

export interface PortalSettings {
  id: number;
  user_id: number;
  color_theme: PortalColorTheme;
  header_style: PortalHeaderStyle;
  show_ads: boolean;
  show_welcome_banner: boolean;
  welcome_title: string | null;
  welcome_subtitle: string | null;
  company_logo_url: string | null;
  header_bg_image_url: string | null;
  footer_text: string | null;
  portal_support_phone: string | null;
  portal_support_whatsapp: string | null;
  show_ratings: boolean;
  show_reconnect_button: boolean;
  show_social_links: boolean;
  facebook_url: string | null;
  whatsapp_group_url: string | null;
  instagram_url: string | null;
  show_announcement: boolean;
  announcement_type: PortalAnnouncementType;
  announcement_text: string | null;
  portal_language: PortalLanguage;
  plans_section_title: string | null;
  featured_plan_ids: string | null;
  show_plan_speed: boolean;
  plan_sort_order: PortalPlanSortOrder;
  /** Hotspot plans count only the time the customer's device is on the network. */
  count_online_time_only?: boolean;
  /** Plans online time applies to; null = every hotspot plan. */
  online_time_plan_ids?: number[] | null;
  created_at: string;
  updated_at: string;
}

export interface PortalSettingsResponse {
  settings: PortalSettings;
  available_themes: PortalColorTheme[];
  available_header_styles: PortalHeaderStyle[];
  available_languages: PortalLanguage[];
  available_announcement_types: PortalAnnouncementType[];
  available_plan_sort_orders: PortalPlanSortOrder[];
}

export interface UpdatePortalSettingsRequest {
  color_theme?: PortalColorTheme;
  header_style?: PortalHeaderStyle;
  show_ads?: boolean;
  show_welcome_banner?: boolean;
  welcome_title?: string | null;
  welcome_subtitle?: string | null;
  company_logo_url?: string | null;
  header_bg_image_url?: string | null;
  footer_text?: string | null;
  portal_support_phone?: string | null;
  portal_support_whatsapp?: string | null;
  show_ratings?: boolean;
  show_reconnect_button?: boolean;
  show_social_links?: boolean;
  facebook_url?: string | null;
  whatsapp_group_url?: string | null;
  instagram_url?: string | null;
  show_announcement?: boolean;
  announcement_type?: PortalAnnouncementType;
  announcement_text?: string | null;
  portal_language?: PortalLanguage;
  plans_section_title?: string | null;
  featured_plan_ids?: string | null;
  show_plan_speed?: boolean;
  plan_sort_order?: PortalPlanSortOrder;
  count_online_time_only?: boolean;
  /** Plans online time applies to; null = every hotspot plan. */
  online_time_plan_ids?: number[] | null;
}

export interface UpdatePortalSettingsResponse {
  message: string;
  updated_fields: string[];
  settings: PortalSettings;
}

/** The part of the portal one router can override: its look. Everything else
 * (ads, support contacts, language, package order) is shared by all routers. */
export const ROUTER_THEME_FIELDS = [
  'color_theme',
  'header_style',
  'show_welcome_banner',
  'welcome_title',
  'welcome_subtitle',
  'company_logo_url',
  'header_bg_image_url',
  'footer_text',
] as const;

export type RouterThemeField = (typeof ROUTER_THEME_FIELDS)[number];

/** PUT /api/portal/router-themes/{id}. A field sent as null goes back to the
 * account default for that router. */
export type UpdateRouterThemeRequest = Partial<Pick<UpdatePortalSettingsRequest, RouterThemeField>>;

export interface RouterThemeSummary {
  router_id: number;
  router_name: string;
  identity: string | null;
  has_override: boolean;
  overridden_fields: RouterThemeField[];
  updated_at: string | null;
}

export interface RouterThemesListResponse {
  theme_fields: RouterThemeField[];
  routers: RouterThemeSummary[];
}

export interface RouterThemeResponse {
  router_id: number;
  router_name: string;
  has_override: boolean;
  overridden_fields: RouterThemeField[];
  theme_fields: RouterThemeField[];
  /** What this router's portal shows: account settings with its own theme on top. */
  settings: PortalSettings;
  account_settings: PortalSettings;
  message?: string;
  updated_fields?: string[];
}

// ─── Lead Pipeline / CRM ─────────────────────────────────────────────

export type LeadStage =
  | 'new_lead'
  | 'contacted'
  | 'talking'
  | 'installation_help'
  | 'signed_up'
  | 'paying'
  | 'churned'
  | 'lost';

export type LeadActivityType =
  | 'note'
  | 'call'
  | 'dm'
  | 'email'
  | 'meeting'
  | 'stage_change'
  | 'followup_completed'
  | 'other';

export interface LeadSource {
  id: number;
  name: string;
  description: string | null;
  is_active: boolean;
  created_at: string;
}

export interface Lead {
  id: number;
  name: string;
  phone: string | null;
  email: string | null;
  social_platform: string | null;
  social_handle: string | null;
  source: string | null;
  source_id: number | null;
  source_detail: string | null;
  stage: LeadStage;
  stage_changed_at: string;
  next_followup_at: string | null;
  notes: string | null;
  converted_user_id: number | null;
  lost_reason: string | null;
  created_at: string;
  updated_at: string;
}

export interface LeadActivity {
  id: number;
  lead_id?: number;
  activity_type: LeadActivityType;
  description: string | null;
  old_stage: LeadStage | null;
  new_stage: LeadStage | null;
  created_at: string;
}

export interface LeadFollowUp {
  id: number;
  lead_id?: number;
  title: string;
  due_at: string;
  is_completed: boolean;
  completed_at: string | null;
  created_at: string;
}

export interface LeadDetail extends Lead {
  activities: LeadActivity[];
  follow_ups: LeadFollowUp[];
}

export interface UpcomingFollowUp {
  id: number;
  title: string;
  due_at: string;
  is_overdue: boolean;
  lead_id: number;
  lead_name: string;
  lead_stage: LeadStage;
  created_at: string;
}

export interface LeadsListResponse {
  total: number;
  page: number;
  per_page: number;
  leads: Lead[];
}

export interface ActivitiesResponse {
  activities: LeadActivity[];
}

export interface FollowUpsResponse {
  followups: UpcomingFollowUp[];
  total: number;
}

export interface LeadPipelineSummary {
  stages: Record<LeadStage, number>;
  total: number;
}

export interface LeadSourceStats {
  total: number;
  converted: number;
  conversion_rate: number;
}

export interface LeadFunnelStep {
  stage: string;
  reached: number;
  percent_of_total: number;
  dropped_off: number;
  drop_off_percent: number;
}

export interface LeadHealthAdvice {
  priority: 'high' | 'medium' | 'low';
  category: string;
  title: string;
  detail: string;
}

export interface StaleLeadPreview {
  id: number;
  name: string;
  stage: LeadStage;
  days_since_update: number;
  phone: string | null;
}

export interface LeadPipelineStats {
  total_leads: number;
  active_pipeline: number;
  conversion_rate: number;
  loss_rate: number;
  by_stage: Record<LeadStage, number>;
  by_source: Record<string, LeadSourceStats>;
  funnel: LeadFunnelStep[];
  avg_days_in_stage: Record<string, number>;
  health: {
    stale_leads: number;
    no_followup_scheduled: number;
    overdue_followups: number;
    stale_lead_previews: StaleLeadPreview[];
  };
  advice: LeadHealthAdvice[];
}

export interface CreateLeadRequest {
  name: string;
  phone?: string | null;
  email?: string | null;
  social_platform?: string | null;
  social_handle?: string | null;
  source_id?: number | null;
  source_detail?: string | null;
  stage?: LeadStage;
  notes?: string | null;
  next_followup_at?: string | null;
}

export interface UpdateLeadRequest {
  name?: string;
  phone?: string | null;
  email?: string | null;
  social_platform?: string | null;
  social_handle?: string | null;
  source_id?: number | null;
  source_detail?: string | null;
  notes?: string | null;
  next_followup_at?: string | null;
}

export interface ChangeStageRequest {
  stage: LeadStage;
  note?: string;
  lost_reason?: string | null;
}

export interface CreateSourceRequest {
  name: string;
  description?: string;
}

export interface UpdateSourceRequest {
  name?: string;
  description?: string;
  is_active?: boolean;
}

export interface CreateActivityRequest {
  activity_type: 'note' | 'call' | 'dm' | 'email' | 'meeting' | 'other';
  description?: string;
}

export interface CreateFollowUpRequest {
  title: string;
  due_at: string;
}

export interface ConvertLeadRequest {
  email: string;
  organization_name: string;
  password: string;
  business_name?: string;
  support_phone?: string;
}

export interface ConvertLeadResponse {
  detail: string;
  lead_id: number;
  new_user_id: number;
  new_user_email: string;
  new_stage: LeadStage;
}

export interface LeadBackfillRequest {
  since?: string | null;
  dry_run?: boolean;
}

export interface LeadBackfillItem {
  user_id: number;
  email: string | null;
  name: string;
  stage: LeadStage;
  reason: string;
  signup_date: string | null;
  lead_id: number | null;
}

export interface LeadBackfillResponse {
  since: string | null;
  dry_run: boolean;
  admin_owner_id: number | null;
  admin_owner_email: string | null;
  source_id: number | null;
  source_name: string | null;
  candidates: number;
  leads_created: number;
  stage_counts: Partial<Record<LeadStage, number>>;
  items: LeadBackfillItem[];
  message: string;
}

// ─── C2B Paybill Types ─────────────────────────────────────────────

export type UnmatchedReason = 'unknown_account' | 'amount_too_low' | 'wrong_reseller' | 'invalid_luhn';

export interface UnmatchedTransaction {
  id: number;
  trans_id: string;
  bill_ref_number: string;
  trans_amount: number;
  msisdn: string;
  business_shortcode: string;
  received_at: string;
}

export interface UnmatchedPayment {
  id: number;
  reason: UnmatchedReason;
  resolved_at: string | null;
  resolved_by_user_id: number | null;
  resolution_customer_id: number | null;
  notes: string | null;
  assigned_reseller_id: number;
  transaction: UnmatchedTransaction;
}

export interface AttributePaymentRequest {
  customer_id: number;
  notes?: string;
}

export interface AttributePaymentResponse {
  ok: boolean;
  customer_id: number;
  new_wallet_credit_kes: number;
  c2b_transaction_id: number;
}

export interface CreditUnmatchedToResellerRequest {
  reseller_id: number;
  reason: string;
}

export interface CreditUnmatchedToResellerResponse {
  ok: boolean;
  unmatched_id: number;
  c2b_transaction_id: number;
  receipt: string;
  reseller_id: number;
  payment_id: number;
  amount: number;
  payout_fee_if_paid_alone: number;
  net_if_paid_alone: number;
  unpaid_balance: number;
}

export interface C2BRegisterRequest {
  confirmation_url: string;
  validation_url: string;
  response_type: string;
}

export interface C2BRegisterResponse {
  ResponseCode: string;
  ResponseDescription: string;
}

// ── Messaging / SMS Types ──────────────────────────────────────────────────

export interface SmsBundle {
  credits: number;
  label: string;
}

/** Which gateway a reseller's messages leave on, and so whether portal
 *  credits are charged for them at all. */
export interface SmsGatewaySummary {
  source: 'platform' | 'reseller';
  provider: string | null;
  provider_label: string | null;
  sender_id: string | null;
  account_id: number | null;
  bills_platform_credits: boolean;
}

export interface SmsCreditInfo {
  balance: number;
  total_purchased: number;
  total_spent: number;
  price_per_sms_kes: number;
  min_purchase_credits: number;
  bundles: SmsBundle[];
  enabled: boolean;
  // Absent on older backends; treat undefined as "credits apply".
  gateway?: SmsGatewaySummary;
  bills_platform_credits?: boolean;
}

export interface ExpirySmsSettings {
  enabled: boolean;
  reminder_offsets_minutes: number[];
  send_at_expiry: boolean;
  /** Send expiry messages to hotspot customers too (PPPoE always get them). */
  expiry_include_hotspot: boolean;
}

/** Who gets router status SMS alerts (GET/PUT /api/messaging/alert-contacts). */
export interface AlertContacts {
  /** Saved alert numbers, in send order. Empty = alerts go to the support phone. */
  phones: string[];
  support_phone: string | null;
  /** Where the next alert SMS goes (the support phone when `phones` is empty). */
  recipients: string[];
  using_support_phone: boolean;
  max_phones: number;
}

export type CustomerSmsEvent = 'payment_receipt' | 'welcome' | 'reminder' | 'expiry';

export interface CustomerEventSmsSettingsInput {
  payment_receipt_enabled: boolean;
  receipt_include_hotspot: boolean;
  welcome_enabled: boolean;
  /** Reseller wording per event; null means the built-in default. */
  templates: Record<CustomerSmsEvent, string | null>;
}

export interface CustomerEventSmsSettings extends CustomerEventSmsSettingsInput {
  defaults: Record<CustomerSmsEvent, string>;
  placeholders: Record<CustomerSmsEvent, string[]>;
  max_length: number;
}

export interface CustomerSmsPreview {
  text: string;
  characters: number;
  segments: number;
}

export interface SmsPurchaseResponse {
  message: string;
  order_id: number;
  quantity: number;
  amount: number;
  checkout_request_id: string | null;
}

export interface SmsRecipient {
  customer_id: number;
  name: string | null;
  phone: string;
}

export interface SmsRecipientsResponse {
  count: number;
  recipients: SmsRecipient[];
  has_more: boolean;
}

export interface SmsSendRequest {
  body: string;
  filter?: string;            // "all" | "by_plan" | "active" | "expiring"
  plan_id?: number;
  customer_ids?: number[];
  exclude_customer_ids?: number[];
  template_id?: number;
}

export type SmsTxnKind = 'purchase' | 'send_debit' | 'refund' | 'admin_adjustment';

export interface SmsCreditTransaction {
  id: number;
  kind: SmsTxnKind;
  change: number;
  balance_after: number;
  reference: string | null;
  note: string | null;
  created_at: string | null;
}

export interface SmsSendResponse {
  message: string;
  campaign_id: number;
  recipient_count: number;
  segments: number;
  credits_reserved: number;
}

export interface SmsTemplate {
  id: number;
  name: string;
  body: string;
}

export interface SmsCampaign {
  id: number;
  body: string;
  recipient_count: number;
  segments_per_message: number;
  total_credits: number;
  sent_count: number;
  failed_count: number;
  refunded_credits: number;
  status: string;             // queued|sending|completed|partial|failed|canceled
  created_at: string | null;
}

export interface SmsCampaignCounts {
  total: number;
  sent: number;
  failed: number;
  queued: number;
  delivered: number;
}

/** Why an SMS failed, in words a reseller can act on (backend failure_reasons.py). */
export interface SmsFailureReason {
  code: string;               // invalid_credentials|low_balance|sender_id|invalid_recipient|...
  title: string;
  explanation: string;
  action: string;
  /** blocking: every message fails until fixed · per_message: this recipient only · temporary: may clear */
  severity: 'blocking' | 'per_message' | 'temporary';
  raw_error?: string | null;
}

export interface SmsFailureReasonSummary extends SmsFailureReason {
  count: number;
  last_seen?: string | null;
}

export interface SmsCampaignMessage {
  phone: string;
  name: string | null;
  status: string;             // queued|sent|delivered|failed
  error: string | null;
  /** Present on failed messages from backends that classify failures. */
  reason?: SmsFailureReason | null;
}

export interface SmsCampaignDetail {
  id: number;
  status: string;
  counts: SmsCampaignCounts;
  messages: SmsCampaignMessage[];
  failure_reasons?: SmsFailureReasonSummary[];
}

export type SmsGatewayHealthState = 'ok' | 'degraded' | 'failing' | 'unverified' | 'idle';

export interface SmsGatewayWindowStats {
  sent: number;
  failed: number;
  total: number;
  success_rate: number | null;
}

/** GET /messaging/gateway/status: is SMS going out, and if not, why. */
export interface SmsGatewayStatus {
  gateway: SmsGatewaySummary & {
    label: string | null;
    settings_changed_at: string | null;
    last_test_at: string | null;
    last_test_ok: boolean | null;
    last_test_error: string | null;
  };
  health: {
    state: SmsGatewayHealthState;
    reason: SmsFailureReason | null;
    consecutive_failures: number;
    failing_since: string | null;
    message: string;
  };
  metrics: {
    windows: { '24h': SmsGatewayWindowStats; '7d': SmsGatewayWindowStats; '30d': SmsGatewayWindowStats };
    last_sent_at: string | null;
    last_failed_at: string | null;
  };
  failure_reasons: SmsFailureReasonSummary[];
  /** Live balance of the reseller's own gateway. available=false on the platform gateway. */
  balance: {
    available: boolean;
    unavailable_reason?: 'platform_gateway' | 'not_supported' | 'config_error' | null;
    ok?: boolean;
    balance?: number | null;
    unit?: string | null;
    error?: string | null;
    failure?: SmsFailureReason;
    checked_at?: string | null;
  };
  generated_at: string;
}

export interface InboxMessage {
  id: number;
  subject: string | null;
  body: string;
  is_read: boolean;
  created_at: string | null;
}

export interface InboxResponse {
  unread: number;
  messages: InboxMessage[];
}

// Admin messaging
export interface MessagingSettings {
  price_per_sms_kes: number;
  min_purchase_credits: number;
  sender_id: string | null;
  enabled: boolean;
  allow_reseller_gateways: boolean;
  message_retention_days: number;
  bundles: SmsBundle[];
  welcome_enabled: boolean;
  welcome_subject: string;
  welcome_message_body: string;
  welcome_support_phone: string | null;
  /** Absent on older backends. */
  subscription_reminders_enabled?: boolean;
}

export interface MessagingSettingsUpdate {
  price_per_sms_kes?: number;
  min_purchase_credits?: number;
  sender_id?: string | null;
  enabled?: boolean;
  allow_reseller_gateways?: boolean;
  message_retention_days?: number;
  bundles?: SmsBundle[];
  welcome_enabled?: boolean;
  welcome_subject?: string;
  welcome_message_body?: string;
  welcome_support_phone?: string | null;
  subscription_reminders_enabled?: boolean;
}

// SMS gateway providers.
// The field list for a provider is NOT hardcoded here. It comes from
// GET /messaging/providers so adding a gateway on the backend needs no
// frontend change.

export interface SmsProviderField {
  key: string;
  label: string;
  secret: boolean;
  required: boolean;
  default: string;
  help: string;
}

export interface SmsProviderSpec {
  name: string;
  label: string;
  sender_id_hint: string;
  docs_url: string;
  countries: string[];
  fields: SmsProviderField[];
}

export interface SmsProviderAccount {
  id: number;
  user_id: number | null;
  scope: 'platform' | 'reseller';
  provider: string;
  provider_label: string;
  label: string;
  sender_id: string | null;
  // Secret values come back masked (last 4) or null; never in plaintext.
  credentials: Record<string, string | null>;
  is_default: boolean;
  is_active: boolean;
  config_problems: string[];
  last_test_at: string | null;
  last_test_ok: boolean | null;
  last_test_error: string | null;
  created_at: string | null;
  updated_at: string | null;
}

/** Which gateway this reseller's messages actually go out on right now. */
export interface SmsEffectiveGateway {
  source: 'reseller' | 'platform' | 'env';
  provider: string;
  sender_id: string;
  account_id: number | null;
}

export interface SmsProviderAccountsResponse {
  self_service_enabled: boolean;
  accounts: SmsProviderAccount[];
  effective: SmsEffectiveGateway;
}

export interface CreateSmsProviderAccountRequest {
  provider: string;
  label: string;
  /** Admin only. Omit for the platform account. */
  user_id?: number | null;
  sender_id?: string | null;
  credentials: Record<string, string>;
  is_default?: boolean;
  is_active?: boolean;
}

export interface UpdateSmsProviderAccountRequest {
  label?: string;
  sender_id?: string | null;
  credentials?: Record<string, string>;
  is_default?: boolean;
  is_active?: boolean;
}

export interface SmsProviderTestResult {
  ok: boolean;
  provider: string;
  sender_id: string;
  recipient: string;
  provider_message_id: string | null;
  status: string | null;
  error: string | null;
}

export interface SmsCreditOrder {
  id: number;
  user_id: number;
  quantity: number;
  amount: number;
  status: string;
  payment_reference: string | null;
  created_at: string | null;
}

export interface AdminInboxSendRequest {
  reseller_ids: number[] | null;
  all_resellers: boolean;
  subject?: string;
  body: string;
  also_sms: boolean;
}

export interface AdminInboxSendResponse {
  message: string;
  recipients: number;
  sms_queued: number;
  sms_skipped_no_phone: number;
}

export interface AdminSmsMessage {
  id: number;
  reseller_id: number;
  reseller_name: string;
  phone: string;
  body: string;
  segments: number;
  credits_charged: number;
  provider: string | null;
  provider_message_id: string | null;
  status: string;
  error: string | null;
  created_at: string | null;
  updated_at: string | null;
  category: string | null;
}

export interface AdminSmsHistoryResponse {
  summary: Record<string, number>;
  messages: AdminSmsMessage[];
}

export interface CompensationLimitSetting {
  daily_limit: number;
  default: number;
  is_overridden: boolean;
}

// Outage compensation (bulk expiry extension for power-cut windows)

export interface OutageRouterRef {
  id: number;
  name: string;
}

export interface OutageCompensationCustomer {
  customer_id: number;
  name: string | null;
  phone: string | null;
  router_id: number | null;
  plan_name: string | null;
  connection_type: string | null;
  expiry: string | null;
  credited_seconds: number;
  new_expiry: string | null;
}

export interface OutageSkippedCustomer {
  customer_id: number;
  name: string | null;
  phone: string | null;
  router_id: number | null;
  expiry: string | null;
}

export interface OutagePreviousRun {
  id: number;
  outage_start: string;
  outage_end: string;
  customers_credited: number;
  created_at: string | null;
}

export interface OutagePreviewResponse {
  outage_start: string;
  outage_end: string;
  outage_seconds: number;
  routers: OutageRouterRef[];
  customers: OutageCompensationCustomer[];
  total_customers: number;
  total_seconds_credited: number;
  skipped_expired: OutageSkippedCustomer[];
  already_compensated: OutagePreviousRun[];
}

export interface OutageApplyResponse {
  compensation_id: number;
  outage_start: string;
  outage_end: string;
  routers: OutageRouterRef[];
  customers_credited: number;
  total_seconds_credited: number;
  companion_devices_updated: number;
  customers: OutageCompensationCustomer[];
  skipped_expired: OutageSkippedCustomer[];
}

export interface OutageHistoryEntry {
  id: number;
  outage_start: string;
  outage_end: string;
  router_ids: number[] | null;
  customers_credited: number;
  total_seconds_credited: number;
  note: string | null;
  created_at: string | null;
}

export interface OutageHistoryResponse {
  compensations: OutageHistoryEntry[];
}

export interface OutageWindowRequest {
  outage_start: string;
  outage_end: string;
  router_ids?: number[];
  exclude_customer_ids?: number[];
}

export interface OutageApplyRequest extends OutageWindowRequest {
  note?: string;
  allow_duplicate?: boolean;
}

// ─── Customer audit log ─────────────────────────────────────────────

export type CustomerAuditCategory = 'session' | 'router_log' | 'router' | 'change' | 'billing' | 'provisioning' | 'messages';

export interface CustomerAuditItem {
  id: string | null;
  occurred_at: string | null;
  category: CustomerAuditCategory;
  event_type: string;
  severity: 'info' | 'warning' | 'error';
  source: string;
  actor: string | null;
  router_id: number | null;
  message: string;
  details: Record<string, unknown>;
}

export interface CustomerAuditLogResponse {
  customer: {
    id: number;
    name: string | null;
    phone: string | null;
    status: string | null;
    expiry: string | null;
    connection_type: 'pppoe' | 'hotspot' | string | null;
    plan: string | null;
    pppoe_username: string | null;
    mac_address: string | null;
    router_id: number | null;
    router_name: string | null;
  };
  live: { online: boolean; ip: string | null; uptime: string | null; seen_at: string | null } | null;
  /** When the router last pushed a report; session entries are only this fresh. */
  router_reported_at?: string | null;
  summary?: {
    last_drop: { at: string; message: string } | null;
    last_problem: { at: string; message: string } | null;
    drops_24h: number;
    last_payment: { at: string | null; amount: number } | null;
  };
  items: CustomerAuditItem[];
  count: number;
  has_more: boolean;
  next_before: string | null;
  generated_at: string;
}

export interface CustomerRouterLogPullResponse {
  customer_id: number;
  router_id: number;
  lines_read: number;
  matched: number;
  stored: number;
  router_log_starts_at: string | null;
  router_clock_trusted: boolean;
  router_gmt_offset_minutes: number;
}

// ---------------------------------------------------------------------------
// OVES platform health - GET /api/admin/oves-health (+ /history)
// Backend: isp-billing app/services/oves_health/service.py
// ---------------------------------------------------------------------------

export type OvesSeverity = 'ok' | 'info' | 'warning' | 'critical' | 'unknown';
export type OvesProbeStatus = 'up' | 'slow' | 'down' | 'unknown';

export interface OvesAlert {
  key: string;
  severity: OvesSeverity;
  title: string;
  message: string;
  section: string;
  notified_at?: string | null;
}

export interface OvesProbe {
  id: string;
  name: string;
  group: string;
  kind: string;
  target: string;
  depends: string;
  critical: boolean;
  status: OvesProbeStatus;
  latency_ms: number | null;
  http_status: number | null;
  detail: string;
  streak?: number;
  members?: { host: string; writable?: boolean; error?: string; last_write?: string | null; latency_ms?: number }[];
}

export interface OvesCodeWindow {
  ok: number;
  failed: number;
  failed_system: number;
  attempts: number;
  success_rate: number | null;
  system_success_rate: number | null;
  by_type: Record<string, number>;
  by_reason: Record<string, number>;
  p50_ms: number | null;
  p95_ms: number | null;
  max_ms: number | null;
  index_failures: number;
  opentoken_retries: number;
  integrity_warnings: number;
  db_errors: number;
}

export interface OvesCodeFailure {
  at: string;
  service: string;
  reason: string;
  kind: 'user' | 'system';
  message: string;
}

export interface OvesNode {
  name: string;
  ready: boolean;
  pressure: string[];
  instance_type?: string | null;
  ip?: string | null;
  cpu_pct?: number;
  mem_pct?: number;
  disk_pct?: number;
}

export interface OvesWorkload {
  namespace: string;
  name: string;
  kind: string;
  desired: number;
  ready: number;
  state: 'ok' | 'degraded' | 'down';
}

export interface OvesPod {
  name: string;
  state: string;              // Ready | CrashLoopBackOff | Pending | ...
  ok: boolean;
  restarts: number;
  last_restart_reason: string | null;
  last_restart_ago_s: number | null;
  age_s: number | null;
  node?: string | null;
}

export interface OvesService {
  label: string;
  role: string;
  namespace: string;
  name: string;
  desired: number;
  ready: number;
  state: 'ok' | 'restarting' | 'degraded' | 'down';
  restarts: number;
  dead_pods: number;
  pods: OvesPod[];
}

export interface OvesCluster {
  status: OvesSeverity;
  error?: string;
  not_configured?: boolean;
  services?: OvesService[];
  node_summary?: { total: number; ready: number; cpu_max: number | null; mem_max: number | null; disk_max: number | null; pressure: string[] };
  workloads?: { total: number; ok: number; degraded: number; down: number; problems: OvesWorkload[] };
  pods?: {
    total: number; running: number; restarted_1h: number; oom_1h: number;
    recent_restarts: { namespace: string; pod: string; reason: string; exit_code?: number; at: string; restarts: number }[];
    crashloop: { namespace: string; pod: string; reason: string; restarts: number }[];
    pending: { namespace: string; pod: string }[];
  };
  nodes?: OvesNode[];
}

export interface OvesDbHost {
  name: string;
  instance_id: string;
  state: string | null;
  system_status: string | null;
  instance_status: string | null;
  events: string[];
  cpu_pct: number | null;
  cpu_credits: number | null;
  credit_mode?: 'standard' | 'unlimited' | null;
  status_check_failed: number | null;
}

export interface OvesHttpFailure {
  method: string;
  route: string;
  status: number;
  count: number;
  bots: boolean;
}

export interface OvesTraffic {
  requests: number;
  status_5xx: number;
  p95_ms: number | null;
  error_rate?: number | null;
  real_requests?: number;
  real_5xx?: number;
  bot_5xx?: number;
  real_error_rate?: number | null;
  top_failures?: OvesHttpFailure[];
  log_errors?: { message: string; count: number }[];
}

export interface OvesHealthResponse {
  enabled: boolean;
  generated_at: string | null;
  snapshot_age_seconds: number | null;
  overall_status: OvesSeverity;
  alerts: OvesAlert[];
  sources: Record<string, { state: 'ok' | 'error' | 'partial' | 'not_configured'; error?: string }>;
  sections: {
    codes?: {
      status: OvesSeverity;
      available: boolean;
      last_5m: OvesCodeWindow;
      last_15m: OvesCodeWindow;
      last_60m: OvesCodeWindow;
      baseline_per_hour: number | null;
      by_service: Record<string, OvesCodeWindow>;
      recent_failures: OvesCodeFailure[];
      opentoken_probe?: OvesProbe;
      pods_watched: number;
      note: string;
      apollo_15m?: OvesGqlCodes | null;
      apollo_operations?: OvesGqlOperation[];
      apollo_errors?: OvesGqlErrorGroup[];
      apollo_window?: { from: string | null; to: string | null } | null;
      path?: OvesCodePathItem[];
    };
    database?: {
      status: OvesSeverity;
      login?: OvesProbe;
      service_checks: OvesProbe[];
      log_errors_5m: number;
      log_errors_60m: number;
      log_errors_by_service: Record<string, number>;
      hosts: OvesDbHost[];
      hosts_available: boolean;
      replica_set: { available: boolean; note: string };
      tencent_rs?: OvesProbe;
    };
    clusters?: Record<string, OvesCluster>;
    traffic?: { last_5m: Record<string, OvesTraffic> };
    dependencies?: { status: OvesSeverity; groups: { id: string; label: string; probes: OvesProbe[] }[] };
    graphql?: {
      available: boolean;
      status: OvesSeverity;
      from?: string;
      to?: string;
      graphs?: OvesGqlGraphSummary[];
      failures?: Record<string, string>;
      codes_15m?: OvesGqlCodes;
    };
  };
}

export interface OvesHistoryPoint {
  t: string;
  samples: number;
  codes_ok?: number;
  codes_failed?: number;
  codes_failed_system?: number;
  success_rate?: number | null;
  code_p50_ms?: number | null;
  code_p95_ms?: number | null;
  index_failures?: number;
  db_errors?: number;
  probes_down?: number;
  probe_uptime?: number | null;
  probe_p95_ms?: number | null;
  prod_cpu_max?: number;
  prod_disk_max?: number;
  dev_cpu_max?: number;
  dev_disk_max?: number;
  tencent_cpu_max?: number;
  tencent_disk_max?: number;
  [key: string]: number | string | null | undefined;
}

export interface OvesHistoryResponse {
  hours: number;
  bucket_minutes: number;
  points: OvesHistoryPoint[];
  probe_uptime: Record<string, number>;
  probe_p95_ms: Record<string, number | null>;
  totals: { codes_ok: number; codes_failed: number; success_rate: number | null };
}

// --- OVES health: Apollo GraphOS insights (backend app/services/oves_health/apollo.py) ---

export interface OvesGqlOperation {
  name: string;
  label: string;
  type: string;
  requests: number;
  requests_per_min: number;
  errors: number;
  error_rate: number | null;
  p50_ms: number | null;
  p95_ms: number | null;
  is_code: boolean;
  graph?: string;
  graph_label?: string;
}

export interface OvesGqlErrorGroup {
  operation: string;
  operation_label: string;
  path: string | null;
  code: string | null;
  service: string | null;
  count: number;
  message: string;
  reason: string;
  kind: 'user' | 'system';
  last_seen: string | null;
  is_code: boolean;
  graph?: string;
  graph_label?: string;
}

export interface OvesGqlGraphSummary {
  graph: string;
  label: string;
  role: string;
  requests: number;
  errors: number;
  error_rate: number | null;
  system_errors: number;
  system_error_rate: number | null;
  top_errors: OvesGqlErrorGroup[];
}

export interface OvesGqlCodes {
  requests: number;
  errors: number;
  system_errors: number;
  success_rate: number | null;
  system_success_rate: number | null;
  error_rate: number | null;
  system_error_rate: number | null;
}

export interface OvesCodePathItem {
  id: string;
  label: string;
  role: string;
  status: OvesSeverity;
  pods: string | null;
  restarts: number | null;
  latency_ms: number | null;
  requests_15m: number | null;
  errors_15m: number | null;
  error_rate: number | null;
  platform_error_rate: number | null;
  note: string | null;
}

export interface OvesGqlInsights {
  graph: string;
  label: string;
  role: string;
  operation: string | null;
  from: string;
  to: string;
  bucket_minutes: number;
  requests: number;
  errors: number;
  error_rate: number | null;
  system_errors: number;
  operations: OvesGqlOperation[];
  error_groups: OvesGqlErrorGroup[];
  series: { t: string; requests: number; errors: number; error_rate: number | null }[];
  studio_url: string;
}

/** PPPoE device lock: the login only works from the customer's own router. */
export interface PppoeDeviceLockState {
  customer_id: number;
  pppoe_device_lock: boolean;
  /** The router (CPE) MAC the login is locked to; null while learning or off. */
  pppoe_bound_mac: string | null;
  pppoe_bound_at: string | null;
  pppoe_lock_learn_after: string | null;
  pppoe_lock_applied_mac: string | null;
  /** The router does not carry the change yet (was unreachable); retried automatically. */
  pppoe_lock_router_pending: boolean;
  pppoe_lock_state: 'off' | 'learning' | 'locked';
  /** Router log lines about this login being refused (only when logs were collected). */
  recent_rejections: { occurred_at: string | null; message: string }[];
}

export interface PppoeDeviceLockResponse extends PppoeDeviceLockState {
  router_updated: boolean;
  router_note: string | null;
}

export interface PppoeLockDefaultResponse {
  router_id: number;
  pppoe_lock_new_customers: boolean;
  message: string;
}

export interface PppoeExpiredRedirectResponse {
  router_id: number;
  pppoe_expired_redirect: boolean;
  message: string;
  result?: { secrets_removed?: string[]; config?: Record<string, unknown> };
}

// ─── Selling ads through Bitwave (isp-billing ADS_API.md, "Selling ads") ───

export type AdSaleState =
  | 'awaiting_payment' | 'payment_failed' | 'in_review' | 'live' | 'paused'
  | 'ended' | 'rejected' | 'taken_down' | 'deleted';

export type AdPromptStatus = 'sending' | 'waiting_for_pin' | 'paid' | 'cancelled' | 'failed' | 'timed_out';

export type AdPayoutStatus = 'none' | 'waiting_to_run' | 'credited' | 'refund_due' | 'refunded';

export interface AdSalePrompt {
  payment_id: number;
  status: AdPromptStatus;
  amount: number;
  phone: string;
  kind: 'initial' | 'renewal';
  /** M-Pesa's reason when the prompt was not paid. */
  reason: string | null;
  sent_at: string | null;
  retry_after: string | null;
}

export interface AdSalePayment {
  id: number;
  kind: 'initial' | 'renewal';
  weeks: number;
  price_per_week: number;
  amount: number;
  bitwave_fee: number;
  reseller_share: number;
  phone: string;
  status: 'awaiting_payment' | 'paid' | 'failed' | 'cancelled' | 'timed_out';
  mpesa_receipt: string | null;
  result_desc: string | null;
  is_duplicate: boolean;
  paid_at: string | null;
  credited_at: string | null;
  refund_status: 'due' | 'refunded' | null;
  refund_reason: string | null;
  /** What the shop gets back. Less than amount when only unused days are refunded. */
  refund_amount: number | null;
  refund_unused_days: number | null;
  reseller_recovery: number | null;
  bitwave_refund_part: number | null;
  refunded_at: string | null;
  created_at: string | null;
}

export interface AdSaleSummary {
  sale_id: number;
  ad_id?: number;
  business_name: string;
  business_phone: string;
  price_per_week: number;
  weeks: number;
  fee_percent: number;
  state: AdSaleState;
  amount_due: number | null;
  due_kind: 'initial' | 'renewal' | null;
  due_weeks: number | null;
  due_price_per_week: number | null;
  /** The price in force, when the renewal that is due changes it. */
  price_changed_from: number | null;
  payment_status: string | null;
  last_payment_error: string | null;
  can_resend: boolean;
  prompt: AdSalePrompt | null;
  paid_total: number;
  bitwave_fee_total: number;
  reseller_share_total: number;
  credited_total: number;
  refund_due_total: number;
  refunded_total: number;
  reseller_recovered_total: number;
  bitwave_refund_part_total: number;
  /** What each side keeps once refunds are taken off. */
  shop_net_total: number;
  bitwave_fee_net_total: number;
  reseller_share_net_total: number;
  /** The paid days aren't counting. live_until keeps moving out while this is true. */
  clock_stopped: boolean;
  off_reason: 'paused' | 'not_approved' | 'show_ads_off' | null;
  off_seconds_total: number;
  payout_status: AdPayoutStatus;
  weeks_banked: number;
  live_from: string | null;
  live_until: string | null;
  renewal_due: boolean;
  can_renew: boolean;
  share_url: string;
  payments?: AdSalePayment[];
  prompt_result?: { sent: boolean; message: string };
  // GET /api/ad-sales rows
  title?: string | null;
  owner_user_id?: number;
  owner_name?: string | null;
  created_at?: string | null;
}

export interface AdSaleTerms {
  business_name: string;
  business_phone: string;
  weeks: number;
  price_per_week: number;
}

export interface AdPromptInput {
  phone?: string;
  weeks?: number;
  price_per_week?: number;
  /** The reseller told the shop a renewal's new price. */
  confirm_new_price?: boolean;
}

export interface AdSalesListResponse {
  sales: AdSaleSummary[];
  totals: {
    paid_total: number;
    bitwave_fee_total: number;
    reseller_share_total: number;
    credited_total: number;
    refund_due_total: number;
    refunded_total: number;
    reseller_recovered_total: number;
    bitwave_refund_part_total: number;
    shop_net_total: number;
    bitwave_fee_net_total: number;
    reseller_share_net_total: number;
  };
  pagination: { page: number; per_page: number; total: number; total_pages: number };
  fee_percent: number;
  min_price_per_week: number;
  max_weeks: number;
}

export type AdSellingMode = 'off' | 'allowlist' | 'everyone';

export interface AdReviewRules {
  blocked_words: string[];
  default_blocked_words: string[];
  fee_percent: number;
  min_price_per_week: number;
  max_weeks: number;
  /** Who may sell ads: nobody, the pilot list, or every Kenyan reseller. */
  selling_mode: AdSellingMode;
  selling_modes: AdSellingMode[];
  selling_allowlist: { id: number; name: string | null }[];
}

export interface PublicAdReport {
  title: string | null;
  business_name: string;
  network_name: string | null;
  image_url: string | null;
  state: AdSaleState;
  live_from: string | null;
  live_until: string | null;
  views: number;
  taps: number;
  daily: { day: string; views: number; taps: number }[];
  payment_due: { amount: number; weeks: number; price_per_week: number; kind: 'initial' | 'renewal'; status: string; previous_price_per_week?: number | null } | null;
}

// Router Wi-Fi name (GET /api/routers/{id}/wifi, PUT /api/routers/{id}/wifi/ssid)
export type RouterWifiReason = 'disabled' | 'client_mode' | 'not_hotspot' | 'virtual';

export interface RouterWifiInterface {
  name: string;
  menu: 'wireless' | 'wifi' | 'wifiwave2';
  ssid: string | null;
  mode: string;
  disabled: boolean;
  running: boolean;
  virtual: boolean;
  bridge: string | null;
  renameable: boolean;
  reason: RouterWifiReason | null;
}

export interface RouterWifiResponse {
  router_id: number;
  router_name: string;
  has_wireless: boolean;
  ssids: string[];
  can_rename: boolean;
  rename_in_progress: boolean;
  interfaces: RouterWifiInterface[];
  message: string | null;
}

export interface RenameRouterWifiResponse {
  success: boolean;
  router_id: number;
  router_name: string;
  ssid: string;
  previous_ssids: string[];
  verified: boolean;
  interfaces: { name: string; menu: string; ssid_before: string | null; ssid_after: string | null; verified: boolean }[];
  skipped: RouterWifiInterface[];
  message: string;
}
