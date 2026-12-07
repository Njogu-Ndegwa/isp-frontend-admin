import type { InstallationCharge, InstallationChargePage } from './installationCharges';
import {
  ShopProduct,
  CreateProductRequest,
  UpdateProductRequest,
  ShopOrder,
  ShopOrderStatus,
  ShopPaymentStatus,
  ShopDashboard,
  ShopAnalytics,
  AddTrackingEventRequest,
  ShopTrackingEvent,
  PlaceOrderRequest,
  PlaceOrderResponse,
  InitiatePaymentResponse,
  ShopPaymentStatusResponse,
  DashboardOverview,
  DashboardAnalytics,
  MikroTikMetrics,
  BandwidthHistory,
  TopUsersResponse,
  Customer,
  Plan,
  CreatePlanRequest,
  UpdatePlanRequest,
  RouterPlansResponse,
  PlanPerformanceResponse,
  MpesaTransaction,
  ManualProvisionResponse,
  CustomerPaymentSummary,
  TransactionSummary,
  Router,
  RouterAlertDelayMinutes,
  CreateRouterRequest,
  UpdateRouterRequest,
  RouterUsersResponse,
  ProvisionTokenResponse,
  ProvisionToken,
  VpnType,
  LoginRequest,
  LoginResponse,
  ImpersonationResponse,
  EndImpersonationResponse,
  RegisterRequest,
  Advertiser,
  CreateAdvertiserRequest,
  Ad,
  AdInput,
  AdsManageResponse,
  AdStats,
  AdMediaUploadTicket,
  AdAnalytics,
  AdSaleSummary,
  AdSaleTerms,
  AdPromptInput,
  AdSalesListResponse,
  AdReviewRules,
  AdSellingMode,
  PublicAdReport,
  AdsManageParams,
  FeedAd,
  Rating,
  RatingSummary,
  CustomerMapData,
  Voucher,
  VoucherStats,
  CompensationAllowance,
  OutageWindowRequest,
  OutageApplyRequest,
  OutagePreviewResponse,
  OutageApplyResponse,
  OutageHistoryResponse,
  GenerateVouchersRequest,
  VouchersListResponse,
  VoucherFilters,
  RegisterCustomerRequest,
  UpdateCustomerRequest,
  UpdateCustomerResponse,
  SetCustomerGraceResponse,
  PauseCustomerResponse,
  DeleteCustomerResponse,
  ActivatePPPoERequest,
  StaticActionResponse,
  StaticStatusResponse,
  PPPoECredentials,
  PPPoEActiveResponse,
  RouterInterfacesResponse,
  UpdatePPPoEPortsRequest,
  UpdatePPPoEPortsResponse,
  UpdatePlainPortsRequest,
  UpdatePlainPortsResponse,
  UpdateDualPortsRequest,
  UpdateDualPortsResponse,
  PortConfigJob,
  LoadBalancingStatus,
  LoadBalancingPreflightRequest,
  LoadBalancingPreflightResponse,
  LoadBalancingEnableRequest,
  LoadBalancingEnableResponse,
  LoadBalancingDisableResponse,
  LoadBalancingVerifyResponse,
  RouterWebFigOpenResponse,
  RouterWebFigCloseResponse,
  PPPoECustomerImportResponse,
  RebootRouterRequest,
  RebootRouterResponse,
  PPPoEOverviewResponse,
  PPPoEDiagnoseResponse,
  PPPoEClientDetailsResponse,
  PPPoELogsResponse,
  PPPoESecretsResponse,
  PPPoEMonitorResponse,
  PPPoECustomerPresenceResponse,
  CustomerDevicesResponse,
  CustomerDeviceLimitResponse,
  PPPoECleanupResponse,
  PPPoECleanupError,
  HotspotMonitorResponse,
  HotspotOverviewResponse,
  HotspotLogsResponse,
  PortStatusResponse,
  PortRestartOptionsResponse,
  RestartPortResponse,
  AccessPointsResponse,
  ApActionResponse,
  ApStatusResponse,
  ApCredentialView,
  CpeResponse,
  CpeActionResponse,
  CpeStatusResponse,
  CpeCredentialView,
  PortAnalyticsResponse,
  MacDiagnoseResponse,
  RouterUptimeResponse,
  InsuranceWireGuardStatus,
  InsuranceWireGuardConfigureResponse,
  InsuranceTunnelBatchCurrentResponse,
  InsuranceTunnelBatchJob,
  InsuranceTunnelBatchPreview,
  WalledGardenResponse,
  AddWalledGardenDomainRequest,
  AddWalledGardenIpRequest,
  ActivateEmergencyRequest,
  DeactivateEmergencyRequest,
  EmergencyModeResponse,
  AntiTetherRequest,
  AntiTetherResponse,
  AdminDashboard,
  AdminExpiredOnlineAudit,
  AdminResellersParams,
  AdminResellersResponse,
  AdminResellerDetail,
  AdminPaymentsResponse,
  AdminRoutersResponse,
  AdminCreatePayoutRequest,
  AdminPayoutResponse,
  AdminPayoutsResponse,
  PaymentMethodConfig,
  CreatePaymentMethodRequest,
  UpdatePaymentMethodRequest,
  PaymentMethodTestResult,
  AdminCreateTransactionChargeRequest,
  AdminTransactionChargeResponse,
  AdminTransactionChargesResponse,
  ResellerAccountStatement,
  ResellerPayoutSettings,
  ResellerWithdrawResponse,
  SettlementMode,
  DeleteResellerPreview,
  DeleteResellerResponse,
  AdminResellerStats,
  AdminResellerStatsPeriod,
  B2BFeePreview,
  B2BPayoutRequest,
  B2BPayoutResponse,
  PaginatedResponse,
  UserProfile,
  UpdateProfileRequest,
  ChangePasswordRequest,
  SubscriptionOverview,
  SubscriptionInvoice,
  SubscriptionInvoicesResponse,
  SubscriptionPaymentsResponse,
  SubscriptionPayRequest,
  SubscriptionPayResponse,
  SubscriptionCardPayResponse,
  RepriceInvoiceResponse,
  GrantFreeSetupResponse,
  ConfirmCardPaymentResponse,
  AdminSubscriptionsResponse,
  AdminSubscriptionRevenue,
  AdminExpiringSoon,
  AdminSubscriptionReminders,
  AdminSubscriptionDetail,
  EditSubscriptionRequest,
  EditSubscriptionResponse,
  ActivateSubscriptionResponse,
  DeactivateSubscriptionResponse,
  WaiveInvoiceResponse,
  GenerateInvoicesResponse,
  RequestInvoiceResponse,
  GeneratePreExpiryInvoicesResponse,
  VerifyPaymentsResponse,
  AdminMRRMetrics,
  AdminChurnMetrics,
  AdminSignupsSummary,
  AdminCustomerSignupsTimeSeries,
  AdminSubscriptionRevenueHistory,
  AdminARPUMetrics,
  AdminTrialConversion,
  AdminActivationFunnel,
  AdminRevenueConcentration,
  AdminSmartAlertsResponse,
  AdminRevenueForecast,
  AdminGrowthTargetsResponse,
  AdminEarnings,
  AdminPlatformEarnings,
  AdminEarningsAccount,
  GrowthTargetUpdatePayload,
  LeadSource,
  Lead,
  LeadDetail,
  LeadActivity,
  LeadFollowUp,
  LeadsListResponse,
  ActivitiesResponse,
  FollowUpsResponse,
  LeadPipelineSummary,
  LeadPipelineStats,
  CreateLeadRequest,
  UpdateLeadRequest,
  ChangeStageRequest,
  CreateSourceRequest,
  UpdateSourceRequest,
  CreateActivityRequest,
  CreateFollowUpRequest,
  ConvertLeadRequest,
  ConvertLeadResponse,
  LeadBackfillRequest,
  LeadBackfillResponse,
  LeadStage,
  AccessCredential,
  DeleteAccessCredentialResponse,
  AccessCredentialsListResponse,
  AccessCredentialFilters,
  CreateAccessCredentialRequest,
  CreateAccessCredentialResponse,
  UpdateAccessCredentialRequest,
  CustomerUsageResponse,
  CustomerAuditLogResponse,
  CustomerRouterLogPullResponse,
  CustomerUsagePeriod,
  CustomerUsageTimeline,
  UsageTimelineGranularity,
  RouterLive,
  RouterHealthHistory,
  RouterHealthRanking,
  HealthHistoryRange,
  TopUsersWindow,
  ResellerTopUsageEntry,
  PortalSettingsResponse,
  PublicPortalResponse,
  PublicDeviceStatusResponse,
  AccessCodeDevicesRequest,
  AccessCodeDevicesResponse,
  AccessCodeDisconnectRequest,
  AccessCodeDisconnectResponse,
  AccessCodeRedeemRequest,
  AccessCodeRedeemResponse,
  ShareOwnerStatusResponse,
  ShareSubscriptionCodeCreateRequest,
  ShareSubscriptionCodeRedeemRequest,
  ShareSubscriptionCodeResponse,
  ShareSubscriptionDisconnectRequest,
  ShareSubscriptionDisconnectResponse,
  ShareSubscriptionRequest,
  ShareSubscriptionResponse,
  UpdatePortalSettingsRequest,
  UpdatePortalSettingsResponse,
  ROUTER_THEME_FIELDS,
  RouterThemeResponse,
  RouterThemesListResponse,
  UpdateRouterThemeRequest,
  RevenueOverTimePeriod,
  RevenueOverTimeResponse,
  DailyTransactionsPeriod,
  DailyTransactionsResponse,
  TransactionPaymentMethod,
  TransactionStatusFilter,
  DbPoolResponse,
  RouterCpuByModelResponse,
  OpsHealthResponse,
  OvesHealthResponse,
  OvesHistoryResponse,
  OvesGqlInsights,
  OpsHealthHistory,
  OpsHealthWindowReport,
  OpsHealthProblemRoutersSection,
  AdminSubscriptionCollectionsSummary,
  AdminSubscriptionPaymentsResponse,
  OwnerBankDestination,
  CreateBankDestinationRequest,
  SendToBankRequest,
  SendToBankResponse,
  B2BTransactionsResponse,
  UnmatchedPayment,
  AttributePaymentRequest,
  AttributePaymentResponse,
  CreditUnmatchedToResellerRequest,
  CreditUnmatchedToResellerResponse,
  C2BRegisterRequest,
  C2BRegisterResponse,
  SmsCreditInfo,
  ExpirySmsSettings,
  AlertContacts,
  CustomerEventSmsSettings,
  CustomerEventSmsSettingsInput,
  CustomerSmsEvent,
  CustomerSmsPreview,
  SmsPurchaseResponse,
  SmsRecipientsResponse,
  SmsSendRequest,
  SmsSendResponse,
  SmsTemplate,
  SmsCampaign,
  SmsCampaignDetail,
  SmsGatewayStatus,
  SmsCreditTransaction,
  InboxResponse,
  MessagingSettings,
  MessagingSettingsUpdate,
  SmsProviderSpec,
  SmsProviderAccount,
  SmsProviderAccountsResponse,
  CreateSmsProviderAccountRequest,
  UpdateSmsProviderAccountRequest,
  SmsProviderTestResult,
  SmsCreditOrder,
  AdminInboxSendRequest,
  AdminInboxSendResponse,
  AdminSmsHistoryResponse,
  CompensationLimitSetting,
  TransferPPPoEResponse,
  StaticCustomerImportOptions,
  StaticCustomerImportResponse,
  StaffMeResponse,
  StaffMember,
  StaffPermissionCatalog,
  CreateStaffRequest,
  UpdateStaffRequest,
  StaffActivityResponse,
  PppoeExpiredRedirectResponse,
  RouterWifiResponse,
  RenameRouterWifiResponse,
  PppoeDeviceLockState,
  PppoeDeviceLockResponse,
  PppoeLockDefaultResponse,
  ShareDeviceType,
} from './types';
import { DEMO_STAFF_CATALOG } from './staffCatalog';
import { buildTransferRequest, type BuildTransferRequestOptions } from './pppoeTransfer';
import { buildStaticImportFormData, filenameFromDisposition } from './staticImport';
import type { DecisionAction, SupportDecision, SupportDeskResponse } from './supportDesk';
import {
  getImpersonation,
  restoreAdmin,
  isReturningToAdmin,
  adminReturnPath,
  IMPERSONATION_READ_ONLY_EVENT,
} from './impersonation';
import {
  STAFF_PERMISSION_DENIED_EVENT,
  errorCodeFromBody,
  loginReasonForAuthCode,
} from './permissions';
// Demo fixtures are ~2,200 lines; load them on demand so real users never
// download them as part of the baseline bundle.
type DemoModule = typeof import('./demoData');
let demoModulePromise: Promise<DemoModule> | null = null;
const loadDemo = (): Promise<DemoModule> => (demoModulePromise ??= import('./demoData'));

// Demo accounts send on the platform gateway and everything is healthy.
function demoGatewayStatus(): SmsGatewayStatus {
  const now = new Date().toISOString();
  const win = (sent: number) => ({ sent, failed: 0, total: sent, success_rate: sent ? 1 : null });
  return {
    gateway: {
      source: 'platform', provider: null, provider_label: null, sender_id: null,
      account_id: null, bills_platform_credits: true, label: null,
      settings_changed_at: null, last_test_at: null, last_test_ok: null, last_test_error: null,
    },
    health: { state: 'ok', reason: null, consecutive_failures: 0, failing_since: null,
              message: 'Messages are going out normally.' },
    metrics: { windows: { '24h': win(12), '7d': win(86), '30d': win(340) },
               last_sent_at: now, last_failed_at: null },
    failure_reasons: [],
    balance: { available: false, unavailable_reason: 'platform_gateway' },
    generated_at: now,
  };
}

// Kept local so the synchronous demoBlock() doesn't need the module.
const DEMO_WRITE_ERROR = 'This action is not available in demo mode. Sign up for a free account to get started!';

const DEMO_CUSTOMER_EVENT_SMS_SETTINGS: CustomerEventSmsSettings = {
  payment_receipt_enabled: false,
  receipt_include_hotspot: false,
  welcome_enabled: false,
  templates: { payment_receipt: null, welcome: null, reminder: null, expiry: null },
  defaults: {
    payment_receipt: 'Payment of {amount} received. Your internet is active until {expiry}. Ref {reference}. - {brand}',
    welcome: 'Welcome to {brand}! Username: {username} Password: {password}. Pay via M-Pesa Paybill {paybill}, Account {account} to activate.',
    reminder: 'Reminder: Your internet expires soon. Pay via M-Pesa Paybill {paybill}, Account {account} to avoid disconnection. - {brand}',
    expiry: 'Your internet has expired. Pay via M-Pesa Paybill {paybill}, Account {account} to restore service. - {brand}',
  },
  placeholders: {
    payment_receipt: ['name', 'brand', 'plan', 'expiry', 'account', 'paybill', 'support_phone', 'amount', 'reference'],
    welcome: ['name', 'brand', 'plan', 'expiry', 'account', 'paybill', 'support_phone', 'username', 'password'],
    reminder: ['name', 'brand', 'plan', 'expiry', 'account', 'paybill', 'support_phone'],
    expiry: ['name', 'brand', 'plan', 'expiry', 'account', 'paybill', 'support_phone'],
  },
  max_length: 480,
};

const DEFAULT_API_BASE_URL = 'https://isp.bitwavetechnologies.com/api';

const normalizeApiBaseUrl = (url: string): string => {
  const trimmed = url.trim().replace(/\/+$/, '');
  return trimmed.endsWith('/api') ? trimmed : `${trimmed}/api`;
};

export const API_BASE_URL = normalizeApiBaseUrl(
  process.env.NEXT_PUBLIC_API_BASE_URL || DEFAULT_API_BASE_URL
);
export const API_ORIGIN = API_BASE_URL.replace(/\/api$/, '');
const BASE_URL = API_BASE_URL;

// Sample activity for demo mode, so the page shows what it is for.
function demoCustomerAuditLog(customerId: number, categories?: string[]): CustomerAuditLogResponse {
  const at = (minutesAgo: number) => new Date(Date.now() - minutesAgo * 60_000).toISOString().replace('Z', '');
  const all: CustomerAuditLogResponse['items'] = [
    { id: 'd1', occurred_at: at(95), category: 'session', event_type: 'session_connected', severity: 'info', source: 'router_push', actor: null, router_id: 1,
      message: 'PPPoE session connected (IP 10.10.0.23, from 3C:52:82:AA:BB:CC)', details: { ip: '10.10.0.23', caller_id: '3C:52:82:AA:BB:CC' } },
    { id: 'd2', occurred_at: at(96), category: 'router_log', event_type: 'router_log', severity: 'info', source: 'router_log', actor: null, router_id: 1,
      message: '<pppoe-jane_w>: authenticated', details: { router_time: '12:04:40' } },
    { id: 'd3', occurred_at: at(102), category: 'router_log', event_type: 'router_log', severity: 'warning', source: 'router_log', actor: null, router_id: 1,
      message: '<pppoe-jane_w>: terminating... - peer is not responding', details: { router_time: '11:58:40' } },
    { id: 'd4', occurred_at: at(102), category: 'session', event_type: 'session_disconnected', severity: 'warning', source: 'router_push', actor: null, router_id: 1,
      message: 'PPPoE session ended after 3d 4h, used 18.4 GB down / 1.2 GB up (IP 10.10.0.19)',
      details: { ip: '10.10.0.19', started_at: at(4660), last_seen_at: at(103), download_bytes: 19756849561, upload_bytes: 1288490188 } },
    { id: 'd5', occurred_at: at(1300), category: 'billing', event_type: 'payment_completed', severity: 'info', source: 'system', actor: null, router_id: 1,
      message: 'Payment of 2,500 received by mobile money for 30 day(s) — Home 10Mbps', details: { reference: 'SJK12ABC9' } },
    { id: 'd6', occurred_at: at(1304), category: 'billing', event_type: 'mpesa_failed', severity: 'warning', source: 'system', actor: null, router_id: null,
      message: 'M-Pesa payment of 2,500 failed: Request cancelled by user', details: { phone: '254712345678' } },
  ];
  const items = categories?.length ? all.filter((i) => categories.includes(i.category)) : all;
  return {
    customer: {
      id: customerId, name: 'Jane Wanjiku', phone: '254712345678', status: 'active', expiry: at(-60 * 24 * 12),
      connection_type: 'pppoe', plan: 'Home 10Mbps', pppoe_username: 'jane_w', mac_address: null,
      router_id: 1, router_name: 'Demo Tower',
    },
    live: { online: true, ip: '10.10.0.23', uptime: '1h35m', seen_at: at(0) },
    items, count: items.length, has_more: false, next_before: null, generated_at: new Date().toISOString(),
  };
}

/** Forget the stored login everywhere the API client looks for it. */
function clearStoredSession(): void {
  try {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
  } catch {
    // Blocked storage; the cookies below still go.
  }
  try {
    for (const name of ['auth_token', 'auth_user']) {
      document.cookie = `${name}=; path=/; max-age=0; samesite=lax`;
    }
  } catch {
    // Cookies blocked.
  }
}

/** Save a token the backend reissued (e.g. after a password change). */
function storeSessionToken(token: string): void {
  try {
    localStorage.setItem('auth_token', token);
  } catch {
    // Blocked storage; the cookie below still works.
  }
  try {
    document.cookie = `auth_token=${encodeURIComponent(token)}; path=/; max-age=${60 * 60 * 24 * 30}; samesite=lax`;
  } catch {
    // Cookies blocked.
  }
}

