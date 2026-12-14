import type {
  DashboardAnalytics,
  DashboardOverview,
  MikroTikMetrics,
  RouterHealthHistory,
  RouterHealthRank,
  RouterHealthRanking,
  HealthHistoryRange,
  BandwidthHistory,
  TopUsersResponse,
  Customer,
  PayByMpesa,
  Plan,
  MpesaTransaction,
  TransactionSummary,
  Router,
  RouterUptimeResponse,
  RouterUsersResponse,
  Advertiser,
  Ad,
  AdsManageResponse,
  AdsManageParams,
  AdStats,
  AdAnalytics,
  Rating,
  RatingSummary,
  CustomerMapData,
  Voucher,
  VoucherStats,
  VouchersListResponse,
  PlanPerformanceResponse,
  PPPoEOverviewResponse,
  PPPoELogsResponse,
  PPPoESecretsResponse,
  PPPoEActiveResponse,
  HotspotOverviewResponse,
  HotspotLogsResponse,
  PortStatusResponse,
  PortRestartOptionsResponse,
  AccessPointsResponse,
  PortAnalyticsResponse,
  PortAnalyticsPort,
  InfrastructureDevice,
  DownstreamDeviceSample,
  WalledGardenResponse,
  RouterInterfacesResponse,
  LoadBalancingStatus,
  PPPoECredentials,
  ProvisionToken,
  AdminDashboard,
  AdminResellersParams,
  AdminResellersResponse,
  AdminResellerDetail,
  AdminPaymentsResponse,
  AdminRoutersResponse,
  AdminPayoutsResponse,
  AdminResellerStats,
  AdminResellerStatsPeriod,
  ResellerRevenueDataPoint,
  ResellerSignupDataPoint,
  LeadSource,
  Lead,
  LeadActivity,
  LeadFollowUp,
  LeadDetail,
  LeadPipelineSummary,
  LeadPipelineStats,
  LeadsListResponse,
  ActivitiesResponse,
  FollowUpsResponse,
  UpcomingFollowUp,
  LeadStage,
  LeadBackfillRequest,
  LeadBackfillResponse,
  LeadBackfillItem,
  ShopProduct,
  ShopOrder,
  ShopDashboard,
  ShopAnalytics,
  RevenueOverTimeResponse,
  RevenueOverTimePeriod,
  RevenueDataPoint,
  DailyTransactionsResponse,
  DailyTransactionPoint,
  TransactionPaymentMethod,
  TransactionStatusFilter,
  PPPoEMonitorResponse,
  PPPoEMonitorUser,
  PPPoEDevice,
  PPPoECustomerPresenceResponse,
  CustomerDevice,
  CustomerDevicesResponse,
  HotspotMonitorResponse,
  HotspotMonitorUser,
  CustomerUsageResponse,
  CustomerUsagePeriod,
  CustomerUsageTimeline,
  CustomerUsageTimelinePoint,
  UsageTimelineGranularity,
  AccessCredential,
  AccessCredentialsListResponse,
  AccessCredentialFilters,
  SubscriptionOverview,
  SubscriptionInvoice,
  SubscriptionInvoicesResponse,
  SubscriptionPayment,
  SubscriptionPaymentsResponse,
  SmsCreditInfo,
  SmsRecipientsResponse,
  SmsCreditTransaction,
  SmsTemplate,
  SmsCampaign,
  SmsCampaignDetail,
  InboxResponse,
} from './types';
import { phoneMatches } from './phoneSearch';
import { percentile } from './healthHistory';

const now = new Date();
const iso = (daysAgo = 0, hoursAgo = 0) => {
  const d = new Date(now);
  d.setDate(d.getDate() - daysAgo);
  d.setHours(d.getHours() - hoursAgo);
  return d.toISOString();
};
const dateStr = (daysAgo = 0) => {
  const d = new Date(now);
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().split('T')[0];
};

// ─── Routers ────────────────────────────────────────────────────────
export const demoRouters: Router[] = [
  {
    id: 1, name: 'Kilimani Tower', identity: 'MikroTik-Kilimani', ip_address: '41.89.12.101', port: 8728,
    auth_method: 'DIRECT_API', payment_methods: ['mpesa', 'voucher'], pppoe_ports: ['ether2', 'ether3'],
    status: 'online', status_is_stale: false, status_age_seconds: 45, status_last_checked_at: iso(0, 0),
    last_online_at: iso(0, 0), status_source: 'health_check', availability_checks: 2880, availability_successes: 2874,
    emergency_active: false, emergency_message: null,
  },
  {
    id: 2, name: 'Westlands Hub', identity: 'MikroTik-Westlands', ip_address: '41.89.12.102', port: 8728,
    auth_method: 'DIRECT_API', payment_methods: ['mpesa'], pppoe_ports: ['ether2'],
    status: 'online', status_is_stale: false, status_age_seconds: 30, status_last_checked_at: iso(0, 0),
    last_online_at: iso(0, 0), status_source: 'health_check', availability_checks: 2880, availability_successes: 2860,
    emergency_active: false, emergency_message: null,
  },
  {
    id: 3, name: 'South-B Relay', identity: 'MikroTik-SouthB', ip_address: '41.89.12.103', port: 8728,
    auth_method: 'RADIUS', payment_methods: ['mpesa', 'voucher'], pppoe_ports: ['ether2', 'ether3', 'ether4'],
    status: 'offline', status_is_stale: false, status_age_seconds: 120, status_last_checked_at: iso(0, 0),
    last_online_at: iso(0, 2), status_source: 'health_check', availability_checks: 2880, availability_successes: 2700,
    emergency_active: false, emergency_message: null,
  },
];

// ─── Plans ──────────────────────────────────────────────────────────
export const demoPlans: Plan[] = [
  { id: 1, name: 'Daily Lite', price: 50, duration_value: 24, duration_unit: 'HOURS', download_speed: '5', upload_speed: '2', speed: '5M/2M', connection_type: 'hotspot', plan_type: 'regular', is_hidden: false, created_at: iso(60) },
  { id: 2, name: 'Daily Fast', price: 100, duration_value: 24, duration_unit: 'HOURS', download_speed: '10', upload_speed: '5', speed: '10M/5M', connection_type: 'hotspot', plan_type: 'regular', is_hidden: false, created_at: iso(60) },
  { id: 3, name: 'Weekly Standard', price: 500, duration_value: 7, duration_unit: 'DAYS', download_speed: '10', upload_speed: '5', speed: '10M/5M', connection_type: 'hotspot', plan_type: 'regular', is_hidden: false, created_at: iso(55) },
  { id: 4, name: 'Monthly Unlimited', price: 2500, duration_value: 30, duration_unit: 'DAYS', download_speed: '15', upload_speed: '10', speed: '15M/10M', connection_type: 'hotspot', plan_type: 'regular', is_hidden: false, created_at: iso(50) },
  { id: 5, name: 'PPPoE Home', price: 3000, duration_value: 30, duration_unit: 'DAYS', download_speed: '20', upload_speed: '10', speed: '20M/10M', connection_type: 'pppoe', router_profile: 'pppoe-home', plan_type: 'regular', is_hidden: false, created_at: iso(45) },
  { id: 6, name: 'PPPoE Business', price: 5000, duration_value: 30, duration_unit: 'DAYS', download_speed: '50', upload_speed: '25', speed: '50M/25M', connection_type: 'pppoe', router_profile: 'pppoe-biz', plan_type: 'regular', is_hidden: false, created_at: iso(40) },
  { id: 7, name: 'Weekend Pass', price: 150, duration_value: 48, duration_unit: 'HOURS', download_speed: '10', upload_speed: '5', speed: '10M/5M', connection_type: 'hotspot', plan_type: 'regular', is_hidden: false, created_at: iso(30), badge_text: 'Popular', original_price: 200 },
  { id: 8, name: 'Emergency 2hr', price: 20, duration_value: 2, duration_unit: 'HOURS', download_speed: '3', upload_speed: '1', speed: '3M/1M', connection_type: 'hotspot', plan_type: 'emergency', is_hidden: false, created_at: iso(20) },
];

// ─── Customers ──────────────────────────────────────────────────────
const names = ['John Kamau', 'Grace Wanjiku', 'Peter Ochieng', 'Mary Akinyi', 'James Mwangi', 'Faith Njeri', 'David Otieno', 'Susan Wambui', 'Kevin Kiprop', 'Alice Chebet', 'Samuel Mutua', 'Esther Muthoni', 'Brian Kiptoo', 'Janet Nyambura', 'Moses Ouma'];
const phones = ['254712345678', '254723456789', '254734567890', '254745678901', '254756789012', '254767890123', '254778901234', '254789012345', '254790123456', '254701234567', '254711223344', '254722334455', '254733445566', '254744556677', '254755667788'];
// Luhn-valid, like the account numbers the backend issues.
const accounts = ['48201503', '48201875', '48202246', '48202618', '48202980', '48203350', '48203723', '48204093', '48204465', '48204838', '48205207', '48205579', '48205942', '48206312', '48206684'];
const macs = ['AA:BB:CC:11:22:33', 'DD:EE:FF:44:55:66', '11:22:33:AA:BB:CC', '44:55:66:DD:EE:FF', '77:88:99:00:11:22', 'AA:11:BB:22:CC:33', 'DD:44:EE:55:FF:66', '11:77:22:88:33:99', '44:00:55:11:66:22', '77:33:88:44:99:55', 'AA:DD:BB:EE:CC:FF', '11:44:22:55:33:66', '77:AA:88:BB:99:CC', '00:DD:11:EE:22:FF', '33:44:55:66:77:88'];

export const demoCustomers: Customer[] = names.map((name, i) => {
  const statuses: ('active' | 'inactive' | 'expired')[] = ['active', 'active', 'active', 'active', 'active', 'active', 'active', 'active', 'active', 'inactive', 'expired', 'active', 'active', 'inactive', 'expired'];
  const planIdx = [3, 4, 0, 1, 5, 2, 4, 3, 6, 4, 1, 5, 2, 3, 0];
  const routerIdx = [0, 0, 0, 1, 1, 0, 2, 1, 0, 2, 1, 0, 2, 1, 0];
  const plan = demoPlans[planIdx[i]];
  const router = demoRouters[routerIdx[i]];
  const isPPPoE = plan.connection_type === 'pppoe';
  // Pay by M-Pesa: the third demo router settles straight to the reseller's
  // own till, so its customers have no paybill + account to pay with.
  const payByMpesa: PayByMpesa = !isPPPoE
    ? { paybill: null, account_number: null, amount: null, unavailable_reason: 'hotspot' }
    : routerIdx[i] === 2
      ? { paybill: null, account_number: null, amount: null, unavailable_reason: 'no_paybill' }
      : { paybill: '4159825', account_number: accounts[i], amount: plan.price, unavailable_reason: null };
  return {
    id: i + 1, name, phone: phones[i], mac_address: macs[i],
    account_number: accounts[i],
    payment_paybill: routerIdx[i] === 2 ? null : '4159825',
    pay_by_mpesa: payByMpesa,
    status: statuses[i],
    expiry: statuses[i] === 'expired' ? iso(2) : iso(-Math.floor(Math.random() * 20 + 1)),
    hours_remaining: statuses[i] === 'active' ? Math.floor(Math.random() * 500 + 24) : 0,
    plan: { id: plan.id, name: plan.name, price: plan.price, connection_type: isPPPoE ? 'pppoe' : 'hotspot' },
    router: { id: router.id, name: router.name },
    connection_type: isPPPoE ? 'pppoe' : 'hotspot',
    ...(isPPPoE ? { pppoe_username: `pppoe-${name.split(' ')[0].toLowerCase()}` } : {}),
    // The last demo customer is a smart TV riding customer 1's subscription.
    subscription_owner_id: i === names.length - 1 ? 1 : null,
    // Matches the paybill overpayment in demoTransactions.
    ...(i === 4 ? { wallet_credit_kes: 500 } : {}),
  };
});

// ─── Transactions ───────────────────────────────────────────────────
export const demoTransactions: MpesaTransaction[] = Array.from({ length: 25 }, (_, i) => {
  const cust = demoCustomers[i % demoCustomers.length];
  const plan = demoPlans[i % demoPlans.length];
  const router = demoRouters[i % demoRouters.length];
  const statuses: ('completed' | 'pending' | 'failed' | 'expired')[] = ['completed', 'completed', 'completed', 'completed', 'completed', 'completed', 'completed', 'completed', 'completed', 'completed', 'completed', 'completed', 'completed', 'completed', 'completed', 'completed', 'completed', 'pending', 'pending', 'failed', 'failed', 'completed', 'completed', 'expired', 'completed'];
  const methods: ('mobile_money' | 'cash')[] = ['mobile_money', 'mobile_money', 'mobile_money', 'cash', 'mobile_money', 'mobile_money', 'cash', 'mobile_money', 'mobile_money', 'mobile_money', 'mobile_money', 'mobile_money', 'cash', 'mobile_money', 'mobile_money', 'mobile_money', 'mobile_money', 'mobile_money', 'mobile_money', 'mobile_money', 'mobile_money', 'cash', 'mobile_money', 'mobile_money', 'mobile_money'];
  const status = statuses[i];
  const receipt = status === 'completed' ? `SJ${String(7000 + i).padStart(6, '0')}KT` : null;
  return {
    transaction_id: 5000 + i,
    checkout_request_id: `ws_CO_${dateStr(i % 7).replace(/-/g, '')}${String(i).padStart(8, '0')}`,
    phone_number: cust.phone,
    amount: plan.price,
    reference: `TX-${1000 + i}`,
    lipay_tx_no: `LP${String(2000 + i)}`,
    status,
    payment_method: methods[i],
    payment_reference: receipt,
    mpesa_receipt_number: receipt,
    transaction_date: iso(i % 7, i % 12),
    created_at: iso(i % 7, i % 12),
    failure_source: status === 'failed' ? 'timeout' : null,
    result_code: status === 'completed' ? '0' : status === 'failed' ? '1032' : null,
    result_desc: status === 'completed' ? 'Success' : status === 'failed' ? 'Request cancelled by user' : null,
    customer: { id: cust.id, name: cust.name, phone: cust.phone, mac_address: cust.mac_address, status: cust.status },
    router: { id: router.id, name: router.name, ip_address: router.ip_address, auth_method: router.auth_method as 'DIRECT_API' | 'RADIUS' },
    plan: { id: plan.id, name: plan.name, price: plan.price, duration_value: plan.duration_value, duration_unit: plan.duration_unit, connection_type: (plan.connection_type as 'hotspot' | 'pppoe') ?? null },
    manual_provision_supported: status === 'completed',
    manual_provision_reason: null,
    // The demo reseller switched to direct settlement a few days ago: the
    // newest M-Pesa payments went straight to their account.
    settlement: methods[i] === 'mobile_money' ? (i < 14 ? 'direct' : 'platform') : undefined,
    source: methods[i] === 'mobile_money' ? 'mpesa_stk' : null,
    // One paid customer whose router was offline when the money landed.
    delivery: i === 15
      ? { attempt_id: 9015, delivery_status: 'needs_attention', last_error: 'Router offline when the payment arrived' }
      : null,
  };
});

// A PPPoE customer who overpaid on the paybill: the extra went to their wallet.
const demoPaybillBase = demoTransactions.find((t) => t.customer?.id === 5 && t.status === 'completed');
if (demoPaybillBase) {
  demoTransactions.push({
    ...demoPaybillBase,
    transaction_id: 6001,
    checkout_request_id: null,
    amount: 3500,
    reference: 'BW-0005',
    payment_reference: 'SK4DEMO01',
    mpesa_receipt_number: 'SK4DEMO01',
    transaction_date: iso(1, 3),
    created_at: iso(1, 3),
    source: 'c2b_paybill',
    settlement: 'direct',
    delivery: null,
    manual_provision_supported: false,
    wallet_before_kes: 0,
    wallet_after_kes: 500,
    wallet_estimated: false,
  });
}

const demoSettlementTotals = (settlement: 'direct' | 'platform') => {
  const rows = demoTransactions.filter((t) => t.settlement === settlement && t.status === 'completed');
  return { count: rows.length, amount: rows.reduce((s, t) => s + t.amount, 0) };
};

export const demoTransactionSummary: TransactionSummary = {
  total_transactions: 25,
  total_amount: demoTransactions.reduce((s, t) => s + t.amount, 0),
  settlement_breakdown: {
    direct: demoSettlementTotals('direct'),
    platform: demoSettlementTotals('platform'),
  },
  status_breakdown: {
    completed: { count: 19, amount: 38500 },
    pending: { count: 2, amount: 600 },
    failed: { count: 2, amount: 200 },
    expired: { count: 1, amount: 500 },
  },
  method_breakdown: {
    mobile_money: { count: 20, amount: 35000 },
    cash: { count: 4, amount: 4800 },
  },
  connection_type_breakdown: {
    hotspot: { count: 14, amount: 26500 },
    pppoe: { count: 5, amount: 12000 },
  },
  router_breakdown: {
    'Kilimani Tower': { count: 12, amount: 18500, router_id: 1 },
    'Westlands Hub': { count: 8, amount: 14000, router_id: 2 },
    'South-B Relay': { count: 5, amount: 7300, router_id: 3 },
  },
  period: { start_date: dateStr(7), end_date: dateStr(0) },
};

// ─── Dashboard Analytics ────────────────────────────────────────────
function buildHourlyCumulative(): import('./types').HourlyCumulative[] {
  let cumRev = 0, cumTx = 0;
  return Array.from({ length: 24 }, (_, h) => {
    const tx = h >= 6 && h <= 22 ? Math.floor(Math.random() * 8 + 2) : Math.floor(Math.random() * 2);
    const rev = tx * (Math.random() * 200 + 50);
    cumRev += rev; cumTx += tx;
    return { hour: h, hourLabel: `${String(h).padStart(2, '0')}:00`, revenue: Math.round(rev), transactions: tx, cumulativeRevenue: Math.round(cumRev), cumulativeTransactions: cumTx };
  });
}

export const demoDashboardAnalytics: DashboardAnalytics = {
  extractedAt: iso(),
  periodDays: 7,
  summary: { totalTransactions: 187, totalRevenue: 142500, totalUniqueUsers: 68, uniqueCustomers: 68, avgRevenuePerDay: 20357, avgTransactionsPerDay: 27 },
  today: { date: dateStr(0), revenue: 18200, transactions: 24, hourlyCumulative: buildHourlyCumulative() },
  averages: { dailyRevenue: 20357, dailyTransactions: 27, transactionValue: 762, revenuePerCustomer: 2096, downloadSpeedMbps: 12.5, uploadSpeedMbps: 6.3 },
  activeCustomers: 48,
  dailyTrend: Array.from({ length: 7 }, (_, i) => {
    const d = 6 - i;
    return { date: dateStr(d), label: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i], transactions: Math.floor(Math.random() * 15 + 18), revenue: Math.floor(Math.random() * 8000 + 16000), users: Math.floor(Math.random() * 15 + 8) };
  }),
  hourlyPattern: Array.from({ length: 24 }, (_, h) => ({
    hour: h,
    transactions: h >= 6 && h <= 22 ? Math.floor(Math.random() * 10 + 3) : Math.floor(Math.random() * 3),
    revenue: h >= 6 && h <= 22 ? Math.floor(Math.random() * 3000 + 500) : Math.floor(Math.random() * 300),
  })),
  planPerformance: [
    { name: 'Daily Lite', count: 45, revenue: 2250, color: '#f59e0b' },
    { name: 'Daily Fast', count: 38, revenue: 3800, color: '#3b82f6' },
    { name: 'Weekly Standard', count: 32, revenue: 16000, color: '#10b981' },
    { name: 'Monthly Unlimited', count: 28, revenue: 70000, color: '#8b5cf6' },
    { name: 'PPPoE Home', count: 22, revenue: 66000, color: '#ef4444' },
    { name: 'PPPoE Business', count: 12, revenue: 60000, color: '#06b6d4' },
    { name: 'Weekend Pass', count: 18, revenue: 2700, color: '#f97316' },
  ],
  days: {},
};

export const demoDashboardOverview: DashboardOverview = {
  revenue: { today: 18200, this_week: 142500, this_month: 485000, all_time: 3250000 },
  customers: { total: 68, active: 48, inactive: 20 },
  revenue_by_router: [
    { router_id: 1, router_name: 'Kilimani Tower', transaction_count: 95, revenue: 72000 },
    { router_id: 2, router_name: 'Westlands Hub', transaction_count: 62, revenue: 48000 },
    { router_id: 3, router_name: 'South-B Relay', transaction_count: 30, revenue: 22500 },
  ],
  revenue_by_plan: demoPlans.slice(0, 6).map(p => ({
    plan_id: p.id, plan_name: p.name, plan_price: p.price,
    sales_count: Math.floor(Math.random() * 30 + 10), revenue: p.price * Math.floor(Math.random() * 30 + 10),
  })),
  recent_transactions: demoTransactions.slice(0, 5).map(t => ({
    payment_id: t.transaction_id, amount: t.amount, customer_name: t.customer.name,
    customer_phone: t.phone_number, plan_name: t.plan.name, payment_date: t.transaction_date ?? t.created_at,
    payment_method: t.payment_method,
  })),
  expiring_soon: demoCustomers.filter(c => c.status === 'active').slice(0, 5).map(c => ({
    id: c.id, name: c.name, phone: c.phone, expiry: c.expiry, plan_name: c.plan.name,
  })),
  generated_at: iso(),
};

// ─── Router health history (CPU / memory graphs) ────────────────────
/** A plausible day: quiet nights, an evening peak, one short spike, one reboot. */
export function demoRouterHealthHistory(routerId: number, range: HealthHistoryRange): RouterHealthHistory {
  const step = range === '24h' ? 300 : 3600;
  const slots = range === '24h' ? 288 : 168;
  const now = Date.now();
  const last = Math.floor(now / (step * 1000)) * step * 1000;
  const start = last - (slots - 1) * step * 1000;
  const cpuAvg: (number | null)[] = [];
  const cpuMax: (number | null)[] = [];
  const memAvg: (number | null)[] = [];
  const memMax: (number | null)[] = [];
  const reboots: number[] = [];
  const linkDrops: number[] = [];
  for (let i = 0; i < slots; i += 1) {
    const t = start + i * step * 1000;
    const hourEat = (new Date(t).getUTCHours() + 3) % 24;
    const evening = Math.exp(-((hourEat - 21) ** 2) / 8);              // peak ~21:00
    const wobble = Math.sin(i * 1.7) * 3 + Math.cos(i * 0.6) * 2;
    const offline = range === '24h' && i > 200 && i < 206;            // a 30-min gap
    const avg = Math.max(2, Math.min(96, 9 + 48 * evening + wobble));
    cpuAvg.push(offline ? null : Math.round(avg * 10) / 10);
    cpuMax.push(offline ? null : Math.min(100, Math.round(avg + 6 + Math.abs(wobble) * 3 + (i % 37 === 0 ? 30 : 0))));
    const mem = 38 + (i / slots) * 6 + Math.sin(i * 0.3);
    memAvg.push(offline ? null : Math.round(mem * 10) / 10);
    memMax.push(offline ? null : Math.round(mem + 2));
    reboots.push(range === '24h' ? (i === 206 ? 1 : 0) : (i === slots - 7 ? 1 : 0));
    linkDrops.push(i % 97 === 50 ? 2 : 0);
  }
  const vals = (xs: (number | null)[]) => xs.filter((x): x is number => x !== null);
  const mean = (xs: number[]) => (xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : null);
  return {
    router_id: routerId,
    range,
    step_seconds: step,
    start: new Date(start).toISOString().slice(0, 19),
    slots,
    cpu_avg: cpuAvg,
    cpu_max: cpuMax,
    mem_avg: memAvg,
    mem_max: memMax,
    reboots,
    link_drops: linkDrops,
    summary: {
      cpu_avg: mean(vals(cpuAvg)),
      cpu_p95: percentile(vals(cpuAvg), 95),
      cpu_p99: percentile(vals(cpuAvg), 99),
      cpu_max: Math.max(...vals(cpuMax)),
      mem_avg: mean(vals(memAvg)),
      mem_p95: percentile(vals(memAvg), 95),
      mem_p99: percentile(vals(memAvg), 99),
      mem_max: Math.max(...vals(memMax)),
      reboots: reboots.reduce((a, b) => a + b, 0),
      link_drops: linkDrops.reduce((a, b) => a + b, 0),
      buckets_with_data: vals(cpuAvg).length,
      last_report_at: new Date(now - 40_000).toISOString().slice(0, 19),
      reporting: true,
      link_drops_reported: true,
    },
  };
}

/** Demo fleet for the Router load page: a few busy routers, a quiet one, one not reporting. */
export function demoRouterHealthRanking(range: HealthHistoryRange): RouterHealthRanking {
  const step = range === '24h' ? 300 : 3600;
  const now = Date.now();
  const slots = range === '24h' ? 288 : 168;
  const start = new Date(Math.floor(now / (step * 1000)) * step * 1000 - (slots - 1) * step * 1000)
    .toISOString().slice(0, 19);
  const seen = new Date(now - 50_000).toISOString().slice(0, 19);
  const row = (
    router_id: number, name: string, board: string,
    cpu: [number, number, number, number], mem: [number, number, number, number],
    reboots: number, link_drops: number, link_drops_reported = true,
  ): RouterHealthRank => ({
    router_id, name, board, owner_id: 1, owner_name: 'Demo Networks', online: true,
    last_report_at: seen, reporting: true, link_drops_reported,
    cpu_avg: cpu[0], cpu_p95: cpu[1], cpu_p99: cpu[2], cpu_max: cpu[3],
    mem_avg: mem[0], mem_p95: mem[1], mem_p99: mem[2], mem_max: mem[3],
    reboots, link_drops, buckets_with_data: slots - 3,
  });
  return {
    range,
    step_seconds: step,
    start,
    routers: [
      row(3, 'Kahawa West AP', 'RB951Ui-2HnD', [46.2, 91.4, 98.0, 100], [71, 78, 81, 83], 3, 5),
      row(1, 'Main Office', 'RB4011iGS+', [23.5, 61.0, 74.2, 92], [40, 43, 44, 46], 0, 1),
      row(4, 'Githurai Estate', 'hEX S', [12.1, 34.8, 52.5, 77], [55, 57, 58, 60], 1, 0, false),
      row(2, 'Roysambu Shop', 'hAP ax S', [4.3, 9.2, 15.0, 41], [31, 32, 32, 33], 0, 0),
    ],
    not_reporting: [{
      router_id: 5, name: 'Zimmerman Kiosk', board: null, owner_id: 1, owner_name: 'Demo Networks',
      online: true, last_report_at: null, reporting: false, link_drops_reported: false,
      cpu_avg: null, cpu_p95: null, cpu_p99: null, cpu_max: null,
      mem_avg: null, mem_p95: null, mem_p99: null, mem_max: null,
      reboots: 0, link_drops: 0, buckets_with_data: 0,
    }],
  };
}

// ─── MikroTik Metrics ───────────────────────────────────────────────
export const demoMikroTikMetrics: MikroTikMetrics = {
  system: { uptime: '14d 07:32:18', version: '7.14.3', platform: 'MikroTik', boardName: 'RB4011iGS+', architecture: 'arm', cpu: 'ARM', cpuCount: 4, cpuFrequencyMhz: 1400 },
  cpuLoadPercent: 23,
  memory: { totalBytes: 1073741824, freeBytes: 644245094, usedBytes: 429496730, usedPercent: 40 },
  storage: { totalBytes: 536870912, freeBytes: 375809638, usedBytes: 161061274, usedPercent: 30 },
  healthSensors: { temperature: 47, voltage: 24.1, fan_speed: 'N/A' },
  activeSessions: Array.from({ length: 8 }, (_, i) => ({
    user: demoCustomers[i].name, address: `10.10.${i + 1}.${Math.floor(Math.random() * 250 + 2)}`,
    uptime: `${Math.floor(Math.random() * 12)}h ${Math.floor(Math.random() * 59)}m`,
    bytesIn: Math.floor(Math.random() * 500000000), bytesOut: Math.floor(Math.random() * 2000000000),
  })),
  activeSessionCount: 42,
  activeHotspotUsers: 42,
  activePppoeSessions: Array.from({ length: 5 }, (_, i) => ({
    user: demoCustomers[(i + 8) % demoCustomers.length].name.toLowerCase().replace(/\s+/g, '_'),
    address: `10.20.${i + 1}.${Math.floor(Math.random() * 250 + 2)}`,
    uptime: `${Math.floor(Math.random() * 6 + 1)}d ${Math.floor(Math.random() * 23)}h`,
    service: 'pppoe',
    callerId: `AA:BB:CC:${(i + 10).toString(16).padStart(2, '0').toUpperCase()}:${(i + 20).toString(16).padStart(2, '0').toUpperCase()}:${(i + 30).toString(16).padStart(2, '0').toUpperCase()}`,
    sessionId: `0x8100001${i}`,
  })),
  activePppoeCount: 17,
  activePppoeUsers: 17,
  activeStaticUsers: 0,
  activeTotalUsers: 59,
  sessionsTruncated: false,
  interfaces: [
    { name: 'ether1-WAN', type: 'ether', running: true, disabled: false, rx_byte: 85000000000, tx_byte: 12000000000, rx_packet: 65000000, tx_packet: 9800000, rx_error: 0, tx_error: 0 },
    { name: 'ether2-LAN', type: 'ether', running: true, disabled: false, rx_byte: 11000000000, tx_byte: 78000000000, rx_packet: 8500000, tx_packet: 60000000, rx_error: 2, tx_error: 0 },
    { name: 'ether3-PPPoE', type: 'ether', running: true, disabled: false, rx_byte: 5000000000, tx_byte: 35000000000, rx_packet: 4000000, tx_packet: 28000000, rx_error: 0, tx_error: 0 },
    { name: 'wlan1', type: 'wlan', running: true, disabled: false, rx_byte: 2000000000, tx_byte: 18000000000, rx_packet: 1500000, tx_packet: 14000000, rx_error: 5, tx_error: 1 },
  ],
  generatedAt: iso(),
  uptime: '14d 07:32:18',
  routerId: 1,
  routerName: 'Kilimani Tower',
  bandwidth: { downloadMbps: 45.2, uploadMbps: 12.8 },
  snapshotAgeSeconds: 15,
  cached: false,
  cacheAgeSeconds: 0,
};

// ─── Bandwidth History ──────────────────────────────────────────────
export const demoBandwidthHistory: BandwidthHistory = {
  history: Array.from({ length: 48 }, (_, i) => {
    const t = new Date(now);
    t.setMinutes(t.getMinutes() - (47 - i) * 30);
    const hour = t.getHours();
    const isPeak = hour >= 18 && hour <= 23;
    const base = isPeak ? 35 : hour >= 8 && hour <= 17 ? 20 : 5;
    const hotspotDownloadMB = parseFloat((base * (0.35 + Math.random() * 0.35)).toFixed(2));
    const hotspotUploadMB = parseFloat((hotspotDownloadMB * 0.18).toFixed(2));
    const pppoeDownloadMB = parseFloat((base * (0.45 + Math.random() * 0.45)).toFixed(2));
    const pppoeUploadMB = parseFloat((pppoeDownloadMB * 0.22).toFixed(2));
    const activeHotspotUsers = Math.floor(Math.random() * 14 + 8);
    const activePppoeUsers = Math.floor(Math.random() * 8 + 5);
    return {
      timestamp: t.toISOString(),
      totalDownloadMbps: base + Math.random() * 15,
      totalUploadMbps: (base + Math.random() * 15) * 0.3,
      avgDownloadMbps: base * 0.8 + Math.random() * 10,
      avgUploadMbps: (base * 0.8 + Math.random() * 10) * 0.3,
      activeQueues: activeHotspotUsers + activePppoeUsers,
      activeSessions: Math.floor(Math.random() * 15 + 25),
      activeHotspotUsers,
      activePppoeUsers,
      hotspotUploadMB,
      hotspotDownloadMB,
      hotspotTotalMB: parseFloat((hotspotUploadMB + hotspotDownloadMB).toFixed(2)),
      pppoeUploadMB,
      pppoeDownloadMB,
      pppoeTotalMB: parseFloat((pppoeUploadMB + pppoeDownloadMB).toFixed(2)),
      trackedUploadMB: parseFloat((hotspotUploadMB + pppoeUploadMB).toFixed(2)),
      trackedDownloadMB: parseFloat((hotspotDownloadMB + pppoeDownloadMB).toFixed(2)),
      trackedTotalMB: parseFloat((hotspotUploadMB + hotspotDownloadMB + pppoeUploadMB + pppoeDownloadMB).toFixed(2)),
    };
  }),
  count: 48,
  periodHours: 24,
  periodMode: 'calendar',
  periodLabel: 'Today',
  periodDays: 1,
  timezoneOffsetHours: 3,
  generatedAt: iso(),
};

// ─── Top Users ──────────────────────────────────────────────────────
export const demoTopUsers: TopUsersResponse = {
  topUsers: demoCustomers.filter(c => c.status === 'active').slice(0, 10).map((c, i) => {
    const dlGB = parseFloat((Math.random() * 15 + 1).toFixed(2));
    const ulMB = Math.floor(Math.random() * 2000 + 200);
    const connectionType = c.connection_type ?? 'hotspot';
    return {
      name: `queue-${c.name.split(' ')[0].toLowerCase()}`, target: `10.10.1.${10 + i}/32`,
      mac: connectionType === 'pppoe' ? `pppoe:${c.pppoe_username ?? `pppoe-${i + 1}`}` : c.mac_address,
      queueName: connectionType === 'pppoe' ? `<pppoe-${c.pppoe_username ?? `pppoe-${i + 1}`}>` : `plan_${c.mac_address.replace(/:/g, '')}`,
      connectionType,
      serviceLabel: connectionType === 'pppoe' ? 'PPPoE' : 'Hotspot',
      identifier: connectionType === 'pppoe' ? (c.pppoe_username ?? `pppoe-${i + 1}`) : c.mac_address,
      uploadBytes: ulMB * 1048576, downloadBytes: Math.floor(dlGB * 1073741824),
      totalBytes: Math.floor(dlGB * 1073741824) + ulMB * 1048576,
      uploadMB: ulMB, downloadMB: Math.floor(dlGB * 1024), totalMB: Math.floor(dlGB * 1024) + ulMB,
      downloadGB: dlGB, maxLimit: c.plan.name.includes('Business') ? '50M/25M' : '15M/10M',
      currentRate: `${(Math.random() * 8 + 0.5).toFixed(1)}M/${(Math.random() * 2 + 0.1).toFixed(1)}M`,
      disabled: false, customerName: c.name, customerPhone: c.phone, customerId: c.id,
    };
  }),
  totalQueues: 42,
  generatedAt: iso(),
};

// ─── Vouchers ───────────────────────────────────────────────────────
const voucherStatuses: ('available' | 'used' | 'disabled' | 'expired')[] = ['available', 'available', 'available', 'available', 'available', 'used', 'used', 'used', 'disabled', 'expired', 'available', 'used', 'available', 'available', 'used', 'available', 'expired', 'used', 'available', 'available'];

export const demoVouchers: Voucher[] = voucherStatuses.map((status, i) => {
  const plan = demoPlans[i % 4];
  const router = demoRouters[i % 3];
  return {
    id: 100 + i,
    code: `BW${String.fromCharCode(65 + (i % 26))}${String(Math.floor(Math.random() * 9000 + 1000))}`,
    status,
    plan_id: plan.id,
    plan: { id: plan.id, name: plan.name, price: plan.price, speed: plan.speed, duration: `${plan.duration_value} ${plan.duration_unit}` },
    router_id: router.id,
    router: { id: router.id, name: router.name },
    batch_id: `BATCH-${String(Math.floor(i / 5) + 1).padStart(3, '0')}`,
    redeemed_by: status === 'used' ? phones[i % phones.length] : null,
    redeemed_at: status === 'used' ? iso(Math.floor(Math.random() * 5)) : null,
    expires_at: iso(-30),
    used_at: status === 'used' ? iso(Math.floor(Math.random() * 5)) : null,
    created_at: iso(10),
  };
});

export const demoVoucherStats: VoucherStats = {
  total: 20, available: 9, used: 6, disabled: 1, expired: 2,
};

export const demoVouchersListResponse: VouchersListResponse = {
  vouchers: demoVouchers, total: 20, page: 1, per_page: 50, pages: 1,
};

// ─── Ratings ────────────────────────────────────────────────────────
export const demoRatings: Rating[] = demoCustomers.slice(0, 12).map((c, i) => ({
  id: 200 + i, phone: c.phone, rating: [5, 4, 5, 3, 5, 4, 2, 5, 4, 5, 3, 4][i],
  comment: [
    'Great speeds, very reliable!', 'Good service overall', 'Best ISP in the area',
    'Sometimes slow in the evenings', 'Excellent customer support', 'Happy with the service',
    'Outage last week was frustrating', 'Fast and affordable!', 'Decent for the price',
    'Love the auto-reconnect feature', 'Could be faster', 'Very satisfied',
  ][i],
  latitude: -1.286 + (Math.random() - 0.5) * 0.05,
  longitude: 36.817 + (Math.random() - 0.5) * 0.05,
  created_at: iso(i * 2), customer_id: c.id, customer_name: c.name,
}));

export const demoRatingSummary: RatingSummary = {
  total_ratings: 12, average_rating: 4.1,
  rating_distribution: { 1: 0, 2: 1, 3: 2, 4: 4, 5: 5 },
  ratings_with_comments: 12, ratings_with_location: 12,
};

export const demoCustomerMapData: CustomerMapData[] = demoCustomers.slice(0, 10).map((c, i) => ({
  id: c.id, phone: c.phone, name: c.name,
  latitude: -1.286 + (Math.random() - 0.5) * 0.06,
  longitude: 36.817 + (Math.random() - 0.5) * 0.06,
  rating: demoRatings[i]?.rating, last_rating_comment: demoRatings[i]?.comment,
  total_ratings: Math.floor(Math.random() * 5 + 1), average_rating: 3.5 + Math.random() * 1.5,
}));

// ─── Advertisers & Ads ──────────────────────────────────────────────
export const demoAdvertisers: Advertiser[] = [
  { id: 1, name: 'Jane Waweru', business_name: 'Nairobi Electronics', phone_number: '254700111222', email: 'jane@nairobielectronics.co.ke', is_active: true, created_at: iso(30) },
  { id: 2, name: 'Tom Maina', business_name: 'Kilimani Hardware', phone_number: '254700333444', email: 'tom@kilimanihw.co.ke', is_active: true, created_at: iso(25) },
  { id: 3, name: 'Lucy Odhiambo', business_name: 'Westlands Fresh Market', phone_number: '254700555666', email: 'lucy@westlandsfresh.co.ke', is_active: true, created_at: iso(20) },
];

// Datetimes from the ads API are naive UTC (no "Z").
const naive = (daysAgo = 0, hoursAgo = 0) => iso(daysAgo, hoursAgo).replace(/\.\d+Z$/, '');
const UNSPLASH = (id: string) => `https://images.unsplash.com/${id}?w=800&q=75&auto=format&fit=crop`;

const demoAd = (a: Partial<Ad> & Pick<Ad, 'id' | 'title' | 'seller_name' | 'phone_number'>): Ad => ({
  advertiser_id: null, description: null, seller_location: null, whatsapp_number: null,
  price: null, price_value: null, category: null, badge_type: null, badge_text: null,
  placement: 'hero', media_type: 'image', image_url: null, video_url: null, poster_url: null,
  image_fit: 'cover', bg_color: '#0F172A', slot: 'reseller', owner_user_id: 0, owner_name: 'Demo ISP Network', router_ids: null,
  status: 'approved', review_note: null, reviewed_at: naive(6), is_active: true, priority: 0,
  starts_at: null, expires_at: null, created_at: naive(7), views_count: 0, clicks_count: 0,
  ...a,
});

export const demoAds: Ad[] = [
  demoAd({
    id: 101, title: 'Fresh chapati & beans', price: 'KSH 80 a plate', seller_name: "Mama Njeri's Kitchen",
    seller_location: 'Next to the matatu stage', phone_number: '0712 445 210', whatsapp_number: '0712 445 210',
    media_type: 'video', video_url: 'https://media.bitwavetechnologies.com/ads/demo/chapati.mp4',
    poster_url: UNSPLASH('photo-1504674900247-0877df9cc836'), bg_color: '#7C2D12',
    slot: 'reseller', router_ids: [1, 2], views_count: 2310, clicks_count: 141, created_at: naive(12),
    expires_at: naive(-20),
  }),
  demoAd({
    id: 102, title: '7 days unlimited WiFi', price: 'KSH 250', seller_name: 'Demo ISP Network',
    phone_number: '0700 123 456', image_url: UNSPLASH('photo-1544197150-b99a580bb7a8'),
    slot: 'house', views_count: 1840, clicks_count: 64, created_at: naive(20),
  }),
  demoAd({
    id: 103, title: 'Red onions', price: 'KSH 120 / kg', seller_name: 'Wanjiku Greens',
    seller_location: 'Stall 14, Kilimani market', description: 'Fresh from Loitokitok every Tuesday',
    phone_number: '0722 310 884', image_url: UNSPLASH('photo-1540420773420-3366772f4999'),
    image_fit: 'contain', bg_color: '#14532D', status: 'pending', reviewed_at: null,
    slot: 'reseller', router_ids: [1], created_at: naive(0, 3),
  }),
  demoAd({
    id: 104, title: 'Cracked screen fixed in 1 hour', price: 'From KSH 1,500', seller_name: 'Kip Phone Doctor',
    seller_location: 'Westlands, opposite Sarit', phone_number: '0733 908 112',
    image_url: UNSPLASH('photo-1511707171634-5f897ff02aa9'), placement: 'local',
    status: 'rejected', review_note: "We called 0733 908 112 and it didn't go through. Check the number and save again.",
    slot: 'reseller', created_at: naive(2),
  }),
  demoAd({
    id: 105, title: 'Bring a friend, get 1 day free', seller_name: 'Demo ISP Network',
    phone_number: '0700 123 456', image_url: UNSPLASH('photo-1529156069898-49953e39b3ac'),
    slot: 'house', is_active: false, views_count: 620, clicks_count: 9, created_at: naive(30),
  }),
  demoAd({
    id: 106, title: 'Braids & weaves, walk-ins welcome', price: 'From KSH 500', seller_name: "Faith's Salon",
    seller_location: 'South B shopping centre', phone_number: '0745 220 019', whatsapp_number: '0745 220 019',
    image_url: UNSPLASH('photo-1560066984-138dadb4c035'), placement: 'local', slot: 'reseller',
    starts_at: naive(-3), expires_at: naive(-33), router_ids: [3], created_at: naive(1),
  }),
];

export function demoManagedAds(params: AdsManageParams = {}): AdsManageResponse {
  const perPage = params.perPage ?? 50;
  const page = params.page ?? 1;
  const all = demoAds.filter((a) =>
    (!params.status || a.status === params.status) && (!params.placement || a.placement === params.placement)
    && !params.bitwave_only);
  return {
    ads: all.slice((page - 1) * perPage, page * perPage),
    pagination: { page, per_page: perPage, total: all.length, total_pages: Math.max(1, Math.ceil(all.length / perPage)) },
  };
}

export function demoAdAnalytics(): AdAnalytics {
  const now = Date.now();
  const live = demoAds.filter((a) => a.status === 'approved' && a.is_active
    && (!a.expires_at || Date.parse(`${a.expires_at}Z`) > now));
  return {
    period_days: 30,
    total_ads: demoAds.length,
    active_ads: live.length,
    total_clicks: demoAds.reduce((s, a) => s + a.clicks_count, 0),
    clicks_by_type: {},
    total_impressions: demoAds.reduce((s, a) => s + a.views_count, 0),
    by_placement: {},
    top_ads_by_clicks: [],
  };
}

/** 30 days of views and taps that add up to the ad's counters. */
export function demoAdStats(adId: number, days = 30): AdStats {
  const ad = demoAds.find((a) => a.id === adId) ?? demoAds[0];
  const split: Record<string, number> = ad.placement === 'local'
    ? { local: 1 }
    : ad.slot === 'house' ? { hero: 1 } : { hero: 0.72, wait_screen: 0.17, success_page: 0.11 };
  const weights = Array.from({ length: days }, (_, i) => {
    const weekday = new Date(Date.now() - (days - 1 - i) * 86_400_000).getUTCDay();
    return (weekday === 0 || weekday === 6 ? 1.35 : 1) * (0.75 + 0.5 * Math.abs(Math.sin(adId * 7 + i * 1.7)));
  });
  const total = weights.reduce((a, b) => a + b, 0);
  const daily = weights.map((w, i) => {
    const d = new Date(Date.now() - (days - 1 - i) * 86_400_000);
    return {
      day: d.toISOString().slice(0, 10),
      impressions: Math.round((ad.views_count * w) / total),
      clicks: Math.round((ad.clicks_count * w) / total),
    };
  }).filter((d) => d.impressions > 0 || d.clicks > 0);
  const impressions = daily.reduce((a, d) => a + d.impressions, 0);
  const clicks = daily.reduce((a, d) => a + d.clicks, 0);
  const by_placement: AdStats['by_placement'] = {};
  for (const [key, share] of Object.entries(split)) {
    by_placement[key] = { impressions: Math.round(impressions * share), clicks: Math.round(clicks * share) };
  }
  return { ad_id: ad.id, period_days: days, impressions, clicks, by_placement, daily };
}

// ─── Plan Performance ───────────────────────────────────────────────
export const demoPlanPerformance: PlanPerformanceResponse = {
  plans: demoPlans.map(p => ({
    plan_id: p.id, plan_name: p.name, plan_price: p.price,
    duration: `${p.duration_value} ${p.duration_unit}`,
    total_customers: Math.floor(Math.random() * 25 + 5),
    total_sales: Math.floor(Math.random() * 40 + 10),
    total_revenue: p.price * Math.floor(Math.random() * 40 + 10),
    average_revenue_per_sale: p.price,
    active_customers: Math.floor(Math.random() * 15 + 3),
  })),
  period: { start_date: dateStr(30), end_date: dateStr(0) },
};