const backendUrl = (path: string): string => {
  if (/^https?:\/\//i.test(path)) return path;
  return `${API_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;
};

class ApiClient {
  private getCookie(name: string): string | null {
    if (typeof document === 'undefined') return null;
    const prefix = `${name}=`;
    const match = document.cookie
      .split(';')
      .map((part) => part.trim())
      .find((part) => part.startsWith(prefix));
    if (!match) return null;
    const raw = match.slice(prefix.length);
    try {
      return decodeURIComponent(raw);
    } catch {
      return raw;
    }
  }

  isDemoMode(): boolean {
    if (typeof window === 'undefined') return false;
    const demoMode = localStorage.getItem('demo_mode') ?? this.getCookie('demo_mode');
    if (demoMode !== 'true') return false;
    try {
      const rawUser = localStorage.getItem('auth_user') ?? this.getCookie('auth_user');
      if (!rawUser) return true;
      const parsed = JSON.parse(rawUser) as { role?: string };
      return parsed.role !== 'admin';
    } catch {
      return true;
    }
  }

  private demoBlock(): never {
    throw new Error(DEMO_WRITE_ERROR);
  }

  private getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('auth_token') ?? this.getCookie('auth_token');
  }

  private getHeaders(authenticated = true): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (authenticated) {
      const token = this.getToken();
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    }

    return headers;
  }

  /**
   * @param preferDetailMessage when the error detail is an object with a
   *   `message`, use that as the Error message instead of the JSON string.
   *   Off by default because some callers (LoadBalancingControls) parse the
   *   JSON back out of `err.message`. The parsed object is always available
   *   on `ApiError.detail`.
   */
  private async handleResponse<T>(response: Response, skipAuthRedirect = false, preferDetailMessage = false): Promise<T> {
    if (!response.ok) {
      if (response.status === 401 && typeof window !== 'undefined' && !skipAuthRedirect) {
        // In demo mode, the token "demo-token" is not recognized by the real
        // backend. Any endpoint that wasn't stubbed will 401 — we must NOT
        // wipe the demo session and bounce the user back to /login. Instead,
        // throw a benign error so the calling page just shows a fallback.
        if (this.isDemoMode()) {
          throw new Error('Endpoint not available in demo mode.');
        }
        // Viewing as a reseller: the View-as session ended or expired. Put the
        // admin's own session back instead of logging them out.
        // Several requests fail at once when it ends: only the first one
        // restores and redirects. Later ones (and any that land after Exit
        // restored the admin) must not wipe the restored admin token.
        if (getImpersonation()) {
          const origin = restoreAdmin();
          window.location.assign(adminReturnPath(origin, true));
          throw new ApiError('View-as session ended', 401, { code: 'impersonation_ended' });
        }
        if (isReturningToAdmin()) {
          throw new ApiError('View-as session ended', 401, { code: 'impersonation_ended' });
        }
        // The account owner changed this staff member's access (or the owner's
        // password changed elsewhere): the token was revoked on purpose. Clear
        // the whole session and tell them why on the login page.
        const body: unknown = await response.clone().json().catch(() => null);
        const authCode = errorCodeFromBody(body);
        const reason = loginReasonForAuthCode(authCode);
        if (reason) {
          clearStoredSession();
          window.location.href = `/login?reason=${reason}`;
          throw new ApiError('Your session ended. Please sign in again.', 401, { code: authCode });
        }
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
        window.location.href = '/login';
        throw new Error('Session expired. Please log in again.');
      }
      const error = await response.json().catch(() => ({ detail: 'An error occurred' }));
      const detail: unknown = error?.detail;
      const detailMessage = detail && typeof detail === 'object' && !Array.isArray(detail)
        ? (detail as { message?: unknown }).message
        : undefined;
      const errorMessage = typeof detail === 'string'
        ? detail
        : preferDetailMessage && typeof detailMessage === 'string' && detailMessage
          ? detailMessage
          : JSON.stringify(detail) || `HTTP error! status: ${response.status}`;
      const errorCode = typeof error?.code === 'string' ? error.code : undefined;
      if (response.status === 403 && errorCode === 'impersonation_read_only' && typeof window !== 'undefined') {
        // Read-only View-as: the page shows the message where the action was
        // taken; the banner also flags it in case a page swallows the error.
        window.dispatchEvent(new CustomEvent(IMPERSONATION_READ_ONLY_EVENT, { detail: errorMessage }));
        throw new ApiError(errorMessage, 403, { code: errorCode });
      }
      if (response.status === 403 && (errorCode ?? errorCodeFromBody(error)) === 'staff_permission_denied') {
        // A staff member tried something the owner hasn't allowed. Say so
        // (StaffAccessListener toasts it) but keep them signed in.
        const nested = detail && typeof detail === 'object' && !Array.isArray(detail)
          ? detail as { detail?: unknown; message?: unknown; permission?: unknown }
          : undefined;
        const message = typeof detail === 'string'
          ? detail
          : typeof nested?.message === 'string'
            ? nested.message
            : typeof nested?.detail === 'string'
              ? nested.detail
              : 'You do not have permission to do this. Ask the account owner.';
        const permission = typeof error?.permission === 'string'
          ? error.permission
          : typeof nested?.permission === 'string' ? nested.permission : undefined;
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent(STAFF_PERMISSION_DENIED_EVENT, { detail: { message, permission } }));
        }
        throw new ApiError(message, 403, { code: 'staff_permission_denied', permission });
      }
      if (response.status === 403 && typeof errorMessage === 'string' && errorMessage.includes('subscription') && typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('subscription-blocked', { detail: errorMessage }));
      }
      if (detail && typeof detail === 'object') {
        // Structured detail (e.g. 409 device_limit_reached): keep it for callers.
        throw new ApiError(errorMessage, response.status, detail);
      }
      throw new ApiError(errorMessage, response.status);
    }
    return response.json();
  }

  // Independent installation records: never use customer payment/activation APIs.
  async getInstallationCharges(customerId: number, offset = 0): Promise<InstallationChargePage> {
    if (this.isDemoMode()) return { charges: [], next_offset: null, can_create: false };
    const response = await fetch(`${BASE_URL}/customers/${customerId}/installation-charges?limit=50&offset=${offset}`, { headers: this.getHeaders() });
    return this.handleResponse<InstallationChargePage>(response);
  }

  async recordInstallationCharge(customerId: number, body: { idempotency_key: string; amount_minor: number; description: string }): Promise<InstallationCharge> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/installation-charges`, { method: 'POST', headers: this.getHeaders(), body: JSON.stringify(body) });
    return this.handleResponse<InstallationCharge>(response);
  }

  async recordInstallationChargeEvent(customerId: number, chargeId: number, body: { idempotency_key: string; kind: 'external_payment' | 'waiver'; amount_minor: number; reason: string; external_reference?: string }): Promise<InstallationCharge> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/installation-charges/${chargeId}/events`, { method: 'POST', headers: this.getHeaders(), body: JSON.stringify(body) });
    return this.handleResponse<InstallationCharge>(response);
  }

  async reverseInstallationChargeEvent(customerId: number, chargeId: number, eventId: number, body: { idempotency_key: string; reason: string }): Promise<InstallationCharge> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/installation-charges/${chargeId}/events/${eventId}/reversal`, { method: 'POST', headers: this.getHeaders(), body: JSON.stringify(body) });
    return this.handleResponse<InstallationCharge>(response);
  }

  // Dashboard Analytics (new endpoint with flexible date filtering)
  async getDashboardAnalytics(
    userId = 1,
    options: {
      preset?: 'today' | 'this_month';
      days?: number;
      startDate?: string;
      endDate?: string;
      routerId?: number;
    } = { days: 7 }
  ): Promise<DashboardAnalytics> {
    if (this.isDemoMode()) return (await loadDemo()).demoDashboardAnalytics;
    const params = new URLSearchParams();
    params.append('user_id', userId.toString());

    if (options.routerId) {
      params.append('router_id', options.routerId.toString());
    }

    if (options.preset) {
      params.append('preset', options.preset);
    } else if (options.startDate && options.endDate) {
      params.append('start_date', options.startDate);
      params.append('end_date', options.endDate);
    } else if (options.days) {
      params.append('days', options.days.toString());
    }

    const response = await fetch(
      `${BASE_URL}/dashboard/analytics?${params.toString()}`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse<DashboardAnalytics>(response);
  }

  async getRevenueOverTime(options: {
    period?: RevenueOverTimePeriod;
    startDate?: string;
    endDate?: string;
    routerId?: number;
  } = {}): Promise<RevenueOverTimeResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoRevenueOverTime(options);
    const params = new URLSearchParams();
    if (options.startDate && options.endDate) {
      params.append('start_date', options.startDate);
      params.append('end_date', options.endDate);
    } else if (options.period) {
      params.append('period', options.period);
    }
    if (options.routerId) {
      params.append('router_id', options.routerId.toString());
    }
    const response = await fetch(
      `${BASE_URL}/dashboard/revenue-over-time?${params.toString()}`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse<RevenueOverTimeResponse>(response);
  }

  // Daily Transactions - GET /api/dashboard/transactions-daily
  async getTransactionsDaily(options: {
    period?: DailyTransactionsPeriod;
    startDate?: string;
    endDate?: string;
    routerId?: number;
    paymentMethod?: TransactionPaymentMethod;
    status?: TransactionStatusFilter;
    byPort?: boolean;
  } = {}): Promise<DailyTransactionsResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoTransactionsDaily(options);
    const params = new URLSearchParams();
    if (options.startDate && options.endDate) {
      params.append('start_date', options.startDate);
      params.append('end_date', options.endDate);
    } else if (options.period && options.period !== 'custom') {
      params.append('period', options.period);
    }
    if (options.routerId) params.append('router_id', options.routerId.toString());
    if (options.paymentMethod) params.append('payment_method', options.paymentMethod);
    if (options.status) params.append('status', options.status);
    if (options.byPort && options.routerId) params.append('by_port', 'true');

    const response = await fetch(
      `${BASE_URL}/dashboard/transactions-daily?${params.toString()}`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse<DailyTransactionsResponse>(response);
  }

  // DB Pool Monitoring - GET /api/admin/db-pool[?include_activity=true]
  // Admin only. Lightweight by default; pass includeActivity=true sparingly.
  async getDbPool(includeActivity = false): Promise<DbPoolResponse> {
    const params = new URLSearchParams();
    if (includeActivity) params.append('include_activity', 'true');
    const qs = params.toString();
    const url = `${BASE_URL}/admin/db-pool${qs ? `?${qs}` : ''}`;
    const response = await fetch(url, { headers: this.getHeaders() });
    return this.handleResponse<DbPoolResponse>(response);
  }

  // Router CPU by model - GET /api/admin/router-cpu/by-model (admin only).
  // Fleet CPU history per board model with app deploys as markers.
  async getRouterCpuByModel(params: { hours: number; splitVersion?: boolean; step?: number }): Promise<RouterCpuByModelResponse> {
    const qs = new URLSearchParams({ hours: String(params.hours) });
    if (params.splitVersion) qs.append('split_version', 'true');
    if (params.step) qs.append('step', String(params.step));
    const response = await fetch(`${BASE_URL}/admin/router-cpu/by-model?${qs.toString()}`, { headers: this.getHeaders() });
    return this.handleResponse<RouterCpuByModelResponse>(response);
  }

  // Operations health - GET /api/admin/ops-health (admin only). Returns null on
  // any failure so the panel can render an "unavailable" state instead of
  // taking the dashboard down with it.
  async getOpsHealth(): Promise<OpsHealthResponse | null> {
    try {
      const response = await fetch(`${BASE_URL}/admin/ops-health`, { headers: this.getHeaders() });
      return await this.handleResponse<OpsHealthResponse>(response);
    } catch { return null; }
  }

  // OVES platform health - GET /api/admin/oves-health (admin only). Null on any
  // failure so the panel renders "unavailable" instead of breaking the dashboard.
  async getOvesHealth(): Promise<OvesHealthResponse | null> {
    try {
      const response = await fetch(`${BASE_URL}/admin/oves-health`, { headers: this.getHeaders() });
      return await this.handleResponse<OvesHealthResponse>(response);
    } catch { return null; }
  }

  // GET /api/admin/oves-health/graphql/graphs -> Apollo graphs the errors view can show
  async getOvesGraphqlGraphs(): Promise<{ configured: boolean; graphs: { graph: string; label: string; role: string }[] } | null> {
    try {
      const response = await fetch(`${BASE_URL}/admin/oves-health/graphql/graphs`, { headers: this.getHeaders() });
      return await this.handleResponse(response);
    } catch { return null; }
  }

  // GET /api/admin/oves-health/graphql?graph=G&hours=N[&operation=O] -> Studio-style insights.
  // Throws with the backend detail so the view can say why (Apollo down, key revoked).
  async getOvesGraphqlInsights(graph: string, hours: number, operation?: string): Promise<OvesGqlInsights> {
    const params = new URLSearchParams({ graph, hours: String(hours) });
    if (operation) params.set('operation', operation);
    const response = await fetch(`${BASE_URL}/admin/oves-health/graphql?${params.toString()}`, { headers: this.getHeaders() });
    return this.handleResponse<OvesGqlInsights>(response, false, true);
  }

  // GET /api/admin/oves-health/history?hours=N[&probe=id] -> bucketed history (max 14 days)
  async getOvesHealthHistory(hours: number, probe?: string): Promise<OvesHistoryResponse | null> {
    try {
      const params = new URLSearchParams({ hours: String(hours) });
      if (probe) params.set('probe', probe);
      const response = await fetch(`${BASE_URL}/admin/oves-health/history?${params.toString()}`, { headers: this.getHeaders() });
      return await this.handleResponse<OvesHistoryResponse>(response);
    } catch { return null; }
  }

  // GET /api/admin/ops-health/window?start=ISO&end=ISO[&router_id=N] -> live look-back report
  // `owner` = reseller email or user id: scopes the whole report to their routers.
  async getOpsHealthWindow(startIso: string, endIso: string, routerId?: number, owner?: string): Promise<OpsHealthWindowReport | null> {
    try {
      const params = new URLSearchParams({ start: startIso, end: endIso });
      if (routerId) params.set('router_id', String(routerId));
      if (owner && owner.trim()) params.set('owner', owner.trim());
      const response = await fetch(`${BASE_URL}/admin/ops-health/window?${params.toString()}`, { headers: this.getHeaders() });
      return await this.handleResponse<OpsHealthWindowReport>(response);
    } catch { return null; }
  }

  // GET /api/admin/ops-health/problem-routers?hours=N (1..72) -> problem routers
  // judged live on the last N hours, with the rules used (`criteria`).
  async getOpsHealthProblemRouters(hours: number): Promise<OpsHealthProblemRoutersSection | null> {
    try {
      const response = await fetch(`${BASE_URL}/admin/ops-health/problem-routers?hours=${hours}`, { headers: this.getHeaders() });
      return await this.handleResponse<OpsHealthProblemRoutersSection>(response);
    } catch { return null; }
  }

  // GET /api/admin/ops-health/history?hours=N -> { points: [...] }
  async getOpsHealthHistory(hours = 24): Promise<OpsHealthHistory | null> {
    try {
      const response = await fetch(`${BASE_URL}/admin/ops-health/history?hours=${hours}`, { headers: this.getHeaders() });
      return await this.handleResponse<OpsHealthHistory>(response);
    } catch { return null; }
  }

  // MikroTik Metrics - GET /api/mikrotik/health[?router_id=<id>][&include_sessions=true][&prefer_snapshot=true]
  // The default response is slim (no per-session arrays). Pass `includeSessions=true` only for
  // legacy/backward-compat consumers — the array is capped at 50 entries; for full drill-down
  // use getPPPoEActiveSessions(routerId) / getActiveSessions(routerId).
  // Dashboard tiles can pass `preferSnapshot=true` to avoid waiting on a cold live RouterOS call.
  async getMikroTikMetrics(
    routerId?: number,
    options: { includeSessions?: boolean; preferSnapshot?: boolean } = {}
  ): Promise<MikroTikMetrics> {
    if (this.isDemoMode()) return (await loadDemo()).demoMikroTikMetrics;
    const params = new URLSearchParams();
    if (routerId) {
      params.append('router_id', routerId.toString());
    }
    if (options.includeSessions) {
      params.append('include_sessions', 'true');
    }
    if (options.preferSnapshot) {
      params.append('prefer_snapshot', 'true');
    }
    const qs = params.toString();
    const url = qs
      ? `${BASE_URL}/mikrotik/health?${qs}`
      : `${BASE_URL}/mikrotik/health`;
    const response = await fetch(url, { headers: this.getHeaders() });
    const data = await this.handleResponse<Record<string, unknown>>(response);

    // Transform snake_case API response to camelCase for frontend
    return this.transformMikroTikResponse(data);
  }

  // Transform MikroTik API response from snake_case to camelCase
  private transformMikroTikResponse(data: Record<string, unknown>): MikroTikMetrics {
    const system = data.system as Record<string, unknown> | undefined;
    const memory = data.memory as Record<string, unknown> | undefined;
    const storage = data.storage as Record<string, unknown> | undefined;
    const bandwidth = data.bandwidth as Record<string, unknown> | undefined;

    // User counts. The backend now exposes hotspot/pppoe/total explicitly and guarantees
    // total == hotspot + pppoe. We fall back to legacy fields only if the new ones are absent
    // (e.g. older backend deployments) and re-compute total locally as a last resort.
    const hotspotRaw = data.active_hotspot_users ?? data.active_users;
    const pppoeRaw = data.active_pppoe_users;
    const activeHotspotUsers = (hotspotRaw as number) ?? 0;
    const activePppoeUsers = (pppoeRaw as number) ?? 0;
    const activeTotalUsers =
      (data.active_total_users as number) ?? activeHotspotUsers + activePppoeUsers;

    return {
      system: {
        uptime: (system?.uptime as string) ?? '',
        version: (system?.version as string) ?? '',
        platform: (system?.platform as string) ?? '',
        boardName: (system?.board_name as string) ?? '',
        architecture: (system?.architecture as string) ?? '',
        cpu: (system?.cpu as string) ?? '',
        cpuCount: (system?.cpu_count as number) ?? 0,
        cpuFrequencyMhz: (system?.cpu_frequency_mhz as number) ?? 0,
      },
      cpuLoadPercent: (data.cpu_load_percent as number) ?? 0,
      memory: {
        totalBytes: (memory?.total_bytes as number) ?? 0,
        freeBytes: (memory?.free_bytes as number) ?? 0,
        usedBytes: (memory?.used_bytes as number) ?? 0,
        usedPercent: (memory?.used_percent as number) ?? 0,
      },
      storage: {
        totalBytes: (storage?.total_bytes as number) ?? 0,
        freeBytes: (storage?.free_bytes as number) ?? 0,
        usedBytes: (storage?.used_bytes as number) ?? 0,
        usedPercent: (storage?.used_percent as number) ?? 0,
      },
      healthSensors: (data.health_sensors as Record<string, unknown>) ?? {},
      activeSessions: (data.active_sessions as Array<unknown>) ?? [],
      activeSessionCount: activeHotspotUsers,
      activeHotspotUsers,
      activePppoeUsers,
      activeTotalUsers,
      activePppoeSessions: (data.active_pppoe_sessions as Array<unknown>) ?? [],
      activePppoeCount: activePppoeUsers,
      sessionsTruncated: (data.sessions_truncated as boolean) ?? false,
      interfaces: (data.interfaces as Array<unknown>) ?? [],
      generatedAt: (data.generated_at as string) ?? '',
      healthSource: (data.health_source as 'push' | 'snmp' | 'routeros' | undefined) ?? undefined,
      healthSampledAt: (data.health_sampled_at as string | undefined) ?? undefined,
      uptime: (system?.uptime as string) ?? '',
      // Additional fields
      routerId: (data.router_id as number) ?? 0,
      routerName: (data.router_name as string) ?? '',
      bandwidth: bandwidth ? {
        downloadMbps: (bandwidth.download_mbps as number) ?? 0,
        uploadMbps: (bandwidth.upload_mbps as number) ?? 0,
      } : undefined,
      snapshotAgeSeconds: (data.snapshot_age_seconds as number) ?? 0,
      cached: (data.cached as boolean) ?? false,
      cacheAgeSeconds: (data.cache_age_seconds as number) ?? 0,
      stale: (data.stale as boolean) ?? false,
      live: data.live as boolean | undefined,
      fallbackReason: (data.fallback_reason as string) ?? '',
      refreshInProgress: (data.refresh_in_progress as boolean) ?? false,
      retryAfterSeconds: (data.retry_after_seconds as number) ?? 0,
    } as MikroTikMetrics;
  }

  // Bandwidth History
  // Calendar options (preset / days / startDate+endDate) make the backend cut
  // the window at local midnight (EAT) so "Today" is the current day, not a
  // rolling 24h that bleeds into yesterday. `hours` is the legacy fallback.
  async getBandwidthHistory(
    options: {
      preset?: 'today' | 'yesterday' | 'this_month';
      days?: number;
      startDate?: string;
      endDate?: string;
      hours?: number;
      routerId?: number;
    } = {}
  ): Promise<BandwidthHistory> {
    if (this.isDemoMode()) return (await loadDemo()).demoBandwidthHistory;
    const params = new URLSearchParams();
    if (options.startDate && options.endDate) {
      params.append('start_date', options.startDate);
      params.append('end_date', options.endDate);
    } else if (options.preset) {
      params.append('preset', options.preset);
    } else if (options.days) {
      params.append('days', options.days.toString());
    } else {
      params.append('hours', (options.hours ?? 24).toString());
    }
    if (options.routerId) {
      params.append('router_id', options.routerId.toString());
    }
    const response = await fetch(
      `${BASE_URL}/mikrotik/bandwidth-history?${params.toString()}`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse<BandwidthHistory>(response);
  }

  // Top Users by Bandwidth
  async getTopUsers(limit = 10, routerId?: number, window: TopUsersWindow = 'today'): Promise<TopUsersResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoTopUsers;
    const params = new URLSearchParams();
    params.append('limit', limit.toString());
    params.append('window', window);
    if (routerId) {
      params.append('router_id', routerId.toString());
    }
    const response = await fetch(
      `${BASE_URL}/mikrotik/top-users?${params.toString()}`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse<TopUsersResponse>(response);
  }

  // Dashboard Overview (legacy)
  async getDashboardOverview(userId = 1): Promise<DashboardOverview> {
    if (this.isDemoMode()) return (await loadDemo()).demoDashboardOverview;
    const response = await fetch(
      `${BASE_URL}/dashboard/overview?user_id=${userId}`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse<DashboardOverview>(response);
  }

  // Customers
  async getCustomers(userId?: number): Promise<Customer[]>;
  async getCustomers(userId: number, page: number, perPage: number): Promise<PaginatedResponse<Customer>>;
  async getCustomers(userId = 1, page?: number, perPage?: number): Promise<Customer[] | PaginatedResponse<Customer>> {
    if (this.isDemoMode()) {
      const all = (await loadDemo()).demoCustomers;
      if (page && perPage) {
        const start = (page - 1) * perPage;
        return { data: all.slice(start, start + perPage), page, per_page: perPage, total: all.length, total_pages: Math.ceil(all.length / perPage) };
      }
      return all;
    }
    const params = new URLSearchParams({ user_id: userId.toString() });
    if (page) params.append('page', page.toString());
    if (perPage) params.append('per_page', perPage.toString());
    const response = await fetch(
      `${BASE_URL}/customers?${params.toString()}`,
      { headers: this.getHeaders() }
    );
    const result = await this.handleResponse<Customer[] | PaginatedResponse<Customer>>(response);
    if (page && perPage && Array.isArray(result)) {
      const total = result.length;
      const start = (page - 1) * perPage;
      return { data: result.slice(start, start + perPage), page, per_page: perPage, total, total_pages: Math.ceil(total / perPage) || 1 };
    }
    if (!page || !perPage) {
      // Caller expects a plain array — normalize a paginated envelope if the
      // backend ever returns one for an unpaginated request.
      return Array.isArray(result) ? result : (result.data ?? []);
    }
    return result;
  }

  /** One customer, with the full register details (incl. the ID / passport number). */
  async getCustomerDetail(customerId: number): Promise<Customer> {
    if (this.isDemoMode()) {
      const found = (await loadDemo()).demoCustomers.find((c) => c.id === customerId);
      if (!found) throw new Error('Customer not found');
      return found;
    }
    const response = await fetch(`${BASE_URL}/customers/${customerId}`, { headers: this.getHeaders() });
    return this.handleResponse<Customer>(response);
  }

  /**
   * The few accounts linked to one customer (subscription owner, companions,
   * same phone number), for its detail page. Replaces downloading the whole
   * customer list. Empty when the backend doesn't offer it (yet) or fails:
   * the linked-accounts panel is optional.
   */
  async getRelatedCustomers(customerId: number): Promise<Customer[]> {
    if (this.isDemoMode()) return (await loadDemo()).demoCustomers.filter((c) => c.id !== customerId);
    try {
      const response = await fetch(`${BASE_URL}/customers/${customerId}/related`, { headers: this.getHeaders() });
      if (!response.ok) return [];
      const body = (await response.json()) as { customers?: Customer[] };
      return Array.isArray(body.customers) ? body.customers : [];
    } catch {
      return [];
    }
  }

  /** Ids of customers whose ID / passport number contains `query` (the list only has them masked). */
  async getNationalIdMatches(query: string): Promise<number[]> {
    if (this.isDemoMode()) return [];
    const params = new URLSearchParams({ q: query });
    const response = await fetch(`${BASE_URL}/customers/national-id-matches?${params.toString()}`, {
      headers: this.getHeaders(),
    });
    const result = await this.handleResponse<{ customer_ids: number[] }>(response);
    return result.customer_ids ?? [];
  }

  async getActiveCustomers(userId?: number): Promise<Customer[]>;
  async getActiveCustomers(userId: number, page: number, perPage: number): Promise<PaginatedResponse<Customer>>;
  async getActiveCustomers(userId = 1, page?: number, perPage?: number): Promise<Customer[] | PaginatedResponse<Customer>> {
    if (this.isDemoMode()) {
      const all = (await loadDemo()).demoCustomers.filter(c => c.status === 'active');
      if (page && perPage) {
        const start = (page - 1) * perPage;
        return { data: all.slice(start, start + perPage), page, per_page: perPage, total: all.length, total_pages: Math.ceil(all.length / perPage) };
      }
      return all;
    }
    const params = new URLSearchParams({ user_id: userId.toString() });
    if (page) params.append('page', page.toString());
    if (perPage) params.append('per_page', perPage.toString());
    const response = await fetch(
      `${BASE_URL}/customers/active?${params.toString()}`,
      { headers: this.getHeaders() }
    );
    const result = await this.handleResponse<Customer[] | PaginatedResponse<Customer>>(response);
    if (page && perPage && Array.isArray(result)) {
      const total = result.length;
      const start = (page - 1) * perPage;
      return { data: result.slice(start, start + perPage), page, per_page: perPage, total, total_pages: Math.ceil(total / perPage) || 1 };
    }
    if (!page || !perPage) {
      // Caller expects a plain array — normalize a paginated envelope if the
      // backend ever returns one for an unpaginated request.
      return Array.isArray(result) ? result : (result.data ?? []);
    }
    return result;
  }

  // Plans
  async getPlans(userId?: number, connectionType?: string): Promise<Plan[]> {
    if (this.isDemoMode()) return connectionType ? (await loadDemo()).demoPlans.filter(p => p.connection_type === connectionType) : (await loadDemo()).demoPlans;
    const params = new URLSearchParams();
    if (userId) params.append('user_id', userId.toString());
    if (connectionType) params.append('connection_type', connectionType);

    const response = await fetch(
      `${BASE_URL}/plans?${params.toString()}`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse<Plan[]>(response);
  }

  async getPlansForRouter(routerId: number, connectionType?: string): Promise<RouterPlansResponse> {
    if (this.isDemoMode()) {
      const plans = (await loadDemo()).demoPlans;
      return {
        router_id: routerId,
        router_name: 'Demo Router',
        emergency_active: false,
        plans: plans.map(p => ({ ...p, scoped_to_this_router: false })),
        total_plans: plans.length,
        offered_here: plans.length,
      };
    }
    const params = connectionType ? `?connection_type=${encodeURIComponent(connectionType)}` : '';
    const response = await fetch(`${BASE_URL}/plans/by-router/${routerId}${params}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<RouterPlansResponse>(response);
  }

  async createPlan(plan: CreatePlanRequest): Promise<Plan> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/plans/create`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(plan),
    });
    return this.handleResponse<Plan>(response);
  }

  async updatePlan(planId: number, updates: UpdatePlanRequest): Promise<Plan> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/plans/${planId}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(updates),
    });
    return this.handleResponse<Plan>(response);
  }

  async deletePlan(planId: number, userId = 1): Promise<{ success: boolean; message: string }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(
      `${BASE_URL}/plans/${planId}?user_id=${userId}`,
      { method: 'DELETE', headers: this.getHeaders() }
    );
    return this.handleResponse(response);
  }

  async getPublicPortal(identity: string): Promise<PublicPortalResponse> {
    const response = await fetch(`${BASE_URL}/public/portal/${encodeURIComponent(identity)}`, {
      headers: this.getHeaders(false),
    });
    return this.handleResponse<PublicPortalResponse>(response, true);
  }

  /** List the devices on a plan, proven by its voucher / access code / M-Pesa receipt. */
  async accessCodeDevices(data: AccessCodeDevicesRequest): Promise<AccessCodeDevicesResponse> {
    const response = await fetch(`${BASE_URL}/public/access-code/devices`, {
      method: 'POST',
      headers: this.getHeaders(false),
      body: JSON.stringify(data),
    });
    return this.handleResponse<AccessCodeDevicesResponse>(response, true, true);
  }

  /** Remove a shared device (pairing_id) or the main device (main_device: true) from a plan. */
  async accessCodeDisconnect(data: AccessCodeDisconnectRequest): Promise<AccessCodeDisconnectResponse> {
    const response = await fetch(`${BASE_URL}/public/access-code/disconnect`, {
      method: 'POST',
      headers: this.getHeaders(false),
      body: JSON.stringify(data),
    });
    return this.handleResponse<AccessCodeDisconnectResponse>(response, true, true);
  }

  /**
   * Join a device to a plan with its code. A full plan throws an ApiError with
   * status 409 whose `detail` is an AccessCodeDeviceLimitDetail.
   */
  async accessCodeRedeem(data: AccessCodeRedeemRequest): Promise<AccessCodeRedeemResponse> {
    const response = await fetch(`${BASE_URL}/public/access-code/redeem`, {
      method: 'POST',
      headers: this.getHeaders(false),
      body: JSON.stringify(data),
    });
    return this.handleResponse<AccessCodeRedeemResponse>(response, true, true);
  }

  async shareSubscriptionDevice(data: ShareSubscriptionRequest): Promise<ShareSubscriptionResponse> {
    const response = await fetch(`${BASE_URL}/public/device/share-subscription`, {
      method: 'POST',
      headers: this.getHeaders(false),
      body: JSON.stringify(data),
    });
    return this.handleResponse<ShareSubscriptionResponse>(response, true, true);
  }

  async createShareSubscriptionCode(data: ShareSubscriptionCodeCreateRequest): Promise<ShareSubscriptionCodeResponse> {
    const response = await fetch(`${BASE_URL}/public/device/share-subscription/code`, {
      method: 'POST',
      headers: this.getHeaders(false),
      body: JSON.stringify(data),
    });
    return this.handleResponse<ShareSubscriptionCodeResponse>(response, true, true);
  }

  async redeemShareSubscriptionCode(data: ShareSubscriptionCodeRedeemRequest): Promise<ShareSubscriptionResponse> {
    const response = await fetch(`${BASE_URL}/public/device/share-subscription/code/redeem`, {
      method: 'POST',
      headers: this.getHeaders(false),
      body: JSON.stringify(data),
    });
    return this.handleResponse<ShareSubscriptionResponse>(response, true, true);
  }

  async disconnectShareSubscriptionDevice(data: ShareSubscriptionDisconnectRequest): Promise<ShareSubscriptionDisconnectResponse> {
    const response = await fetch(`${BASE_URL}/public/device/share-subscription/disconnect`, {
      method: 'POST',
      headers: this.getHeaders(false),
      body: JSON.stringify(data),
    });
    return this.handleResponse<ShareSubscriptionDisconnectResponse>(response, true, true);
  }

  async getPublicDeviceStatus(routerId: number, macAddress: string): Promise<PublicDeviceStatusResponse> {
    const response = await fetch(
      `${BASE_URL}/public/device/status/${routerId}/${encodeURIComponent(macAddress)}`,
      { headers: this.getHeaders(false) }
    );
    return this.handleResponse<PublicDeviceStatusResponse>(response, true);
  }

  async getShareSubscriptionOwnerStatus(routerId: number, phone: string): Promise<ShareOwnerStatusResponse> {
    const response = await fetch(
      `${BASE_URL}/public/device/share-subscription/status/${routerId}/${encodeURIComponent(phone)}`,
      { headers: this.getHeaders(false) }
    );
    return this.handleResponse<ShareOwnerStatusResponse>(response, true, true);
  }

  async activateEmergencyMode(data: ActivateEmergencyRequest): Promise<EmergencyModeResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/plans/activate-emergency`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse(response);
  }

  async deactivateEmergencyMode(data: DeactivateEmergencyRequest): Promise<EmergencyModeResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/plans/deactivate-emergency`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse(response);
  }

  async enableAntiTethering(data: AntiTetherRequest): Promise<AntiTetherResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/routers/anti-tethering/enable`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse(response);
  }

  async disableAntiTethering(data: AntiTetherRequest): Promise<AntiTetherResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/routers/anti-tethering/disable`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse(response);
  }

  async getPlanPerformance(
    userId?: number,
    startDate?: string,
    endDate?: string
  ): Promise<PlanPerformanceResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoPlanPerformance;
    const params = new URLSearchParams();
    if (userId) params.append('user_id', userId.toString());
    if (startDate) params.append('start_date', startDate);
    if (endDate) params.append('end_date', endDate);

    const response = await fetch(
      `${BASE_URL}/plans/performance?${params.toString()}`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse<PlanPerformanceResponse>(response);
  }

  // Transactions (Mobile + Cash)
  async getTransactions(
    userId?: number,
    routerId?: number,
    startDate?: string,
    endDate?: string,
    status?: string,
    signal?: AbortSignal,
    paymentMethod?: string,
    date?: string,
    page = 1,
    perPage = 20,
    settlement?: 'direct' | 'platform'
  ): Promise<PaginatedResponse<MpesaTransaction>> {
    if (this.isDemoMode()) {
      const all = (await loadDemo()).demoTransactions;
      const start = (page - 1) * perPage;
      return {
        data: all.slice(start, start + perPage),
        page,
        per_page: perPage,
        total: all.length,
        total_pages: Math.ceil(all.length / perPage),
      };
    }
    const params = new URLSearchParams();
    if (userId) params.append('user_id', userId.toString());
    if (routerId) params.append('router_id', routerId.toString());
    if (startDate) params.append('start_date', startDate);
    if (endDate) params.append('end_date', endDate);
    if (status) params.append('status', status);
    if (paymentMethod) params.append('payment_method', paymentMethod);
    if (date) params.append('date', date);
    if (settlement) params.append('settlement', settlement);
    params.append('page', page.toString());
    params.append('per_page', perPage.toString());

    const response = await fetch(
      `${BASE_URL}/mpesa/transactions?${params.toString()}`,
      { headers: this.getHeaders(), signal }
    );
    const result = await this.handleResponse<MpesaTransaction[] | PaginatedResponse<MpesaTransaction>>(response);
    if (Array.isArray(result)) {
      const total = result.length;
      const start = (page - 1) * perPage;
      return {
        data: result.slice(start, start + perPage),
        page,
        per_page: perPage,
        total,
        total_pages: Math.ceil(total / perPage) || 1,
      };
    }
    return result;
  }

  async getTransactionSummary(
    userId?: number,
    routerId?: number,
    startDate?: string,
    endDate?: string,
    signal?: AbortSignal,
    paymentMethod?: string,
    date?: string
  ): Promise<TransactionSummary> {
    if (this.isDemoMode()) return (await loadDemo()).demoTransactionSummary;
    const params = new URLSearchParams();
    if (userId) params.append('user_id', userId.toString());
    if (routerId) params.append('router_id', routerId.toString());
    if (startDate) params.append('start_date', startDate);
    if (endDate) params.append('end_date', endDate);
    if (paymentMethod) params.append('payment_method', paymentMethod);
    if (date) params.append('date', date);

    const response = await fetch(
      `${BASE_URL}/mpesa/transactions/summary?${params.toString()}`,
      { headers: this.getHeaders(), signal }
    );
    return this.handleResponse<TransactionSummary>(response);
  }

  async manualProvisionTransaction(
    paymentMethod: string,
    transactionId: number
  ): Promise<ManualProvisionResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(
      `${BASE_URL}/transactions/${paymentMethod}/${transactionId}/manual-provision`,
      { method: 'POST', headers: this.getHeaders() }
    );
    return this.handleResponse<ManualProvisionResponse>(response);
  }

  // Routers
  async getRouters(): Promise<Router[]> {
    if (this.isDemoMode()) return (await loadDemo()).demoRouters;
    const response = await fetch(`${BASE_URL}/routers`, {
      headers: this.getHeaders(true),
    });
    return this.handleResponse<Router[]>(response);
  }

  async createRouter(router: CreateRouterRequest): Promise<Router> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/routers/create`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(router),
    });
    return this.handleResponse<Router>(response);
  }

  async updateRouter(routerId: number, updates: UpdateRouterRequest): Promise<Router> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/routers/${routerId}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(updates),
    });
    return this.handleResponse<Router>(response);
  }

  async deleteRouter(routerId: number): Promise<{ message: string }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/routers/${routerId}?force=true`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ message: string }>(response);
  }

  async getRoutersByUserId(userId: number): Promise<Router[]> {
    if (this.isDemoMode()) return (await loadDemo()).demoRouters;
    const response = await fetch(`${BASE_URL}/routers?user_id=${userId}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<Router[]>(response);
  }

  async getRouterUptime(routerId: number, hours = 24, recentChecks = 50): Promise<RouterUptimeResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoRouterUptime(routerId, hours);
    const response = await fetch(`${BASE_URL}/routers/${routerId}/uptime?hours=${hours}&recent_checks=${recentChecks}`, {
      headers: this.getHeaders(true),
    });
    return this.handleResponse<RouterUptimeResponse>(response);
  }

  async openRouterWebFig(routerId: number): Promise<RouterWebFigOpenResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/admin/routers/${routerId}/webfig/open`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    const data = await this.handleResponse<RouterWebFigOpenResponse>(response);
    return {
      ...data,
      proxy_url: backendUrl(data.proxy_path),
    };
  }

  async closeRouterWebFig(routerId: number): Promise<RouterWebFigCloseResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/admin/routers/${routerId}/webfig/close`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<RouterWebFigCloseResponse>(response);
  }

  async getInsuranceWireGuardStatus(routerId: number): Promise<InsuranceWireGuardStatus> {
    if (this.isDemoMode()) {
      return {
        success: true,
        active: false,
        router_id: routerId,
        router_name: 'Demo Router',
        current_ip: '10.0.0.28',
        backup_ip: '10.250.0.28',
        verification: {
          ip: '10.250.0.28',
          port: 8728,
          ping_success: false,
          tcp_success: false,
          tcp_error: 'Demo mode',
        },
      };
    }
    const response = await fetch(`${BASE_URL}/admin/routers/${routerId}/insurance-tunnel/status`, {
      headers: this.getHeaders(true),
    });
    return this.handleResponse<InsuranceWireGuardStatus>(response);
  }

  async configureInsuranceWireGuard(routerId: number, apply = false): Promise<InsuranceWireGuardConfigureResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/admin/routers/${routerId}/insurance-tunnel`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ apply }),
    });
    return this.handleResponse<InsuranceWireGuardConfigureResponse>(response);
  }

  async previewInsuranceTunnelBatch(options?: {
    routerIds?: number[];
    limit?: number | null;
    selectionMode?: 'all' | 'online' | 'online_missing_backup' | 'paid_reseller_online_missing_backup';
    tunnelType?: 'all' | 'wireguard' | 'l2tp' | 'auto';
  }): Promise<InsuranceTunnelBatchPreview> {
    if (this.isDemoMode()) this.demoBlock();
    const body: Record<string, unknown> = { apply: false };
    if (options?.routerIds?.length) body.router_ids = options.routerIds;
    if (options?.limit) body.limit = options.limit;
    if (options?.selectionMode && options.selectionMode !== 'all') body.selection_mode = options.selectionMode;
    if (options?.tunnelType && options.tunnelType !== 'all') body.tunnel_type = options.tunnelType;
    const response = await fetch(`${BASE_URL}/admin/insurance-tunnels/batch`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(body),
    });
    return this.handleResponse<InsuranceTunnelBatchPreview>(response);
  }

  async startInsuranceTunnelBatch(options?: {
    routerIds?: number[];
    limit?: number | null;
    selectionMode?: 'all' | 'online' | 'online_missing_backup' | 'paid_reseller_online_missing_backup';
    maxConcurrency?: number;
    tunnelType?: 'all' | 'wireguard' | 'l2tp' | 'auto';
  }): Promise<InsuranceTunnelBatchJob> {
    if (this.isDemoMode()) this.demoBlock();
    const body: Record<string, unknown> = {
      apply: true,
      max_concurrency: options?.maxConcurrency ?? 1,
    };
    if (options?.routerIds?.length) body.router_ids = options.routerIds;
    if (options?.limit) body.limit = options.limit;
    if (options?.selectionMode && options.selectionMode !== 'all') body.selection_mode = options.selectionMode;
    if (options?.tunnelType && options.tunnelType !== 'all') body.tunnel_type = options.tunnelType;
    const response = await fetch(`${BASE_URL}/admin/insurance-tunnels/batch`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(body),
    });
    return this.handleResponse<InsuranceTunnelBatchJob>(response);
  }

  async getCurrentInsuranceTunnelBatch(): Promise<InsuranceTunnelBatchCurrentResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/admin/insurance-tunnels/batch`, {
      headers: this.getHeaders(true),
    });
    return this.handleResponse<InsuranceTunnelBatchCurrentResponse>(response);
  }

  async getInsuranceTunnelBatch(jobId: string): Promise<InsuranceTunnelBatchCurrentResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/admin/insurance-tunnels/batch/${jobId}`, {
      headers: this.getHeaders(true),
    });
    return this.handleResponse<InsuranceTunnelBatchCurrentResponse>(response);
  }

  async getRouterUsers(routerId: number): Promise<RouterUsersResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoRouterUsers(routerId);
    const response = await fetch(`${BASE_URL}/routers/${routerId}/users`, {
      headers: this.getHeaders(true),
    });
    return this.handleResponse<RouterUsersResponse>(response);
  }

  // Provisioning
  async createProvisionToken(vpnType: VpnType = 'wireguard', ssid?: string): Promise<ProvisionTokenResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const body: { vpn_type: VpnType; ssid?: string } = { vpn_type: vpnType };
    if (ssid && ssid.trim()) body.ssid = ssid.trim();
    const response = await fetch(`${BASE_URL}/provision/create`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(body),
    });
    return this.handleResponse<ProvisionTokenResponse>(response);
  }

  async getProvisionTokens(): Promise<ProvisionToken[]> {
    if (this.isDemoMode()) return (await loadDemo()).demoProvisionTokens;
    const response = await fetch(`${BASE_URL}/provision/tokens`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<ProvisionToken[]>(response);
  }

  // Authentication
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: this.getHeaders(false),
      body: JSON.stringify(credentials),
    });
    return this.handleResponse<LoginResponse>(response, true);
  }

  /** Admin only: start a read-only View-as session for a reseller. */
  async startImpersonation(resellerId: number, reason: string): Promise<ImpersonationResponse> {
    const response = await fetch(`${BASE_URL}/admin/impersonate/${resellerId}`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ reason }),
    });
    return this.handleResponse<ImpersonationResponse>(response);
  }

  /** End the View-as session. Uses the current (impersonation) token unless one
   *  is passed — logout passes it because it clears storage straight after. */
  async endImpersonation(token?: string): Promise<EndImpersonationResponse> {
    const headers = token
      ? { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }
      : this.getHeaders();
    const response = await fetch(`${BASE_URL}/impersonation/end`, { method: 'POST', headers });
    // skipAuthRedirect: a 401 here just means the session already ended.
    return this.handleResponse<EndImpersonationResponse>(response, true);
  }

  async register(data: RegisterRequest): Promise<{ message: string }> {
    const response = await fetch(`${BASE_URL}/users/register`, {
      method: 'POST',
      headers: this.getHeaders(false),
      body: JSON.stringify(data),
    });
    return this.handleResponse<{ message: string }>(response, true);
  }

  async forgotPassword(email: string): Promise<{ message: string }> {
    const response = await fetch(`${BASE_URL}/auth/forgot-password`, {
      method: 'POST',
      headers: this.getHeaders(false),
      body: JSON.stringify({ email }),
    });
    return this.handleResponse<{ message: string }>(response, true);
  }

  async resetPassword(token: string, newPassword: string): Promise<{ message: string }> {
    const response = await fetch(`${BASE_URL}/auth/reset-password`, {
      method: 'POST',
      headers: this.getHeaders(false),
      body: JSON.stringify({ token, new_password: newPassword }),
    });
    return this.handleResponse<{ message: string }>(response, true);
  }

  // Advertisers
  async getAdvertisers(): Promise<Advertiser[]> {
    if (this.isDemoMode()) return (await loadDemo()).demoAdvertisers;
    const response = await fetch(`${BASE_URL}/advertisers`, {
      headers: this.getHeaders(true),
    });
    return this.handleResponse<Advertiser[]>(response);
  }

  async createAdvertiser(advertiser: CreateAdvertiserRequest): Promise<Advertiser> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/advertisers`, {
      method: 'POST',
      headers: this.getHeaders(true),
      body: JSON.stringify(advertiser),
    });
    return this.handleResponse<Advertiser>(response);
  }

  // Ads (hero ads). Contract: isp-billing ADS_API.md. GET /api/ads is the
  // public portal feed; managing goes through /api/ads/manage.
  async getManagedAds(params: AdsManageParams = {}): Promise<AdsManageResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoManagedAds(params);
    const qs = new URLSearchParams();
    if (params.status) qs.set('status', params.status);
    if (params.placement) qs.set('placement', params.placement);
    if (params.newly_live) qs.set('newly_live', 'true');
    if (params.bitwave_only) qs.set('bitwave_only', 'true');
    else if (params.owner_user_id != null) qs.set('owner_user_id', String(params.owner_user_id));
    qs.set('page', String(params.page ?? 1));
    qs.set('per_page', String(params.perPage ?? 50));
    const response = await fetch(`${BASE_URL}/ads/manage?${qs.toString()}`, {
      headers: this.getHeaders(true),
    });
    return this.handleResponse<AdsManageResponse>(response);
  }

  /** Bitwave's network-wide ads: the public feed, on the portal's neutral route. */
  async getNetworkPortalAds(): Promise<{ ads: FeedAd[] }> {
    if (this.isDemoMode()) return { ads: [] };
    const response = await fetch(`${BASE_URL}/public/spots?per_page=50`);
    return this.handleResponse<{ ads: FeedAd[] }>(response);
  }

  /** Totals over the caller's ads (admin: all) for the last `days` days. */
  async getAdAnalytics(days = 30): Promise<AdAnalytics> {
    if (this.isDemoMode()) return (await loadDemo()).demoAdAnalytics();
    const response = await fetch(`${BASE_URL}/ads/analytics?days=${days}`, {
      headers: this.getHeaders(true),
    });
    return this.handleResponse<AdAnalytics>(response);
  }

  async getManagedAd(adId: number): Promise<Ad> {
    if (this.isDemoMode()) {
      const ad = (await loadDemo()).demoAds.find((a) => a.id === adId);
      if (!ad) throw new ApiError('Ad not found', 404);
      return ad;
    }
    const response = await fetch(`${BASE_URL}/ads/manage/${adId}`, {
      headers: this.getHeaders(true),
    });
    return this.handleResponse<Ad>(response);
  }

  async createAd(ad: AdInput): Promise<Ad> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/ads`, {
      method: 'POST',
      headers: this.getHeaders(true),
      body: JSON.stringify(ad),
    });
    return this.handleResponse<Ad>(response);
  }

  /** Send only the fields that changed: a reseller's edit to what customers
   *  see sends an approved ad back for review, even if the value is the same. */
  async updateAd(adId: number, updates: AdInput): Promise<Ad> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/ads/${adId}`, {
      method: 'PUT',
      headers: this.getHeaders(true),
      body: JSON.stringify(updates),
    });
    return this.handleResponse<Ad>(response);
  }

  async deleteAd(adId: number): Promise<{ message: string }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/ads/${adId}`, {
      method: 'DELETE',
      headers: this.getHeaders(true),
    });
    return this.handleResponse<{ message: string }>(response);
  }

  /** Admin only. A rejection needs a note; the reseller sees it. */
  async reviewAd(adId: number, action: 'approve' | 'reject', note?: string): Promise<Ad> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/ads/${adId}/review`, {
      method: 'POST',
      headers: this.getHeaders(true),
      body: JSON.stringify({ action, note: note ?? null }),
    });
    return this.handleResponse<Ad>(response);
  }

  async getAdStats(adId: number, days = 30): Promise<AdStats> {
    if (this.isDemoMode()) return (await loadDemo()).demoAdStats(adId, days);
    const response = await fetch(`${BASE_URL}/ads/${adId}/stats?days=${days}`, {
      headers: this.getHeaders(true),
    });
    return this.handleResponse<AdStats>(response);
  }

  // Selling ads through Bitwave: the shop pays Bitwave by M-Pesa, Bitwave
  // keeps 20%, the reseller's 80% joins their payout. ADS_API.md "Selling ads".

  /** Create "An ad I sold"; the shop's phone gets the M-Pesa prompt at once. */
  async createSoldAd(ad: AdInput, terms: AdSaleTerms): Promise<{ ad: Ad; sale: AdSaleSummary }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/ad-sales`, {
      method: 'POST',
      headers: this.getHeaders(true),
      body: JSON.stringify({ ...ad, slot: 'reseller', starts_at: null, expires_at: null, ...terms }),
    });
    return this.handleResponse<{ ad: Ad; sale: AdSaleSummary }>(response, false, true);
  }

  /** May this reseller sell ads yet? Selling is a pilot until an admin opens it. */
  async getAdSellingAccess(): Promise<{ allowed: boolean }> {
    if (this.isDemoMode()) return { allowed: true };
    const response = await fetch(`${BASE_URL}/ad-sales/access`, { headers: this.getHeaders(true) });
    return this.handleResponse<{ allowed: boolean }>(response);
  }

  /** Payment status of a sold ad; polled while a prompt is out. */
  async getAdSale(adId: number): Promise<AdSaleSummary> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/ads/${adId}/sale`, { headers: this.getHeaders(true) });
    return this.handleResponse<AdSaleSummary>(response);
  }

  /** Put an older sold ad (made before payments) up for payment. */
  async startAdSale(adId: number, terms: AdSaleTerms): Promise<AdSaleSummary> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/ads/${adId}/sale`, {
      method: 'POST', headers: this.getHeaders(true), body: JSON.stringify(terms),
    });
    return this.handleResponse<AdSaleSummary>(response, false, true);
  }

  /** (Re)send the M-Pesa prompt for what is due. 409 = one is on the phone now; 429 = too many. */
  async sendAdPaymentPrompt(adId: number, body: AdPromptInput = {}): Promise<AdSaleSummary> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/ads/${adId}/sale/prompt`, {
      method: 'POST', headers: this.getHeaders(true), body: JSON.stringify(body),
    });
    return this.handleResponse<AdSaleSummary>(response, false, true);
  }

  async renewSoldAd(adId: number, body: AdPromptInput = {}): Promise<AdSaleSummary> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/ads/${adId}/sale/renew`, {
      method: 'POST', headers: this.getHeaders(true), body: JSON.stringify(body),
    });
    return this.handleResponse<AdSaleSummary>(response, false, true);
  }

  /** Sold ads with payment status (admin: every reseller's). */
  async getAdSales(params: { payout_status?: string; state?: string; page?: number; perPage?: number } = {}): Promise<AdSalesListResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const qs = new URLSearchParams();
    if (params.payout_status) qs.set('payout_status', params.payout_status);
    if (params.state) qs.set('state', params.state);
    qs.set('page', String(params.page ?? 1));
    qs.set('per_page', String(params.perPage ?? 50));
    const response = await fetch(`${BASE_URL}/ad-sales?${qs.toString()}`, { headers: this.getHeaders(true) });
    return this.handleResponse<AdSalesListResponse>(response);
  }

  /** Admin: take any ad off every portal now. */
  async takeDownAd(adId: number, note: string): Promise<Ad> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/ads/${adId}/takedown`, {
      method: 'POST', headers: this.getHeaders(true), body: JSON.stringify({ note }),
    });
    return this.handleResponse<Ad>(response, false, true);
  }

  /** Admin: record a refund made by hand. Moves no money. */
  async markAdPaymentRefunded(paymentId: number, note?: string): Promise<unknown> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/ad-sales/payments/${paymentId}/refund`, {
      method: 'POST', headers: this.getHeaders(true), body: JSON.stringify({ note: note ?? null }),
    });
    return this.handleResponse<unknown>(response, false, true);
  }

  async getAdReviewRules(): Promise<AdReviewRules> {
    const response = await fetch(`${BASE_URL}/ad-review/rules`, { headers: this.getHeaders(true) });
    return this.handleResponse<AdReviewRules>(response);
  }

  /** Send only what changed. A bad value is refused without saving anything. */
  async saveAdReviewRules(body: {
    blocked_words?: string[];
    selling_mode?: AdSellingMode;
    selling_allowlist?: number[];
  }): Promise<AdReviewRules> {
    const response = await fetch(`${BASE_URL}/ad-review/rules`, {
      method: 'PUT', headers: this.getHeaders(true), body: JSON.stringify(body),
    });
    return this.handleResponse<AdReviewRules>(response, false, true);
  }

  /** The shop's read-only page (no login). */
  async getPublicAdReport(token: string): Promise<PublicAdReport> {
    const response = await fetch(`${BASE_URL}/public/promo/${encodeURIComponent(token)}`, {
      headers: this.getHeaders(false),
    });
    return this.handleResponse<PublicAdReport>(response, true, true);
  }

  /** The prompt only ever goes to the number saved on the sale. */
  async payFromPublicAdLink(token: string): Promise<{ sent: boolean; message: string }> {
    const response = await fetch(`${BASE_URL}/public/promo/${encodeURIComponent(token)}/pay`, {
      method: 'POST', headers: this.getHeaders(false),
    });
    return this.handleResponse<{ sent: boolean; message: string }>(response, true, true);
  }

  /** Step 1 of an upload. 503 = storage not set up yet; 400 = wrong type or too big. */
  async requestAdMediaUpload(contentType: string, size: number): Promise<AdMediaUploadTicket> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/ads/media/upload-url`, {
      method: 'POST',
      headers: this.getHeaders(true),
      body: JSON.stringify({ content_type: contentType, size }),
    });
    return this.handleResponse<AdMediaUploadTicket>(response);
  }

  /** Step 2: PUT the file straight to storage (no auth header). XHR, for progress. */
  uploadAdMedia(
    ticket: AdMediaUploadTicket,
    file: File,
    onProgress?: (fraction: number) => void,
    signal?: AbortSignal,
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open(ticket.method || 'PUT', ticket.upload_url);
      const headers = ticket.headers && Object.keys(ticket.headers).length
        ? ticket.headers
        : { 'Content-Type': ticket.content_type };
      for (const [name, value] of Object.entries(headers)) xhr.setRequestHeader(name, value);
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable && onProgress) onProgress(e.loaded / e.total);
      };
      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) resolve();
        else reject(new ApiError(`Upload failed (${xhr.status})`, xhr.status));
      };
      xhr.onerror = () => reject(new ApiError('Upload failed. Check your connection and try again.', 0));
      xhr.onabort = () => reject(new ApiError('Upload cancelled', 0));
      if (signal) signal.addEventListener('abort', () => xhr.abort(), { once: true });
      xhr.send(file);
    });
  }

  // Ratings
  async getRatings(
    userId?: number,
    includeLocation = true
  ): Promise<Rating[]> {
    if (this.isDemoMode()) return (await loadDemo()).demoRatings;
    const params = new URLSearchParams();
    if (userId) params.append('user_id', userId.toString());
    if (includeLocation) params.append('include_location', 'true');

    const response = await fetch(
      `${BASE_URL}/ratings?${params.toString()}`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse<Rating[]>(response);
  }

  async getRatingsSummary(userId?: number): Promise<RatingSummary> {
    if (this.isDemoMode()) return (await loadDemo()).demoRatingSummary;
    const params = new URLSearchParams();
    if (userId) params.append('user_id', userId.toString());

    const response = await fetch(
      `${BASE_URL}/ratings/summary?${params.toString()}`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse<RatingSummary>(response);
  }

  async getCustomersMapData(
    userId?: number,
    withRatings = true
  ): Promise<CustomerMapData[]> {
    if (this.isDemoMode()) return (await loadDemo()).demoCustomerMapData;
    const params = new URLSearchParams();
    if (userId) params.append('user_id', userId.toString());
    if (withRatings) params.append('with_ratings', 'true');

    const response = await fetch(
      `${BASE_URL}/customers/map?${params.toString()}`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse<CustomerMapData[]>(response);
  }

  async getRatingsByLocation(
    minLat: number,
    maxLat: number,
    minLng: number,
    maxLng: number,
    userId?: number
  ): Promise<Rating[]> {
    if (this.isDemoMode()) return (await loadDemo()).demoRatings;
    const params = new URLSearchParams();
    params.append('min_lat', minLat.toString());
    params.append('max_lat', maxLat.toString());
    params.append('min_lng', minLng.toString());
    params.append('max_lng', maxLng.toString());
    if (userId) params.append('user_id', userId.toString());

    const response = await fetch(
      `${BASE_URL}/ratings/by-location?${params.toString()}`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse<Rating[]>(response);
  }

  // Vouchers
  async generateVouchers(request: GenerateVouchersRequest): Promise<Voucher[]> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/vouchers/generate`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(request),
    });
    return this.handleResponse<Voucher[]>(response);
  }

  async getVouchers(filters: VoucherFilters = {}): Promise<VouchersListResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoVouchersListResponse;
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.plan_id) params.append('plan_id', filters.plan_id.toString());
    if (filters.router_id) params.append('router_id', filters.router_id.toString());
    if (filters.batch_id) params.append('batch_id', filters.batch_id);
    params.append('page', (filters.page ?? 1).toString());
    params.append('per_page', (filters.per_page ?? 50).toString());

    const response = await fetch(
      `${BASE_URL}/vouchers?${params.toString()}`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse<VouchersListResponse>(response);
  }

  async getVoucherStats(): Promise<VoucherStats> {
    if (this.isDemoMode()) return (await loadDemo()).demoVoucherStats;
    const response = await fetch(`${BASE_URL}/vouchers/stats`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<VoucherStats>(response);
  }

  async getCompensationAllowance(): Promise<CompensationAllowance> {
    if (this.isDemoMode()) return { daily_limit: 10, used_today: 0, remaining: 10 };
    const response = await fetch(`${BASE_URL}/vouchers/compensation-allowance`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<CompensationAllowance>(response);
  }

  async disableVoucher(voucherId: number): Promise<Voucher> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/vouchers/${voucherId}/disable`, {
      method: 'PATCH',
      headers: this.getHeaders(),
    });
    return this.handleResponse<Voucher>(response);
  }

  getVouchersDownloadUrl(filters: { status?: string; batch_id?: string; plan_id?: number } = {}): string {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.batch_id) params.append('batch_id', filters.batch_id);
    if (filters.plan_id) params.append('plan_id', filters.plan_id.toString());
    const query = params.toString();
    return `${BASE_URL}/vouchers/download${query ? `?${query}` : ''}`;
  }

  async downloadVouchersCSV(filters: { status?: string; batch_id?: string; plan_id?: number } = {}): Promise<void> {
    if (this.isDemoMode()) this.demoBlock();
    const url = this.getVouchersDownloadUrl(filters);
    const response = await fetch(url, { headers: this.getHeaders() });
    if (!response.ok) {
      throw new Error(`Download failed: ${response.status}`);
    }
    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = objectUrl;
    a.download = 'vouchers.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(objectUrl);
  }

  async getCompensationLimitSetting(): Promise<CompensationLimitSetting> {
    if (this.isDemoMode()) return { daily_limit: 10, default: 10, is_overridden: false };
    const response = await fetch(`${BASE_URL}/admin/settings/compensation-limit`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<CompensationLimitSetting>(response);
  }

  async updateCompensationLimit(daily_limit: number): Promise<CompensationLimitSetting> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/admin/settings/compensation-limit`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify({ daily_limit }),
    });
    return this.handleResponse<CompensationLimitSetting>(response);
  }

  async updateCustomer(customerId: number, data: UpdateCustomerRequest): Promise<UpdateCustomerResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<UpdateCustomerResponse>(response);
  }

  async setCustomerGracePeriod(customerId: number, graceMinutes: number): Promise<SetCustomerGraceResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/grace-period`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify({ grace_period_minutes: graceMinutes }),
    });
    return this.handleResponse<SetCustomerGraceResponse>(response);
  }

  async deleteCustomer(customerId: number): Promise<DeleteCustomerResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return this.handleResponse<DeleteCustomerResponse>(response);
  }

  // PPPoE Customer Management
  async registerCustomer(data: RegisterCustomerRequest): Promise<Customer> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/register`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<Customer>(response);
  }

  async activatePPPoE(customerId: number, data: ActivatePPPoERequest = {}): Promise<{ message: string }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/activate-pppoe`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<{ message: string }>(response);
  }

  async deactivatePPPoE(customerId: number): Promise<{ message: string }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/deactivate-pppoe`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ message: string }>(response);
  }

  // ---- Pause / resume (PPPoE and static IP) -------------------------------

  /** Pause and keep the remaining paid time. `resumeAt` (ISO) resumes automatically. */
  async pauseCustomer(customerId: number, resumeAt?: string | null): Promise<PauseCustomerResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/pause`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(resumeAt ? { resume_at: resumeAt } : {}),
    });
    return this.handleResponse<PauseCustomerResponse>(response);
  }

  /** Resume: new expiry = now + the paused time; same PPPoE login. */
  async resumeCustomer(customerId: number): Promise<PauseCustomerResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/resume`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<PauseCustomerResponse>(response);
  }

  // ---- Static-IP customers ------------------------------------------------

  async activateStatic(customerId: number, data: ActivatePPPoERequest = {}): Promise<StaticActionResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/activate-static`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<StaticActionResponse>(response);
  }

  async suspendStatic(customerId: number): Promise<StaticActionResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/suspend-static`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<StaticActionResponse>(response);
  }

  async resumeStatic(customerId: number): Promise<StaticActionResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/resume-static`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<StaticActionResponse>(response);
  }

  async syncStatic(customerId: number): Promise<StaticActionResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/static/sync`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<StaticActionResponse>(response);
  }

  /** Pin the static IP to a device MAC; null clears the pin so it is re-learned. */
  async pinStatic(customerId: number, mac: string | null): Promise<StaticActionResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/static/pin`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ mac }),
    });
    return this.handleResponse<StaticActionResponse>(response);
  }

  async getStaticStatus(customerId: number): Promise<StaticStatusResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/static/status`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<StaticStatusResponse>(response);
  }

  async getPPPoECredentials(customerId: number): Promise<PPPoECredentials> {
    if (this.isDemoMode()) return (await loadDemo()).demoPPPoECredentials(customerId);
    const response = await fetch(`${BASE_URL}/customers/${customerId}/pppoe-credentials`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<PPPoECredentials>(response);
  }

  async regeneratePPPoEPassword(customerId: number): Promise<PPPoECredentials> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/regenerate-pppoe-password`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<PPPoECredentials>(response);
  }

  // Router Interfaces & PPPoE Port Provisioning
  async getRouterInterfaces(routerId: number): Promise<RouterInterfacesResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoRouterInterfaces(routerId);
    const response = await fetch(`${BASE_URL}/routers/${routerId}/interfaces`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<RouterInterfacesResponse>(response);
  }

  // Port-mode changes can take minutes on a slow router. Past ~75 s the backend
  // answers 202 with a job id (Cloudflare cuts requests at 100 s) and keeps
  // working; poll the job until the router has finished.
  private async sendPortConfig<T>(
    routerId: number,
    path: 'pppoe-ports' | 'plain-ports' | 'dual-ports',
    data: unknown,
    onPending?: () => void,
  ): Promise<T> {
    const response = await fetch(`${BASE_URL}/routers/${routerId}/${path}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    if ([502, 504, 524].includes(response.status)) {
      throw new ApiError(
        'The router took too long to answer. The change may still be applying — reopen Port Configuration in a few minutes to check before saving again.',
        response.status,
      );
    }
    if (response.status !== 202) return this.handleResponse<T>(response, false, true);

    const { job_id: jobId } = (await response.json()) as { job_id: string };
    onPending?.();
    const deadline = Date.now() + 10 * 60 * 1000;
    while (Date.now() < deadline) {
      await new Promise((resolve) => setTimeout(resolve, 4000));
      let job: PortConfigJob<T>;
      try {
        const statusResponse = await fetch(
          `${BASE_URL}/routers/${routerId}/port-config-jobs/${jobId}`,
          { headers: this.getHeaders() },
        );
        job = await this.handleResponse<PortConfigJob<T>>(statusResponse, false, true);
      } catch (err) {
        if (err instanceof ApiError && err.status < 500) throw err;
        continue; // transient network/proxy error: keep polling
      }
      if (job.status === 'done' && job.result) return job.result;
      if (job.status === 'failed') {
        const detail = job.error;
        const message = typeof detail === 'string'
          ? detail
          : (typeof detail?.message === 'string' && detail.message) || 'The router rejected the port change';
        throw new ApiError(message, job.status_code ?? 500, typeof detail === 'object' ? detail : undefined);
      }
    }
    throw new ApiError(
      'The router is still applying the change. Reopen Port Configuration in a few minutes to confirm.',
      202,
    );
  }

  async updatePPPoEPorts(
    routerId: number,
    data: UpdatePPPoEPortsRequest,
    onPending?: () => void,
  ): Promise<UpdatePPPoEPortsResponse> {
    if (this.isDemoMode()) this.demoBlock();
    return this.sendPortConfig<UpdatePPPoEPortsResponse>(routerId, 'pppoe-ports', data, onPending);
  }

  async updatePlainPorts(
    routerId: number,
    data: UpdatePlainPortsRequest,
    onPending?: () => void,
  ): Promise<UpdatePlainPortsResponse> {
    if (this.isDemoMode()) this.demoBlock();
    return this.sendPortConfig<UpdatePlainPortsResponse>(routerId, 'plain-ports', data, onPending);
  }

  async updateDualPorts(
    routerId: number,
    data: UpdateDualPortsRequest,
    onPending?: () => void,
  ): Promise<UpdateDualPortsResponse> {
    if (this.isDemoMode()) this.demoBlock();
    return this.sendPortConfig<UpdateDualPortsResponse>(routerId, 'dual-ports', data, onPending);
  }

  // Load Balancing (Multi-WAN) — per-router PCC balancing across 2+ uplinks.
  async getLoadBalancing(routerId: number): Promise<LoadBalancingStatus> {
    if (this.isDemoMode()) return (await loadDemo()).demoLoadBalancingStatus(routerId);
    const response = await fetch(`${BASE_URL}/routers/${routerId}/load-balancing`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<LoadBalancingStatus>(response);
  }

  async preflightLoadBalancing(
    routerId: number,
    data: LoadBalancingPreflightRequest
  ): Promise<LoadBalancingPreflightResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/routers/${routerId}/load-balancing/preflight`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<LoadBalancingPreflightResponse>(response);
  }

  async enableLoadBalancing(
    routerId: number,
    data: LoadBalancingEnableRequest
  ): Promise<LoadBalancingEnableResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/routers/${routerId}/load-balancing/enable`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<LoadBalancingEnableResponse>(response);
  }

  async disableLoadBalancing(routerId: number): Promise<LoadBalancingDisableResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/routers/${routerId}/load-balancing/disable`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ confirm: true }),
    });
    return this.handleResponse<LoadBalancingDisableResponse>(response);
  }

  async verifyLoadBalancing(routerId: number): Promise<LoadBalancingVerifyResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/routers/${routerId}/load-balancing/verify`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<LoadBalancingVerifyResponse>(response);
  }

  async importPPPoECustomers(
    routerId: number,
    options: {
      file: File;
      apply: boolean;
      sheet?: string;
      sourceTimezone?: string;
      createMissingPlans?: boolean;
      defaultPlanPrice?: number;
      reassignExisting?: boolean;
      packagePlanMapping?: Record<string, number>;
    }
  ): Promise<PPPoECustomerImportResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const formData = new FormData();
    formData.append('file', options.file);
    formData.append('apply', options.apply ? 'true' : 'false');
    formData.append('sheet', options.sheet || 'Items');
    formData.append('source_timezone', options.sourceTimezone || 'Africa/Nairobi');
    formData.append('create_missing_plans', options.createMissingPlans ? 'true' : 'false');
    formData.append('default_plan_price', String(options.defaultPlanPrice || 0));
    formData.append('reassign_existing', options.reassignExisting ? 'true' : 'false');
    if (options.packagePlanMapping && Object.keys(options.packagePlanMapping).length > 0) {
      formData.append('package_plan_json', JSON.stringify(options.packagePlanMapping));
    }

    const headers = this.getHeaders() as Record<string, string>;
    delete headers['Content-Type'];
    const response = await fetch(`${BASE_URL}/routers/${routerId}/pppoe-customers/import`, {
      method: 'POST',
      headers,
      body: formData,
    });
    return this.handleResponse<PPPoECustomerImportResponse>(response);
  }

  // Bulk-import static-IP customers from a .csv/.xlsx. apply=false returns a
  // dry-run preview; apply=true creates them (nothing is created if any row
  // has an error). Row errors come back as success=false with a 200.
  async importStaticCustomers(
    routerId: number,
    file: File,
    options: StaticCustomerImportOptions,
  ): Promise<StaticCustomerImportResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const headers = this.getHeaders() as Record<string, string>;
    delete headers['Content-Type'];
    const response = await fetch(`${BASE_URL}/routers/${routerId}/static-customers/import`, {
      method: 'POST',
      headers,
      body: buildStaticImportFormData(file, options),
    });
    return this.handleResponse<StaticCustomerImportResponse>(response, false, true);
  }

  async downloadStaticImportTemplate(): Promise<void> {
    if (this.isDemoMode()) this.demoBlock();
    const headers = this.getHeaders() as Record<string, string>;
    delete headers['Content-Type'];
    const response = await fetch(`${BASE_URL}/static-customers/import-template`, { headers });
    if (!response.ok) {
      // Reuse the shared error path (401 redirect, detail message).
      await this.handleResponse<never>(response, false, true);
    }
    const blob = await response.blob();
    const filename = filenameFromDisposition(
      response.headers.get('Content-Disposition'),
      'static-ip-customers-template.csv',
    );
    const objectUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = objectUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(objectUrl);
  }

  // Move PPPoE customers from a source router to a replacement router. With
  // apply=false (default) the backend returns a dry-run preview; apply=true
  // commits the move. See docs/pppoe-router-transfer-frontend-guide.md.
  async transferPPPoECustomers(
    sourceRouterId: number,
    options: BuildTransferRequestOptions,
  ): Promise<TransferPPPoEResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/routers/${sourceRouterId}/pppoe-customers/transfer`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(buildTransferRequest(options)),
    });
    return this.handleResponse<TransferPPPoEResponse>(response);
  }

  async rebootRouter(routerId: number, data: RebootRouterRequest): Promise<RebootRouterResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/routers/${routerId}/reboot`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<RebootRouterResponse>(response);
  }

  async setRouterStatusAlerts(routerId: number, enabled: boolean) {
    return this.updateRouterStatusAlerts(routerId, { enabled });
  }

  async updateRouterStatusAlerts(routerId: number, settings: {
    enabled?: boolean;
    delay_minutes?: RouterAlertDelayMinutes;
  }) {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/routers/${routerId}/status-alerts`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(settings),
    });
    return this.handleResponse<{
      router_id: number;
      status_alerts_enabled: boolean;
      status_alert_delay_minutes?: RouterAlertDelayMinutes;
      message: string;
    }>(response);
  }

  // Router Wi-Fi name (SSID), read live from the router.
  async getRouterWifi(routerId: number): Promise<RouterWifiResponse> {
    if (this.isDemoMode()) {
      return {
        router_id: routerId, router_name: 'Demo router', has_wireless: true, ssids: ['Demo WiFi'],
        can_rename: true, rename_in_progress: false, message: null,
        interfaces: [{
          name: 'wlan1', menu: 'wireless', ssid: 'Demo WiFi', mode: 'ap-bridge', disabled: false,
          running: true, virtual: false, bridge: 'bridge', renameable: true, reason: null,
        }],
      };
    }
    const response = await fetch(`${BASE_URL}/routers/${routerId}/wifi`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<RouterWifiResponse>(response, false, true);
  }

  async renameRouterWifi(routerId: number, ssid: string): Promise<RenameRouterWifiResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/routers/${routerId}/wifi/ssid`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify({ ssid, confirm: true }),
    });
    return this.handleResponse<RenameRouterWifiResponse>(response, false, true);
  }

  // Expired PPPoE customers: walled + redirected to the payment page (router-side).
  async setPppoeExpiredRedirect(routerId: number, enabled: boolean): Promise<PppoeExpiredRedirectResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/routers/${routerId}/pppoe-expired-redirect`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify({ enabled }),
    });
    return this.handleResponse<PppoeExpiredRedirectResponse>(response);
  }

  // PPPoE device lock: the login only works from the customer's own router.
  async getPppoeDeviceLock(customerId: number): Promise<PppoeDeviceLockState> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/pppoe-device-lock`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<PppoeDeviceLockState>(response);
  }

  async setPppoeDeviceLock(customerId: number, enabled: boolean, mac?: string): Promise<PppoeDeviceLockResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/pppoe-device-lock`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(mac ? { enabled, mac } : { enabled }),
    });
    return this.handleResponse<PppoeDeviceLockResponse>(response);
  }

  async allowNewPppoeRouter(customerId: number): Promise<PppoeDeviceLockResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/pppoe-device-lock/allow-new-router`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<PppoeDeviceLockResponse>(response);
  }

  async setPppoeLockDefault(routerId: number, enabled: boolean): Promise<PppoeLockDefaultResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/routers/${routerId}/pppoe-device-lock-default`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify({ enabled }),
    });
    return this.handleResponse<PppoeLockDefaultResponse>(response);
  }

  // PPPoE User Monitoring (bandwidth & online status)
  async getPPPoEUsers(routerId: number, refresh = false): Promise<PPPoEMonitorResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoPPPoEMonitor(routerId);
    const params = refresh ? '?refresh=true' : '';
    const response = await fetch(`${BASE_URL}/pppoe/${routerId}/users${params}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<PPPoEMonitorResponse>(response);
  }

  /** Every device on a hotspot customer's subscription, with live state. */
  async getCustomerDevices(customerId: number): Promise<CustomerDevicesResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoCustomerDevices(customerId);
    const response = await fetch(`${BASE_URL}/customers/${customerId}/devices`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<CustomerDevicesResponse>(response);
  }

  async addCustomerDevice(
    customerId: number,
    body: { mac_address: string; device_name?: string; device_type?: ShareDeviceType },
  ): Promise<{ success: boolean; message: string; device_mac: string }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/devices`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(body),
    });
    // A full plan answers 409 with {error, message, devices}: show the message.
    return this.handleResponse(response, false, true);
  }

  async removeCustomerDevice(
    customerId: number,
    pairingId: number,
  ): Promise<{ success: boolean; message: string; cleanup_status: string }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/devices/${pairingId}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return this.handleResponse(response);
  }

  /** Corrects what an extra device is. Nothing on the router changes. */
  async setCustomerDeviceType(
    customerId: number,
    pairingId: number,
    deviceType: ShareDeviceType,
  ): Promise<{ success: boolean; pairing_id: number; device_type: ShareDeviceType }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/devices/${pairingId}`, {
      method: 'PATCH',
      headers: this.getHeaders(),
      body: JSON.stringify({ device_type: deviceType }),
    });
    return this.handleResponse(response);
  }

  /** null clears the override so the plan's allowance applies. */
  async setCustomerDeviceLimit(customerId: number, maxDevices: number | null): Promise<CustomerDeviceLimitResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/device-limit`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify({ max_devices: maxDevices }),
    });
    return this.handleResponse<CustomerDeviceLimitResponse>(response);
  }

  /** One PPPoE customer's secret on their router, with every connected device. */
  async getPPPoECustomerPresence(customerId: number, refresh = false): Promise<PPPoECustomerPresenceResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoPPPoECustomerPresence(customerId);
    const params = refresh ? '?refresh=true' : '';
    const response = await fetch(`${BASE_URL}/pppoe/customers/${customerId}/presence${params}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<PPPoECustomerPresenceResponse>(response);
  }

  // Hotspot User Monitoring (bandwidth & online status)
  async getHotspotUsers(routerId: number, refresh = false): Promise<HotspotMonitorResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoHotspotMonitor(routerId);
    const params = refresh ? '?refresh=true' : '';
    const response = await fetch(`${BASE_URL}/hotspot/${routerId}/users${params}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<HotspotMonitorResponse>(response);
  }

  // Remove a PPPoE user from the router. Use only for orphan rows where
  // user.customer === null (or with force=true as an explicit admin action).
  async cleanupPPPoERouterUser(
    routerId: number,
    username: string,
    options: { force?: boolean } = {},
  ): Promise<PPPoECleanupResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const qs = options.force ? '?force=true' : '';
    const url = `${BASE_URL}/pppoe/${routerId}/users/${encodeURIComponent(username)}${qs}`;
    const response = await fetch(url, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    const body = await response.json().catch(() => ({}));
    if (!response.ok) {
      const detail = (body as { detail?: unknown }).detail;
      let message: string;
      if (detail && typeof detail === 'object' && 'message' in detail && typeof (detail as { message: unknown }).message === 'string') {
        message = (detail as { message: string }).message;
      } else if (typeof detail === 'string') {
        message = detail;
      } else {
        message = `Cleanup failed with HTTP ${response.status}`;
      }
      throw new PPPoECleanupError(message, response.status, body);
    }
    return body as PPPoECleanupResponse;
  }

  // MikroTik PPPoE Monitoring
  async getPPPoEActiveSessions(routerId: number): Promise<PPPoEActiveResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoPPPoEActiveSessions(routerId);
    const response = await fetch(`${BASE_URL}/mikrotik/${routerId}/pppoe/active`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<PPPoEActiveResponse>(response);
  }

  // Network Diagnostics - PPPoE
  async getPPPoEOverview(routerId: number, refresh = false): Promise<PPPoEOverviewResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoPPPoEOverview(routerId);
    const params = refresh ? '?refresh=true' : '';
    const response = await fetch(`${BASE_URL}/pppoe/${routerId}/overview${params}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<PPPoEOverviewResponse>(response);
  }

  async diagnosePPPoE(routerId: number, username: string): Promise<PPPoEDiagnoseResponse> {
    if (this.isDemoMode()) return {
      router_id: routerId, router_name: 'Demo Router', generated_at: new Date().toISOString(),
      customer: null, success: true, username, status: 'online', issues_count: 0,
      has_critical: false, issues: [], info: {},
    };
    const response = await fetch(`${BASE_URL}/pppoe/${routerId}/diagnose/${encodeURIComponent(username)}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<PPPoEDiagnoseResponse>(response);
  }

  async getPPPoEClientDetails(routerId: number, username: string): Promise<PPPoEClientDetailsResponse> {
    if (this.isDemoMode()) {
      return {
        router_id: routerId,
        router_name: 'Demo Router',
        username,
        generated_at: new Date().toISOString(),
        connection_state: 'offline',
        disconnect_reason: 'peer-not-responding',
        cause_hints: {
          category: 'physical_or_cpe',
          probable_cause: 'Client CPE is unreachable or link is unstable',
          technician_action: 'Check cable, switch port, CPE power, and link flaps',
        },
        summary: {
          issues_count: 0,
          has_critical: false,
          log_entries: 0,
        },
        technician_checklist: [],
        diagnostic: {
          success: true,
          username,
          status: 'offline',
          issues_count: 0,
          has_critical: false,
          issues: [],
          info: {
            ports: [],
            pppoe_servers: [],
            pppoe_access: {},
            bridge_pppoe: null,
            pool: [],
            secret: { name: username, last_disconnect_reason: 'peer-not-responding' },
            active_session: null,
            status: 'offline',
            last_disconnect_reason: 'peer-not-responding',
            recent_logs: [],
          },
        },
        recent_logs: [],
      };
    }
    const response = await fetch(`${BASE_URL}/pppoe/${routerId}/client-details/${encodeURIComponent(username)}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<PPPoEClientDetailsResponse>(response);
  }

  async getPPPoELogs(routerId: number, username?: string, limit = 50): Promise<PPPoELogsResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoPPPoELogs(routerId);
    const params = new URLSearchParams({ limit: limit.toString() });
    if (username) params.set('username', username);
    const response = await fetch(`${BASE_URL}/pppoe/${routerId}/logs?${params.toString()}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<PPPoELogsResponse>(response);
  }

  async getPPPoESecrets(routerId: number): Promise<PPPoESecretsResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoPPPoESecrets(routerId);
    const response = await fetch(`${BASE_URL}/pppoe/${routerId}/secrets`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<PPPoESecretsResponse>(response);
  }

  // Network Diagnostics - Hotspot
  async getHotspotOverview(routerId: number, refresh = false): Promise<HotspotOverviewResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoHotspotOverview(routerId);
    const params = refresh ? '?refresh=true' : '';
    const response = await fetch(`${BASE_URL}/hotspot/${routerId}/overview${params}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<HotspotOverviewResponse>(response);
  }

  async getHotspotLogs(routerId: number, search?: string, limit = 50): Promise<HotspotLogsResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoHotspotLogs(routerId);
    const params = new URLSearchParams({ limit: limit.toString() });
    if (search) params.set('search', search);
    const response = await fetch(`${BASE_URL}/hotspot/${routerId}/logs?${params.toString()}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<HotspotLogsResponse>(response);
  }

  // Network Diagnostics - Shared
  async getPortStatus(routerId: number, refresh = false): Promise<PortStatusResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoPortStatus(routerId);
    const params = refresh ? '?refresh=true' : '';
    const response = await fetch(`${BASE_URL}/routers/${routerId}/ports${params}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<PortStatusResponse>(response);
  }

  async getPortRestartOptions(routerId: number): Promise<PortRestartOptionsResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoPortRestartOptions(routerId);
    const response = await fetch(`${BASE_URL}/routers/${routerId}/interfaces/restart-options`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<PortRestartOptionsResponse>(response);
  }

  async restartRouterPort(routerId: number, interfaceName: string): Promise<RestartPortResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(
      `${BASE_URL}/routers/${routerId}/interfaces/${encodeURIComponent(interfaceName)}/restart`,
      {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify({ confirm: true }),
      },
    );
    return this.handleResponse<RestartPortResponse>(response);
  }

  // --- Access points behind the router (Tenda etc.) --------------------
  async getAccessPoints(routerId: number): Promise<AccessPointsResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoAccessPoints(routerId);
    const response = await fetch(`${BASE_URL}/routers/${routerId}/access-points`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<AccessPointsResponse>(response);
  }

  async saveApCredential(
    routerId: number, apMac: string,
    body: { password: string; username?: string; vendor?: string; model?: string; ap_ip?: string },
  ): Promise<{ success: boolean; credential: ApCredentialView }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(
      `${BASE_URL}/routers/${routerId}/access-points/${encodeURIComponent(apMac)}/credential`,
      { method: 'PUT', headers: this.getHeaders(), body: JSON.stringify(body) },
    );
    return this.handleResponse(response);
  }

  async deleteApCredential(routerId: number, apMac: string): Promise<{ success: boolean }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(
      `${BASE_URL}/routers/${routerId}/access-points/${encodeURIComponent(apMac)}/credential`,
      { method: 'DELETE', headers: this.getHeaders() },
    );
    return this.handleResponse(response);
  }

  async getApStatus(routerId: number, apMac: string): Promise<ApStatusResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(
      `${BASE_URL}/routers/${routerId}/access-points/${encodeURIComponent(apMac)}/status`,
      { headers: this.getHeaders() },
    );
    return this.handleResponse<ApStatusResponse>(response);
  }

  async rebootAccessPoint(routerId: number, apMac: string): Promise<ApActionResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(
      `${BASE_URL}/routers/${routerId}/access-points/${encodeURIComponent(apMac)}/reboot`,
      { method: 'POST', headers: this.getHeaders(), body: JSON.stringify({ confirm: true }) },
    );
    return this.handleResponse<ApActionResponse>(response);
  }

  async makeAccessPointSafe(routerId: number, apMac: string): Promise<ApActionResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(
      `${BASE_URL}/routers/${routerId}/access-points/${encodeURIComponent(apMac)}/make-safe`,
      { method: 'POST', headers: this.getHeaders(), body: JSON.stringify({ confirm: true }) },
    );
    return this.handleResponse<ApActionResponse>(response);
  }

  // --- PPPoE customer router / CPE control ---------------------------------

  async getCpe(customerId: number): Promise<CpeResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/cpe`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<CpeResponse>(response);
  }

  async saveCpeCredential(
    customerId: number,
    body: { password: string; username?: string; vendor?: string; model?: string; port?: number; device_mac?: string },
  ): Promise<{ success: boolean; credential: CpeCredentialView }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/cpe/credential`, {
      method: 'PUT', headers: this.getHeaders(), body: JSON.stringify(body),
    });
    return this.handleResponse(response);
  }

  async deleteCpeCredential(customerId: number): Promise<{ success: boolean }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/cpe/credential`, {
      method: 'DELETE', headers: this.getHeaders(),
    });
    return this.handleResponse(response);
  }

  async getCpeStatus(customerId: number): Promise<CpeStatusResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/cpe/status`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<CpeStatusResponse>(response);
  }

  async rebootCpe(customerId: number): Promise<CpeActionResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/cpe/reboot`, {
      method: 'POST', headers: this.getHeaders(), body: JSON.stringify({ confirm: true }),
    });
    return this.handleResponse<CpeActionResponse>(response);
  }

  async disconnectCpe(customerId: number): Promise<CpeActionResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/cpe/disconnect`, {
      method: 'POST', headers: this.getHeaders(), body: JSON.stringify({ confirm: true }),
    });
    return this.handleResponse<CpeActionResponse>(response);
  }

  async getPortAnalytics(routerId: number, refresh = false): Promise<PortAnalyticsResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoPortAnalytics(routerId);
    const params = refresh ? '?refresh=true' : '';
    const response = await fetch(`${BASE_URL}/routers/${routerId}/port-analytics${params}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<PortAnalyticsResponse>(response);
  }

  async diagnoseMac(routerId: number, macAddress: string): Promise<MacDiagnoseResponse> {
    if (this.isDemoMode()) return {
      mac_address: macAddress, normalized: macAddress.toUpperCase(), username_format: macAddress.replace(/:/g, ''),
      database_info: null, infrastructure: {}, infrastructure_issues: [],
      router_entries: {}, diagnosis: ['Demo mode - MAC diagnosis unavailable'], recommendations: [],
      can_access_internet: true, total_router_entries: 0, total_issues: 0,
    };
    const response = await fetch(`${BASE_URL}/routers/${routerId}/diagnose/${encodeURIComponent(macAddress)}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<MacDiagnoseResponse>(response);
  }

  // Walled Garden
  async getWalledGarden(routerId: number): Promise<WalledGardenResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoWalledGarden;
    const response = await fetch(`${BASE_URL}/mikrotik/walled-garden?router_id=${routerId}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<WalledGardenResponse>(response);
  }

  async addWalledGardenDomain(data: AddWalledGardenDomainRequest): Promise<{ message: string }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/mikrotik/walled-garden/domain?router_id=${data.router_id}`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ dst_host: data.dst_host, comment: data.comment }),
    });
    return this.handleResponse<{ message: string }>(response);
  }

  async addWalledGardenIp(data: AddWalledGardenIpRequest): Promise<{ message: string }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/mikrotik/walled-garden/ip?router_id=${data.router_id}`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ dst_address: data.dst_address, comment: data.comment }),
    });
    return this.handleResponse<{ message: string }>(response);
  }

  async removeWalledGardenDomain(entryId: string, routerId: number): Promise<{ message: string }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/mikrotik/walled-garden/domain/${encodeURIComponent(entryId)}?router_id=${routerId}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ message: string }>(response);
  }

  async removeWalledGardenIp(entryId: string, routerId: number): Promise<{ message: string }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/mikrotik/walled-garden/ip/${encodeURIComponent(entryId)}?router_id=${routerId}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ message: string }>(response);
  }

  // Admin Reseller Management

  async getAdminDashboard(): Promise<AdminDashboard> {
    if (this.isDemoMode()) return (await loadDemo()).demoAdminDashboard;
    const response = await fetch(`${BASE_URL}/admin/dashboard`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<AdminDashboard>(response);
  }

  /** WhatsApp support desk snapshot. Backend serves it to the platform admin only. */
  async getAdminSupportDesk(): Promise<SupportDeskResponse> {
    if (this.isDemoMode()) throw new ApiError('No support desk snapshot yet', 404);
    const response = await fetch(`${BASE_URL}/admin/support-desk`, {
      headers: this.getHeaders(),
      cache: 'no-store',
    });
    return this.handleResponse<SupportDeskResponse>(response);
  }

  /**
   * Dennis's Go ahead / Close on a Waiting-on-Dennis item. Platform admin only;
   * 201 new, 200 the same decision was already pending, 409 a different one is.
   */
  async createSupportDeskDecision(body: { item_id: string; action: DecisionAction; note?: string }): Promise<SupportDecision> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/admin/support-desk/decisions`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(body),
    });
    return this.handleResponse<SupportDecision>(response, false, true);
  }

  async getAdminExpiredOnlineAudit(): Promise<AdminExpiredOnlineAudit> {
    if (this.isDemoMode()) return {
      running: false, started_at: null, completed_at: null,
      candidate_routers: 0, checked_routers: 0, failed_router_ids: [],
      count: 0, error: null, customers: [],
    };
    const response = await fetch(`${BASE_URL}/admin/expired-online-audit`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<AdminExpiredOnlineAudit>(response);
  }

  async getAdminResellers(params?: AdminResellersParams): Promise<AdminResellersResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoAdminResellers(params);
    const qs = new URLSearchParams();
    if (params?.search) qs.set('search', params.search);
    if (params?.filter) qs.set('filter', params.filter);
    if (params?.sort_by) qs.set('sort_by', params.sort_by);
    if (params?.sort_order) qs.set('sort_order', params.sort_order);
    if (params?.date) qs.set('date', params.date);
    if (params?.start_date) qs.set('start_date', params.start_date);
    if (params?.end_date) qs.set('end_date', params.end_date);
    const query = qs.toString() ? `?${qs.toString()}` : '';
    const response = await fetch(`${BASE_URL}/admin/resellers${query}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<AdminResellersResponse>(response);
  }

  /**
   * `offset` pans the window back in whole periods; 0 is the live window.
   * `signal` lets a superseded pan abort its request -- these aggregate over an
   * unindexed `created_at`, so an abandoned one is a full scan nobody wants.
   */
  async getAdminResellerStats(period: AdminResellerStatsPeriod = '30d', offset = 0, signal?: AbortSignal): Promise<AdminResellerStats> {
    if (this.isDemoMode()) return (await loadDemo()).demoAdminResellerStats(period, offset);
    const response = await fetch(`${BASE_URL}/admin/resellers/stats?period=${period}&offset=${offset}`, {
      headers: this.getHeaders(),
      signal,
    });
    return this.handleResponse<AdminResellerStats>(response);
  }

  async getAdminResellerDetail(resellerId: number, params?: { date?: string; start_date?: string; end_date?: string }): Promise<AdminResellerDetail> {
    if (this.isDemoMode()) return (await loadDemo()).demoAdminResellerDetail(resellerId);
    const qs = new URLSearchParams();
    if (params?.date) qs.set('date', params.date);
    if (params?.start_date) qs.set('start_date', params.start_date);
    if (params?.end_date) qs.set('end_date', params.end_date);
    const query = qs.toString() ? `?${qs.toString()}` : '';
    const response = await fetch(`${BASE_URL}/admin/resellers/${resellerId}${query}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<AdminResellerDetail>(response);
  }

  async getAdminResellerPayments(
    resellerId: number,
    params?: { page?: number; per_page?: number; date?: string; start_date?: string; end_date?: string }
  ): Promise<AdminPaymentsResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoAdminResellerPayments(resellerId, params?.page, params?.per_page);
    const qs = new URLSearchParams();
    if (params?.page) qs.set('page', params.page.toString());
    if (params?.per_page) qs.set('per_page', params.per_page.toString());
    if (params?.date) qs.set('date', params.date);
    if (params?.start_date) qs.set('start_date', params.start_date);
    if (params?.end_date) qs.set('end_date', params.end_date);
    const query = qs.toString() ? `?${qs.toString()}` : '';
    const response = await fetch(`${BASE_URL}/admin/resellers/${resellerId}/payments${query}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<AdminPaymentsResponse>(response);
  }

  async getAdminResellerRouters(resellerId: number): Promise<AdminRoutersResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoAdminResellerRouters(resellerId);
    const response = await fetch(`${BASE_URL}/admin/resellers/${resellerId}/routers`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<AdminRoutersResponse>(response);
  }

  async createAdminPayout(resellerId: number, data: AdminCreatePayoutRequest): Promise<AdminPayoutResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/admin/resellers/${resellerId}/payouts`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<AdminPayoutResponse>(response);
  }

  async getAdminPayouts(
    resellerId: number,
    params?: { page?: number; per_page?: number; start_date?: string; end_date?: string }
  ): Promise<AdminPayoutsResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoAdminPayouts(resellerId, params?.page, params?.per_page);
    const qs = new URLSearchParams();
    if (params?.page) qs.set('page', params.page.toString());
    if (params?.per_page) qs.set('per_page', params.per_page.toString());
    if (params?.start_date) qs.set('start_date', params.start_date);
    if (params?.end_date) qs.set('end_date', params.end_date);
    const query = qs.toString() ? `?${qs.toString()}` : '';
    const response = await fetch(`${BASE_URL}/admin/resellers/${resellerId}/payouts${query}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<AdminPayoutsResponse>(response);
  }

  // B2B Payout (backend-triggered M-Pesa payout)

  async getB2BFeePreview(resellerId: number): Promise<B2BFeePreview> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/admin/resellers/${resellerId}/b2b-fee-preview`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<B2BFeePreview>(response);
  }

  async triggerB2BPayout(resellerId: number, data?: B2BPayoutRequest): Promise<B2BPayoutResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/admin/resellers/${resellerId}/b2b-payout`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data || {}),
    });
    return this.handleResponse<B2BPayoutResponse>(response);
  }

  // Admin Transaction Charges

  async createAdminTransactionCharge(
    resellerId: number,
    data: AdminCreateTransactionChargeRequest
  ): Promise<AdminTransactionChargeResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/admin/resellers/${resellerId}/transaction-charges`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<AdminTransactionChargeResponse>(response);
  }

  async getAdminTransactionCharges(
    resellerId: number,
    params?: { page?: number; per_page?: number; start_date?: string; end_date?: string }
  ): Promise<AdminTransactionChargesResponse> {
    if (this.isDemoMode()) {
      return {
        reseller_id: resellerId, page: 1, per_page: 50,
        total_count: 0, total_pages: 1,
        summary: { total_charges: 0, total_amount: 0 },
        charges: [],
      };
    }
    const qs = new URLSearchParams();
    if (params?.page) qs.set('page', params.page.toString());
    if (params?.per_page) qs.set('per_page', params.per_page.toString());
    if (params?.start_date) qs.set('start_date', params.start_date);
    if (params?.end_date) qs.set('end_date', params.end_date);
    const query = qs.toString() ? `?${qs.toString()}` : '';
    const response = await fetch(`${BASE_URL}/admin/resellers/${resellerId}/transaction-charges${query}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<AdminTransactionChargesResponse>(response);
  }

  // Reseller Account Statement

  async getResellerAccountStatement(
    params?: { page?: number; per_page?: number; start_date?: string; end_date?: string }
  ): Promise<ResellerAccountStatement> {
    if (this.isDemoMode()) {
      return {
        balance: {
          total_system_collected: 18450,
          total_paid_to_you: 15200,
          total_transaction_charges: 310,
          unpaid_balance: 2940,
          total_direct_received: 26780,
        },
        period_summary: {
          total_payouts: 15200, total_charges: 310, net: 14890,
          direct_received: 26780, system_collected: 18450,
        },
        page: 1, per_page: 50, total_entries: 0, total_pages: 1,
        entries: [],
      };
    }
    const qs = new URLSearchParams();
    if (params?.page) qs.set('page', params.page.toString());
    if (params?.per_page) qs.set('per_page', params.per_page.toString());
    if (params?.start_date) qs.set('start_date', params.start_date);
    if (params?.end_date) qs.set('end_date', params.end_date);
    const query = qs.toString() ? `?${qs.toString()}` : '';
    const response = await fetch(`${BASE_URL}/reseller/account-statement${query}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<ResellerAccountStatement>(response);
  }

  // Reseller self-service withdrawals / payout schedule

  async getResellerPayoutSettings(): Promise<ResellerPayoutSettings> {
    if (this.isDemoMode()) {
      return {
        payout_frequency: 'daily',
        payout_interval_days: null,
        custom_interval_min_days: 1,
        custom_interval_max_days: 90,
        available_frequencies: ['daily', 'weekly', 'monthly', 'custom', 'manual'],
        unpaid_balance: 2940,
        minimum_withdrawal: 2,
        cooldown_seconds_remaining: 0,
        fee_preview: { safaricom_fee: 25, kadogo_surcharge: 0, total_fee: 25, net_payout: 2915 },
        payment_method: { id: 1, label: 'Equity Bank', method_type: 'bank_account', destination: '247247' },
        can_withdraw: true,
        blocked_reason: null,
        pending_withdrawal: null,
        settlement_mode: 'direct',
        direct_settlement_available: true,
        direct_received_30d: 26780,
      };
    }
    const response = await fetch(`${BASE_URL}/reseller/payout-settings`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<ResellerPayoutSettings>(response);
  }

  async updateResellerSettlementMode(
    settlementMode: SettlementMode,
  ): Promise<{ settlement_mode: SettlementMode }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/reseller/settlement-mode`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify({ settlement_mode: settlementMode }),
    });
    return this.handleResponse<{ settlement_mode: SettlementMode }>(response);
  }

  async updateResellerPayoutSettings(
    payoutFrequency: string,
    payoutIntervalDays?: number,
  ): Promise<{ payout_frequency: string; payout_interval_days: number | null }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/reseller/payout-settings`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify({
        payout_frequency: payoutFrequency,
        payout_interval_days: payoutIntervalDays ?? null,
      }),
    });
    return this.handleResponse<{ payout_frequency: string; payout_interval_days: number | null }>(response);
  }

  async resellerWithdraw(): Promise<ResellerWithdrawResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/reseller/withdraw`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<ResellerWithdrawResponse>(response);
  }

  async previewDeleteAdminReseller(resellerId: number): Promise<DeleteResellerPreview> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/admin/resellers/${resellerId}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return this.handleResponse<DeleteResellerPreview>(response);
  }

  async confirmDeleteAdminReseller(resellerId: number): Promise<DeleteResellerResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/admin/resellers/${resellerId}?confirm=true`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return this.handleResponse<DeleteResellerResponse>(response);
  }

  // Payment Methods CRUD

  async getPaymentMethods(includeInactive = false): Promise<PaymentMethodConfig[]> {
    if (this.isDemoMode()) {
      return includeInactive ? (await loadDemo()).demoPaymentMethods : (await loadDemo()).demoPaymentMethods.filter(p => p.is_active);
    }
    const params = includeInactive ? '?include_inactive=true' : '';
    const response = await fetch(`${BASE_URL}/payment-methods${params}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<PaymentMethodConfig[]>(response);
  }

  async getPaymentMethod(id: number): Promise<PaymentMethodConfig> {
    if (this.isDemoMode()) throw new Error('Not available in demo mode');
    const response = await fetch(`${BASE_URL}/payment-methods/${id}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<PaymentMethodConfig>(response);
  }

  async createPaymentMethod(data: CreatePaymentMethodRequest): Promise<PaymentMethodConfig> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/payment-methods`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<PaymentMethodConfig>(response);
  }

  async updatePaymentMethod(id: number, data: UpdatePaymentMethodRequest): Promise<PaymentMethodConfig> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/payment-methods/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<PaymentMethodConfig>(response);
  }

  async deletePaymentMethod(id: number): Promise<{ message: string }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/payment-methods/${id}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ message: string }>(response);
  }

  async testPaymentMethod(id: number): Promise<PaymentMethodTestResult> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/payment-methods/${id}/test`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<PaymentMethodTestResult>(response);
  }

  // Router Payment Method Assignment

  async assignRouterPaymentMethod(
    routerId: number,
    paymentMethodId: number | null
  ): Promise<{ message: string; router_id: number; payment_method_id: number | null }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/routers/${routerId}/payment-method`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify({ payment_method_id: paymentMethodId }),
    });
    return this.handleResponse<{ message: string; router_id: number; payment_method_id: number | null }>(response);
  }

  // Profile

  async getProfile(): Promise<UserProfile> {
    if (this.isDemoMode()) {
      return {
        id: 0,
        user_code: 100000,
        email: 'demo@bitwave.co.ke',
        role: 'reseller',
        organization_name: 'Demo ISP Network',
        business_name: 'Demo Business',
        support_phone: '+254700000000',
        mpesa_shortcode: '600000',
        created_at: '2025-01-01T00:00:00',
        last_login_at: new Date().toISOString(),
      };
    }
    const response = await fetch(`${BASE_URL}/profile`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<UserProfile>(response);
  }

  async updateProfile(data: UpdateProfileRequest): Promise<UserProfile> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/profile`, {
      method: 'PATCH',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<UserProfile>(response);
  }

  /** Changing the password signs the owner out of their OTHER sessions; the
   *  backend reissues a token for this one, which is stored here. */
  async changePassword(data: ChangePasswordRequest): Promise<{ message: string; access_token?: string }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/profile/password`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    const result = await this.handleResponse<{ message: string; access_token?: string }>(response);
    if (result?.access_token && typeof window !== 'undefined') {
      storeSessionToken(result.access_token);
    }
    return result;
  }

  async deleteAccount(): Promise<{ message: string }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/profile`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ message: string }>(response);
  }

  // Reseller Subscription
  async getSubscription(): Promise<SubscriptionOverview> {
    if (this.isDemoMode()) return (await loadDemo()).demoSubscriptionOverview;
    const response = await fetch(`${BASE_URL}/subscription`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<SubscriptionOverview>(response);
  }

  async getCurrentInvoice(): Promise<{ current_invoice: SubscriptionInvoice | null }> {
    if (this.isDemoMode()) return { current_invoice: (await loadDemo()).demoSubscriptionInvoices[0] };
    const response = await fetch(`${BASE_URL}/subscription/current-invoice`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ current_invoice: SubscriptionInvoice | null }>(response);
  }

  async getSubscriptionInvoices(page = 1, perPage = 20, status?: string): Promise<SubscriptionInvoicesResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoSubscriptionInvoicesResponse(page, perPage, status);
    const params = new URLSearchParams({ page: page.toString(), per_page: perPage.toString() });
    if (status) params.set('status', status);
    const response = await fetch(`${BASE_URL}/subscription/invoices?${params.toString()}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<SubscriptionInvoicesResponse>(response);
  }

  async getSubscriptionInvoice(invoiceId: number): Promise<SubscriptionInvoice> {
    if (this.isDemoMode()) {
      const { demoSubscriptionInvoices } = await loadDemo();
      return demoSubscriptionInvoices.find(inv => inv.id === invoiceId) ?? demoSubscriptionInvoices[0];
    }
    const response = await fetch(`${BASE_URL}/subscription/invoices/${invoiceId}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<SubscriptionInvoice>(response);
  }

  async paySubscriptionInvoice(data: SubscriptionPayRequest): Promise<SubscriptionPayResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/subscription/pay`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<SubscriptionPayResponse>(response);
  }

  async paySubscriptionByCard(invoiceId: number): Promise<SubscriptionCardPayResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/subscription/pay-card`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ invoice_id: invoiceId }),
    });
    return this.handleResponse<SubscriptionCardPayResponse>(response);
  }

  async requestInvoice(): Promise<RequestInvoiceResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/subscription/request-invoice`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<RequestInvoiceResponse>(response);
  }

  async getSubscriptionPayments(page = 1, perPage = 20): Promise<SubscriptionPaymentsResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoSubscriptionPaymentsResponse(page, perPage);
    const params = new URLSearchParams({ page: page.toString(), per_page: perPage.toString() });
    const response = await fetch(`${BASE_URL}/subscription/payments?${params.toString()}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<SubscriptionPaymentsResponse>(response);
  }

  // Admin Subscription Management
  async getAdminSubscriptions(params?: {
    status?: string;
    sort_by?: string;
    sort_order?: string;
    search?: string;
  }): Promise<AdminSubscriptionsResponse> {
    const qs = new URLSearchParams();
    if (params?.status) qs.set('status', params.status);
    if (params?.sort_by) qs.set('sort_by', params.sort_by);
    if (params?.sort_order) qs.set('sort_order', params.sort_order);
    if (params?.search) qs.set('search', params.search);
    const query = qs.toString() ? `?${qs.toString()}` : '';
    const response = await fetch(`${BASE_URL}/admin/subscriptions${query}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<AdminSubscriptionsResponse>(response);
  }

  async getAdminSubscriptionRevenue(): Promise<AdminSubscriptionRevenue> {
    const response = await fetch(`${BASE_URL}/admin/subscriptions/revenue`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<AdminSubscriptionRevenue>(response);
  }

  async getAdminExpiringSoon(days = 7): Promise<AdminExpiringSoon> {
    const response = await fetch(`${BASE_URL}/admin/subscriptions/expiring-soon?days=${days}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<AdminExpiringSoon>(response);
  }

  async getAdminSubscriptionReminders(days = 7): Promise<AdminSubscriptionReminders> {
    const response = await fetch(`${BASE_URL}/admin/subscription-reminders?days=${days}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<AdminSubscriptionReminders>(response);
  }

  async getAdminSubscriptionDetail(resellerId: number): Promise<AdminSubscriptionDetail> {
    const response = await fetch(`${BASE_URL}/admin/subscriptions/${resellerId}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<AdminSubscriptionDetail>(response);
  }

  async editAdminSubscription(resellerId: number, data: EditSubscriptionRequest): Promise<EditSubscriptionResponse> {
    const response = await fetch(`${BASE_URL}/admin/subscriptions/${resellerId}`, {
      method: 'PATCH',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<EditSubscriptionResponse>(response);
  }

  async activateSubscription(resellerId: number, months = 1): Promise<ActivateSubscriptionResponse> {
    const response = await fetch(`${BASE_URL}/admin/subscriptions/${resellerId}/activate?months=${months}`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<ActivateSubscriptionResponse>(response);
  }

  async deactivateSubscription(resellerId: number): Promise<DeactivateSubscriptionResponse> {
    const response = await fetch(`${BASE_URL}/admin/subscriptions/${resellerId}/deactivate`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<DeactivateSubscriptionResponse>(response);
  }

  async waiveInvoice(resellerId: number, invoiceId: number): Promise<WaiveInvoiceResponse> {
    const response = await fetch(`${BASE_URL}/admin/subscriptions/${resellerId}/waive/${invoiceId}`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<WaiveInvoiceResponse>(response);
  }

  async generateInvoices(): Promise<GenerateInvoicesResponse> {
    const response = await fetch(`${BASE_URL}/admin/subscriptions/generate-invoices`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<GenerateInvoicesResponse>(response);
  }

  async generatePreExpiryInvoices(): Promise<GeneratePreExpiryInvoicesResponse> {
    const response = await fetch(`${BASE_URL}/admin/subscriptions/generate-pre-expiry-invoices`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<GeneratePreExpiryInvoicesResponse>(response);
  }

  async grantFreeSetup(
    resellerId: number,
    body: { override?: boolean; override_reason?: string } = {},
  ): Promise<GrantFreeSetupResponse> {
    const response = await fetch(`${BASE_URL}/admin/subscriptions/${resellerId}/free-setup`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(body),
    });
    return this.handleResponse<GrantFreeSetupResponse>(response);
  }

  async repriceInvoice(resellerId: number, invoiceId: number): Promise<RepriceInvoiceResponse> {
    const response = await fetch(`${BASE_URL}/admin/subscriptions/${resellerId}/reprice/${invoiceId}`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<RepriceInvoiceResponse>(response);
  }

  async confirmCardPayment(paymentId: number, receipt?: string): Promise<ConfirmCardPaymentResponse> {
    const response = await fetch(`${BASE_URL}/admin/subscriptions/payments/${paymentId}/confirm-card`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(receipt ? { receipt } : {}),
    });
    return this.handleResponse<ConfirmCardPaymentResponse>(response);
  }

  async verifySubscriptionPayments(resellerId: number): Promise<VerifyPaymentsResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/admin/subscriptions/${resellerId}/verify-payments`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<VerifyPaymentsResponse>(response);
  }

  // Admin Dashboard Metrics (new endpoints — gracefully return null until backend implements)

  async getAdminMRR(): Promise<AdminMRRMetrics | null> {
    try {
      const response = await fetch(`${BASE_URL}/admin/metrics/mrr`, { headers: this.getHeaders() });
      return await this.handleResponse<AdminMRRMetrics>(response);
    } catch { return null; }
  }

  async getAdminChurn(period: string = 'month'): Promise<AdminChurnMetrics | null> {
    try {
      const response = await fetch(`${BASE_URL}/admin/metrics/churn?period=${period}`, { headers: this.getHeaders() });
      return await this.handleResponse<AdminChurnMetrics>(response);
    } catch { return null; }
  }

  async getAdminSignupsSummary(period: string = '30d'): Promise<AdminSignupsSummary | null> {
    try {
      const response = await fetch(`${BASE_URL}/admin/metrics/signups-summary?period=${period}`, { headers: this.getHeaders() });
      return await this.handleResponse<AdminSignupsSummary>(response);
    } catch { return null; }
  }

  /** See getAdminResellerStats for what `offset` and `signal` are for. */
  async getAdminCustomerSignups(period: string = '30d', offset = 0, signal?: AbortSignal): Promise<AdminCustomerSignupsTimeSeries | null> {
    try {
      const response = await fetch(`${BASE_URL}/admin/metrics/customer-signups?period=${period}&offset=${offset}`, { headers: this.getHeaders(), signal });
      return await this.handleResponse<AdminCustomerSignupsTimeSeries>(response);
    } catch (err) {
      // An abort is the caller changing its mind, not a failed load; it must
      // propagate so the window is not cached as "no data".
      if (err instanceof DOMException && err.name === 'AbortError') throw err;
      return null;
    }
  }

  /** See getAdminResellerStats for what `offset` and `signal` are for. */
  async getAdminSubscriptionRevenueHistory(period: string = '30d', offset = 0, signal?: AbortSignal): Promise<AdminSubscriptionRevenueHistory | null> {
    try {
      const response = await fetch(`${BASE_URL}/admin/metrics/subscription-revenue-history?period=${period}&offset=${offset}`, { headers: this.getHeaders(), signal });
      return await this.handleResponse<AdminSubscriptionRevenueHistory>(response);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') throw err;
      return null;
    }
  }

  async getAdminARPU(): Promise<AdminARPUMetrics | null> {
    try {
      const response = await fetch(`${BASE_URL}/admin/metrics/arpu`, { headers: this.getHeaders() });
      return await this.handleResponse<AdminARPUMetrics>(response);
    } catch { return null; }
  }

  async getAdminTrialConversion(): Promise<AdminTrialConversion | null> {
    try {
      const response = await fetch(`${BASE_URL}/admin/metrics/trial-conversion`, { headers: this.getHeaders() });
      return await this.handleResponse<AdminTrialConversion>(response);
    } catch { return null; }
  }

  async getAdminActivationFunnel(): Promise<AdminActivationFunnel | null> {
    try {
      const response = await fetch(`${BASE_URL}/admin/metrics/activation-funnel`, { headers: this.getHeaders() });
      return await this.handleResponse<AdminActivationFunnel>(response);
    } catch { return null; }
  }

  async getAdminRevenueConcentration(): Promise<AdminRevenueConcentration | null> {
    try {
      const response = await fetch(`${BASE_URL}/admin/metrics/revenue-concentration`, { headers: this.getHeaders() });
      return await this.handleResponse<AdminRevenueConcentration>(response);
    } catch { return null; }
  }

  async getAdminSmartAlerts(): Promise<AdminSmartAlertsResponse | null> {
    try {
      const response = await fetch(`${BASE_URL}/admin/metrics/smart-alerts`, { headers: this.getHeaders() });
      return await this.handleResponse<AdminSmartAlertsResponse>(response);
    } catch { return null; }
  }

  async getAdminRevenueForecast(period: string = '30d', forecastDays: number = 30): Promise<AdminRevenueForecast | null> {
    try {
      const response = await fetch(`${BASE_URL}/admin/metrics/revenue-forecast?period=${period}&forecast_days=${forecastDays}`, { headers: this.getHeaders() });
      return await this.handleResponse<AdminRevenueForecast>(response);
    } catch { return null; }
  }

  async getAdminGrowthTargets(): Promise<AdminGrowthTargetsResponse | null> {
    try {
      const response = await fetch(`${BASE_URL}/admin/metrics/growth-targets`, { headers: this.getHeaders() });
      return await this.handleResponse<AdminGrowthTargetsResponse>(response);
    } catch { return null; }
  }

  /**
   * Combined earnings across every revenue stream, for a calendar period-to-date.
   * Unlike the other metrics helpers this one rethrows, so the page can show a
   * real error instead of an empty chart.
   */
  async getAdminEarnings(period: string = 'month'): Promise<AdminEarnings> {
    const response = await fetch(`${BASE_URL}/admin/metrics/earnings?period=${period}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<AdminEarnings>(response);
  }

  /** Transaction volume vs Bitwave's own earnings. `period` takes the dashboard chips (7d/30d/90d/1y). */
  async getAdminPlatformEarnings(period: string = '30d', signal?: AbortSignal): Promise<AdminPlatformEarnings> {
    const response = await fetch(`${BASE_URL}/admin/metrics/platform-earnings?period=${encodeURIComponent(period)}`, {
      headers: this.getHeaders(),
      signal,
    });
    return this.handleResponse<AdminPlatformEarnings>(response);
  }

  async setAdminOwnResellerAccounts(
    resellerIds: number[],
  ): Promise<{ reseller_ids: number[]; accounts: AdminEarningsAccount[] }> {
    const response = await fetch(`${BASE_URL}/admin/metrics/earnings/accounts`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify({ reseller_ids: resellerIds }),
    });
    return this.handleResponse<{ reseller_ids: number[]; accounts: AdminEarningsAccount[] }>(response);
  }

  async updateAdminGrowthTargets(targets: GrowthTargetUpdatePayload[]): Promise<AdminGrowthTargetsResponse | null> {
    try {
      const response = await fetch(`${BASE_URL}/admin/metrics/growth-targets`, {
        method: 'PUT',
        headers: this.getHeaders(),
        body: JSON.stringify({ targets }),
      });
      return await this.handleResponse<AdminGrowthTargetsResponse>(response);
    } catch { return null; }
  }

  // ─── Lead Pipeline / CRM ─────────────────────────────────────────

  async getLeadSources(activeOnly = true): Promise<LeadSource[]> {
    if (this.isDemoMode()) return (await loadDemo()).demoLeadSources.filter(s => !activeOnly || s.is_active);
    const params = new URLSearchParams({ active_only: String(activeOnly) });
    const response = await fetch(`${BASE_URL}/leads/sources?${params}`, { headers: this.getHeaders() });
    return this.handleResponse<LeadSource[]>(response);
  }

  async createLeadSource(data: CreateSourceRequest): Promise<LeadSource> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/leads/sources`, {
      method: 'POST', headers: this.getHeaders(), body: JSON.stringify(data),
    });
    return this.handleResponse<LeadSource>(response);
  }

  async updateLeadSource(id: number, data: UpdateSourceRequest): Promise<LeadSource> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/leads/sources/${id}`, {
      method: 'PUT', headers: this.getHeaders(), body: JSON.stringify(data),
    });
    return this.handleResponse<LeadSource>(response);
  }

  async deleteLeadSource(id: number): Promise<{ detail: string; id: number }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/leads/sources/${id}`, {
      method: 'DELETE', headers: this.getHeaders(),
    });
    return this.handleResponse<{ detail: string; id: number }>(response);
  }

  async getLeads(params?: {
    stage?: LeadStage; source_id?: number; search?: string; page?: number; per_page?: number;
  }): Promise<LeadsListResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoLeadsListResponse(params);
    const q = new URLSearchParams();
    if (params?.stage) q.append('stage', params.stage);
    if (params?.source_id) q.append('source_id', String(params.source_id));
    if (params?.search) q.append('search', params.search);
    if (params?.page) q.append('page', String(params.page));
    if (params?.per_page) q.append('per_page', String(params.per_page));
    const response = await fetch(`${BASE_URL}/leads?${q}`, { headers: this.getHeaders() });
    return this.handleResponse<LeadsListResponse>(response);
  }

  async getLead(id: number): Promise<LeadDetail> {
    if (this.isDemoMode()) {
      const d = (await loadDemo()).demoLeadDetail(id);
      if (!d) throw new Error('Lead not found');
      return d;
    }
    const response = await fetch(`${BASE_URL}/leads/${id}`, { headers: this.getHeaders() });
    return this.handleResponse<LeadDetail>(response);
  }

  async createLead(data: CreateLeadRequest): Promise<Lead> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/leads`, {
      method: 'POST', headers: this.getHeaders(), body: JSON.stringify(data),
    });
    return this.handleResponse<Lead>(response);
  }

  async updateLead(id: number, data: UpdateLeadRequest): Promise<Lead> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/leads/${id}`, {
      method: 'PUT', headers: this.getHeaders(), body: JSON.stringify(data),
    });
    return this.handleResponse<Lead>(response);
  }

  async changeLeadStage(id: number, data: ChangeStageRequest): Promise<Lead> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/leads/${id}/stage`, {
      method: 'PATCH', headers: this.getHeaders(), body: JSON.stringify(data),
    });
    return this.handleResponse<Lead>(response);
  }

  async deleteLead(id: number): Promise<{ detail: string; id: number }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/leads/${id}`, {
      method: 'DELETE', headers: this.getHeaders(),
    });
    return this.handleResponse<{ detail: string; id: number }>(response);
  }

  async getLeadPipelineSummary(): Promise<LeadPipelineSummary> {
    if (this.isDemoMode()) return (await loadDemo()).demoLeadPipelineSummary;
    const response = await fetch(`${BASE_URL}/leads/pipeline/summary`, { headers: this.getHeaders() });
    return this.handleResponse<LeadPipelineSummary>(response);
  }

  async getLeadPipelineStats(): Promise<LeadPipelineStats> {
    if (this.isDemoMode()) return (await loadDemo()).demoLeadPipelineStats;
    const response = await fetch(`${BASE_URL}/leads/pipeline/stats`, { headers: this.getHeaders() });
    return this.handleResponse<LeadPipelineStats>(response);
  }

  async logLeadActivity(leadId: number, data: CreateActivityRequest): Promise<LeadActivity> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/leads/${leadId}/activities`, {
      method: 'POST', headers: this.getHeaders(), body: JSON.stringify(data),
    });
    return this.handleResponse<LeadActivity>(response);
  }

  async getLeadActivities(leadId: number): Promise<ActivitiesResponse> {
    if (this.isDemoMode()) {
      const d = (await loadDemo()).demoLeadDetail(leadId);
      return { activities: d?.activities || [] };
    }
    const response = await fetch(`${BASE_URL}/leads/${leadId}/activities`, { headers: this.getHeaders() });
    return this.handleResponse<ActivitiesResponse>(response);
  }

  async createLeadFollowUp(leadId: number, data: CreateFollowUpRequest): Promise<LeadFollowUp> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/leads/${leadId}/followups`, {
      method: 'POST', headers: this.getHeaders(), body: JSON.stringify(data),
    });
    return this.handleResponse<LeadFollowUp>(response);
  }

  async getUpcomingFollowUps(days = 7): Promise<FollowUpsResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoUpcomingFollowUps(days);
    const params = new URLSearchParams({ days: String(days) });
    const response = await fetch(`${BASE_URL}/leads/followups/upcoming?${params}`, { headers: this.getHeaders() });
    return this.handleResponse<FollowUpsResponse>(response);
  }

  async completeFollowUp(followUpId: number): Promise<{ detail: string; id: number }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/leads/followups/${followUpId}/complete`, {
      method: 'PATCH', headers: this.getHeaders(),
    });
    return this.handleResponse<{ detail: string; id: number }>(response);
  }

  async convertLead(leadId: number, data: ConvertLeadRequest): Promise<ConvertLeadResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/leads/${leadId}/convert`, {
      method: 'POST', headers: this.getHeaders(), body: JSON.stringify(data),
    });
    return this.handleResponse<ConvertLeadResponse>(response);
  }

  async backfillLeads(data: LeadBackfillRequest = {}): Promise<LeadBackfillResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoBackfillLeads(data);
    const response = await fetch(`${BASE_URL}/leads/backfill`, {
      method: 'POST', headers: this.getHeaders(), body: JSON.stringify(data),
    });
    return this.handleResponse<LeadBackfillResponse>(response);
  }

  // ─── Access Credentials (perpetual hotspot logins) ────────────────

  async getAccessCredentials(filters: AccessCredentialFilters = {}): Promise<AccessCredentialsListResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoAccessCredentialsList(filters);
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.router_id) params.append('router_id', filters.router_id.toString());
    if (filters.q) params.append('q', filters.q);
    params.append('page', (filters.page ?? 1).toString());
    params.append('per_page', (filters.per_page ?? 50).toString());
    const response = await fetch(
      `${BASE_URL}/access-credentials?${params.toString()}`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse<AccessCredentialsListResponse>(response);
  }

  async getAccessCredential(id: number, reveal = false): Promise<AccessCredential> {
    if (this.isDemoMode()) return (await loadDemo()).demoAccessCredential(id, reveal);
    const params = reveal ? '?reveal=true' : '';
    const response = await fetch(`${BASE_URL}/access-credentials/${id}${params}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<AccessCredential>(response);
  }

  async createAccessCredential(data: CreateAccessCredentialRequest): Promise<CreateAccessCredentialResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/access-credentials`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<CreateAccessCredentialResponse>(response);
  }

  async updateAccessCredential(id: number, data: UpdateAccessCredentialRequest): Promise<AccessCredential> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/access-credentials/${id}`, {
      method: 'PATCH',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<AccessCredential>(response);
  }

  async rotateAccessCredentialPassword(id: number): Promise<AccessCredential> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/access-credentials/${id}/rotate-password`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<AccessCredential>(response);
  }

  async revokeAccessCredential(id: number): Promise<AccessCredential> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/access-credentials/${id}/revoke`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<AccessCredential>(response);
  }

  async restoreAccessCredential(id: number): Promise<AccessCredential> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/access-credentials/${id}/restore`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<AccessCredential>(response);
  }

  async forceLogoutAccessCredential(id: number): Promise<AccessCredential> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/access-credentials/${id}/force-logout`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<AccessCredential>(response);
  }

  async deleteAccessCredential(id: number): Promise<DeleteAccessCredentialResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/access-credentials/${id}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return this.handleResponse<DeleteAccessCredentialResponse>(response);
  }

  // ─── FUP / Per-Customer Usage Tracking ─────────────────────────────

  async getCustomerUsage(customerId: number): Promise<CustomerUsageResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoCustomerUsage(customerId);
    const response = await fetch(`${BASE_URL}/customers/${customerId}/usage`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<CustomerUsageResponse>(response);
  }

  /** Restore full speed for a customer the data cap slowed or blocked. The cap
   * stays off until they renew (or the next daily reset on a daily plan). */
  async liftCustomerFup(customerId: number): Promise<CustomerUsageResponse> {
    const response = await fetch(`${BASE_URL}/customers/${customerId}/fup/lift`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<CustomerUsageResponse>(response);
  }

  async getCustomersUsage(customerIds: number[]): Promise<CustomerUsageResponse[]> {
    if (this.isDemoMode()) {
      const demo = await loadDemo();
      return Promise.all(customerIds.map((customerId) => demo.demoCustomerUsage(customerId)));
    }
    const response = await fetch(`${BASE_URL}/customers/usage/bulk`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ customer_ids: customerIds }),
    });
    return this.handleResponse<CustomerUsageResponse[]>(response);
  }

  // ─── Customer audit log ────────────────────────────────────────────

  async getCustomerAuditLog(
    customerId: number,
    opts: { before?: string | null; cursor?: string | null; categories?: string[]; limit?: number } = {},
  ): Promise<CustomerAuditLogResponse> {
    if (this.isDemoMode()) return demoCustomerAuditLog(customerId, opts.categories);
    const params = new URLSearchParams();
    // before: strictly older (a chosen moment). cursor: this time and older,
    // for "load older", so rows sharing the boundary second are not lost.
    if (opts.before) params.set('before', opts.before);
    if (opts.cursor) params.set('cursor', opts.cursor);
    if (opts.categories?.length) params.set('categories', opts.categories.join(','));
    if (opts.limit) params.set('limit', String(opts.limit));
    const qs = params.toString();
    const response = await fetch(
      `${BASE_URL}/customers/${customerId}/audit-log${qs ? `?${qs}` : ''}`,
      { headers: this.getHeaders() },
    );
    return this.handleResponse<CustomerAuditLogResponse>(response);
  }

  async resetCustomerSession(customerId: number): Promise<{ customer_id: number; router_id: number; disconnected: number }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/reset-session`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ customer_id: number; router_id: number; disconnected: number }>(response);
  }

  async pullCustomerRouterLogs(customerId: number): Promise<CustomerRouterLogPullResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/customers/${customerId}/audit-log/router-logs`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<CustomerRouterLogPullResponse>(response);
  }

  // ─── Real-time push pilot ──────────────────────────────────────────

  /** Router ids (of the caller's) currently reporting live; [] when none. */
  async getLiveRouterIds(): Promise<number[]> {
    if (this.isDemoMode()) return [];
    const response = await fetch(`${BASE_URL}/realtime/routers`, { headers: this.getHeaders() });
    return this.handleResponse<number[]>(response);
  }

  // Online-now for every customer on the caller's real-time push routers, in
  // one call. Customers on other routers come from the per-router monitors.
  async getRealtimeOnlineCustomers(): Promise<{ router_ids: number[]; online_customer_ids: number[] }> {
    if (this.isDemoMode()) return { router_ids: [], online_customer_ids: [] };
    const response = await fetch(`${BASE_URL}/realtime/customers/online`, { headers: this.getHeaders() });
    return this.handleResponse<{ router_ids: number[]; online_customer_ids: number[] }>(response);
  }

  async getRouterLive(routerId: number): Promise<RouterLive> {
    const response = await fetch(`${BASE_URL}/routers/${routerId}/live`, { headers: this.getHeaders() });
    return this.handleResponse<RouterLive>(response);
  }

  /** CPU and memory over time (bounded history: 5-min buckets for 24h, hourly for 7d). */
  async getRouterHealthHistory(routerId: number, range: HealthHistoryRange = '24h'): Promise<RouterHealthHistory> {
    if (this.isDemoMode()) return (await loadDemo()).demoRouterHealthHistory(routerId, range);
    const response = await fetch(
      `${BASE_URL}/routers/${routerId}/health-history?range=${range}`,
      { headers: this.getHeaders() },
    );
    return this.handleResponse<RouterHealthHistory>(response);
  }

  /** Every visible router's CPU/memory p95, p99 and peak over the range, busiest first. */
  async getRouterHealthRanking(range: HealthHistoryRange = '24h'): Promise<RouterHealthRanking> {
    if (this.isDemoMode()) return (await loadDemo()).demoRouterHealthRanking(range);
    const response = await fetch(
      `${BASE_URL}/router-health/ranking?range=${range}`,
      { headers: this.getHeaders() },
    );
    return this.handleResponse<RouterHealthRanking>(response);
  }

  async getCustomerUsageHistory(customerId: number, limit = 6): Promise<CustomerUsagePeriod[]> {
    if (this.isDemoMode()) return (await loadDemo()).demoCustomerUsageHistory(customerId, limit);
    const response = await fetch(
      `${BASE_URL}/customers/${customerId}/usage/history?limit=${limit}`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse<CustomerUsagePeriod[]>(response);
  }

  // Every payment attempt by one customer (M-Pesa, paybill, cash, voucher…),
  // newest first — the customer's account history.
  async getCustomerPayments(customerId: number, limit = 500): Promise<MpesaTransaction[]> {
    if (this.isDemoMode()) {
      return (await loadDemo()).demoTransactions
        .filter((tx) => tx.customer?.id === customerId)
        .slice(0, limit);
    }
    const response = await fetch(
      `${BASE_URL}/mpesa/transactions?customer_id=${customerId}&limit=${limit}`,
      { headers: this.getHeaders() }
    );
    const rows = await this.handleResponse<MpesaTransaction[]>(response);
    // A backend without the customer_id filter returns the whole ledger —
    // never let another customer's payments show up here.
    return rows.filter((tx) => tx.customer?.id === customerId);
  }

  async getCustomerPaymentSummary(customerId: number): Promise<CustomerPaymentSummary> {
    if (this.isDemoMode()) {
      const rows = (await loadDemo()).demoTransactions.filter((tx) => tx.customer?.id === customerId);
      const paid = rows.filter((tx) => tx.status === 'completed' && tx.counts_as_revenue !== false);
      const last = paid.map((tx) => tx.transaction_date || tx.created_at).sort().pop() ?? null;
      return {
        customer_id: customerId,
        total_paid: paid.reduce((sum, tx) => sum + tx.amount, 0),
        paid_count: paid.length,
        last_paid_at: last,
        not_charged_total: 0,
        not_charged_count: 0,
        outage_credits: [],
      };
    }
    const response = await fetch(
      `${BASE_URL}/customers/${customerId}/payment-summary`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse<CustomerPaymentSummary>(response);
  }

  async getCustomerUsageTimeline(
    customerId: number,
    days = 7,
    granularity?: UsageTimelineGranularity,
  ): Promise<CustomerUsageTimeline> {
    if (this.isDemoMode()) return (await loadDemo()).demoCustomerUsageTimeline(customerId, days, granularity);
    const params = new URLSearchParams({ days: String(days) });
    if (granularity) params.set('granularity', granularity);
    const response = await fetch(
      `${BASE_URL}/customers/${customerId}/usage/timeline?${params}`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse<CustomerUsageTimeline>(response);
  }

  async getResellerTopUsage(limit = 20): Promise<ResellerTopUsageEntry[]> {
    if (this.isDemoMode()) return (await loadDemo()).demoResellerTopUsage(limit);
    const response = await fetch(
      `${BASE_URL}/resellers/me/usage/top?limit=${limit}`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse<ResellerTopUsageEntry[]>(response);
  }

  // ─── Shop ────────────────────────────────────────────────────────

  async getShopAdminProducts(): Promise<ShopProduct[]> {
    if (this.isDemoMode()) return (await loadDemo()).demoShopProducts;
    const response = await fetch(`${BASE_URL}/shop/admin/products`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<ShopProduct[]>(response);
  }

  async createShopProduct(data: CreateProductRequest): Promise<ShopProduct> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/shop/products`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<ShopProduct>(response);
  }

  async updateShopProduct(productId: number, data: UpdateProductRequest): Promise<ShopProduct> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/shop/products/${productId}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<ShopProduct>(response);
  }

  async deleteShopProduct(productId: number): Promise<{ message: string }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/shop/products/${productId}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ message: string }>(response);
  }

  async getShopAdminOrders(params?: {
    status?: ShopOrderStatus;
    payment_status?: ShopPaymentStatus;
  }): Promise<ShopOrder[]> {
    if (this.isDemoMode()) {
      let orders = (await loadDemo()).demoShopOrders;
      if (params?.status) orders = orders.filter(o => o.status === params.status);
      if (params?.payment_status) orders = orders.filter(o => o.payment_status === params.payment_status);
      return orders;
    }
    const qs = new URLSearchParams();
    if (params?.status) qs.set('status', params.status);
    if (params?.payment_status) qs.set('payment_status', params.payment_status);
    const query = qs.toString() ? `?${qs.toString()}` : '';
    const response = await fetch(`${BASE_URL}/shop/admin/orders${query}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<ShopOrder[]>(response);
  }

  async getShopAdminOrder(orderId: number): Promise<ShopOrder> {
    if (this.isDemoMode()) {
      const order = (await loadDemo()).demoShopOrders.find(o => o.id === orderId);
      if (!order) throw new Error('Order not found');
      return order;
    }
    const response = await fetch(`${BASE_URL}/shop/admin/orders/${orderId}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<ShopOrder>(response);
  }

  async updateShopOrderStatus(orderId: number, status: ShopOrderStatus): Promise<{ message: string; status: ShopOrderStatus }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/shop/admin/orders/${orderId}/status`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify({ status }),
    });
    return this.handleResponse<{ message: string; status: ShopOrderStatus }>(response);
  }

  async addShopTrackingEvent(orderId: number, data: AddTrackingEventRequest): Promise<ShopTrackingEvent> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/shop/admin/orders/${orderId}/tracking`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<ShopTrackingEvent>(response);
  }

  async getShopDashboard(): Promise<ShopDashboard> {
    if (this.isDemoMode()) return (await loadDemo()).demoShopDashboard;
    const response = await fetch(`${BASE_URL}/shop/dashboard`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<ShopDashboard>(response);
  }

  async getShopAnalytics(preset = 'this_month'): Promise<ShopAnalytics> {
    if (this.isDemoMode()) return (await loadDemo()).demoShopAnalytics;
    const response = await fetch(`${BASE_URL}/shop/analytics?preset=${preset}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<ShopAnalytics>(response);
  }

  // ─── Shop Public (no auth required) ──────────────────────────────

  async getShopPublicProduct(id: number): Promise<ShopProduct> {
    if (this.isDemoMode()) {
      const product = (await loadDemo()).demoShopProducts.find(p => p.id === id);
      if (!product) throw new Error('Product not found');
      return product;
    }
    const response = await fetch(`${BASE_URL}/shop/products/${id}`);
    return this.handleResponse<ShopProduct>(response);
  }

  async getShopPublicProducts(category?: string): Promise<ShopProduct[]> {
    if (this.isDemoMode()) {
      const products = (await loadDemo()).demoShopProducts.filter(p => p.is_active);
      if (category) return products.filter(p => p.category === category);
      return products;
    }
    const url = category
      ? `${BASE_URL}/shop/products?category=${encodeURIComponent(category as string)}`
      : `${BASE_URL}/shop/products`;
    const response = await fetch(url);
    return this.handleResponse<ShopProduct[]>(response);
  }

  async placeShopOrder(data: PlaceOrderRequest): Promise<PlaceOrderResponse> {
    if (this.isDemoMode()) {
      const demoMod = await loadDemo();
      const orderNum = `ORD-${Date.now().toString().slice(-6)}`;
      return {
        order_id: Math.floor(Math.random() * 900) + 100,
        order_number: orderNum,
        total_amount: data.items.reduce((sum, item) => {
          const product = demoMod.demoShopProducts.find(p => p.id === item.product_id);
          return sum + (product ? product.price * item.quantity : 0);
        }, 0),
        status: 'pending',
        payment_status: 'unpaid',
      };
    }
    const response = await fetch(`${BASE_URL}/shop/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return this.handleResponse<PlaceOrderResponse>(response);
  }

  async initiateShopPayment(orderId: number, phone: string): Promise<InitiatePaymentResponse> {
    if (this.isDemoMode()) {
      return {
        message: 'STK Push sent. Enter your M-Pesa PIN to complete payment.',
        checkout_request_id: `ws_CO_${Date.now()}`,
        order_number: `ORD-${orderId}`,
      };
    }
    const response = await fetch(`${BASE_URL}/shop/orders/${orderId}/pay`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone }),
    });
    return this.handleResponse<InitiatePaymentResponse>(response);
  }

  async checkShopPaymentStatus(orderId: number): Promise<ShopPaymentStatusResponse> {
    if (this.isDemoMode()) {
      return {
        payment_status: 'paid',
        status: 'confirmed',
        mpesa_receipt_number: `QJK${Math.floor(Math.random() * 900000 + 100000)}`,
      };
    }
    const response = await fetch(`${BASE_URL}/shop/orders/${orderId}/payment-status`);
    return this.handleResponse<ShopPaymentStatusResponse>(response);
  }

  async trackShopOrder(orderNumber: string, phone: string): Promise<ShopOrder> {
    if (this.isDemoMode()) {
      const order = (await loadDemo()).demoShopOrders[0];
      return {
        ...order,
        order_number: orderNumber,
        buyer_phone: phone,
      };
    }
    const response = await fetch(
      `${BASE_URL}/shop/orders/track/${encodeURIComponent(orderNumber)}?phone=${encodeURIComponent(phone)}`
    );
    return this.handleResponse<ShopOrder>(response);
  }

  // ─── Portal Customization ─────────────────────────────────────────

  async getPortalSettings(): Promise<PortalSettingsResponse> {
    if (this.isDemoMode()) {
      return {
        settings: {
          id: 1,
          user_id: 1,
          color_theme: 'sunset_orange',
          header_style: 'hero',
          show_ads: false,
          show_welcome_banner: false,
          welcome_title: 'Demo ISP',
          welcome_subtitle: 'Fast internet for everyone',
          company_logo_url: null,
          header_bg_image_url: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=750&h=370&fit=crop&q=80',
          footer_text: null,
          portal_support_phone: '+254700000000',
          portal_support_whatsapp: null,
          show_ratings: false,
          show_reconnect_button: true,
          show_social_links: false,
          facebook_url: null,
          whatsapp_group_url: null,
          instagram_url: null,
          show_announcement: false,
          announcement_type: 'info',
          announcement_text: null,
          portal_language: 'en',
          plans_section_title: null,
          featured_plan_ids: null,
          show_plan_speed: true,
          plan_sort_order: 'default',
          count_online_time_only: false,
          online_time_plan_ids: null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
        available_themes: ['sunset_orange', 'ocean_blue', 'emerald_green', 'bright_violet', 'rose_gold', 'slate_gray', 'teal_lagoon', 'royal_blue', 'cherry_red', 'amber_gold', 'hot_pink', 'charcoal_black'],
        available_header_styles: ['standard', 'minimal', 'hero', 'compact'],
        available_languages: ['en', 'sw', 'fr'],
        available_announcement_types: ['info', 'warning', 'success'],
        available_plan_sort_orders: ['default', 'price_asc', 'price_desc', 'duration_asc', 'duration_desc'],
      };
    }
    const response = await fetch(`${BASE_URL}/portal/settings`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<PortalSettingsResponse>(response);
  }

  async updatePortalSettings(data: UpdatePortalSettingsRequest): Promise<UpdatePortalSettingsResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/portal/settings`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<UpdatePortalSettingsResponse>(response);
  }

  /** Every router on the account, and whether it has its own portal theme. */
  async getRouterThemes(): Promise<RouterThemesListResponse> {
    if (this.isDemoMode()) return { theme_fields: [...ROUTER_THEME_FIELDS], routers: [] };
    const response = await fetch(`${BASE_URL}/portal/router-themes`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<RouterThemesListResponse>(response);
  }

  async getRouterTheme(routerId: number): Promise<RouterThemeResponse> {
    const response = await fetch(`${BASE_URL}/portal/router-themes/${routerId}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<RouterThemeResponse>(response);
  }

  async updateRouterTheme(routerId: number, data: UpdateRouterThemeRequest): Promise<RouterThemeResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/portal/router-themes/${routerId}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<RouterThemeResponse>(response);
  }

  /** Put a router back on the account's default theme. */
  async resetRouterTheme(routerId: number): Promise<RouterThemeResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/portal/router-themes/${routerId}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return this.handleResponse<RouterThemeResponse>(response);
  }

  // ─── Admin Subscription Collections ────────────────────────────────

  async getAdminSubscriptionCollections(): Promise<AdminSubscriptionCollectionsSummary> {
    const response = await fetch(`${BASE_URL}/admin/subscriptions/collections`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<AdminSubscriptionCollectionsSummary>(response);
  }

  async getAdminSubscriptionPayments(params?: {
    page?: number;
    per_page?: number;
    reseller_id?: number;
    status?: string;
    send_status?: string;
    start_date?: string;
    end_date?: string;
  }): Promise<AdminSubscriptionPaymentsResponse> {
    const qs = new URLSearchParams();
    if (params?.page) qs.set('page', params.page.toString());
    if (params?.per_page) qs.set('per_page', params.per_page.toString());
    if (params?.reseller_id) qs.set('reseller_id', params.reseller_id.toString());
    if (params?.status) qs.set('status', params.status);
    if (params?.send_status) qs.set('send_status', params.send_status);
    if (params?.start_date) qs.set('start_date', params.start_date);
    if (params?.end_date) qs.set('end_date', params.end_date);
    const query = qs.toString() ? `?${qs.toString()}` : '';
    const response = await fetch(`${BASE_URL}/admin/subscriptions/payments${query}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<AdminSubscriptionPaymentsResponse>(response);
  }

  async getAdminBankDestinations(): Promise<{ destinations: OwnerBankDestination[] }> {
    const response = await fetch(`${BASE_URL}/admin/subscriptions/bank-destinations`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ destinations: OwnerBankDestination[] }>(response);
  }

  async createAdminBankDestination(data: CreateBankDestinationRequest): Promise<OwnerBankDestination> {
    const response = await fetch(`${BASE_URL}/admin/subscriptions/bank-destinations`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<OwnerBankDestination>(response);
  }

  async sendSubscriptionCollectionsToBank(data?: SendToBankRequest): Promise<SendToBankResponse> {
    const response = await fetch(`${BASE_URL}/admin/subscriptions/send-to-bank`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data || {}),
    });
    return this.handleResponse<SendToBankResponse>(response);
  }

  async getAdminB2BTransactions(params?: {
    reseller_id?: number;
  }): Promise<B2BTransactionsResponse> {
    const qs = new URLSearchParams();
    if (params?.reseller_id) qs.set('reseller_id', params.reseller_id.toString());
    const query = qs.toString() ? `?${qs.toString()}` : '';
    const response = await fetch(`${BASE_URL}/admin/b2b-transactions${query}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<B2BTransactionsResponse>(response);
  }

  // ─── C2B Paybill ──────────────────────────────────────────────────

  async getUnmatchedPayments(resolved = false, limit = 100): Promise<UnmatchedPayment[]> {
    if (this.isDemoMode()) return [];
    const params = new URLSearchParams({ resolved: String(resolved), limit: String(limit) });
    const response = await fetch(`${BASE_URL}/c2b/unmatched?${params}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<UnmatchedPayment[]>(response);
  }

  async attributeUnmatchedPayment(id: number, data: AttributePaymentRequest): Promise<AttributePaymentResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/c2b/unmatched/${id}/attribute`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<AttributePaymentResponse>(response);
  }

  /** Bitwave admins only: add an unmatched platform-paybill payment to a
   * reseller's earnings (withdrawable) without linking any customer. */
  async creditUnmatchedToReseller(
    id: number,
    data: CreditUnmatchedToResellerRequest,
  ): Promise<CreditUnmatchedToResellerResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/admin/c2b/unmatched/${id}/credit-reseller`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<CreditUnmatchedToResellerResponse>(response);
  }

  async registerPlatformPaybill(data: C2BRegisterRequest): Promise<C2BRegisterResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/admin/c2b/register-platform-paybill`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<C2BRegisterResponse>(response);
  }

  async registerC2B(paymentMethodId: number, data: C2BRegisterRequest): Promise<C2BRegisterResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/payment-methods/${paymentMethodId}/register-c2b`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<C2BRegisterResponse>(response);
  }

  async resetPortalSettings(): Promise<{ message: string; settings: PortalSettingsResponse['settings'] }> {
    if (this.isDemoMode()) {
      const current = (await this.getPortalSettings()).settings;
      return {
        message: 'Portal settings reset to defaults',
        settings: {
          ...current,
          color_theme: 'sunset_orange',
          header_style: 'hero',
          header_bg_image_url: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=750&h=370&fit=crop&q=80',
          show_ads: false,
          welcome_title: 'Demo ISP',
          welcome_subtitle: 'Fast internet for everyone',
        },
      };
    }
    const response = await fetch(`${BASE_URL}/portal/settings/reset`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ message: string; settings: PortalSettingsResponse['settings'] }>(response);
  }

  // ── Messaging / SMS ──────────────────────────────────────────────────────

  async getSmsCredits(): Promise<SmsCreditInfo> {
    if (this.isDemoMode()) return (await loadDemo()).demoSmsCredits;
    const response = await fetch(`${BASE_URL}/messaging/credits`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<SmsCreditInfo>(response);
  }

  /** Is SMS going out, and if not, why. `refresh` re-checks the gateway balance now. */
  async getSmsGatewayStatus(refresh = false): Promise<SmsGatewayStatus> {
    if (this.isDemoMode()) return demoGatewayStatus();
    const response = await fetch(
      `${BASE_URL}/messaging/gateway/status${refresh ? '?refresh=true' : ''}`,
      { headers: this.getHeaders() },
    );
    return this.handleResponse<SmsGatewayStatus>(response);
  }

  async getAdminResellerGatewayStatus(resellerId: number, refresh = false): Promise<SmsGatewayStatus> {
    const response = await fetch(
      `${BASE_URL}/admin/messaging/resellers/${resellerId}/gateway-status${refresh ? '?refresh=true' : ''}`,
      { headers: this.getHeaders() },
    );
    return this.handleResponse<SmsGatewayStatus>(response);
  }

  async getExpirySmsSettings(): Promise<ExpirySmsSettings> {
    if (this.isDemoMode()) {
      return {
        enabled: false,
        reminder_offsets_minutes: [1440],
        send_at_expiry: true,
        expiry_include_hotspot: true,
      };
    }
    const response = await fetch(`${BASE_URL}/messaging/expiry-settings`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<ExpirySmsSettings>(response);
  }

  async updateExpirySmsSettings(settings: ExpirySmsSettings): Promise<ExpirySmsSettings> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/messaging/expiry-settings`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(settings),
    });
    return this.handleResponse<ExpirySmsSettings>(response);
  }

  async getAlertContacts(): Promise<AlertContacts> {
    if (this.isDemoMode()) {
      return {
        phones: [],
        support_phone: '0712345678',
        recipients: ['0712345678'],
        using_support_phone: true,
        max_phones: 3,
      };
    }
    const response = await fetch(`${BASE_URL}/messaging/alert-contacts`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<AlertContacts>(response);
  }

  async updateAlertContacts(phones: string[]): Promise<AlertContacts> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/messaging/alert-contacts`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify({ phones }),
    });
    return this.handleResponse<AlertContacts>(response);
  }

  async getCustomerEventSmsSettings(): Promise<CustomerEventSmsSettings> {
    if (this.isDemoMode()) return DEMO_CUSTOMER_EVENT_SMS_SETTINGS;
    const response = await fetch(`${BASE_URL}/messaging/customer-events`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<CustomerEventSmsSettings>(response);
  }

  async updateCustomerEventSmsSettings(
    settings: CustomerEventSmsSettingsInput,
  ): Promise<CustomerEventSmsSettings> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/messaging/customer-events`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(settings),
    });
    return this.handleResponse<CustomerEventSmsSettings>(response);
  }

  async previewCustomerEventSms(event: CustomerSmsEvent, body: string | null): Promise<CustomerSmsPreview> {
    if (this.isDemoMode()) {
      const text = body ?? DEMO_CUSTOMER_EVENT_SMS_SETTINGS.defaults[event];
      return { text, characters: text.length, segments: Math.max(1, Math.ceil(text.length / 153)) };
    }
    const response = await fetch(`${BASE_URL}/messaging/customer-events/preview`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ event, body }),
    });
    return this.handleResponse<CustomerSmsPreview>(response);
  }

  async purchaseSmsCredits(quantity: number, phone_number: string): Promise<SmsPurchaseResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/messaging/credits/purchase`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ quantity, phone_number }),
    });
    return this.handleResponse<SmsPurchaseResponse>(response);
  }

  async getSmsRecipients(opts: {
    filter?: string;
    planId?: number;
    search?: string;
    excludeIds?: number[];
    limit?: number;
    offset?: number;
  } = {}): Promise<SmsRecipientsResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoSmsRecipients(opts);
    const params = new URLSearchParams();
    params.append('filter', opts.filter ?? 'all');
    if (opts.planId) params.append('plan_id', opts.planId.toString());
    if (opts.search) params.append('search', opts.search);
    if (opts.excludeIds && opts.excludeIds.length > 0) params.append('exclude_customer_ids', opts.excludeIds.join(','));
    if (opts.limit !== undefined) params.append('limit', opts.limit.toString());
    if (opts.offset !== undefined) params.append('offset', opts.offset.toString());
    const response = await fetch(`${BASE_URL}/messaging/recipients?${params.toString()}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<SmsRecipientsResponse>(response);
  }

  async getSmsCreditLedger(limit = 50, offset = 0): Promise<{ transactions: SmsCreditTransaction[] }> {
    if (this.isDemoMode()) return { transactions: (await loadDemo()).demoSmsCreditLedger.slice(offset, offset + limit) };
    const params = new URLSearchParams({ limit: limit.toString(), offset: offset.toString() });
    const response = await fetch(`${BASE_URL}/messaging/credits/ledger?${params.toString()}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ transactions: SmsCreditTransaction[] }>(response);
  }

  async getAdminResellerLedger(resellerId: number, limit = 50, offset = 0): Promise<{ transactions: SmsCreditTransaction[] }> {
    const params = new URLSearchParams({ limit: limit.toString(), offset: offset.toString() });
    const response = await fetch(`${BASE_URL}/admin/messaging/resellers/${resellerId}/ledger?${params.toString()}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ transactions: SmsCreditTransaction[] }>(response);
  }

  async sendSms(payload: SmsSendRequest): Promise<SmsSendResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/messaging/send`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(payload),
    });
    return this.handleResponse<SmsSendResponse>(response);
  }

  async getSmsTemplates(): Promise<{ templates: SmsTemplate[] }> {
    if (this.isDemoMode()) return { templates: (await loadDemo()).demoSmsTemplates };
    const response = await fetch(`${BASE_URL}/messaging/templates`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ templates: SmsTemplate[] }>(response);
  }

  async createSmsTemplate(name: string, body: string): Promise<SmsTemplate> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/messaging/templates`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ name, body }),
    });
    return this.handleResponse<SmsTemplate>(response);
  }

  async deleteSmsTemplate(id: number): Promise<{ deleted: number }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/messaging/templates/${id}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ deleted: number }>(response);
  }

  async getSmsCampaigns(): Promise<{ campaigns: SmsCampaign[] }> {
    if (this.isDemoMode()) return { campaigns: (await loadDemo()).demoSmsCampaigns };
    const response = await fetch(`${BASE_URL}/messaging/campaigns`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ campaigns: SmsCampaign[] }>(response);
  }

  async getSmsCampaign(id: number): Promise<SmsCampaignDetail> {
    if (this.isDemoMode()) return (await loadDemo()).demoSmsCampaignDetail(id);
    const response = await fetch(`${BASE_URL}/messaging/campaigns/${id}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<SmsCampaignDetail>(response);
  }

  async getInbox(): Promise<InboxResponse> {
    if (this.isDemoMode()) return (await loadDemo()).demoInbox;
    const response = await fetch(`${BASE_URL}/messaging/inbox`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<InboxResponse>(response);
  }

  async markInboxRead(id: number): Promise<{ id: number; is_read: boolean }> {
    // Demo: pretend the mark-read succeeded so the bell UI updates locally.
    if (this.isDemoMode()) return { id, is_read: true };
    const response = await fetch(`${BASE_URL}/messaging/inbox/${id}/read`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ id: number; is_read: boolean }>(response);
  }

  // SMS gateway provider accounts (reseller-scoped)
  async getSmsProviders(): Promise<{ self_service_enabled: boolean; providers: SmsProviderSpec[] }> {
    const response = await fetch(`${BASE_URL}/messaging/providers`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ self_service_enabled: boolean; providers: SmsProviderSpec[] }>(response);
  }

  async getSmsProviderAccounts(): Promise<SmsProviderAccountsResponse> {
    const response = await fetch(`${BASE_URL}/messaging/provider-accounts`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<SmsProviderAccountsResponse>(response);
  }

  async createSmsProviderAccount(body: CreateSmsProviderAccountRequest): Promise<{ message: string; account: SmsProviderAccount }> {
    const response = await fetch(`${BASE_URL}/messaging/provider-accounts`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(body),
    });
    return this.handleResponse<{ message: string; account: SmsProviderAccount }>(response);
  }

  async updateSmsProviderAccount(id: number, body: UpdateSmsProviderAccountRequest): Promise<{ message: string; account: SmsProviderAccount }> {
    const response = await fetch(`${BASE_URL}/messaging/provider-accounts/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(body),
    });
    return this.handleResponse<{ message: string; account: SmsProviderAccount }>(response);
  }

  async deactivateSmsProviderAccount(id: number): Promise<{ message: string }> {
    const response = await fetch(`${BASE_URL}/messaging/provider-accounts/${id}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ message: string }>(response);
  }

  async testSmsProviderAccount(id: number, phone: string, body?: string): Promise<SmsProviderTestResult> {
    const response = await fetch(`${BASE_URL}/messaging/provider-accounts/${id}/test`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(body ? { phone, body } : { phone }),
    });
    return this.handleResponse<SmsProviderTestResult>(response);
  }

  // SMS gateway provider accounts (admin)
  async getAdminSmsProviders(): Promise<{ providers: SmsProviderSpec[] }> {
    const response = await fetch(`${BASE_URL}/admin/messaging/providers`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ providers: SmsProviderSpec[] }>(response);
  }

  async getAdminSmsProviderAccounts(params?: { user_id?: number; scope?: 'all' | 'platform' | 'reseller' }): Promise<{ accounts: SmsProviderAccount[] }> {
    const query = new URLSearchParams();
    if (params?.user_id !== undefined) query.set('user_id', String(params.user_id));
    if (params?.scope) query.set('scope', params.scope);
    const suffix = query.toString() ? `?${query.toString()}` : '';
    const response = await fetch(`${BASE_URL}/admin/messaging/provider-accounts${suffix}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ accounts: SmsProviderAccount[] }>(response);
  }

  async createAdminSmsProviderAccount(body: CreateSmsProviderAccountRequest): Promise<{ message: string; account: SmsProviderAccount }> {
    const response = await fetch(`${BASE_URL}/admin/messaging/provider-accounts`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(body),
    });
    return this.handleResponse<{ message: string; account: SmsProviderAccount }>(response);
  }

  async updateAdminSmsProviderAccount(id: number, body: UpdateSmsProviderAccountRequest): Promise<{ message: string; account: SmsProviderAccount }> {
    const response = await fetch(`${BASE_URL}/admin/messaging/provider-accounts/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(body),
    });
    return this.handleResponse<{ message: string; account: SmsProviderAccount }>(response);
  }

  async deactivateAdminSmsProviderAccount(id: number): Promise<{ message: string }> {
    const response = await fetch(`${BASE_URL}/admin/messaging/provider-accounts/${id}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ message: string }>(response);
  }

  async testAdminSmsProviderAccount(id: number, phone: string, body?: string): Promise<SmsProviderTestResult> {
    const response = await fetch(`${BASE_URL}/admin/messaging/provider-accounts/${id}/test`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(body ? { phone, body } : { phone }),
    });
    return this.handleResponse<SmsProviderTestResult>(response);
  }

  // Admin messaging
  async getMessagingSettings(): Promise<MessagingSettings> {
    const response = await fetch(`${BASE_URL}/admin/messaging/settings`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<MessagingSettings>(response);
  }

  async updateMessagingSettings(body: MessagingSettingsUpdate): Promise<{ message: string }> {
    const response = await fetch(`${BASE_URL}/admin/messaging/settings`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(body),
    });
    return this.handleResponse<{ message: string }>(response);
  }

  async getSmsCreditOrders(): Promise<{ orders: SmsCreditOrder[] }> {
    const response = await fetch(`${BASE_URL}/admin/messaging/credits/orders`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ orders: SmsCreditOrder[] }>(response);
  }

  async adjustResellerCredits(resellerId: number, delta: number, note?: string): Promise<{ reseller_id: number; balance: number }> {
    const response = await fetch(`${BASE_URL}/admin/messaging/resellers/${resellerId}/credits/adjust`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ delta, note }),
    });
    return this.handleResponse<{ reseller_id: number; balance: number }>(response);
  }

  async sendInboxMessage(payload: AdminInboxSendRequest): Promise<AdminInboxSendResponse> {
    const response = await fetch(`${BASE_URL}/admin/messaging/inbox`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(payload),
    });
    return this.handleResponse<AdminInboxSendResponse>(response);
  }

  async getAdminSmsHistory(limit = 100, category?: string): Promise<AdminSmsHistoryResponse> {
    const params = new URLSearchParams();
    params.append('limit', limit.toString());
    if (category) params.append('category', category);
    const response = await fetch(`${BASE_URL}/admin/messaging/sms?${params.toString()}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<AdminSmsHistoryResponse>(response);
  }

  // Outage compensation (bulk expiry extension for power-cut windows)
  async previewOutageCompensation(request: OutageWindowRequest): Promise<OutagePreviewResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/compensation/outage/preview`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(request),
    });
    return this.handleResponse<OutagePreviewResponse>(response);
  }

  async applyOutageCompensation(request: OutageApplyRequest): Promise<OutageApplyResponse> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/compensation/outage`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(request),
    });
    if (response.status === 409) {
      const error = await response.json().catch(() => ({ detail: '' }));
      throw new OutageOverlapError(
        typeof error.detail === 'string' && error.detail
          ? error.detail
          : 'A previous compensation already covers part of this window.'
      );
    }
    return this.handleResponse<OutageApplyResponse>(response);
  }

  async getOutageCompensationHistory(limit = 50): Promise<OutageHistoryResponse> {
    if (this.isDemoMode()) return { compensations: [] };
    const response = await fetch(`${BASE_URL}/compensation/outage/history?limit=${limit}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse<OutageHistoryResponse>(response);
  }

  // Staff sub-users. /staff/me works for owners and staff; the rest are
  // owner-only (staff tokens get 403).

  /** Who is signed in and what they may do. 404 on backends without staff. */
  async getStaffMe(): Promise<StaffMeResponse> {
    if (this.isDemoMode()) {
      return { is_staff: false, staff: null, permissions: [] };
    }
    const response = await fetch(`${BASE_URL}/staff/me`, { headers: this.getHeaders() });
    return this.handleResponse<StaffMeResponse>(response);
  }

  async getStaffPermissionCatalog(): Promise<StaffPermissionCatalog> {
    if (this.isDemoMode()) return DEMO_STAFF_CATALOG;
    const response = await fetch(`${BASE_URL}/staff/permissions`, { headers: this.getHeaders() });
    return this.handleResponse<StaffPermissionCatalog>(response);
  }

  async listStaff(): Promise<{ staff: StaffMember[] }> {
    if (this.isDemoMode()) return { staff: [] };
    const response = await fetch(`${BASE_URL}/staff`, { headers: this.getHeaders() });
    return this.handleResponse<{ staff: StaffMember[] }>(response);
  }

  /** 409 when the email is already used. */
  async createStaff(data: CreateStaffRequest): Promise<StaffMember> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/staff`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<StaffMember>(response);
  }

  /** Changing permissions or deactivating signs the staff member out everywhere. */
  async updateStaff(id: number, data: UpdateStaffRequest): Promise<StaffMember> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/staff/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    return this.handleResponse<StaffMember>(response);
  }

  async resetStaffPassword(id: number, password: string): Promise<{ message: string }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/staff/${id}/reset-password`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ password }),
    });
    return this.handleResponse<{ message: string }>(response);
  }

  /** Removes access; the activity history is kept. */
  async deleteStaff(id: number): Promise<{ message: string }> {
    if (this.isDemoMode()) this.demoBlock();
    const response = await fetch(`${BASE_URL}/staff/${id}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return this.handleResponse<{ message: string }>(response);
  }

  async getStaffActivity(params: { staffId?: number; limit?: number; offset?: number } = {}): Promise<StaffActivityResponse> {
    if (this.isDemoMode()) return { items: [], total: 0 };
    const query = new URLSearchParams();
    if (params.staffId) query.set('staff_id', String(params.staffId));
    query.set('limit', String(params.limit ?? 50));
    query.set('offset', String(params.offset ?? 0));
    const response = await fetch(`${BASE_URL}/staff/activity?${query.toString()}`, { headers: this.getHeaders() });
    return this.handleResponse<StaffActivityResponse>(response);
  }
}

/** Thrown when applying an outage compensation whose window overlaps a previous
 *  run; re-apply with allow_duplicate after the user confirms. */
export class OutageOverlapError extends Error {}

/** Error thrown for non-OK API responses. `detail` carries a structured
 *  (object) FastAPI detail when the backend sent one, e.g. a 409 with
 *  `{ error: 'device_limit_reached', message, devices }`. */
export class ApiError extends Error {
  status: number;
  detail?: Record<string, unknown>;

  constructor(message: string, status: number, detail?: object) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.detail = detail as Record<string, unknown> | undefined;
  }
}

export const api = new ApiClient();