// ─── Router Uptime ──────────────────────────────────────────────────
export function demoRouterUptime(routerId: number, hours = 24): RouterUptimeResponse {
  const ago = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString();
  const router = demoRouters.find(r => r.id === routerId) ?? demoRouters[0];
  // One hour-long outage 9 hours ago, plus a 2-hour one 5 days ago that only
  // the longer windows include, so changing the window visibly changes the numbers.
  const outages = [
    { started_at: iso(5, 2), ended_at: iso(5, 0), duration_seconds: 7200 },
    { started_at: iso(0, 9), ended_at: iso(0, 8), duration_seconds: 3600 },
  ].filter(o => new Date(o.ended_at).getTime() > Date.now() - hours * 3600_000);
  const down = outages.reduce((sum, o) => sum + o.duration_seconds, 0);
  const slices = Math.min(84, Math.max(12, hours));
  const sliceMs = (hours * 3600_000) / slices;
  const start = Date.now() - hours * 3600_000;
  const timeline = Array.from({ length: slices }, (_, i) => {
    const from = start + i * sliceMs;
    const to = from + sliceMs;
    const overlap = outages.reduce((sum, o) => {
      const a = Math.max(from, new Date(o.started_at).getTime());
      const b = Math.min(to, new Date(o.ended_at).getTime());
      return sum + Math.max(0, b - a) / 1000;
    }, 0);
    const status: 'up' | 'partial' | 'down' = overlap === 0 ? 'up' : overlap >= sliceMs / 1000 - 1 ? 'down' : 'partial';
    return { from: new Date(from).toISOString(), to: new Date(to).toISOString(), status, downtime_seconds: Math.round(overlap) };
  });
  return {
    router_id: router.id, router_name: router.name, generated_at: iso(),
    current_status: {
      status: router.status ?? 'online', status_is_stale: false, status_age_seconds: 30,
      status_last_checked_at: iso(), last_online_at: iso(), status_source: 'usage_push',
      availability_checks: 2880, availability_successes: 2870,
    },
    method: 'time',
    judged_by: 'router_reports',
    overall: {
      days: 30, total_checks: 2880, online_checks: 2870,
      uptime_percentage: Math.round((1 - 10800 / (30 * 86400)) * 10000) / 100,
      measured_seconds: 30 * 86400, downtime_seconds: 10800, outage_count: 2,
    },
    window: {
      hours, from: new Date(start).toISOString(), to: iso(), first_check_at: new Date(start).toISOString(), last_check_at: iso(),
      total_checks: hours * 12, online_checks: hours * 12 - 2,
      uptime_percentage: Math.round((1 - down / (hours * 3600)) * 10000) / 100,
      measured_seconds: hours * 3600, downtime_seconds: down, outage_count: outages.length,
    },
    outages,
    // The tunnel failed for 75 minutes 4 hours ago while the router kept
    // calling over the internet: shown apart, not counted as downtime.
    tunnel_outages: [{
      started_at: ago(315), ended_at: ago(240), duration_seconds: 4500,
      public_contacts: 9, first_contact_at: ago(300), last_contact_at: ago(255),
    }],
    timeline,
    recent_checks: Array.from({ length: 90 }, (_, i) => ({
      checked_at: iso(0, (89 - i) * 0.5), is_online: i !== 23 && i !== 24 && i !== 61, source: 'usage_push',
      counted_as_outage: false,
    })),
  };
}

// ─── Router Users ───────────────────────────────────────────────────
export function demoRouterUsers(routerId: number): RouterUsersResponse {
  const router = demoRouters.find(r => r.id === routerId) ?? demoRouters[0];
  const users = demoCustomers.filter(c => c.router.id === routerId).slice(0, 8).map(c => ({
    username: c.mac_address, profile: c.plan.name, disabled: c.status !== 'active',
    comment: c.name, uptime_limit: `${c.plan.price <= 100 ? '1d' : '30d'}`,
    active: c.status === 'active',
    session: c.status === 'active' ? {
      address: `10.10.${routerId}.${Math.floor(Math.random() * 250 + 2)}`,
      login_time: iso(0, Math.floor(Math.random() * 6)),
      uptime: `${Math.floor(Math.random() * 8)}h ${Math.floor(Math.random() * 59)}m`,
      bytes_in: String(Math.floor(Math.random() * 500000000)),
      bytes_out: String(Math.floor(Math.random() * 2000000000)),
    } : undefined,
  }));
  return { router_id: router.id, router_name: router.name, users, total_users: users.length, active_sessions: users.filter(u => u.active).length };
}

// ─── PPPoE Diagnostics ──────────────────────────────────────────────
export function demoPPPoEOverview(routerId: number): PPPoEOverviewResponse {
  const router = demoRouters.find(r => r.id === routerId) ?? demoRouters[0];
  return {
    router_id: router.id, router_name: router.name, generated_at: iso(),
    cached: false, success: true, healthy: true, active_sessions: 12,
    checks: [
      { check: 'pppoe_server', description: 'PPPoE server is running', passed: true, detail: { enabled: true, service_name: 'pppoe-service' } },
      { check: 'pppoe_ports', description: 'PPPoE ports are configured', passed: true, detail: { ports: ['ether2', 'ether3'] }, any_port_up: true },
      { check: 'ip_pool', description: 'IP pool has available addresses', passed: true, detail: { pool: 'pppoe-pool', used: 12, total: 254 } },
      { check: 'firewall_nat', description: 'NAT masquerade rule exists', passed: true, detail: {}, any_masquerade: true },
      { check: 'dns', description: 'DNS is configured', passed: true, detail: { servers: ['8.8.8.8', '1.1.1.1'] } },
    ],
  };
}

export function demoPPPoELogs(routerId: number): PPPoELogsResponse {
  const router = demoRouters.find(r => r.id === routerId) ?? demoRouters[0];
  return {
    router_id: router.id, router_name: router.name, filter_username: null,
    generated_at: iso(), notable_entries_persisted: 0, success: true,
    data: Array.from({ length: 15 }, (_, i) => ({
      time: iso(0, i * 0.5),
      topics: 'pppoe,info',
      message: [`pppoe-user-${i + 1} logged in`, `pppoe-user-${i} logged out`, `pppoe-user-${i + 2} authentication successful`][i % 3],
    })),
    count: 15,
  };
}

export function demoPPPoESecrets(routerId: number): PPPoESecretsResponse {
  const router = demoRouters.find(r => r.id === routerId) ?? demoRouters[0];
  const pppoeCustomers = demoCustomers.filter(c => c.connection_type === 'pppoe').slice(0, 6);
  return {
    router_id: router.id, router_name: router.name, generated_at: iso(), success: true,
    data: pppoeCustomers.map(c => ({
      name: c.pppoe_username ?? `pppoe-${c.name.split(' ')[0].toLowerCase()}`,
      service: 'pppoe-service', profile: c.plan.name.includes('Business') ? 'pppoe-biz' : 'pppoe-home',
      disabled: c.status !== 'active', comment: c.name,
      last_logged_out: iso(0, Math.floor(Math.random() * 24)),
      last_disconnect_reason: 'admin-reset', last_caller_id: c.mac_address,
      online: c.status === 'active', session: null, profile_detail: null,
      db_customer: { id: c.id, name: c.name, status: c.status, expiry: c.expiry },
    })),
    count: pppoeCustomers.length,
  };
}

export function demoPPPoEActiveSessions(routerId: number): PPPoEActiveResponse {
  const router = demoRouters.find(r => r.id === routerId) ?? demoRouters[0];
  const activePPPoE = demoCustomers.filter(c => c.connection_type === 'pppoe' && c.status === 'active').slice(0, 4);
  return {
    router_id: router.id, router_name: router.name,
    sessions: activePPPoE.map((c, i) => ({
      user: c.pppoe_username ?? '', address: `10.20.${routerId}.${10 + i}`,
      uptime: `${Math.floor(Math.random() * 72)}h ${Math.floor(Math.random() * 59)}m`,
      bytes_in: Math.floor(Math.random() * 2000000000), bytes_out: Math.floor(Math.random() * 8000000000),
    })),
    total_sessions: activePPPoE.length,
  };
}

// ─── Hotspot Diagnostics ────────────────────────────────────────────
export function demoHotspotOverview(routerId: number): HotspotOverviewResponse {
  const router = demoRouters.find(r => r.id === routerId) ?? demoRouters[0];
  return {
    router_id: router.id, router_name: router.name, generated_at: iso(),
    cached: false, success: true, healthy: true, active_sessions: 28,
    checks: [
      { check: 'hotspot_server', description: 'Hotspot server is running', passed: true, detail: { interface: 'bridge-hotspot' } },
      { check: 'dhcp_server', description: 'DHCP server is active', passed: true, detail: { pool: 'hotspot-pool', leases: 45 } },
      { check: 'walled_garden', description: 'Walled garden is configured', passed: true, detail: { entries: 8 } },
      { check: 'dns', description: 'DNS is configured', passed: true, detail: { servers: ['8.8.8.8', '1.1.1.1'] } },
    ],
  };
}

export function demoHotspotLogs(routerId: number): HotspotLogsResponse {
  const router = demoRouters.find(r => r.id === routerId) ?? demoRouters[0];
  return {
    router_id: router.id, router_name: router.name, filter_search: null,
    generated_at: iso(), notable_entries_persisted: 0, success: true,
    data: Array.from({ length: 12 }, (_, i) => ({
      time: iso(0, i * 0.3),
      topics: 'hotspot,info',
      message: [`${macs[i % macs.length]} connected via hotspot`, `session timeout for ${macs[(i + 1) % macs.length]}`, `new DHCP lease for 10.10.1.${100 + i}`][i % 3],
    })),
    count: 12,
  };
}

// ─── Port Status ────────────────────────────────────────────────────
export function demoPortStatus(routerId: number): PortStatusResponse {
  const router = demoRouters.find(r => r.id === routerId) ?? demoRouters[0];
  return {
    router_id: router.id, router_name: router.name, pppoe_ports: router.pppoe_ports ?? [],
    generated_at: iso(), cached: false,
    ports: ['ether1', 'ether2', 'ether3', 'ether4', 'ether5'].map((port, i) => ({
      port, bridge: i === 0 ? '' : i <= 2 ? 'bridge-hotspot' : 'bridge-pppoe',
      service: (i === 0 ? 'unassigned' : i <= 2 ? 'hotspot' : 'pppoe') as 'hotspot' | 'pppoe' | 'dual' | 'unassigned',
      link_up: i < 4, disabled: false,
      rx_byte: Math.floor(Math.random() * 50000000000), tx_byte: Math.floor(Math.random() * 80000000000),
      rx_error: Math.floor(Math.random() * 5), tx_error: 0,
      rx_drop: Math.floor(Math.random() * 10), tx_drop: 0, link_downs: Math.floor(Math.random() * 3),
      last_link_up_time: iso(Math.floor(Math.random() * 5)), actual_mtu: 1500,
    })),
    bridges: [
      { name: 'bridge-hotspot', running: true, disabled: false, port_count: 2 },
      { name: 'bridge-pppoe', running: true, disabled: false, port_count: 2 },
    ],
  };
}

// ─── Port restart eligibility ───────────────────────────────────────
export function demoPortRestartOptions(routerId: number): PortRestartOptionsResponse {
  const status = demoPortStatus(routerId);
  return {
    router_id: status.router_id, router_name: status.router_name, restart_in_progress: false,
    ports: status.ports.map((p, i) => ({
      name: p.port,
      eligible: i > 0,
      reason_code: i === 0 ? 'wan' : null,
      reason: i === 0 ? 'Internet port' : null,
      method: i === 0 ? null : i === 1 ? 'poe' : 'bounce',
      poe_out: i === 1 ? 'auto-on' : null,
      bridge: p.bridge || null,
    })),
  };
}

// ─── Access points behind the router ────────────────────────────────
export function demoAccessPoints(routerId: number): AccessPointsResponse {
  const router = demoRouters.find(r => r.id === routerId) ?? demoRouters[0];
  return {
    router_id: router.id, router_name: router.name, gateway: '192.168.88.1',
    subnet: '192.168.88.0/24', ap_write_in_progress: false,
    access_points: [
      {
        mac: 'C8:3A:35:AA:10:01', ip: '192.168.88.50', hostname: 'Tenda', vendor: 'Tenda',
        sources: ['dhcp_lease', 'arp'], router_mode_suspect: true, on_gateway: false,
        credential: {
          ap_mac: 'C8:3A:35:AA:10:01', vendor: 'Tenda', model: 'OAP1200V2', username: 'admin',
          has_password: true, login_method: 'md5', last_login_ok: true, locked: false,
          failed_login_count: 0, last_error: null,
          last_status: { model: 'OAP1200 V2', firmware: 'V2.0.0.11', ip: '192.168.88.50',
            mode: 'router', mode_raw: 'router', dhcp_server_on: true, client_count: 12,
            mac: 'C8:3A:35:AA:10:01' },
          last_status_at: new Date().toISOString(), last_action: 'status', last_action_at: new Date().toISOString(),
        },
        detector: { needs_safe_ap: true, in_router_mode: true, dhcp_server_on: true, on_gateway: false },
      },
      {
        mac: 'C8:3A:35:AA:10:02', ip: '192.168.88.51', hostname: 'Tenda', vendor: 'Tenda',
        sources: ['arp'], router_mode_suspect: false, on_gateway: false,
        credential: null,
        detector: { needs_safe_ap: false, in_router_mode: false, dhcp_server_on: false, on_gateway: false },
      },
    ],
  };
}

// ─── Port Analytics ─────────────────────────────────────────────────
export function demoPortAnalytics(routerId: number): PortAnalyticsResponse {
  const router = demoRouters.find(r => r.id === routerId) ?? demoRouters[0];
  const infraAp: InfrastructureDevice = {
    port: 'ether2', mac: '2C:C8:1B:AA:10:01', name: 'Ruijie-AP-Block-A', ip: '10.10.0.2',
    board: 'RG-EW1200G', platform: 'Ruijie', version: '11.9', source: 'neighbor', last_seen: '2m',
    vendor: 'Ruijie', router_mode_suspect: false,
  };
  const infraSwitch: InfrastructureDevice = {
    port: 'ether3', mac: '48:8F:5A:BB:20:02', name: 'CRS326-Relay', ip: '10.10.0.3',
    board: 'CRS326-24G-2S+', platform: 'MikroTik', version: '7.14.2', source: 'neighbor', last_seen: '1m',
    vendor: 'MikroTik', router_mode_suspect: false,
  };
  // An AP announcing its own router identity (192.168.0.1 while the hotspot
  // subnet is 10.10.1.x). The router_mode_suspect API field is exercised here
  // but is deliberately not rendered anywhere (product decision 2026-07-24).
  const infraRouterMode: InfrastructureDevice = {
    port: 'ether6', mac: 'B4:0F:3B:CC:30:03', name: '', ip: '192.168.0.1',
    board: '', platform: '', version: '', source: 'dhcp/arp', last_seen: '4m',
    vendor: 'Tenda', router_mode_suspect: true,
  };
  const sample = (i: number, kind: DownstreamDeviceSample['kind']): DownstreamDeviceSample => ({
    mac: macs[i % macs.length],
    kind,
    name: kind === 'known_customer' ? ['John Kamau', 'Grace Wanjiku', 'Peter Ochieng'][i % 3] : kind === 'infrastructure' ? infraAp.name : '',
    ip: `10.10.1.${100 + i}`,
    last_seen: `${(i % 9) + 1}m`,
    hotspot_authorized: kind === 'known_customer',
    hotspot_bypassed: false,
    hotspot_active: kind === 'known_customer' && i % 2 === 0,
    ppp_active: false,
    device_class: kind === 'infrastructure' ? 'infrastructure' : 'customer',
    vendor: kind === 'infrastructure' ? infraAp.vendor : null,
    router_mode_suspect: false,
    ...(kind === 'known_customer'
      ? {
          customer_id: (i % 15) + 1,
          customer_status: i % 4 === 0 ? 'expired' : 'active',
          revenue_total: 1200 + (i % 5) * 850,
        }
      : {}),
  });
  const mkPort = (port: string, health: 'active' | 'silent_link' | 'down', opts: {
    bridge?: string; infra?: InfrastructureDevice[]; known?: number; connected?: number;
    hotspot?: number; unknown?: number; errors?: number; downs?: number;
  } = {}): PortAnalyticsPort => {
    const up = health !== 'down';
    const learned = health === 'active' ? (opts.known ?? 0) + (opts.unknown ?? 0) + (opts.infra?.length ?? 0) : 0;
    const warnings = health === 'silent_link'
      ? ['Link is up but the router has received 0 packets and learned no downstream MACs']
      : (opts.errors ? ['Interface errors are present'] : []);
    return {
      port, bridge: opts.bridge ?? 'bridge-hotspot', bridge_status: up ? 'in-bridge' : '',
      link: {
        up, status: up ? 'link-ok' : 'no-link', rate: up ? (port === 'ether5' ? '100Mbps' : '1Gbps') : '',
        full_duplex: up, last_link_up_time: up ? iso(2) : '', link_downs: opts.downs ?? 0,
      },
      traffic: {
        rx_byte: up ? 48_000_000_000 : 0, tx_byte: up ? 83_000_000_000 : 0,
        rx_packet: health === 'active' ? 52_000_000 : 0, tx_packet: health === 'active' ? 61_000_000 : 0,
        rx_error: opts.errors ?? 0, tx_error: 0, rx_drop: 0, tx_drop: 0,
      },
      counts: {
        learned_macs: learned,
        known_customers_seen: opts.known ?? 0,
        known_customers_connected: opts.connected ?? 0,
        hotspot_hosts_seen: opts.hotspot ?? 0,
        hotspot_authorized: opts.connected ?? 0,
        hotspot_bypassed: 0,
        active_hotspot_sessions: opts.connected ?? 0,
        active_ppp_sessions: 0,
        unknown_devices: opts.unknown ?? 0,
        infrastructure_devices: opts.infra?.length ?? 0,
      },
      health: { status: health, warnings },
      revenue: {
        total: (opts.known ?? 0) * 2400,
        today: (opts.connected ?? 0) * 50,
        this_week: (opts.connected ?? 0) * 320,
        this_month: (opts.known ?? 0) * 1100,
        paying_customers: opts.known ?? 0,
      },
      infrastructure: opts.infra ?? [],
      downstream_devices_sample: health === 'active'
        ? [
            ...Array.from({ length: Math.min(opts.known ?? 0, 5) }, (_, i) => sample(i, 'known_customer')),
            ...(opts.infra ?? []).map((d, i) => ({
              ...sample(i + 5, 'infrastructure'),
              mac: d.mac, name: d.name, ip: d.ip,
              vendor: d.vendor ?? null, router_mode_suspect: d.router_mode_suspect ?? false,
            })),
            ...Array.from({ length: Math.min(opts.unknown ?? 0, 3) }, (_, i) => sample(i + 8, 'unknown_device')),
          ]
        : [],
    };
  };
  // ether1 is the WAN uplink: up, unbridged, no downstream MACs. The backend
  // still flags it as silent_link — the frontend renders it as Uplink instead.
  const ports = [
    mkPort('ether1', 'silent_link', { bridge: '' }),
    mkPort('ether2', 'active', { infra: [infraAp], known: 19, connected: 12, hotspot: 22, unknown: 5 }),
    mkPort('ether3', 'active', { infra: [infraSwitch], known: 8, connected: 6, hotspot: 9, unknown: 2, errors: 3, downs: 2 }),
    mkPort('ether4', 'active', { bridge: 'bridge-pppoe', known: 4, connected: 3, unknown: 1 }),
    mkPort('ether5', 'silent_link', { bridge: 'bridge-pppoe' }),
    mkPort('ether6', 'active', { infra: [infraRouterMode], known: 3, connected: 2, hotspot: 4 }),
    mkPort('ether7', 'down', {}),
    mkPort('ether8', 'active', { bridge: 'bridge-pppoe', known: 5, connected: 4, unknown: 1 }),
    mkPort('ether9', 'down', { bridge: 'bridge-pppoe' }),
    mkPort('ether10', 'active', { known: 2, connected: 1, hotspot: 3, unknown: 2, downs: 1 }),
  ];
  return {
    success: true,
    router: { id: router.id, name: router.name, identity_db: router.identity, identity_live: router.identity ?? router.name, ip: router.ip_address },
    generated_at: iso(),
    cached: true,
    cache_age_seconds: 42,
    system: {
      version: '7.14.2 (stable)', board_name: 'RB4011iGS+', architecture: 'arm64', uptime: '3w2d10h',
      cpu_load: 8, free_memory: 812_000_000, total_memory: 1_073_741_824,
      free_hdd_space: 380_000_000, total_hdd_space: 512_000_000,
    },
    totals: {
      interfaces: 13, bridges: 2, bridge_ports: 9, bridge_hosts: 61, neighbors: 2,
      dhcp_leases: 48, arp_entries: 57, hotspot_hosts: 31, hotspot_authorized: 21,
      hotspot_bypassed: 2, hotspot_active: 21, ppp_active: 3, db_customers_with_mac: 15,
    },
    warnings: [
      { port: 'ether1', warnings: ['Link is up but the router has received 0 packets and learned no downstream MACs'] },
      { port: 'ether5', warnings: ['Link is up but the router has received 0 packets and learned no downstream MACs'] },
      { port: 'ether3', warnings: ['Interface errors are present'] },
    ],
    infrastructure_candidates: [infraAp, infraSwitch, infraRouterMode],
    hotspot_subnets_inferred: ['10.10.1'],
    revenue: (() => {
      const sum = (pick: (p: PortAnalyticsPort) => number) => ports.reduce((acc, p) => acc + pick(p), 0);
      const attributedTotal = sum(p => p.revenue?.total ?? 0);
      // Pre-tracking history and offline-at-payment customers stay unattributed.
      const unattributed = 14_200;
      return {
        attribution: 'recorded' as const,
        attributed_total: attributedTotal,
        attributed_today: sum(p => p.revenue?.today ?? 0),
        attributed_this_week: sum(p => p.revenue?.this_week ?? 0),
        attributed_this_month: sum(p => p.revenue?.this_month ?? 0),
        router_total: attributedTotal + unattributed,
        router_today: sum(p => p.revenue?.today ?? 0) + 200,
        router_this_week: sum(p => p.revenue?.this_week ?? 0) + 1_800,
        router_this_month: sum(p => p.revenue?.this_month ?? 0) + 6_500,
        unattributed_total: unattributed,
        unattributed_this_month: 6_500,
      };
    })(),
    ports,
  };
}

// ─── Walled Garden ──────────────────────────────────────────────────
export const demoWalledGarden: WalledGardenResponse = {
  domain_entries: [
    { '.id': '*1', 'dst-host': '*.safaricom.co.ke', action: 'allow', comment: 'M-Pesa payment' },
    { '.id': '*2', 'dst-host': '*.google.com', action: 'allow', comment: 'Captive portal redirect' },
    { '.id': '*3', 'dst-host': '*.bitwavetechnologies.com', action: 'allow', comment: 'Billing portal' },
  ],
  ip_entries: [
    { '.id': '*1', 'dst-address': '196.201.214.0/24', action: 'accept', comment: 'Safaricom M-Pesa API' },
    { '.id': '*2', 'dst-address': '41.89.12.100/32', action: 'accept', comment: 'Billing server' },
  ],
};

// ─── Router Interfaces ──────────────────────────────────────────────
export function demoRouterInterfaces(routerId: number): RouterInterfacesResponse {
  const router = demoRouters.find(r => r.id === routerId) ?? demoRouters[0];
  return {
    router_id: router.id, router_name: router.name,
    interfaces: [
      { name: 'ether1', type: 'ether', running: true, disabled: false, default_name: 'ether1', mac_address: 'AA:BB:CC:00:01:01' },
      { name: 'ether2', type: 'ether', running: true, disabled: false, default_name: 'ether2', mac_address: 'AA:BB:CC:00:01:02' },
      { name: 'ether3', type: 'ether', running: true, disabled: false, default_name: 'ether3', mac_address: 'AA:BB:CC:00:01:03' },
      { name: 'ether4', type: 'ether', running: true, disabled: false, default_name: 'ether4', mac_address: 'AA:BB:CC:00:01:04' },
      { name: 'ether5', type: 'ether', running: false, disabled: false, default_name: 'ether5', mac_address: 'AA:BB:CC:00:01:05' },
      { name: 'wlan1', type: 'wlan', running: true, disabled: false, mac_address: 'AA:BB:CC:00:02:01' },
    ],
    pppoe_ports: router.pppoe_ports ?? [],
    plain_ports: router.plain_ports ?? [],
    dual_ports: router.dual_ports ?? [],
  };
}

// ─── Load Balancing (Multi-WAN) ─────────────────────────────────────
export function demoLoadBalancingStatus(routerId: number): LoadBalancingStatus {
  return {
    success: true,
    router_id: routerId,
    enabled: false,
    config: null,
    applied_at: null,
  };
}

// ─── PPPoE Credentials ──────────────────────────────────────────────
export function demoPPPoECredentials(customerId: number): PPPoECredentials {
  const c = demoCustomers.find(cu => cu.id === customerId) ?? demoCustomers[0];
  return {
    pppoe_username: c.pppoe_username ?? `pppoe-${c.name.split(' ')[0].toLowerCase()}`,
    pppoe_password: '••••••••',
    customer_name: c.name,
    status: c.status,
  };
}

// ─── Provision Tokens ───────────────────────────────────────────────
export const demoProvisionTokens: ProvisionToken[] = [
  { id: 1, token: 'demo-prov-abc123', router_name: 'New Router', identity: 'MikroTik-New', vpn_type: 'wireguard', vpn_ip: '10.99.0.5', status: 'pending', expired: false, command: '/tool fetch url="https://isp.bitwavetechnologies.com/api/provision/demo-prov-abc123" dst-path=provision.rsc;:delay 2s;/import provision.rsc;', created_at: iso(1), provisioned_at: null, router_id: null },
  { id: 2, token: 'demo-prov-def456', router_name: 'V6 Router', identity: 'MikroTik-V6', vpn_type: 'l2tp', vpn_ip: '10.0.0.100', status: 'provisioned', expired: false, command: null, created_at: iso(3), provisioned_at: iso(2), router_id: 2 },
];

// ─── Admin Reseller Management ───────────────────────────────────────

const demoAdminResellersList = [
  {
    id: 1, email: 'acme@wifi.co.ke', organization_name: 'Acme WiFi', business_name: 'Acme Networks Ltd',
    support_phone: '+254700111222', mpesa_shortcode: '174379', created_at: iso(90),
    last_login_at: iso(0, 2), total_revenue: 245000, mpesa_revenue: 196000, total_customers: 420, active_customers: 280,
    last_payment_date: iso(0, 1), router_count: 4, unpaid_balance: 65000,
  },
  {
    id: 2, email: 'speednet@isp.co.ke', organization_name: 'SpeedNet Kenya', business_name: 'SpeedNet Solutions',
    support_phone: '+254711333444', mpesa_shortcode: '600987', created_at: iso(60),
    last_login_at: iso(1, 5), total_revenue: 182000, mpesa_revenue: 145600, total_customers: 310, active_customers: 195,
    last_payment_date: iso(0, 3), router_count: 3, unpaid_balance: 42000,
  },
  {
    id: 3, email: 'connect@fibre.ke', organization_name: 'FibreConnect', business_name: 'FibreConnect ISP Ltd',
    support_phone: '+254722555666', mpesa_shortcode: '123456', created_at: iso(45),
    last_login_at: iso(0, 8), total_revenue: 98000, mpesa_revenue: 78400, total_customers: 175, active_customers: 110,
    last_payment_date: iso(0, 6), router_count: 2, unpaid_balance: 28000,
  },
  {
    id: 4, email: 'admin@cloudwifi.ke', organization_name: 'CloudWifi', business_name: 'CloudWifi Technologies',
    support_phone: '+254733777888', mpesa_shortcode: '654321', created_at: iso(15),
    last_login_at: iso(35), total_revenue: 12000, mpesa_revenue: 9600, total_customers: 45, active_customers: 20,
    last_payment_date: iso(5), router_count: 1, unpaid_balance: 8000,
  },
];

export const demoAdminDashboard: AdminDashboard = {
  resellers: { total: 4, active_last_30_days: 3 },
  revenue: { today: 18500, today_mpesa: 14800, this_week: 95000, this_week_mpesa: 76000, this_month: 385000, this_month_mpesa: 308000, all_time: 537000, all_time_mpesa: 429600 },
  customers: { total: 950, active: 605, inactive: 345 },
  routers: { total: 10, online: 8, offline: 2 },
  top_resellers_this_month: [
    { id: 1, email: 'acme@wifi.co.ke', organization_name: 'Acme WiFi', month_revenue: 68000 },
    { id: 2, email: 'speednet@isp.co.ke', organization_name: 'SpeedNet Kenya', month_revenue: 52000 },
    { id: 3, email: 'connect@fibre.ke', organization_name: 'FibreConnect', month_revenue: 31000 },
  ],
  payouts: { total_paid: 394000, total_unpaid: 143000 },
  recent_signups: [
    { id: 4, email: 'admin@cloudwifi.ke', organization_name: 'CloudWifi', created_at: iso(15), last_login_at: iso(35) },
    { id: 3, email: 'connect@fibre.ke', organization_name: 'FibreConnect', created_at: iso(45), last_login_at: iso(0, 8) },
  ],
  generated_at: iso(0),
};

export function demoAdminResellers(params?: AdminResellersParams): AdminResellersResponse {
  let list = [...demoAdminResellersList];
  const search = params?.search;
  const filter = params?.filter;
  const sortBy = params?.sort_by;
  const sortOrder = params?.sort_order || 'desc';

  if (search) {
    const q = search.toLowerCase();
    list = list.filter(r => r.email.toLowerCase().includes(q) || r.organization_name.toLowerCase().includes(q));
  }

  if (filter) {
    const thirtyDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;
    switch (filter) {
      case 'unpaid': list = list.filter(r => r.unpaid_balance > 0); break;
      case 'paid_up': list = list.filter(r => r.unpaid_balance <= 0); break;
      case 'active': list = list.filter(r => r.last_login_at && new Date(r.last_login_at).getTime() > thirtyDaysAgo); break;
      case 'inactive': list = list.filter(r => !r.last_login_at || new Date(r.last_login_at).getTime() <= thirtyDaysAgo); break;
      case 'has_routers': list = list.filter(r => r.router_count > 0); break;
      case 'no_routers': list = list.filter(r => r.router_count === 0); break;
      case 'has_revenue': list = list.filter(r => r.total_revenue > 0); break;
      case 'no_revenue': list = list.filter(r => r.total_revenue === 0); break;
    }
  }

  const dir = sortOrder === 'asc' ? 1 : -1;
  switch (sortBy) {
    case 'unpaid_balance': list.sort((a, b) => dir * (a.unpaid_balance - b.unpaid_balance)); break;
    case 'revenue': list.sort((a, b) => dir * (a.total_revenue - b.total_revenue)); break;
    case 'mpesa_revenue': list.sort((a, b) => dir * (a.mpesa_revenue - b.mpesa_revenue)); break;
    case 'customers': list.sort((a, b) => dir * (a.active_customers - b.active_customers)); break;
    case 'router_count': list.sort((a, b) => dir * (a.router_count - b.router_count)); break;
    case 'last_login': list.sort((a, b) => dir * ((a.last_login_at ?? '').localeCompare(b.last_login_at ?? ''))); break;
    case 'created_at':
    default:
      list.sort((a, b) => dir * (a.created_at.localeCompare(b.created_at))); break;
  }

  return {
    total: list.length,
    filters_applied: {
      sort_by: sortBy || null,
      sort_order: sortOrder,
      filter: filter || null,
      search: search || null,
    },
    resellers: list,
  };
}

export function demoAdminResellerDetail(resellerId: number): AdminResellerDetail {
  const r = demoAdminResellersList.find(x => x.id === resellerId) ?? demoAdminResellersList[0];
  return {
    id: r.id, email: r.email, organization_name: r.organization_name, business_name: r.business_name,
    support_phone: r.support_phone, mpesa_shortcode: r.mpesa_shortcode,
    created_at: r.created_at, last_login_at: r.last_login_at,
    revenue: {
      today: Math.round(r.total_revenue * 0.02),
      today_mpesa: Math.round(r.mpesa_revenue * 0.02),
      this_week: Math.round(r.total_revenue * 0.12),
      this_week_mpesa: Math.round(r.mpesa_revenue * 0.12),
      this_month: Math.round(r.total_revenue * 0.35),
      this_month_mpesa: Math.round(r.mpesa_revenue * 0.35),
      all_time: r.total_revenue,
      all_time_mpesa: r.mpesa_revenue,
    },
    customers: {
      active: r.active_customers,
      inactive: r.total_customers - r.active_customers - 10,
      pending: 10,
      total: r.total_customers,
    },
    routers: Array.from({ length: r.router_count }, (_, i) => ({
      id: r.id * 100 + i + 1,
      name: `Router ${i + 1}`,
      identity: `${r.organization_name.toLowerCase().replace(/\s+/g, '-')}-r${i + 1}`,
      ip_address: `10.${r.id}.0.${i + 1}`,
      is_online: i < r.router_count - (r.id === 4 ? 1 : 0),
      last_checked_at: iso(0, i),
    })),
    recent_payments: Array.from({ length: 5 }, (_, i) => ({
      id: r.id * 1000 + i + 1,
      amount: [100, 200, 500, 50, 300][i],
      payment_method: 'mobile_money',
      customer_name: ['John Doe', 'Jane Smith', 'Peter Ouma', 'Mary Wanjiku', 'Ali Hassan'][i],
      customer_phone: `25471${String(r.id)}${String(i).padStart(6, '0')}`,
      plan_name: ['Daily 50MB', 'Weekly 1GB', 'Monthly 5GB', 'Daily 100MB', 'Weekly 3GB'][i],
      created_at: iso(0, i + 1),
    })),
    payouts: {
      total_paid: r.total_revenue - r.unpaid_balance,
      last_payout_date: iso(7),
      unpaid_balance: r.unpaid_balance,
    },
    payment_methods: [
      {
        id: r.id * 10 + 1,
        method_type: 'bank_account' as const,
        label: 'KCB Business Account',
        is_active: true,
        bank_paybill_number: '522522',
        bank_account_number: `${r.id}2345678`,
      },
      {
        id: r.id * 10 + 2,
        method_type: 'mpesa_paybill' as const,
        label: 'Safaricom Paybill',
        is_active: true,
        mpesa_paybill_number: r.mpesa_shortcode,
      },
      {
        id: r.id * 10 + 3,
        method_type: 'mpesa_paybill_with_keys' as const,
        label: 'Till Number',
        is_active: r.id !== 4,
        mpesa_shortcode: `${987654 + r.id}`,
      },
      {
        id: r.id * 10 + 4,
        method_type: 'zenopay' as const,
        label: 'ZenoPay Gateway',
        is_active: false,
        zenopay_account_id: `zen_${r.organization_name.toLowerCase().replace(/\s+/g, '_')}_${r.id}`,
      },
      {
        id: r.id * 10 + 5,
        method_type: 'mtn_momo' as const,
        label: 'MTN Uganda (Sandbox)',
        is_active: false,
        mtn_api_user: `64f8c775-6dff-45c0-93e0-39a9cd78df8${r.id}`,
        mtn_target_environment: 'sandbox',
        mtn_currency: 'EUR',
      },
    ],
  };
}

export function demoAdminResellerPayments(resellerId: number, page = 1, perPage = 50): AdminPaymentsResponse {
  const r = demoAdminResellersList.find(x => x.id === resellerId) ?? demoAdminResellersList[0];
  const totalCount = 127;
  const names = ['John Doe', 'Jane Smith', 'Peter Ouma', 'Mary Wanjiku', 'Ali Hassan', 'Grace Muthoni', 'David Kamau', 'Sarah Njeri'];
  const plans = ['Daily 50MB', 'Weekly 1GB', 'Monthly 5GB', 'Daily 100MB', 'Weekly 3GB', 'Monthly 10GB'];
  const payments = Array.from({ length: Math.min(perPage, totalCount - (page - 1) * perPage) }, (_, i) => ({
    id: r.id * 10000 + (page - 1) * perPage + i + 1,
    amount: [100, 200, 500, 50, 300, 1000, 150, 250][i % 8],
    payment_method: 'mobile_money',
    payment_reference: `SH${String(r.id)}K${String((page - 1) * perPage + i).padStart(4, '0')}`,
    customer_name: names[i % names.length],
    customer_phone: `25471${String(r.id)}${String(i).padStart(6, '0')}`,
    plan_name: plans[i % plans.length],
    created_at: iso(Math.floor(i / 5), (i % 5) + 1),
  }));
  return {
    reseller_id: r.id, page, per_page: perPage,
    total_count: totalCount, total_pages: Math.ceil(totalCount / perPage),
    summary: { total_transactions: totalCount, total_amount: 18500, mpesa_amount: 15200 },
    payments,
  };
}

export function demoAdminResellerRouters(resellerId: number): AdminRoutersResponse {
  const r = demoAdminResellersList.find(x => x.id === resellerId) ?? demoAdminResellersList[0];
  return {
    reseller_id: r.id, total: r.router_count,
    routers: Array.from({ length: r.router_count }, (_, i) => ({
      id: r.id * 100 + i + 1,
      name: `Router ${i + 1}`,
      identity: `${r.organization_name.toLowerCase().replace(/\s+/g, '-')}-r${i + 1}`,
      ip_address: `10.${r.id}.0.${i + 1}`,
      auth_method: 'DIRECT_API',
      is_online: i < r.router_count - (r.id === 4 ? 1 : 0),
      last_checked_at: iso(0, i),
      customer_count: Math.round(r.active_customers / r.router_count),
      total_revenue: Math.round(r.total_revenue / r.router_count),
    })),
  };
}

export function demoAdminPayouts(resellerId: number, page = 1, perPage = 50): AdminPayoutsResponse {
  const r = demoAdminResellersList.find(x => x.id === resellerId) ?? demoAdminResellersList[0];
  const totalPaid = r.total_revenue - r.unpaid_balance;
  const payouts = Array.from({ length: 6 }, (_, i) => ({
    id: r.id * 100 + i + 1,
    reseller_id: r.id,
    amount: Math.round(totalPaid / 6),
    payment_method: i % 2 === 0 ? 'mpesa' : 'bank',
    reference: i % 2 === 0 ? `SH${String(r.id)}PAY${String(i).padStart(3, '0')}` : `BNK-${r.id}-${i}`,
    notes: `Week ${i + 1} payout`,
    period_start: iso(42 - i * 7),
    period_end: iso(35 - i * 7),
    created_at: iso(35 - i * 7, 2),
  }));
  return {
    reseller_id: r.id, page, per_page: perPage,
    total_count: 6, total_pages: 1,
    summary: { total_payouts: 6, total_amount: totalPaid },
    payouts,
  };
}

// ─── Admin Reseller Stats (Charts) ──────────────────────────────────

/** Mirror of the backend's window metadata, so demo charts pan and label too. */
function demoChartWindow(days: number, offset: number, maxOffset: number) {
  const end = new Date(now);
  end.setDate(end.getDate() - days * offset);
  const start = new Date(end);
  start.setDate(start.getDate() - (days - 1));
  const short = (d: Date) => d.toLocaleDateString('en-GB', { month: 'short', day: '2-digit' });
  const long = (d: Date) => d.toLocaleDateString('en-GB', { month: 'short', day: '2-digit', year: 'numeric' });
  return {
    offset,
    window_start: start.toISOString().split('T')[0],
    window_end: end.toISOString().split('T')[0],
    window_label: start.getFullYear() === end.getFullYear()
      ? `${short(start)} – ${long(end)}`
      : `${long(start)} – ${long(end)}`,
    period_days: days,
    max_offset: maxOffset,
  };
}

function generateResellerStatsData(period: AdminResellerStatsPeriod, offset = 0): {
  days: number;
  revenueData: ResellerRevenueDataPoint[];
  signupData: ResellerSignupDataPoint[];
} {
  const periodDays: Record<AdminResellerStatsPeriod, number> = {
    '7d': 7, '30d': 30, '90d': 90, '1y': 365, 'all': 365,
  };
  const days = periodDays[period];
  // `all` already spans everything, so it cannot be panned.
  const shift = (period === 'all' ? 0 : Math.max(offset, 0)) * days;
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  const revenueData: ResellerRevenueDataPoint[] = [];
  const signupData: ResellerSignupDataPoint[] = [];

  const useMonthly = days > 90;
  const step = useMonthly ? 30 : (days > 30 ? 7 : 1);
  const pointCount = Math.ceil(days / step);

  for (let i = pointCount - 1; i >= 0; i--) {
    const daysAgo = i * step + shift;
    const d = new Date(now);
    d.setDate(d.getDate() - daysAgo);
    const dateKey = d.toISOString().split('T')[0];

    let label: string;
    if (useMonthly) {
      label = `${months[d.getMonth()]} ${d.getFullYear()}`;
    } else if (step === 7) {
      label = `${d.getDate()} ${months[d.getMonth()]}`;
    } else {
      label = `${d.getDate()} ${months[d.getMonth()]}`;
    }

    const baseRevenue = 8000 + Math.random() * 15000;
    const growthFactor = 1 + ((pointCount - i) / pointCount) * 0.5;
    const revenue = Math.round(baseRevenue * growthFactor * (step === 7 ? 7 : 1) * (useMonthly ? 30 : 1));
    const mpesaRatio = 0.7 + Math.random() * 0.15;

    revenueData.push({
      date: dateKey,
      label,
      revenue,
      mpesa_revenue: Math.round(revenue * mpesaRatio),
    });

    const signupBase = useMonthly ? 1 + Math.floor(Math.random() * 3) :
      step === 7 ? (Math.random() > 0.5 ? 1 : 0) :
      (Math.random() > 0.85 ? 1 : 0);
    signupData.push({
      date: dateKey,
      label,
      count: signupBase,
    });
  }

  return { days, revenueData, signupData };
}

export function demoAdminResellerStats(
  period: AdminResellerStatsPeriod = '30d',
  offset = 0,
): AdminResellerStats {
  const effectiveOffset = period === 'all' ? 0 : Math.max(offset, 0);
  const { days, revenueData, signupData } = generateResellerStatsData(period, effectiveOffset);

  const totalRevenue = revenueData.reduce((sum, d) => sum + d.revenue, 0);
  const totalMpesa = revenueData.reduce((sum, d) => sum + d.mpesa_revenue, 0);
  const totalSignups = signupData.reduce((sum, d) => sum + d.count, 0);

  return {
    period,
    ...demoChartWindow(days, effectiveOffset, period === 'all' ? 0 : 36),
    revenue_over_time: revenueData,
    signups_over_time: signupData,
    totals: {
      revenue: totalRevenue,
      mpesa_revenue: totalMpesa,
      new_resellers: totalSignups,
    },
  };
}

// ─── Lead Pipeline / CRM ─────────────────────────────────────────────

export const demoLeadSources: LeadSource[] = [
  { id: 1, name: 'Instagram', description: 'Leads from Instagram DMs and comments', is_active: true, created_at: iso(60) },
  { id: 2, name: 'TikTok', description: 'Leads from TikTok videos and comments', is_active: true, created_at: iso(60) },
  { id: 3, name: 'WhatsApp', description: 'Leads from WhatsApp messages', is_active: true, created_at: iso(60) },
  { id: 4, name: 'Referral', description: 'Referred by existing resellers', is_active: true, created_at: iso(60) },
  { id: 5, name: 'Phone Call', description: 'Called in after seeing an ad', is_active: true, created_at: iso(60) },
  { id: 6, name: 'Walk-in', description: 'Visited office in person', is_active: true, created_at: iso(60) },
  { id: 7, name: 'Website', description: 'Registered or enquired via website', is_active: true, created_at: iso(60) },
  { id: 8, name: 'Facebook', description: 'Leads from Facebook posts and groups', is_active: true, created_at: iso(60) },
  { id: 9, name: 'Other', description: 'Uncategorized sources', is_active: true, created_at: iso(60) },
];

const demoLeadsList: Lead[] = [
  {
    id: 1, name: 'John Doe', phone: '+254712345678', email: 'john@example.com',
    social_platform: 'tiktok', social_handle: '@johndoe_isp', source: 'TikTok', source_id: 2,
    source_detail: 'Commented on router setup video', stage: 'talking',
    stage_changed_at: iso(2), next_followup_at: iso(-2), notes: 'Interested in becoming a reseller in Nairobi',
    converted_user_id: null, lost_reason: null, created_at: iso(10), updated_at: iso(2),
  },
  {
    id: 2, name: 'Mary Wanjiku', phone: '+254700111222', email: 'mary@gmail.com',
    social_platform: 'instagram', social_handle: '@mary_net', source: 'Instagram', source_id: 1,
    source_detail: 'DMed asking about pricing', stage: 'new_lead',
    stage_changed_at: iso(1), next_followup_at: iso(-1), notes: 'Runs a cyber café in Thika',
    converted_user_id: null, lost_reason: null, created_at: iso(1), updated_at: iso(1),
  },
  {
    id: 3, name: 'Peter Ochieng', phone: '+254733444555', email: null,
    social_platform: 'whatsapp', social_handle: null, source: 'WhatsApp', source_id: 3,
    source_detail: null, stage: 'contacted',
    stage_changed_at: iso(3), next_followup_at: iso(-1), notes: null,
    converted_user_id: null, lost_reason: null, created_at: iso(5), updated_at: iso(3),
  },
  {
    id: 4, name: 'Alice Muthoni', phone: '+254711222333', email: 'alice@ispke.co.ke',
    social_platform: null, social_handle: null, source: 'Referral', source_id: 4,
    source_detail: 'Referred by Reseller #12 (James)', stage: 'installation_help',
    stage_changed_at: iso(1), next_followup_at: iso(0), notes: 'Needs help configuring MikroTik',
    converted_user_id: null, lost_reason: null, created_at: iso(14), updated_at: iso(1),
  },
  {
    id: 5, name: 'Mike Reseller', phone: '+254700555666', email: 'mike@example.com',
    social_platform: 'tiktok', social_handle: '@mike_wifi', source: 'TikTok', source_id: 2,
    source_detail: 'Saw video on earning with WiFi', stage: 'talking',
    stage_changed_at: iso(8), next_followup_at: null, notes: 'Has 3 apartments, wants to offer WiFi',
    converted_user_id: null, lost_reason: null, created_at: iso(14), updated_at: iso(8),
  },
  {
    id: 6, name: 'Sarah Kimani', phone: '+254722333444', email: 'sarah.k@gmail.com',
    social_platform: 'facebook', social_handle: null, source: 'Facebook', source_id: 8,
    source_detail: 'Commented on ISP reseller group', stage: 'signed_up',
    stage_changed_at: iso(3), next_followup_at: null, notes: 'Converted after 2 calls',
    converted_user_id: 15, lost_reason: null, created_at: iso(20), updated_at: iso(3),
  },
  {
    id: 7, name: 'David Njoroge', phone: '+254711666777', email: 'david.n@hotmail.com',
    social_platform: null, social_handle: null, source: 'Phone Call', source_id: 5,
    source_detail: 'Called after seeing a flyer', stage: 'paying',
    stage_changed_at: iso(5), next_followup_at: null, notes: 'Happy customer, paying monthly',
    converted_user_id: 8, lost_reason: null, created_at: iso(45), updated_at: iso(5),
  },
  {
    id: 8, name: 'Grace Achieng', phone: '+254733888999', email: 'grace@achieng.co.ke',
    social_platform: 'instagram', social_handle: '@grace_connects', source: 'Instagram', source_id: 1,
    source_detail: 'Responded to story ad', stage: 'paying',
    stage_changed_at: iso(10), next_followup_at: null, notes: 'Running in Kisumu',
    converted_user_id: 10, lost_reason: null, created_at: iso(60), updated_at: iso(10),
  },
  {
    id: 9, name: 'Kevin Omondi', phone: '+254700123456', email: null,
    social_platform: 'tiktok', social_handle: '@kevin_tech', source: 'TikTok', source_id: 2,
    source_detail: null, stage: 'lost',
    stage_changed_at: iso(7), next_followup_at: null, notes: null,
    converted_user_id: null, lost_reason: 'Went with a competitor', created_at: iso(30), updated_at: iso(7),
  },
  {
    id: 10, name: 'Faith Nyambura', phone: '+254722111222', email: 'faith@example.com',
    social_platform: 'whatsapp', social_handle: null, source: 'Referral', source_id: 4,
    source_detail: 'Friend of Grace Achieng', stage: 'new_lead',
    stage_changed_at: iso(0), next_followup_at: iso(-1), notes: 'Just reached out today',
    converted_user_id: null, lost_reason: null, created_at: iso(0), updated_at: iso(0),
  },
  {
    id: 11, name: 'Brian Kipchoge', phone: '+254733222111', email: 'brian@kipchoge.net',
    social_platform: null, social_handle: null, source: 'Walk-in', source_id: 6,
    source_detail: 'Walked into Nairobi office', stage: 'contacted',
    stage_changed_at: iso(2), next_followup_at: iso(0, 4), notes: 'Interested but unsure about costs',
    converted_user_id: null, lost_reason: null, created_at: iso(4), updated_at: iso(2),
  },
  {
    id: 12, name: 'Jane Wambui', phone: '+254712345999', email: null,
    social_platform: 'instagram', social_handle: '@jane_wambui', source: 'Instagram', source_id: 1,
    source_detail: 'Reel about ISP business', stage: 'talking',
    stage_changed_at: iso(14), next_followup_at: null, notes: 'Was very keen but went quiet',
    converted_user_id: null, lost_reason: null, created_at: iso(21), updated_at: iso(14),
  },
  {
    id: 13, name: 'Tom Mwangi', phone: '+254700987654', email: 'tom.m@gmail.com',
    social_platform: null, social_handle: null, source: 'Referral', source_id: 4,
    source_detail: 'Referred by David Njoroge', stage: 'paying',
    stage_changed_at: iso(15), next_followup_at: null, notes: 'Solid reseller in Nakuru',
    converted_user_id: 22, lost_reason: null, created_at: iso(90), updated_at: iso(15),
  },
  {
    id: 14, name: 'Lucy Chebet', phone: '+254711999888', email: 'lucy@example.com',
    social_platform: 'facebook', social_handle: null, source: 'Facebook', source_id: 8,
    source_detail: null, stage: 'churned',
    stage_changed_at: iso(5), next_followup_at: null, notes: 'Stopped paying after 2 months',
    converted_user_id: 18, lost_reason: 'Too expensive', created_at: iso(75), updated_at: iso(5),
  },
  {
    id: 15, name: 'Hassan Ali', phone: '+254733555444', email: 'hassan@ali.co.ke',
    social_platform: 'whatsapp', social_handle: null, source: 'WhatsApp', source_id: 3,
    source_detail: 'Found us on WhatsApp status', stage: 'new_lead',
    stage_changed_at: iso(0), next_followup_at: null, notes: 'Mombasa-based, wants to start ISP',
    converted_user_id: null, lost_reason: null, created_at: iso(0), updated_at: iso(0),
  },
];

const demoLeadActivitiesMap: Record<number, LeadActivity[]> = {
  1: [
    { id: 5, activity_type: 'call', description: 'Called to discuss pricing, agreed on Silver plan', old_stage: null, new_stage: null, created_at: iso(2, 1) },
    { id: 4, activity_type: 'stage_change', description: 'Had first call, very interested', old_stage: 'contacted', new_stage: 'talking', created_at: iso(2) },
    { id: 3, activity_type: 'dm', description: 'Sent intro DM on TikTok', old_stage: null, new_stage: null, created_at: iso(8) },
    { id: 2, activity_type: 'stage_change', description: 'Reached out via TikTok DM', old_stage: 'new_lead', new_stage: 'contacted', created_at: iso(8) },
    { id: 1, activity_type: 'stage_change', description: 'Lead created', old_stage: null, new_stage: 'new_lead', created_at: iso(10) },
  ],
  4: [
    { id: 12, activity_type: 'stage_change', description: 'Helping with router config', old_stage: 'talking', new_stage: 'installation_help', created_at: iso(1) },
    { id: 11, activity_type: 'meeting', description: 'Virtual meeting to demo setup', old_stage: null, new_stage: null, created_at: iso(3) },
    { id: 10, activity_type: 'stage_change', description: 'Started talking about plans', old_stage: 'contacted', new_stage: 'talking', created_at: iso(5) },
    { id: 9, activity_type: 'call', description: 'Intro call from referral', old_stage: null, new_stage: null, created_at: iso(12) },
    { id: 8, activity_type: 'stage_change', description: 'Lead created via referral', old_stage: null, new_stage: 'new_lead', created_at: iso(14) },
  ],
};

const demoLeadFollowUpsMap: Record<number, LeadFollowUp[]> = {
  1: [
    { id: 1, title: 'Call back about router installation', due_at: iso(-2), is_completed: false, completed_at: null, created_at: iso(2) },
  ],
  2: [
    { id: 2, title: 'Send pricing info via DM', due_at: iso(-1), is_completed: false, completed_at: null, created_at: iso(1) },
  ],
  3: [
    { id: 3, title: 'Follow up on WhatsApp message', due_at: iso(-1), is_completed: false, completed_at: null, created_at: iso(3) },
  ],
  4: [
    { id: 4, title: 'Check if MikroTik is configured', due_at: iso(0), is_completed: false, completed_at: null, created_at: iso(1) },
    { id: 5, title: 'Initial call completed', due_at: iso(12), is_completed: true, completed_at: iso(12), created_at: iso(14) },
  ],
  11: [
    { id: 6, title: 'Send cost breakdown email', due_at: iso(0, 4), is_completed: false, completed_at: null, created_at: iso(2) },
  ],
};

export function demoLeadDetail(id: number): LeadDetail | null {
  const lead = demoLeadsList.find(l => l.id === id);
  if (!lead) return null;
  return {
    ...lead,
    activities: demoLeadActivitiesMap[id] || [
      { id: 100 + id, activity_type: 'stage_change', description: 'Lead created', old_stage: null, new_stage: lead.stage, created_at: lead.created_at },
    ],
    follow_ups: demoLeadFollowUpsMap[id] || [],
  };
}

export function demoLeadsListResponse(params?: {
  stage?: LeadStage;
  source_id?: number;
  search?: string;
  page?: number;
  per_page?: number;
}): LeadsListResponse {
  let filtered = [...demoLeadsList];

  if (params?.stage) filtered = filtered.filter(l => l.stage === params.stage);
  if (params?.source_id) filtered = filtered.filter(l => l.source_id === params.source_id);
  if (params?.search) {
    const q = params.search.toLowerCase();
    filtered = filtered.filter(l =>
      l.name.toLowerCase().includes(q) ||
      phoneMatches(l.phone, q) ||
      (l.email && l.email.toLowerCase().includes(q)) ||
      (l.social_handle && l.social_handle.toLowerCase().includes(q))
    );
  }

  const page = params?.page || 1;
  const perPage = params?.per_page || 50;
  const start = (page - 1) * perPage;
  const paged = filtered.slice(start, start + perPage);

  return { total: filtered.length, page, per_page: perPage, leads: paged };
}

export const demoLeadPipelineSummary: LeadPipelineSummary = {
  stages: {
    new_lead: demoLeadsList.filter(l => l.stage === 'new_lead').length,
    contacted: demoLeadsList.filter(l => l.stage === 'contacted').length,
    talking: demoLeadsList.filter(l => l.stage === 'talking').length,
    installation_help: demoLeadsList.filter(l => l.stage === 'installation_help').length,
    signed_up: demoLeadsList.filter(l => l.stage === 'signed_up').length,
    paying: demoLeadsList.filter(l => l.stage === 'paying').length,
    churned: demoLeadsList.filter(l => l.stage === 'churned').length,
    lost: demoLeadsList.filter(l => l.stage === 'lost').length,
  },
  total: demoLeadsList.length,
};

export const demoLeadPipelineStats: LeadPipelineStats = {
  total_leads: 41,
  active_pipeline: 18,
  conversion_rate: 39.0,
  loss_rate: 17.1,
  by_stage: { new_lead: 5, contacted: 3, talking: 8, installation_help: 2, signed_up: 4, paying: 12, churned: 1, lost: 6 },
  by_source: {
    'TikTok': { total: 12, converted: 5, conversion_rate: 41.7 },
    'Instagram': { total: 15, converted: 4, conversion_rate: 26.7 },
    'Referral': { total: 8, converted: 6, conversion_rate: 75.0 },
    'WhatsApp': { total: 6, converted: 1, conversion_rate: 16.7 },
  },
  funnel: [
    { stage: 'new_lead', reached: 35, percent_of_total: 85.4, dropped_off: 0, drop_off_percent: 0 },
    { stage: 'contacted', reached: 30, percent_of_total: 73.2, dropped_off: 5, drop_off_percent: 14.3 },
    { stage: 'talking', reached: 27, percent_of_total: 65.9, dropped_off: 3, drop_off_percent: 10.0 },
    { stage: 'installation_help', reached: 19, percent_of_total: 46.3, dropped_off: 8, drop_off_percent: 29.6 },
    { stage: 'signed_up', reached: 17, percent_of_total: 41.5, dropped_off: 2, drop_off_percent: 10.5 },
    { stage: 'paying', reached: 13, percent_of_total: 31.7, dropped_off: 4, drop_off_percent: 23.5 },
  ],
  avg_days_in_stage: { new_lead: 2.3, contacted: 4.1, talking: 8.5, installation_help: 3.2, signed_up: 6.0 },
  health: {
    stale_leads: 4,
    no_followup_scheduled: 7,
    overdue_followups: 2,
    stale_lead_previews: [
      { id: 12, name: 'Jane Wambui', stage: 'talking', days_since_update: 14, phone: '+254712345999' },
      { id: 5, name: 'Mike Reseller', stage: 'talking', days_since_update: 8, phone: '+254700555666' },
    ],
  },
  advice: [
    { priority: 'high', category: 'follow_up', title: '4 lead(s) have gone cold', detail: 'You have 4 leads in active stages with no update for 7+ days. These are at high risk of being lost. Reach out today.' },
    { priority: 'high', category: 'funnel', title: 'Biggest drop-off: 29.6% lost before "Installation Help"', detail: '29.6% of leads in conversation don\'t move to installation. They may be unsure about the technical side. Create a simple guide or short video showing how easy setup is.' },
    { priority: 'medium', category: 'follow_up', title: '7 active lead(s) with no follow-up scheduled', detail: 'Every active lead should have a next step. Schedule follow-ups so nothing slips through the cracks.' },
    { priority: 'low', category: 'source', title: 'Best source: Referral (75.0% conversion)', detail: '"Referral" converts at 75.0% (6 of 8 leads). Consider doubling down on this channel.' },
  ],
};

export function demoUpcomingFollowUps(days = 7): FollowUpsResponse {
  const cutoff = new Date(now);
  cutoff.setDate(cutoff.getDate() + days);
  const allFollowups: UpcomingFollowUp[] = [];

  for (const lead of demoLeadsList) {
    const fups = demoLeadFollowUpsMap[lead.id];
    if (!fups) continue;
    for (const f of fups) {
      if (f.is_completed) continue;
      const dueDate = new Date(f.due_at);
      if (dueDate <= cutoff) {
        allFollowups.push({
          id: f.id, title: f.title, due_at: f.due_at,
          is_overdue: dueDate < now,
          lead_id: lead.id, lead_name: lead.name, lead_stage: lead.stage,
          created_at: f.created_at,
        });
      }
    }
  }

  allFollowups.sort((a, b) => new Date(a.due_at).getTime() - new Date(b.due_at).getTime());
  return { followups: allFollowups, total: allFollowups.length };
}

// ─── Payment methods (reseller settings) ────────────────────────────
export const demoPaymentMethods: import('./types').PaymentMethodConfig[] = [
  {
    id: 1, user_id: 0, method_type: 'mpesa_paybill', label: 'Safaricom Paybill',
    is_active: true, mpesa_paybill_number: '600000',
    created_at: iso(50), updated_at: iso(2),
  },
  {
    id: 2, user_id: 0, method_type: 'bank_account', label: 'KCB Business Account',
    is_active: true, bank_paybill_number: '522522', bank_account_number: '1234567890',
    created_at: iso(45), updated_at: iso(5),
  },
  {
    id: 3, user_id: 0, method_type: 'mpesa_paybill_with_keys', label: 'Till Number',
    is_active: false, mpesa_shortcode: '987654',
    created_at: iso(20), updated_at: iso(20),
  },
  {
    id: 4, user_id: 0, method_type: 'fapshi', label: 'Cameroon Mobile Money',
    is_active: true, fapshi_api_user: '********-demo',
    fapshi_api_key: '********-demo', fapshi_environment: 'sandbox',
    created_at: iso(10), updated_at: iso(1),
  },
];

// ─── Reseller-wide top usage (FUP) ──────────────────────────────────
export function demoResellerTopUsage(limit = 20): import('./types').ResellerTopUsageEntry[] {
  const trackedCustomers = demoCustomers.filter(c => c.connection_type === 'pppoe' || c.connection_type === 'hotspot');
  const entries = trackedCustomers.slice(0, limit).map((c, i) => {
    const cap = c.plan.name.includes('Business') ? 200_000 : 100_000;
    const totalMb = Math.floor(cap * (0.3 + Math.random() * 0.85));
    const connectionType = c.connection_type ?? 'hotspot';
    return {
      customer_id: c.id,
      customer_name: c.name,
      connection_type: connectionType,
      pppoe_username: connectionType === 'pppoe'
        ? (c.pppoe_username ?? `pppoe-${c.name.split(' ')[0].toLowerCase()}`)
        : null,
      identifier: connectionType === 'pppoe'
        ? (c.pppoe_username ?? `pppoe-${c.name.split(' ')[0].toLowerCase()}`)
        : c.mac_address,
      plan_name: c.plan.name,
      cap_mb: cap,
      total_mb: totalMb,
      percent_used: Math.round((totalMb / cap) * 100),
      fup_active: totalMb > cap,
    };
  });
  return entries.sort((a, b) => b.total_mb - a.total_mb).slice(0, limit);
}

// ─── Demo reseller users available for backfill ─────────────────────
const demoBackfillCandidates: Array<{
  user_id: number;
  email: string | null;
  name: string;
  stage: LeadStage;
  reason: string;
  signup_date: string;
}> = [
  { user_id: 101, email: 'active@demo-isp.co', name: 'Active Networks', stage: 'paying', reason: 'subscription.status=active, has completed payments', signup_date: iso(45).slice(0, 10) },
  { user_id: 102, email: 'cityfiber@demo-isp.co', name: 'CityFiber Solutions', stage: 'paying', reason: 'subscription.status=active, has completed payments', signup_date: iso(38).slice(0, 10) },
  { user_id: 103, email: 'speedlink@demo-isp.co', name: 'SpeedLink ISP', stage: 'paying', reason: 'has completed payments', signup_date: iso(30).slice(0, 10) },
  { user_id: 104, email: 'suspended@demo-isp.co', name: 'Old Towers Net', stage: 'churned', reason: 'subscription.status=suspended, has completed payments', signup_date: iso(120).slice(0, 10) },
  { user_id: 105, email: 'techsetup@demo-isp.co', name: 'Tech Setup Kenya', stage: 'installation_help', reason: 'has 2 router(s), no paying signal', signup_date: iso(14).slice(0, 10) },
  { user_id: 106, email: 'startup@demo-isp.co', name: 'Startup Reseller', stage: 'installation_help', reason: 'has 1 customer record, no paying signal', signup_date: iso(10).slice(0, 10) },
  { user_id: 107, email: 'newjoin1@demo-isp.co', name: 'New Join Networks', stage: 'signed_up', reason: 'registered, no routers/customers/payments yet', signup_date: iso(6).slice(0, 10) },
  { user_id: 108, email: 'newjoin2@demo-isp.co', name: 'Fresh Fiber', stage: 'signed_up', reason: 'registered, no routers/customers/payments yet', signup_date: iso(4).slice(0, 10) },
  { user_id: 109, email: 'newjoin3@demo-isp.co', name: 'Hello Net', stage: 'signed_up', reason: 'registered, no routers/customers/payments yet', signup_date: iso(2).slice(0, 10) },
];

let demoBackfillLeadCounter = 1000;

export function demoBackfillLeads(req: LeadBackfillRequest = {}): LeadBackfillResponse {
  const since = req.since && req.since !== 'all' ? req.since : null;
  const dryRun = !!req.dry_run;

  let candidates = demoBackfillCandidates;
  if (since) {
    candidates = candidates.filter(c => c.signup_date >= since);
  }

  const stageCounts: Partial<Record<LeadStage, number>> = {};
  const items: LeadBackfillItem[] = candidates.map(c => {
    stageCounts[c.stage] = (stageCounts[c.stage] || 0) + 1;
    return {
      user_id: c.user_id,
      email: c.email,
      name: c.name,
      stage: c.stage,
      reason: c.reason,
      signup_date: c.signup_date,
      lead_id: dryRun ? null : ++demoBackfillLeadCounter,
    };
  });

  const count = items.length;
  const message = dryRun
    ? `Dry run — ${count} reseller(s) would be backfilled.`
    : `Backfill complete — ${count} lead(s) created.`;

  return {
    since,
    dry_run: dryRun,
    admin_owner_id: 1,
    admin_owner_email: 'admin@demo-isp.co',
    source_id: 7,
    source_name: 'Website',
    candidates: count,
    leads_created: dryRun ? 0 : count,
    stage_counts: stageCounts,
    items,
    message,
  };
}

// ─── Shop Demo Data ──────────────────────────────────────────────────

export const demoShopProducts: ShopProduct[] = [
  {
    id: 1,
    name: 'MikroTik hAP ac²',
    description: 'The hAP ac² is MikroTik\'s flagship home and small-office dual-band wireless router. With five Gigabit Ethernet ports, concurrent 2.4 GHz and 5 GHz radios, and built-in USB for 3G/4G backup, it delivers enterprise-grade reliability at an accessible price point. Runs RouterOS for full ISP-grade configuration.',
    price: 4500.00,
    stock_quantity: 18,
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/9/92/MikroTik_hAP_ac2.jpg',
    category: 'Routers',
    is_active: true,
    created_at: iso(30),
    sku: 'RBD52G-5HacD2HnD-TC',
    brand: 'MikroTik',
    rating: 4.8,
    review_count: 47,
    warranty_months: 12,
    original_price: 5200.00,
    tags: ['bestseller', 'dual-band'],
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/9/92/MikroTik_hAP_ac2.jpg',
      'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80',
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
    ],
    highlights: [
      '2.4 GHz + 5 GHz concurrent dual-band Wi-Fi (AC1200)',
      '5× Gigabit Ethernet ports (1 WAN + 4 LAN)',
      'USB port for 3G/4G modem backup',
      'RouterOS v7 — full ISP-grade control',
    ],
    specifications: [
      { label: 'CPU', value: 'IPQ-4018 488–896 MHz quad-core (auto)' },
      { label: 'RAM', value: '128 MB' },
      { label: 'Storage', value: '16 MB Flash' },
      { label: 'Ethernet Ports', value: '5× 10/100/1000 Mbps' },
      { label: 'Wi-Fi Standards', value: '802.11a/b/g/n/ac' },
      { label: '2.4 GHz Max Speed', value: '300 Mbps' },
      { label: '5 GHz Max Speed', value: '867 Mbps' },
      { label: 'Antennas', value: '2× internal dual-band (2.5 dBi each)' },
      { label: 'USB', value: '1× USB Type-A (max 1A)' },
      { label: 'Operating System', value: 'RouterOS v7 (Level 4)' },
      { label: 'Power Input', value: '12–30V DC jack / Passive PoE 18–28V' },
      { label: 'Power Consumption', value: '21W max (16W without modem)' },
      { label: 'Dimensions', value: '34 × 119 × 98 mm' },
      { label: 'Operating Temp', value: '−40°C to +50°C' },
    ],
  },
  {
    id: 2,
    name: 'MikroTik RB750Gr3 hEX',
    description: 'The hEX is a five-port Gigabit Ethernet router for locations where wireless connectivity is not required. An affordable option for SOHO or small-office routing with dual-core 880 MHz CPU and full RouterOS feature set including PPPoE, OSPF, BGP, and MPLS.',
    price: 3800.00,
    stock_quantity: 24,
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/9/92/MikroTik_hAP_ac2.jpg',
    category: 'Routers',
    is_active: true,
    created_at: iso(25),
    sku: 'RB750Gr3',
    brand: 'MikroTik',
    rating: 4.7,
    review_count: 63,
    warranty_months: 12,
    tags: ['popular', 'wired'],
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/9/92/MikroTik_hAP_ac2.jpg',
      'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80',
    ],
    highlights: [
      '5× Gigabit Ethernet ports — no Wi-Fi, pure wired speed',
      'Dual-core 880 MHz CPU — handles BGP full table',
      'USB port for 3G/4G backup modem',
      'Full RouterOS v7 — BGP, OSPF, MPLS, PPPoE ready',
    ],
    specifications: [
      { label: 'CPU', value: '880 MHz dual-core (MIPS)' },
      { label: 'RAM', value: '256 MB DDR3' },
      { label: 'Storage', value: '16 MB NAND' },
      { label: 'Ethernet Ports', value: '5× 10/100/1000 Mbps' },
      { label: 'USB', value: '1× USB 3.0' },
      { label: 'Operating System', value: 'RouterOS v7 (Level 4)' },
      { label: 'Power Input', value: '8–30V DC or Passive PoE' },
      { label: 'Power Consumption', value: '7W max' },
      { label: 'Dimensions', value: '113 × 89 × 28 mm' },
      { label: 'Operating Temp', value: '−40°C to +70°C' },
    ],
  },
  {
    id: 3,
    name: 'TP-Link TL-WR841N',
    description: '300 Mbps wireless N router — the most affordable entry-level option for home hotspot setups. Built-in 2× fixed antennas and four LAN ports make it ideal for deploying small hotspot zones for cafés, shops, and rental houses.',
    price: 1800.00,
    stock_quantity: 32,
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/TP-Link_WR841ND_WiFi_router_transparent.png',
    category: 'Routers',
    is_active: true,
    created_at: iso(22),
    sku: 'TL-WR841N-V14',
    brand: 'TP-Link',
    rating: 4.2,
    review_count: 134,
    warranty_months: 12,
    tags: ['budget', 'hotspot'],
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/a/a0/TP-Link_WR841ND_WiFi_router_transparent.png',
      'https://images.unsplash.com/photo-1593640408182-31c228b56028?w=800&q=80',
    ],
    highlights: [
      '300 Mbps Wi-Fi on 2.4 GHz band',
      '1× WAN + 4× LAN Fast Ethernet ports',
      'Works with all ISP hotspot billing systems',
      'Budget-friendly — ideal for hotspot resellers',
    ],
    specifications: [
      { label: 'Wi-Fi Standard', value: '802.11b/g/n (Wi-Fi 4)' },
      { label: 'Max Wi-Fi Speed', value: '300 Mbps (2.4 GHz)' },
      { label: 'Antennas', value: '2× fixed omni' },
      { label: 'Ethernet Ports', value: '1× WAN + 4× LAN (100 Mbps)' },
      { label: 'Power Input', value: '9V DC 0.6A' },
      { label: 'Dimensions', value: '173 × 118 × 33 mm' },
      { label: 'Operating Temp', value: '0°C to +40°C' },
    ],
  },
  {
    id: 4,
    name: 'CAT6 UTP Outdoor Cable (305 m)',
    description: 'Full 305-metre spool of CAT6 UTP outdoor-rated cable. Gel-filled core with UV-resistant jacket — designed for aerial or direct-burial runs between buildings and towers. Suitable for structured cabling in ISP last-mile deployments.',
    price: 3800.00,
    stock_quantity: 15,
    image_url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
    category: 'Cables',
    is_active: true,
    created_at: iso(20),
    sku: 'CAT6-OUT-305M',
    brand: 'Generic ISP Grade',
    rating: 4.6,
    review_count: 29,
    warranty_months: 6,
    tags: ['outdoor', 'bulk'],
    images: [
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
      'https://images.unsplash.com/photo-1620921592128-c68862d6e3af?w=800&q=80',
    ],
    highlights: [
      '305 m full spool — no splices needed',
      'UV-resistant outdoor-rated jacket',
      'Gel-filled for moisture protection',
      'Supports 1 Gbps up to 100 m runs',
    ],
    specifications: [
      { label: 'Cable Type', value: 'CAT6 UTP (Unshielded)' },
      { label: 'Length per Spool', value: '305 metres' },
      { label: 'Conductor', value: '23 AWG solid bare copper' },
      { label: 'Jacket', value: 'UV-resistant PE outdoor' },
      { label: 'Max Data Rate', value: '1 Gbps @ 100 m' },
      { label: 'Bandwidth', value: '250 MHz' },
      { label: 'Temperature', value: '-20°C to +60°C' },
      { label: 'Color', value: 'Black' },
    ],
  },
  {
    id: 5,
    name: 'CAT6 Ethernet Patch Cable (20 m)',
    description: 'Pre-made CAT6 UTP patch cable, 20 metres. Snagless RJ45 connectors both ends. Suitable for indoor structured cabling between routers, switches, and equipment racks.',
    price: 650.00,
    stock_quantity: 80,
    image_url: 'https://images.unsplash.com/photo-1620921592128-c68862d6e3af?w=800&q=80',
    category: 'Cables',
    is_active: true,
    created_at: iso(18),
    sku: 'CAT6-PATCH-20M',
    brand: 'Generic ISP Grade',
    rating: 4.4,
    review_count: 87,
    warranty_months: 6,
    images: [
      'https://images.unsplash.com/photo-1620921592128-c68862d6e3af?w=800&q=80',
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
    ],
    highlights: [
      'Pre-terminated — plug and play',
      'Snagless RJ45 boots both ends',
      'Supports Gigabit (1000BASE-T)',
      'Indoor use — PVC jacket',
    ],
    specifications: [
      { label: 'Cable Type', value: 'CAT6 UTP' },
      { label: 'Length', value: '20 metres' },
      { label: 'Max Data Rate', value: '1 Gbps' },
      { label: 'Connectors', value: 'RJ45 snagless both ends' },
      { label: 'Color', value: 'Blue' },
    ],
  },
  {
    id: 6,
    name: 'Ubiquiti NanoStation loco M5',
    description: 'The NanoStation loco M5 is a compact 5 GHz 13 dBi airMAX CPE ideal for point-to-point links up to 15 km and WISP last-mile deployments. Features Ubiquiti\'s airMAX TDMA protocol for real-time outdoor performance in dense RF environments.',
    price: 6800.00,
    stock_quantity: 9,
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/4/43/Ubiquiti_NanoStation_M5_P1110402.jpg',
    category: 'CPE',
    is_active: true,
    created_at: iso(14),
    sku: 'LOCOM5',
    brand: 'Ubiquiti',
    rating: 4.7,
    review_count: 38,
    warranty_months: 12,
    tags: ['wisp', 'long-range'],
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/4/43/Ubiquiti_NanoStation_M5_P1110402.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Ubiquiti_NanoStation_M5_P1110402.jpg/960px-Ubiquiti_NanoStation_M5_P1110402.jpg',
      'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&q=80',
    ],
    highlights: [
      '5 GHz airMAX CPE — up to 15+ km link range',
      '13 dBi dual-linear polarisation built-in antenna',
      'Passive PoE powered — single cable install',
      'IP65 weatherproof, rated to −30°C/+75°C',
    ],
    specifications: [
      { label: 'Processor', value: 'Atheros MIPS 24KC 400 MHz' },
      { label: 'RAM', value: '32 MB SDRAM' },
      { label: 'Flash', value: '8 MB' },
      { label: 'Frequency', value: '5170–5875 MHz' },
      { label: 'Gain', value: '13 dBi' },
      { label: 'Beamwidth', value: '45° H / 45° V / 45° Elevation' },
      { label: 'Cross-pol Isolation', value: '20 dB min.' },
      { label: 'Max Throughput', value: '150+ Mbps' },
      { label: 'Ethernet', value: '1× 10/100 Mbps RJ45 (PoE-in)' },
      { label: 'Power', value: '24V 0.5A Passive PoE (adapter included)' },
      { label: 'Max Power Consumption', value: '5.5W' },
      { label: 'Dimensions', value: '161 × 31 × 80 mm' },
      { label: 'Weight', value: '180 g' },
      { label: 'Weatherproofing', value: 'IP65 UV-stabilised plastic' },
      { label: 'Operating Temp', value: '−30°C to +75°C' },
      { label: 'Wind Resistance', value: '200 km/h' },
    ],
  },
  {
    id: 7,
    name: 'TP-Link TL-SG1024D 24-Port Gigabit Switch',
    description: 'Unmanaged 24-port Gigabit desktop/rack switch. Auto-negotiation on all ports, steel housing, and fanless design for silent operation in server rooms and network closets. Plug-and-play — no configuration needed.',
    price: 7200.00,
    stock_quantity: 7,
    image_url: 'https://images.unsplash.com/photo-1597733336794-12d05021d510?w=800&q=80',
    category: 'Switches',
    is_active: true,
    created_at: iso(10),
    sku: 'TL-SG1024D',
    brand: 'TP-Link',
    rating: 4.5,
    review_count: 52,
    warranty_months: 36,
    tags: ['rack-mount', 'gigabit'],
    images: [
      'https://images.unsplash.com/photo-1597733336794-12d05021d510?w=800&q=80',
      'https://images.unsplash.com/photo-1639322537504-6427a16b0a28?w=800&q=80',
    ],
    highlights: [
      '24× Gigabit RJ45 ports — full wire speed',
      'Fanless & silent — rackmount or desktop',
      'Plug-and-play — no configuration needed',
      '48 Gbps switching capacity',
    ],
    specifications: [
      { label: 'Ports', value: '24× 10/100/1000 Mbps RJ45' },
      { label: 'Switching Capacity', value: '48 Gbps' },
      { label: 'Forwarding Rate', value: '35.7 Mpps' },
      { label: 'MAC Table', value: '8,000 entries' },
      { label: 'Jumbo Frames', value: '10 KB' },
      { label: 'Management', value: 'Unmanaged (plug-and-play)' },
      { label: 'Rackmount', value: '1U, 19" rack (ears included)' },
      { label: 'Power', value: 'Internal, 100–240V AC 50/60 Hz' },
      { label: 'Power Consumption', value: '13.62W max' },
      { label: 'Operating Temp', value: '0°C to +40°C' },
      { label: 'Dimensions', value: '294 × 180 × 44 mm (438 mm with rack ears)' },
    ],
  },
  {
    id: 8,
    name: 'RJ45 Professional Crimping Kit',
    description: 'All-in-one kit for field cable termination: professional ratcheting crimping tool, cable stripper, cable tester, and 100× RJ45 CAT5e/6 connectors. Ideal for ISP technicians doing on-site installations and cable runs.',
    price: 1400.00,
    stock_quantity: 14,
    image_url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    category: 'Tools',
    is_active: true,
    created_at: iso(12),
    sku: 'CRIMP-KIT-PRO',
    brand: 'Professional Grade',
    rating: 4.6,
    review_count: 41,
    warranty_months: 6,
    tags: ['field-kit'],
    images: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80',
    ],
    highlights: [
      'Ratcheting crimper — perfect terminations every time',
      'Includes 100× RJ45 CAT5e/6 connectors',
      'Built-in cable tester — verify each run on-site',
      'Durable carry pouch included',
    ],
    specifications: [
      { label: 'Crimper Type', value: 'Ratcheting, 8P8C (RJ45)' },
      { label: 'Connectors Included', value: '100× RJ45 CAT5e/6' },
      { label: 'Tester', value: 'Yes — 8-wire continuity tester' },
      { label: 'Compatible Cable', value: 'CAT5 / CAT5e / CAT6 UTP/STP' },
      { label: 'Tool Material', value: 'Hardened steel + ABS grip' },
      { label: 'Includes', value: 'Crimper, stripper, tester, 100 RJ45s, pouch' },
    ],
  },
  {
    id: 9,
    name: 'MikroTik CCR2004-1G-12S+2XS',
    description: 'The Cloud Core Router 2004 is a high-performance ISP-grade core router with 12× SFP+ 10G ports and 2× 25G SFP28. Powered by a quad-core 1.7 GHz ARM Cortex-A72 processor and 4 GB RAM, it handles full BGP routing tables and multi-gigabit NAT at line rate.',
    price: 98000.00,
    stock_quantity: 3,
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Mikrotik_RB2011UiAS-RM_%2819174658945%29.jpg',
    category: 'Routers',
    is_active: true,
    created_at: iso(8),
    sku: 'CCR2004-1G-12S+2XS',
    brand: 'MikroTik',
    rating: 4.9,
    review_count: 12,
    warranty_months: 12,
    tags: ['enterprise', 'core-router', '10G'],
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/d/d0/Mikrotik_RB2011UiAS-RM_%2819174658945%29.jpg',
      'https://images.unsplash.com/photo-1639322537504-6427a16b0a28?w=800&q=80',
      'https://images.unsplash.com/photo-1597733336794-12d05021d510?w=800&q=80',
    ],
    highlights: [
      '12× SFP+ 10G + 2× SFP28 25G ports',
      'Quad-core 1.7 GHz ARM64 — line-rate forwarding',
      'Full BGP table support with 4 GB RAM',
      '1U rackmount — data center ready',
    ],
    specifications: [
      { label: 'CPU', value: 'Quad-core 1.7 GHz ARM Cortex-A72' },
      { label: 'RAM', value: '4 GB DDR4' },
      { label: 'Storage', value: '128 MB NAND' },
      { label: '10G SFP+ Ports', value: '12× SFP+' },
      { label: '25G SFP28 Ports', value: '2× SFP28' },
      { label: 'Gigabit Ports', value: '1× RJ45 management' },
      { label: 'Operating System', value: 'RouterOS v7 (Level 6)' },
      { label: 'Throughput', value: '>26 Mpps' },
      { label: 'Power Supply', value: 'Dual hot-swap PSU' },
      { label: 'Form Factor', value: '1U rackmount, 19"' },
      { label: 'Operating Temp', value: '0°C to +45°C' },
    ],
  },
  {
    id: 10,
    name: 'Outdoor Weatherproof Enclosure',
    description: 'IP67-rated ABS plastic enclosure for mounting outdoor network equipment such as switches, PoE injectors, or media converters at tower sites or building rooftops. Pre-installed cable glands and DIN rail mounting bracket.',
    price: 2800.00,
    stock_quantity: 5,
    image_url: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&q=80',
    category: 'Accessories',
    is_active: true,
    created_at: iso(6),
    sku: 'ENC-IP67-300',
    brand: 'Generic ISP Grade',
    rating: 4.3,
    review_count: 17,
    warranty_months: 6,
    tags: ['outdoor', 'weatherproof'],
    images: [
      'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&q=80',
    ],
    highlights: [
      'IP67 — completely dust and waterproof',
      'DIN rail inside — fits standard equipment',
      '4× pre-installed cable glands',
      'UV-stabilised ABS — no rust or corrosion',
    ],
    specifications: [
      { label: 'Protection', value: 'IP67 (dust-tight, waterproof)' },
      { label: 'Internal Dimensions', value: '300 × 250 × 150 mm' },
      { label: 'Material', value: 'UV-stabilised ABS plastic' },
      { label: 'Cable Glands', value: '4× M16 pre-installed' },
      { label: 'Mounting', value: 'Wall mount + internal DIN rail' },
      { label: 'Lock', value: 'Keyed polycarbonate window latch' },
      { label: 'Operating Temp', value: '-40°C to +70°C' },
      { label: 'Color', value: 'Light grey RAL 7035' },
    ],
  },

  // ─── Starlink ─────────────────────────────────────────────────────
  {
    id: 11,
    name: 'Starlink Standard Kit (Gen 3)',
    description: 'You\'ve built your tower. You\'ve pulled the cable. But the fibre backhaul from the city still has a 3-month wait. Starlink ends that wait permanently.\n\nThe Gen 3 Standard Kit gives you 50–200 Mbps from Low Earth Orbit — no ground infrastructure, no fibre contracts, no waiting. Just point it at the sky. It self-aligns, self-heats in bad weather, and your customers notice nothing except a faster, more reliable connection.\n\nMany ISPs in Kenya are using Starlink as primary or backup backhaul at remote towers. This kit includes the dish, mounting pole, Wi-Fi router, and 15 m cable. Monthly subscription (billed separately) starts at ~KES 5,500/month for residential or ~KES 22,000/month for business.',
    price: 68000.00,
    stock_quantity: 6,
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Starlink_dish_01.webp/960px-Starlink_dish_01.webp.png',
    category: 'Starlink',
    is_active: true,
    created_at: iso(5),
    sku: 'SL-STD-GEN3',
    brand: 'SpaceX / Starlink',
    rating: 4.9,
    review_count: 31,
    warranty_months: 12,
    original_price: 75000.00,
    tags: ['bestseller', 'new'],
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Starlink_dish_01.webp/960px-Starlink_dish_01.webp.png',
      'https://upload.wikimedia.org/wikipedia/commons/d/df/Starlink_Router_%2851228513015%29.jpg',
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&q=80',
    ],
    highlights: [
      '50–200 Mbps with ~20–40 ms latency anywhere in Kenya',
      'Self-aligns automatically — no technical setup needed',
      'Works at remote towers with zero fibre infrastructure',
      'Includes dish, router, pole mount, and 15 m cable',
    ],
    specifications: [
      { label: 'Download Speed', value: '50–200 Mbps (typical)' },
      { label: 'Upload Speed', value: '10–20 Mbps (typical)' },
      { label: 'Latency', value: '20–40 ms' },
      { label: 'Dish Type', value: 'Phased array, self-aligning' },
      { label: 'Field of View', value: '100°' },
      { label: 'Cable Length', value: '15 m (included)' },
      { label: 'Wi-Fi Router', value: 'Dual-band Wi-Fi 5 (included)' },
      { label: 'Power Consumption', value: '50–75W (dish + router)' },
      { label: 'Weatherproofing', value: 'IP54, built-in snow melt' },
      { label: 'Operating Temp', value: '-30°C to +50°C' },
      { label: 'Wind Rating', value: 'Up to 130 km/h' },
      { label: 'Monthly Sub (Residential)', value: '~KES 5,500/month' },
      { label: 'Monthly Sub (Business)', value: '~KES 22,000/month' },
    ],
  },
  {
    id: 12,
    name: 'Starlink Mini',
    description: 'Field teams, mobile command units, remote clinics, and ISP installers who need internet anywhere — the Starlink Mini is the compact version of the standard dish, weighing just 1.1 kg and fitting in a backpack.\n\nAt KES 45,000, it\'s the most portable satellite internet solution available in Kenya. You can power it off a car battery or small solar panel. Same LEO satellites, same speeds, fraction of the size.',
    price: 45000.00,
    stock_quantity: 4,
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/d/df/Starlink_Router_%2851228513015%29.jpg',
    category: 'Starlink',
    is_active: true,
    created_at: iso(3),
    sku: 'SL-MINI-V1',
    brand: 'SpaceX / Starlink',
    rating: 4.7,
    review_count: 14,
    warranty_months: 12,
    tags: ['new', 'portable'],
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/d/df/Starlink_Router_%2851228513015%29.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Starlink_dish_01.webp/960px-Starlink_dish_01.webp.png',
      'https://images.unsplash.com/photo-1517976487492-5750f3195933?w=800&q=80',
    ],
    highlights: [
      'Weighs just 1.1 kg — fits in a backpack',
      '25–100 Mbps anywhere in Kenya',
      'Runs on 30W — car battery or small solar',
      'Great for mobile deployments & field teams',
    ],
    specifications: [
      { label: 'Download Speed', value: '25–100 Mbps (typical)' },
      { label: 'Upload Speed', value: '5–10 Mbps (typical)' },
      { label: 'Latency', value: '20–40 ms' },
      { label: 'Weight', value: '1.1 kg' },
      { label: 'Dimensions', value: '298 × 259 mm' },
      { label: 'Power Consumption', value: '~30W' },
      { label: 'Connector', value: 'USB-C power' },
      { label: 'Operating Temp', value: '-20°C to +40°C' },
      { label: 'Monthly Sub (Mobile)', value: '~KES 5,500/month' },
    ],
  },

  // ─── Access Points ─────────────────────────────────────────────────
  {
    id: 13,
    name: 'Ubiquiti UniFi U6 Lite',
    description: 'Wi-Fi 6 ceiling-mount access point built for venues where dozens of devices compete for bandwidth — hotels, offices, co-working spaces, and ISP customer lounges.\n\nAt 1.5 Gbps aggregate throughput and OFDMA multi-user scheduling, the U6 Lite handles the dense client environments that throttle cheaper APs. Managed centrally via UniFi Network Controller or Bitwave hotspot integration.',
    price: 9500.00,
    stock_quantity: 11,
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/f/f8/Unifi_AC_Lite_Access_Point.jpg',
    category: 'Access Points',
    is_active: true,
    created_at: iso(9),
    sku: 'U6-LITE',
    brand: 'Ubiquiti',
    rating: 4.8,
    review_count: 56,
    warranty_months: 12,
    tags: ['wifi6', 'popular'],
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/f/f8/Unifi_AC_Lite_Access_Point.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/3/30/Ubiquiti_Unifi_AP.jpg',
      'https://images.unsplash.com/photo-1525596662741-e994a3f4c43a?w=800&q=80',
    ],
    highlights: [
      'Wi-Fi 6 (802.11ax) — handles 300+ simultaneous clients',
      '1.5 Gbps aggregate dual-band throughput',
      'PoE-powered — single cable install, no power outlet needed',
      'Pairs with Bitwave hotspot for captive portal billing',
    ],
    specifications: [
      { label: 'Wi-Fi Standard', value: '802.11ax (Wi-Fi 6)' },
      { label: '2.4 GHz Speed', value: '300 Mbps' },
      { label: '5 GHz Speed', value: '1,200 Mbps' },
      { label: 'Aggregate Throughput', value: '1.5 Gbps' },
      { label: 'Spatial Streams', value: '2× 2 (2.4 GHz) + 2× 2 (5 GHz)' },
      { label: 'Max Clients', value: '300+' },
      { label: 'Power', value: '802.3af PoE (12W)' },
      { label: 'Mounting', value: 'Ceiling / wall (mount included)' },
      { label: 'Management', value: 'UniFi Controller (cloud or local)' },
      { label: 'Dimensions', value: '160 mm diameter × 32 mm' },
    ],
  },
  {
    id: 14,
    name: 'MikroTik wAP ax (Wi-Fi 6)',
    description: 'A compact, weatherproof Wi-Fi 6 access point that installs on walls, poles, or ceilings — indoors or outdoors. The wAP ax is what ISPs use when they need to give a customer premises-level access point that\'s managed from RouterOS along with the rest of their network.\n\nSimple to deploy, impossible to kill. IP55 rated, -40°C operating range.',
    price: 6800.00,
    stock_quantity: 15,
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/3/30/Ubiquiti_Unifi_AP.jpg',
    category: 'Access Points',
    is_active: true,
    created_at: iso(11),
    sku: 'RBwAPGax-5HaxD2HaxD',
    brand: 'MikroTik',
    rating: 4.6,
    review_count: 28,
    warranty_months: 12,
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/3/30/Ubiquiti_Unifi_AP.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/9/92/MikroTik_hAP_ac2.jpg',
      'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80',
    ],
    highlights: [
      'Wi-Fi 6 dual-band — indoor and outdoor rated (IP55)',
      'RouterOS managed — same dashboard as your routers',
      'PoE-in for single-cable wall or pole mounting',
      'Handles 200+ concurrent hotspot clients',
    ],
    specifications: [
      { label: 'Wi-Fi Standard', value: '802.11ax (Wi-Fi 6)' },
      { label: '2.4 GHz Speed', value: '300 Mbps' },
      { label: '5 GHz Speed', value: '1,200 Mbps' },
      { label: 'Ethernet', value: '2× Gigabit RJ45 (PoE-in on port 1)' },
      { label: 'Operating System', value: 'RouterOS v7' },
      { label: 'Weatherproofing', value: 'IP55' },
      { label: 'Power', value: '24V PoE or direct DC' },
      { label: 'Operating Temp', value: '-40°C to +70°C' },
      { label: 'Dimensions', value: '142 × 53 × 30 mm' },
    ],
  },

  // ─── Tenda / Budget Routers ─────────────────────────────────────────
  {
    id: 15,
    name: 'Tenda F3 300Mbps Wireless Router',
    description: 'The cheapest router your hotspot customers will ever need — and it does the job reliably. Three 5 dBi antennas, WPA2 security, and stable 2.4 GHz Wi-Fi at a price that makes sense for rental house owners and small shops buying in bulk.\n\nWhen price matters more than raw performance, this is your router.',
    price: 1350.00,
    stock_quantity: 55,
    image_url: 'https://images.unsplash.com/photo-1601598851547-4302969d0614?w=800&q=80',
    category: 'Routers',
    is_active: true,
    created_at: iso(19),
    sku: 'TENDA-F3-V9',
    brand: 'Tenda',
    rating: 4.0,
    review_count: 112,
    warranty_months: 12,
    tags: ['budget'],
    images: [
      'https://images.unsplash.com/photo-1601598851547-4302969d0614?w=800&q=80',
      'https://images.unsplash.com/photo-1593640408182-31c228b56028?w=800&q=80',
    ],
    highlights: [
      '3× 5 dBi antennas for wider coverage',
      '300 Mbps on 2.4 GHz — enough for 10–15 users',
      'Easiest setup: 1-minute web wizard',
      'Ideal for hotspot bulk deployments',
    ],
    specifications: [
      { label: 'Wi-Fi Standard', value: '802.11b/g/n' },
      { label: 'Max Speed', value: '300 Mbps' },
      { label: 'Antennas', value: '3× 5 dBi omni fixed' },
      { label: 'Ports', value: '1× WAN + 3× LAN (100 Mbps)' },
      { label: 'Power', value: '9V DC 0.6A' },
      { label: 'Coverage', value: '~100 m²' },
    ],
  },
  {
    id: 16,
    name: 'Tenda AC10 Pro Dual-Band AC1200',
    description: 'When your hotspot customers start complaining about buffering on YouTube, it\'s usually not your backhaul — it\'s their 2.4 GHz-only router struggling with interference from 30 neighbours.\n\nThe AC10 Pro gives them 5 GHz 802.11ac and MU-MIMO. Clean, fast, interference-free Wi-Fi at an ISP-friendly price.',
    price: 2800.00,
    stock_quantity: 23,
    image_url: 'https://images.unsplash.com/photo-1593640408182-31c228b56028?w=800&q=80',
    category: 'Routers',
    is_active: true,
    created_at: iso(16),
    sku: 'TENDA-AC10PRO',
    brand: 'Tenda',
    rating: 4.3,
    review_count: 74,
    warranty_months: 12,
    tags: ['dual-band'],
    images: [
      'https://images.unsplash.com/photo-1593640408182-31c228b56028?w=800&q=80',
      'https://images.unsplash.com/photo-1601598851547-4302969d0614?w=800&q=80',
    ],
    highlights: [
      'AC1200 — 300 Mbps (2.4G) + 867 Mbps (5G)',
      'MU-MIMO — serves 4 devices simultaneously',
      'Beamforming for longer range',
      'Parental controls & QoS built-in',
    ],
    specifications: [
      { label: 'Wi-Fi Standard', value: '802.11ac (Wi-Fi 5)' },
      { label: '2.4 GHz Speed', value: '300 Mbps' },
      { label: '5 GHz Speed', value: '867 Mbps' },
      { label: 'Antennas', value: '4× 6 dBi dual-band fixed' },
      { label: 'Ports', value: '1× WAN + 3× LAN (1 Gbps)' },
      { label: 'USB', value: '1× USB 2.0 (file sharing)' },
      { label: 'Power', value: '12V DC 1.5A' },
    ],
  },

  // ─── Enterprise / Tender Routers ────────────────────────────────────
  {
    id: 17,
    name: 'MikroTik CCR1036-12G-4S+ Enterprise Router',
    description: 'Tenders require performance that can be documented, tested, and justified on paper. The CCR1036 justifies itself: 36-core Tilera processor, 4 GB RAM, 12 Gigabit ports, 4× 10G SFP+.\n\nThis is the router county governments, data centres, and ISPs handling 1,000+ PPPoE sessions use when procurement specs demand serious hardware. Dual PSU slots. Full RouterOS Level 6. Documented throughput of 16+ Mpps.',
    price: 145000.00,
    stock_quantity: 2,
    image_url: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Mikrotik_RB2011UiAS-RM_%2819174658945%29.jpg',
    category: 'Enterprise Routers',
    is_active: true,
    created_at: iso(4),
    sku: 'CCR1036-12G-4S+',
    brand: 'MikroTik',
    rating: 4.9,
    review_count: 8,
    warranty_months: 12,
    tags: ['enterprise', 'tender', '10G'],
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/d/d0/Mikrotik_RB2011UiAS-RM_%2819174658945%29.jpg',
      'https://images.unsplash.com/photo-1639322537504-6427a16b0a28?w=800&q=80',
      'https://images.unsplash.com/photo-1597733336794-12d05021d510?w=800&q=80',
    ],
    highlights: [
      '36-core Tilera CPU — handles 1,000+ PPPoE sessions',
      '4× 10G SFP+ uplinks for multi-gigabit WAN',
      'Dual hot-swap PSU slots — no downtime on PSU failure',
      'RouterOS Level 6 — BGP, OSPF, MPLS, full feature set',
    ],
    specifications: [
      { label: 'CPU', value: 'Tilera TILE-Gx36 1.2 GHz (36 cores)' },
      { label: 'RAM', value: '4 GB DDR3' },
      { label: 'Storage', value: '128 MB NAND' },
      { label: 'Gigabit Ports', value: '12× RJ45 10/100/1000' },
      { label: '10G SFP+ Ports', value: '4× SFP+' },
      { label: 'USB', value: '2× USB 2.0' },
      { label: 'Power Supply', value: 'Dual hot-swap (one included)' },
      { label: 'RouterOS Level', value: 'Level 6 (unlimited users)' },
      { label: 'Max Throughput', value: '16+ Mpps' },
      { label: 'Form Factor', value: '1U rackmount 19"' },
      { label: 'Operating Temp', value: '0°C to +45°C' },
    ],
  },
  {
    id: 18,
    name: 'Cisco SG350-28P 28-Port PoE Switch',
    description: 'Some tenders specifically require Cisco. This is the one to quote.\n\nThe SG350-28P is a managed Layer 3 switch with 24 PoE+ ports (195W total budget), 2× SFP uplinks, and Cisco\'s full CLI and web management. VLAN, QoS, ACL, SNMP — everything a government or enterprise network specification will ask for, at a price point that makes the tender winnable.',
    price: 89000.00,
    stock_quantity: 3,
    image_url: 'https://images.unsplash.com/photo-1639322537504-6427a16b0a28?w=800&q=80',
    category: 'Enterprise Routers',
    is_active: true,
    created_at: iso(2),
    sku: 'SG350-28P-K9-EU',
    brand: 'Cisco',
    rating: 4.8,
    review_count: 11,
    warranty_months: 60,
    tags: ['enterprise', 'tender', 'poe'],
    images: [
      'https://images.unsplash.com/photo-1639322537504-6427a16b0a28?w=800&q=80',
      'https://images.unsplash.com/photo-1597733336794-12d05021d510?w=800&q=80',
    ],
    highlights: [
      '24× PoE+ ports — 195W total power budget',
      'Layer 3 managed — VLAN, QoS, ACL, OSPF',
      'Cisco brand — meets government tender specifications',
      '5-year manufacturer warranty',
    ],
    specifications: [
      { label: 'PoE Ports', value: '24× 10/100/1000 PoE+ (IEEE 802.3at)' },
      { label: 'Uplinks', value: '2× Gigabit RJ45 + 2× SFP combo' },
      { label: 'PoE Budget', value: '195W' },
      { label: 'Switching Capacity', value: '56 Gbps' },
      { label: 'Forwarding Rate', value: '41.7 Mpps' },
      { label: 'Routing', value: 'Layer 3 static + OSPF' },
      { label: 'Management', value: 'CLI, Web GUI, SNMP v1/v2c/v3' },
      { label: 'VLANs', value: '4096' },
      { label: 'MAC Table', value: '16,384' },
      { label: 'Form Factor', value: '1U rackmount 19"' },
      { label: 'Warranty', value: '5 years' },
    ],
  },
];

export const demoShopOrders: ShopOrder[] = [
  {
    id: 42,
    order_number: 'ORD3A9F1C2B',
    buyer_name: 'Jane Doe',
    buyer_phone: '0712345678',
    buyer_email: 'jane@example.com',
    delivery_address: '123 Ngong Road, Nairobi',
    total_amount: 9000.00,
    status: 'confirmed',
    payment_status: 'paid',
    mpesa_receipt_number: 'QJK3X1Y2Z4',
    notes: null,
    created_at: iso(0, 2),
    items: [
      { id: 10, product_id: 1, product_name: 'Mikrotik hAP ac²', product_price: 4500.00, quantity: 2, subtotal: 9000.00 },
    ],
    tracking_history: [
      { id: 1, status_label: 'Payment confirmed', note: 'M-Pesa receipt: QJK3X1Y2Z4', created_at: iso(0, 2) },
    ],
  },
  {
    id: 43,
    order_number: 'ORD7B2E4D1F',
    buyer_name: 'John Kamau',
    buyer_phone: '0722111222',
    buyer_email: null,
    delivery_address: 'Westlands, Nairobi',
    total_amount: 1800.00,
    status: 'shipped',
    payment_status: 'paid',
    mpesa_receipt_number: 'PQR1234567',
    notes: 'Call before delivery',
    created_at: iso(1),
    items: [
      { id: 11, product_id: 2, product_name: 'TP-Link TL-WR841N', product_price: 1800.00, quantity: 1, subtotal: 1800.00 },
    ],
    tracking_history: [
      { id: 2, status_label: 'Payment confirmed', note: null, created_at: iso(1) },
      { id: 3, status_label: 'Dispatched from warehouse', note: 'Rider en route', created_at: iso(0, 8) },
    ],
  },
  {
    id: 44,
    order_number: 'ORD5C3F7A8E',
    buyer_name: 'Mary Wanjiku',
    buyer_phone: '0733444555',
    buyer_email: 'mary@example.com',
    delivery_address: null,
    total_amount: 1850.00,
    status: 'pending',
    payment_status: 'unpaid',
    mpesa_receipt_number: null,
    notes: null,
    created_at: iso(0, 1),
    items: [
      { id: 12, product_id: 3, product_name: 'CAT6 Ethernet Cable (20m)', product_price: 650.00, quantity: 1, subtotal: 650.00 },
      { id: 13, product_id: 4, product_name: 'RJ45 Crimping Kit', product_price: 1200.00, quantity: 1, subtotal: 1200.00 },
    ],
    tracking_history: [],
  },
  {
    id: 45,
    order_number: 'ORD8D1B9C3A',
    buyer_name: 'Peter Otieno',
    buyer_phone: '0700888999',
    buyer_email: null,
    delivery_address: 'Kisumu Town',
    total_amount: 4500.00,
    status: 'delivered',
    payment_status: 'paid',
    mpesa_receipt_number: 'XYZ9876543',
    notes: null,
    created_at: iso(3),
    items: [
      { id: 14, product_id: 1, product_name: 'Mikrotik hAP ac²', product_price: 4500.00, quantity: 1, subtotal: 4500.00 },
    ],
    tracking_history: [
      { id: 4, status_label: 'Payment confirmed', note: null, created_at: iso(3) },
      { id: 5, status_label: 'Dispatched', note: null, created_at: iso(2, 4) },
      { id: 6, status_label: 'Delivered', note: 'Customer received', created_at: iso(2) },
    ],
  },
  {
    id: 46,
    order_number: 'ORD2A4C6E8F',
    buyer_name: 'Grace Njeri',
    buyer_phone: '0711222333',
    buyer_email: null,
    delivery_address: 'Mombasa Road',
    total_amount: 1300.00,
    status: 'cancelled',
    payment_status: 'unpaid',
    mpesa_receipt_number: null,
    notes: 'Customer changed mind',
    created_at: iso(4),
    items: [
      { id: 15, product_id: 3, product_name: 'CAT6 Ethernet Cable (20m)', product_price: 650.00, quantity: 2, subtotal: 1300.00 },
    ],
    tracking_history: [],
  },
];

export const demoShopDashboard: ShopDashboard = {
  revenue: {
    today: 10800.00,
    this_week: 67200.00,
    this_month: 241000.00,
    all_time: 1850000.00,
  },
  orders: {
    total: 46,
    by_status: {
      pending: 3,
      confirmed: 5,
      processing: 2,
      shipped: 4,
      delivered: 30,
      cancelled: 2,
    },
    by_payment: {
      unpaid: 4,
      paid: 40,
      refunded: 2,
    },
    pending_payment: 4,
    needs_fulfillment: 7,
  },
  top_products: [
    { product_id: 1, product_name: 'Mikrotik hAP ac²', units_sold: 42, revenue: 189000.00 },
    { product_id: 2, product_name: 'TP-Link TL-WR841N', units_sold: 28, revenue: 50400.00 },
    { product_id: 3, product_name: 'CAT6 Ethernet Cable (20m)', units_sold: 35, revenue: 22750.00 },
    { product_id: 4, product_name: 'RJ45 Crimping Kit', units_sold: 12, revenue: 14400.00 },
  ],
  recent_orders: demoShopOrders.slice(0, 5),
  generated_at: iso(),
};

export const demoShopAnalytics: ShopAnalytics = {
  period: { label: 'Last 30 Days', start: dateStr(30), end: dateStr(0) },
  summary: {
    total_revenue: 241000.00,
    total_orders: 58,
    unique_buyers: 42,
    avg_order_value: 4155.17,
  },
  daily_trend: Array.from({ length: 30 }, (_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() - (29 - i));
    const label = d.toLocaleDateString('en-GB', { month: 'short', day: 'numeric' });
    const orders = Math.floor(Math.random() * 4);
    return { date: d.toISOString().split('T')[0], label, orders, revenue: orders * 4500 };
  }),
  top_products: [
    { product_id: 1, product_name: 'Mikrotik hAP ac²', units_sold: 22, revenue: 99000.00 },
    { product_id: 2, product_name: 'TP-Link TL-WR841N', units_sold: 15, revenue: 27000.00 },
  ],
  revenue_by_status: [
    { status: 'delivered', orders: 48, revenue: 216000.00 },
    { status: 'confirmed', orders: 8, revenue: 36000.00 },
    { status: 'cancelled', orders: 2, revenue: 9000.00 },
  ],
  generated_at: iso(),
};

// ─── Revenue Over Time / Daily Transactions ─────────────────────────
const periodToDays: Record<string, number> = { '7d': 7, '30d': 30, '90d': 90, '6m': 180, '1y': 365 };

function trendPoints(days: number): RevenueDataPoint[] {
  // Group long ranges the same way the backend does so charts stay readable.
  const groupDays = days > 200 ? 30 : days > 60 ? 7 : 1;
  const points = Math.ceil(days / groupDays);
  return Array.from({ length: points }, (_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() - (points - 1 - i) * groupDays);
    const tx = Math.floor((Math.random() * 15 + 18) * groupDays);
    return {
      date: d.toISOString().split('T')[0],
      label: d.toLocaleDateString('en-GB', groupDays >= 30 ? { month: 'short', year: '2-digit' } : { month: 'short', day: 'numeric' }),
      transactions: tx,
      revenue: tx * Math.floor(Math.random() * 300 + 550),
    };
  });
}

export function demoRevenueOverTime(options: {
  period?: RevenueOverTimePeriod;
  startDate?: string;
  endDate?: string;
  routerId?: number;
} = {}): RevenueOverTimeResponse {
  const period = options.period && options.period !== 'custom' ? options.period : '30d';
  const days = periodToDays[period] ?? 30;
  const data = trendPoints(days);
  // A single router only contributes part of the network's revenue.
  const scale = options.routerId ? 0.45 : 1;
  const scaled = data.map(p => ({ ...p, revenue: Math.round(p.revenue * scale), transactions: Math.round(p.transactions * scale) }));
  const revenue = scaled.reduce((s, p) => s + p.revenue, 0);
  const transactions = scaled.reduce((s, p) => s + p.transactions, 0);
  return {
    period,
    group_by: days > 200 ? 'monthly' : days > 60 ? 'weekly' : 'daily',
    start_date: dateStr(days),
    end_date: dateStr(0),
    router_id: options.routerId ?? null,
    data: scaled,
    totals: { revenue, transactions, avg_per_period: Math.round(revenue / scaled.length) },
  };
}

export function demoTransactionsDaily(options: {
  period?: string;
  startDate?: string;
  endDate?: string;
  routerId?: number;
  paymentMethod?: TransactionPaymentMethod;
  status?: TransactionStatusFilter;
  byPort?: boolean;
} = {}): DailyTransactionsResponse {
  const period = options.period && options.period !== 'custom' ? options.period : '30d';
  const days = Math.min(periodToDays[period] ?? 30, 90);
  const scale = (options.routerId ? 0.45 : 1) * (options.paymentMethod === 'cash' ? 0.15 : 1);
  const portKeys = options.byPort && options.routerId ? ['ether2', 'ether3', 'ether4', 'unattributed'] : null;
  const portWeights = [0.45, 0.3, 0.15, 0.1];
  const data: DailyTransactionPoint[] = Array.from({ length: days }, (_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() - (days - 1 - i));
    const tx = Math.round((Math.random() * 15 + 18) * scale);
    const revenue = tx * Math.floor(Math.random() * 300 + 550);
    const point: DailyTransactionPoint = {
      date: d.toISOString().split('T')[0],
      label: d.toLocaleDateString('en-GB', { month: 'short', day: 'numeric' }),
      transactions: tx,
      revenue,
    };
    if (portKeys) {
      // Split each day's revenue across the ports so the stack sums to the total.
      let remaining = revenue;
      const split: Record<string, number> = {};
      portKeys.forEach((port, idx) => {
        const amount = idx === portKeys.length - 1 ? remaining : Math.round(revenue * portWeights[idx]);
        split[port] = amount;
        remaining -= amount;
      });
      point.by_port = split;
    }
    return point;
  });
  const transactions = data.reduce((s, p) => s + p.transactions, 0);
  const activeDays = data.filter(p => p.transactions > 0).length;
  return {
    period,
    start_date: dateStr(days),
    end_date: dateStr(0),
    router_id: options.routerId ?? null,
    payment_method: options.paymentMethod ?? null,
    status: options.status ?? 'completed',
    by_port: !!portKeys,
    port_keys: portKeys ?? [],
    data,
    totals: {
      transactions,
      revenue: data.reduce((s, p) => s + p.revenue, 0),
      active_days: activeDays,
      avg_transactions_per_day: Math.round(transactions / days),
      avg_transactions_per_active_day: activeDays ? Math.round(transactions / activeDays) : 0,
    },
    generated_at: iso(),
  };
}

// ─── PPPoE / Hotspot User Monitoring ────────────────────────────────
// The first online PPPoE customer is logged in on three devices at once, so
// the demo shows the multi-device view (one secret, `only-one=no`).
const DEMO_MULTI_DEVICE_COUNT = 3;

function demoPPPoEDevices(mac: string, routerId: number, index: number, count: number): PPPoEDevice[] {
  return Array.from({ length: count }, (_, d) => ({
    id: `*${(index * 10 + d + 1).toString(16).toUpperCase()}`,
    address: `10.20.${routerId}.${10 + index + d * 100}`,
    caller_id: d === 0 ? mac : `${mac.slice(0, -2)}${(0xa0 + d).toString(16).toUpperCase()}`,
    uptime: `${Math.floor(Math.random() * 48 + 1) - d}h${Math.floor(Math.random() * 59)}m`,
    upload_bytes: Math.floor(Math.random() * 700_000_000),
    download_bytes: Math.floor(Math.random() * 3_000_000_000),
    upload_rate: String(Math.floor(Math.random() * 700_000 + 50_000)),
    download_rate: String(Math.floor(Math.random() * 4_000_000 + 200_000)),
    max_limit: '20M/10M',
    has_queue: true,
  }));
}

export function demoPPPoEMonitor(routerId: number): PPPoEMonitorResponse {
  const router = demoRouters.find(r => r.id === routerId) ?? demoRouters[0];
  const pppoeCustomers = demoCustomers.filter(c => c.connection_type === 'pppoe');
  const firstOnline = pppoeCustomers.findIndex(c => c.status === 'active');
  const users: PPPoEMonitorUser[] = pppoeCustomers.map((c, i) => {
    const online = c.status === 'active';
    const multi = i === firstOnline;
    const sessions = online
      ? demoPPPoEDevices(c.mac_address, router.id, i, multi ? DEMO_MULTI_DEVICE_COUNT : 1)
      : [];
    const sum = (pick: (d: PPPoEDevice) => number) => sessions.reduce((t, d) => t + pick(d), 0);
    return {
      username: c.pppoe_username ?? `pppoe-${c.name.split(' ')[0].toLowerCase()}`,
      service: 'pppoe',
      profile: c.plan.name.includes('Business') ? 'pppoe-biz' : 'pppoe-home',
      disabled: c.status !== 'active',
      comment: c.name,
      online,
      address: sessions[0]?.address ?? null,
      uptime: sessions[0]?.uptime ?? null,
      caller_id: sessions[0]?.caller_id ?? null,
      upload_bytes: online ? sum(d => d.upload_bytes) : Math.floor(Math.random() * 2_000_000_000),
      download_bytes: online ? sum(d => d.download_bytes) : Math.floor(Math.random() * 9_000_000_000),
      upload_rate: String(sum(d => parseInt(d.upload_rate, 10))),
      download_rate: String(sum(d => parseInt(d.download_rate, 10))),
      max_limit: c.plan.name.includes('Business') ? '50M/25M' : '20M/10M',
      profile_only_one: multi ? 'no' : 'yes',
      session_count: sessions.length,
      sessions,
      last_logged_out: iso(Math.floor(Math.random() * 3)),
      last_disconnect_reason: online ? '' : 'session-timeout',
      last_caller_id: c.mac_address,
      customer: {
        id: c.id, name: c.name, phone: c.phone, status: c.status,
        plan: c.plan.name, plan_speed: c.plan.name.includes('Business') ? '50M/25M' : '20M/10M',
        expiry: c.expiry,
      },
    };
  });
  // Logins left on the router with no billing customer behind them.
  users.push(
    {
      username: 'pppoe_0722418830', service: 'pppoe', profile: 'pppoe_10M', disabled: false,
      comment: 'CID:41|Peter Kamau|2026-07-02', online: true, address: `10.20.${router.id}.77`,
      uptime: '3d04:12:09', caller_id: 'B4:2E:99:10:7C:31', upload_bytes: 410_000_000,
      download_bytes: 5_300_000_000, upload_rate: '310000', download_rate: '2400000', max_limit: '10M/10M',
      profile_only_one: 'yes', session_count: 1, sessions: [], last_logged_out: '', last_disconnect_reason: '',
      last_caller_id: 'B4:2E:99:10:7C:31', customer: null,
    },
    {
      username: 'test-pppoe', service: 'pppoe', profile: 'default-pppoe', disabled: false,
      comment: '', online: false, address: null, uptime: null, caller_id: null, upload_bytes: 0,
      download_bytes: 0, upload_rate: '0', download_rate: '0', max_limit: '', profile_only_one: 'yes',
      session_count: 0, sessions: [], last_logged_out: 'oct/02/2026 18:40:11',
      last_disconnect_reason: 'peer-not-responding', last_caller_id: '', customer: null,
    },
  );
  const online = users.filter(u => u.online).length;
  return {
    router_id: router.id, router_name: router.name, generated_at: iso(),
    cached: false, cache_age_seconds: null, success: true,
    summary: {
      total: users.length, online, offline: users.length - online,
      disabled: users.filter(u => u.disabled).length,
      online_sessions: users.reduce((t, u) => t + (u.session_count ?? 0), 0),
      multi_device_users: users.filter(u => (u.session_count ?? 0) > 1).length,
      total_upload_rate_bps: users.reduce((t, u) => t + parseInt(u.upload_rate, 10), 0),
      total_download_rate_bps: users.reduce((t, u) => t + parseInt(u.download_rate, 10), 0),
    },
    // a router that is down does not answer: every user is forced offline, as the backend does
    ...(router.status === 'offline'
      ? { router_reachable: false, router_last_online_at: router.last_online_at ?? null, fallback_reason: 'router_recently_offline' }
      : { router_reachable: true }),
    users: router.status === 'offline' ? users.map((u) => ({ ...u, online: false })) : users,
  };
}

// Hotspot devices on one subscription: customer 1's phone, the smart TV that
// rides their plan (the last demo customer), and a laptop.
export function demoCustomerDevices(customerId: number): CustomerDevicesResponse {
  const asked = demoCustomers.find(c => c.id === customerId) ?? demoCustomers[0];
  const owner = demoCustomers.find(c => c.id === asked.subscription_owner_id) ?? asked;
  const companions = demoCustomers.filter(c => c.subscription_owner_id === owner.id);
  const online = owner.status === 'active';
  const live = (ip: string | null, up: boolean, down = 0, upRate = 0) => ({
    online: up, ip: up ? ip : null, uptime: up ? '3h12m' : null, idle_time: up ? '4s' : null,
    rate_down_bps: up ? down : null, rate_up_bps: up ? upRate : null, source: 'push' as const,
  });
  const devices: CustomerDevice[] = [
    {
      pairing_id: null, is_main_device: true, device_mac: owner.mac_address, device_name: 'Main device',
      device_type: 'other', added_at: null, customer_id: owner.id, period_usage_mb: 3480.4,
      live: live('192.168.88.21', online, 2_400_000, 310_000),
    },
    ...companions.map((c, i) => ({
      pairing_id: 900 + i, is_main_device: false, device_mac: c.mac_address, device_name: 'Living room TV',
      device_type: 'tv', added_at: iso(3), customer_id: c.id, period_usage_mb: 9120.7,
      live: live('192.168.88.37', online, 6_800_000, 120_000),
    })),
    ...(owner.id === 1 ? [{
      pairing_id: 950, is_main_device: false, device_mac: '3C:22:FB:9A:10:4E', device_name: 'Laptop',
      device_type: 'laptop', added_at: iso(1), customer_id: null, period_usage_mb: 1210.0,
      live: live('192.168.88.44', false),
    }] : []),
  ];
  const isHotspotShareable = owner.id === 1;
  return {
    owner_customer_id: owner.id,
    owner_name: owner.name,
    router_id: owner.router.id,
    plan_name: owner.plan.name,
    plan_max_devices: isHotspotShareable ? 3 : 1,
    max_devices_override: null,
    max_devices: isHotspotShareable ? 3 : 1,
    subscription_active: online,
    expiry: owner.expiry ?? null,
    pooled_usage_mb: devices.reduce((t, d) => t + (d.period_usage_mb ?? 0), 0),
    live_source: 'push',
    live_error: null,
    devices,
  };
}

export function demoPPPoECustomerPresence(customerId: number): PPPoECustomerPresenceResponse {
  const c = demoCustomers.find(x => x.id === customerId) ?? demoCustomers[0];
  const pppoeCustomers = demoCustomers.filter(x => x.connection_type === 'pppoe');
  const index = Math.max(0, pppoeCustomers.findIndex(x => x.id === c.id));
  const multi = index === pppoeCustomers.findIndex(x => x.status === 'active');
  const online = c.status === 'active';
  const sessions = online
    ? demoPPPoEDevices(c.mac_address, c.router.id, index, multi ? DEMO_MULTI_DEVICE_COUNT : 1)
    : [];
  const planSpeed = c.plan.name.includes('Business') ? '50M/25M' : '20M/10M';
  return {
    cached: false,
    success: true,
    generated_at: iso(),
    customer: {
      id: c.id, name: c.name, plan: c.plan.name, plan_speed: planSpeed,
      pppoe_username: c.pppoe_username ?? `pppoe-${c.name.split(' ')[0].toLowerCase()}`,
    },
    router: { id: c.router.id, name: c.router.name },
    speed_enforcement: { expected_rate_limit: planSpeed, profile_rate_limit: planSpeed },
    device_limit: multi
      ? { plan_max_devices: 1, max_devices_override: DEMO_MULTI_DEVICE_COUNT, max_devices: DEMO_MULTI_DEVICE_COUNT }
      : { plan_max_devices: 1, max_devices_override: null, max_devices: 1 },
    mikrotik: {
      present_on_router: true,
      online,
      state: online ? 'online' : 'offline',
      active_sessions: sessions,
      session_count: sessions.length,
      profile_detail: { name: 'pppoe-home', only_one: multi ? 'no' : 'yes', rate_limit: planSpeed },
      secret: { name: c.pppoe_username ?? '', profile: 'pppoe-home', disabled: false },
    },
    last_disconnect: online ? null : {
      reason: 'peer-not-responding',
      at: 'oct/12/2026 21:04:11',
      caller_id: c.mac_address,
      category: 'physical_or_cpe',
      probable_cause: 'Client CPE is unreachable or link is unstable',
      technician_action: 'Check cable, switch port, CPE power, and link flaps',
    },
    verdict: online
      ? { code: 'present_and_online', message: 'The PPP secret exists on the router and the customer has an active PPPoE session.', our_side_confirmed: true }
      : { code: 'router_account_exists_but_customer_offline', message: 'The PPP secret exists and is enabled, but there is no active PPPoE session right now.', our_side_confirmed: true },
  };
}

export function demoHotspotMonitor(routerId: number): HotspotMonitorResponse {
  const router = demoRouters.find(r => r.id === routerId) ?? demoRouters[0];
  const hotspotCustomers = demoCustomers.filter(c => c.connection_type === 'hotspot' && c.router.id === router.id);
  const list = hotspotCustomers.length > 0 ? hotspotCustomers : demoCustomers.filter(c => c.connection_type === 'hotspot').slice(0, 6);
  const users: HotspotMonitorUser[] = list.map((c, i) => {
    const online = c.status === 'active' && i % 3 !== 2;
    return {
      username: c.mac_address,
      mac_address: c.mac_address,
      profile: `plan_${c.plan.id}`,
      disabled: c.status !== 'active',
      comment: c.name,
      online,
      online_source: online ? 'active' : null,
      address: online ? `10.10.${router.id}.${20 + i}` : null,
      uptime: online ? `${Math.floor(Math.random() * 10 + 1)}h${Math.floor(Math.random() * 59)}m` : null,
      idle_time: online ? `${Math.floor(Math.random() * 15)}m` : null,
      login_by: 'mac',
      upload_bytes: Math.floor(Math.random() * 800_000_000),
      download_bytes: Math.floor(Math.random() * 4_000_000_000),
      upload_rate: online ? String(Math.floor(Math.random() * 1_500_000 + 100_000)) : '0',
      download_rate: online ? String(Math.floor(Math.random() * 8_000_000 + 500_000)) : '0',
      max_limit: '15M/10M',
      binding_type: 'regular',
      bypassed: false,
      authorized: c.status === 'active',
      has_queue: online,
      customer: {
        id: c.id, name: c.name, phone: c.phone, status: c.status,
        plan: c.plan.name, plan_speed: '15M/10M', expiry: c.expiry,
      },
    };
  });
  const online = users.filter(u => u.online).length;
  return {
    router_id: router.id, router_name: router.name, generated_at: iso(),
    cached: false, cache_age_seconds: null, success: true,
    summary: {
      total: users.length, online, offline: users.length - online,
      disabled: users.filter(u => u.disabled).length,
      total_upload_rate_bps: 2_800_000, total_download_rate_bps: 19_000_000,
    },
    // a router that is down does not answer: every user is forced offline, as the backend does
    ...(router.status === 'offline'
      ? { router_reachable: false, router_last_online_at: router.last_online_at ?? null, fallback_reason: 'router_recently_offline' }
      : { router_reachable: true }),
    users: router.status === 'offline' ? users.map((u) => ({ ...u, online: false })) : users,
  };
}

// ─── Per-Customer Usage (FUP) ───────────────────────────────────────
function usagePeriod(customerId: number, periodsAgo: number): CustomerUsagePeriod {
  const capMB = customerId % 3 === 0 ? 51200 : null;
  const downloadMB = Math.floor(Math.random() * 28000 + 4000);
  const uploadMB = Math.floor(downloadMB * 0.2);
  const totalMB = downloadMB + uploadMB;
  return {
    id: customerId * 10 + periodsAgo,
    period_start: iso(30 * (periodsAgo + 1)),
    period_end: iso(30 * periodsAgo),
    upload_mb: uploadMB,
    download_mb: downloadMB,
    total_mb: totalMB,
    cap_mb: capMB,
    percent_used: capMB ? Math.min(Math.round((totalMB / capMB) * 100), 100) : 0,
    fup_action: capMB ? 'throttle' : null,
    fup_triggered_at: null,
    fup_action_taken: null,
    fup_reverted_at: null,
    fup_active: false,
    closed_at: periodsAgo === 0 ? null : iso(30 * periodsAgo),
  };
}

export function demoCustomerUsage(customerId: number): CustomerUsageResponse {
  const c = demoCustomers.find(cu => cu.id === customerId) ?? demoCustomers[0];
  return {
    customer_id: c.id,
    connection_type: c.connection_type ?? 'hotspot',
    pppoe_username: c.pppoe_username ?? null,
    plan_name: c.plan.name,
    plan_data_cap_mb: c.id % 3 === 0 ? 51200 : null,
    plan_fup_action: c.id % 3 === 0 ? 'throttle' : null,
    period: usagePeriod(c.id, 0),
  };
}

export function demoCustomerUsageHistory(customerId: number, limit = 6): CustomerUsagePeriod[] {
  return Array.from({ length: limit }, (_, i) => usagePeriod(customerId, i));
}

export function demoCustomerUsageTimeline(
  customerId: number,
  days = 7,
  granularity?: UsageTimelineGranularity,
): CustomerUsageTimeline {
  const g: UsageTimelineGranularity = granularity ?? (days <= 2 ? 'hour' : 'day');
  const HOUR = 3_600_000;
  const OFFSET = 3 * HOUR;
  const now = Date.now();
  const stepMs = g === 'hour' ? HOUR : 24 * HOUR;
  const count = g === 'hour' ? days * 24 : days;
  // Last slot = current hour, or today's EAT midnight (in UTC).
  const lastStart = g === 'hour'
    ? Math.floor(now / HOUR) * HOUR
    : Math.floor((now + OFFSET) / (24 * HOUR)) * 24 * HOUR - OFFSET;
  const points: CustomerUsageTimelinePoint[] = Array.from({ length: count }, (_, i) => {
    const start = lastStart - (count - 1 - i) * stepMs;
    const localHour = new Date(start + OFFSET).getUTCHours();
    const evening = g === 'hour' ? Math.max(0, Math.sin(((localHour - 6) / 24) * Math.PI * 2)) : 1;
    const seed = Math.sin(customerId * 97 + i * 13) * 0.5 + 0.5;
    const download = g === 'hour'
      ? (localHour < 6 ? seed * 20 : 40 + evening * 380 * seed)
      : 600 + seed * 2800;
    const r = (n: number) => Math.round(n * 100) / 100;
    return {
      start: new Date(start).toISOString(),
      download_mb: r(download),
      upload_mb: r(download * 0.18),
      total_mb: r(download * 1.18),
    };
  });
  const sum = (k: 'upload_mb' | 'download_mb' | 'total_mb') =>
    Math.round(points.reduce((t, p) => t + p[k], 0) * 100) / 100;
  const peak = points.reduce<CustomerUsageTimelinePoint | null>(
    (best, p) => (!best || p.total_mb > best.total_mb ? p : best), null);
  return {
    customer_id: customerId,
    granularity: g,
    days,
    window_start: points[0].start,
    window_end: new Date(lastStart + stepMs).toISOString(),
    timezone_offset_hours: 3,
    history_since: iso(34),
    retention_days: 35,
    upload_mb: sum('upload_mb'),
    download_mb: sum('download_mb'),
    total_mb: sum('total_mb'),
    peak,
    points,
  };
}

// ─── Access Credentials ─────────────────────────────────────────────
const accessCredLabels = ['Front Office TV', 'Cyber Cafe PC 1', 'Cyber Cafe PC 2', 'Guest House Wing A', 'Barber Shop', 'Chemist Tablet', 'CCTV NVR', 'Airbnb Unit 4'];

export const demoAccessCredentials: AccessCredential[] = accessCredLabels.map((label, i) => {
  const revoked = i === 6;
  const online = !revoked && i % 3 !== 1;
  const router = demoRouters[i % 3];
  return {
    id: 500 + i,
    router_id: router.id,
    username: `acc-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    rate_limit: i % 2 === 0 ? '5M/10M' : null, // RouterOS upload/download: 10 down, 5 up
    data_cap_mb: i % 4 === 0 ? 102400 : null,
    label,
    status: revoked ? 'revoked' : 'active',
    bound_mac_address: online ? macs[i % macs.length] : null,
    bound_at: online ? iso(20) : null,
    last_login_at: revoked ? iso(15) : iso(0, i + 1),
    last_seen_at: revoked ? iso(15) : iso(0, i),
    last_seen_ip: online ? `10.10.${router.id}.${40 + i}` : null,
    total_bytes_in: Math.floor(Math.random() * 3_000_000_000),
    total_bytes_out: Math.floor(Math.random() * 25_000_000_000),
    created_at: iso(60 - i * 3),
    updated_at: iso(1),
    revoked_at: revoked ? iso(14) : null,
    live: online
      ? {
          is_online: true,
          bound_mac_address: macs[i % macs.length],
          bound_ip_address: `10.10.${router.id}.${40 + i}`,
          uptime_this_session: `${Math.floor(Math.random() * 9 + 1)}h${Math.floor(Math.random() * 59)}m`,
          idle_time: `${Math.floor(Math.random() * 10)}m`,
          current_rx_rate_bps: Math.floor(Math.random() * 6_000_000),
          current_tx_rate_bps: Math.floor(Math.random() * 1_500_000),
        }
      : { is_online: false, bound_mac_address: null, bound_ip_address: null, uptime_this_session: null, idle_time: null, current_rx_rate_bps: null, current_tx_rate_bps: null },
  };
});

export function demoAccessCredentialsList(filters: AccessCredentialFilters = {}): AccessCredentialsListResponse {
  let items = [...demoAccessCredentials];
  if (filters.status === 'active' || filters.status === 'revoked') {
    items = items.filter(c => c.status === filters.status);
  } else if (filters.status === 'in_use') {
    items = items.filter(c => c.live?.is_online);
  } else if (filters.status === 'idle') {
    items = items.filter(c => c.status === 'active' && !c.live?.is_online);
  }
  if (filters.router_id) items = items.filter(c => c.router_id === filters.router_id);
  if (filters.q) {
    const q = filters.q.toLowerCase();
    items = items.filter(c => c.username.toLowerCase().includes(q) || (c.label ?? '').toLowerCase().includes(q));
  }
  const perPage = filters.per_page ?? 50;
  const page = filters.page ?? 1;
  const paged = items.slice((page - 1) * perPage, page * perPage);
  return { items: paged, total: items.length, page, per_page: perPage, pages: Math.max(Math.ceil(items.length / perPage), 1) };
}

export function demoAccessCredential(id: number, reveal = false): AccessCredential {
  const cred = demoAccessCredentials.find(c => c.id === id) ?? demoAccessCredentials[0];
  return reveal ? { ...cred, password: 'demo-pass-1234' } : cred;
}

// ─── Reseller Subscription ──────────────────────────────────────────
export const demoSubscriptionInvoices: SubscriptionInvoice[] = Array.from({ length: 6 }, (_, i) => {
  const pending = i === 0;
  const start = new Date(now);
  start.setMonth(start.getMonth() - i - 1, 1);
  const end = new Date(start);
  end.setMonth(end.getMonth() + 1, 0);
  const due = new Date(end);
  due.setDate(due.getDate() + 5);
  const charge = 4200 + i * 150;
  return {
    id: 900 - i,
    period_start: start.toISOString(),
    period_end: end.toISOString(),
    period_label: start.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }),
    hotspot_revenue: charge * 18,
    hotspot_charge: Math.round(charge * 0.7),
    pppoe_user_count: 5,
    pppoe_charge: Math.round(charge * 0.3),
    gross_charge: charge,
    final_charge: charge,
    amount_paid: pending ? 0 : charge,
    balance_remaining: pending ? charge : 0,
    status: pending ? 'pending' : 'paid',
    due_date: due.toISOString(),
    paid_at: pending ? null : due.toISOString(),
    days_until_due: pending ? Math.max(Math.ceil((due.getTime() - now.getTime()) / 86_400_000), 0) : undefined,
    is_overdue: false,
    is_due_soon: pending,
    created_at: end.toISOString(),
  };
});

export const demoSubscriptionPayments: SubscriptionPayment[] = demoSubscriptionInvoices
  .filter(inv => inv.status === 'paid')
  .map((inv, i) => ({
    id: 700 + i,
    invoice_id: inv.id,
    amount: inv.final_charge,
    payment_method: i % 3 === 2 ? 'bank_transfer' : 'mpesa',
    payment_reference: i % 3 === 2 ? `BT-${9100 + i}` : `SJ${String(8100 + i).padStart(6, '0')}QW`,
    phone_number: '254712345678',
    status: 'completed',
    created_at: inv.paid_at ?? iso(30 * (i + 1)),
  }));

export const demoSubscriptionOverview: SubscriptionOverview = {
  status: 'active',
  expires_at: iso(-21),
  trial_ends_at: null,
  current_period_start: iso(9),
  current_period_end: iso(-21),
  total_paid: demoSubscriptionPayments.reduce((s, p) => s + p.amount, 0),
  invoice_count: demoSubscriptionInvoices.length,
  pending_invoice: demoSubscriptionInvoices[0],
};

export function demoSubscriptionInvoicesResponse(page = 1, perPage = 20, status?: string): SubscriptionInvoicesResponse {
  const filtered = status ? demoSubscriptionInvoices.filter(inv => inv.status === status) : demoSubscriptionInvoices;
  const paged = filtered.slice((page - 1) * perPage, page * perPage);
  return { page, per_page: perPage, total: filtered.length, total_pages: Math.max(Math.ceil(filtered.length / perPage), 1), invoices: paged };
}

export function demoSubscriptionPaymentsResponse(page = 1, perPage = 20): SubscriptionPaymentsResponse {
  const paged = demoSubscriptionPayments.slice((page - 1) * perPage, page * perPage);
  return { page, per_page: perPage, total: demoSubscriptionPayments.length, total_pages: Math.max(Math.ceil(demoSubscriptionPayments.length / perPage), 1), payments: paged };
}

// ─── Messaging / SMS ────────────────────────────────────────────────
export const demoSmsCredits: SmsCreditInfo = {
  balance: 340,
  total_purchased: 1000,
  total_spent: 660,
  price_per_sms_kes: 1,
  min_purchase_credits: 100,
  bundles: [
    { credits: 100, label: 'Starter' },
    { credits: 500, label: 'Growth' },
    { credits: 1000, label: 'Pro' },
    { credits: 5000, label: 'Bulk' },
  ],
  enabled: true,
};

export function demoSmsRecipients(opts: { filter?: string; planId?: number; search?: string; excludeIds?: number[]; limit?: number; offset?: number } = {}): SmsRecipientsResponse {
  let list = demoCustomers;
  if (opts.filter === 'active') list = list.filter(c => c.status === 'active');
  else if (opts.filter === 'expiring') list = list.filter(c => c.status === 'active').slice(0, 5);
  if (opts.planId) list = list.filter(c => c.plan.id === opts.planId);
  if (opts.search) {
    const q = opts.search.toLowerCase();
    list = list.filter(c => c.name.toLowerCase().includes(q) || phoneMatches(c.phone, q));
  }
  if (opts.excludeIds?.length) list = list.filter(c => !opts.excludeIds!.includes(c.id));
  const offset = opts.offset ?? 0;
  const limit = opts.limit ?? 100;
  const pageItems = list.slice(offset, offset + limit);
  return {
    count: list.length,
    recipients: pageItems.map(c => ({ customer_id: c.id, name: c.name, phone: c.phone })),
    has_more: offset + limit < list.length,
  };
}

export const demoSmsTemplates: SmsTemplate[] = [
  { id: 1, name: 'Expiry Reminder', body: 'Hi {name}, your {plan} internet plan expires on {expiry}. Renew now to stay connected!' },
  { id: 2, name: 'Payment Received', body: 'Hi {name}, we have received your payment. Your {plan} plan is now active. Thank you!' },
  { id: 3, name: 'Maintenance Notice', body: 'Dear customer, we will carry out network maintenance tonight between 1-3 AM. Brief interruptions expected.' },
];

export const demoSmsCampaigns: SmsCampaign[] = [
  { id: 1, body: 'Hi {name}, your internet plan expires soon. Renew today and stay connected!', recipient_count: 42, segments_per_message: 1, total_credits: 42, sent_count: 42, failed_count: 0, refunded_credits: 0, status: 'completed', created_at: iso(2) },
  { id: 2, body: 'Dear customer, we will carry out network maintenance tonight between 1-3 AM. Brief interruptions expected.', recipient_count: 68, segments_per_message: 1, total_credits: 68, sent_count: 65, failed_count: 3, refunded_credits: 3, status: 'partial', created_at: iso(6) },
  { id: 3, body: 'New offer! Get our Monthly Unlimited plan at KES 2,500 and enjoy 15Mbps speeds all month.', recipient_count: 55, segments_per_message: 1, total_credits: 55, sent_count: 55, failed_count: 0, refunded_credits: 0, status: 'completed', created_at: iso(12) },
];

export function demoSmsCampaignDetail(id: number): SmsCampaignDetail {
  const campaign = demoSmsCampaigns.find(c => c.id === id) ?? demoSmsCampaigns[0];
  const messages = demoCustomers.slice(0, Math.min(campaign.recipient_count, 12)).map((c, i) => ({
    phone: c.phone,
    name: c.name,
    status: campaign.failed_count > 0 && i < campaign.failed_count ? 'failed' : 'delivered',
    error: campaign.failed_count > 0 && i < campaign.failed_count ? 'Invalid number' : null,
  }));
  return {
    id: campaign.id,
    status: campaign.status,
    counts: {
      total: campaign.recipient_count,
      sent: campaign.sent_count,
      failed: campaign.failed_count,
      queued: 0,
      delivered: campaign.sent_count,
    },
    messages,
  };
}

export const demoSmsCreditLedger: SmsCreditTransaction[] = [
  { id: 1, kind: 'send_debit', change: -42, balance_after: 340, reference: 'campaign:1', note: 'Expiry reminder blast', created_at: iso(2) },
  { id: 2, kind: 'send_debit', change: -68, balance_after: 382, reference: 'campaign:2', note: 'Maintenance notice', created_at: iso(6) },
  { id: 3, kind: 'refund', change: 3, balance_after: 450, reference: 'campaign:2', note: 'Failed messages refunded', created_at: iso(6) },
  { id: 4, kind: 'send_debit', change: -55, balance_after: 447, reference: 'campaign:3', note: 'Monthly plan promo', created_at: iso(12) },
  { id: 5, kind: 'purchase', change: 500, balance_after: 502, reference: 'SJ008421QW', note: 'Growth bundle', created_at: iso(14) },
  { id: 6, kind: 'purchase', change: 500, balance_after: 2, reference: 'SJ007918QW', note: 'Growth bundle', created_at: iso(45) },
];

export const demoInbox: InboxResponse = {
  unread: 2,
  messages: [
    { id: 1, subject: 'Welcome to the demo!', body: 'This is a preview of your ISP admin inbox. System notices and billing alerts land here.', is_read: false, created_at: iso(0, 2) },
    { id: 2, subject: 'Router back online', body: 'South-B Relay recovered after a 2-hour outage. All services restored.', is_read: false, created_at: iso(0, 6) },
    { id: 3, subject: 'Invoice generated', body: 'Your subscription invoice for last month is ready. Head to Settings → Subscription to view it.', is_read: true, created_at: iso(3) },
  ],
};

// ─── Error message for write operations ─────────────────────────────
export const DEMO_WRITE_ERROR = 'This action is not available in demo mode. Sign up for a free account to get started!';
