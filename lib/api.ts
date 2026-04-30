/**
 * Lightweight typed API client.
 * Server Components: dùng `api()` trực tiếp.
 * Client Components: gói qua React Query (xem `lib/query.ts`).
 */

const BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api';

export class ApiError extends Error {
  constructor(public status: number, public payload: any) {
    super(typeof payload === 'string' ? payload : payload?.message ?? 'API error');
  }
}

export async function api<T = any>(
  path: string,
  init: RequestInit & { params?: Record<string, any> } = {},
): Promise<T> {
  const url = new URL(BASE + path);
  if (init.params) {
    for (const [k, v] of Object.entries(init.params)) {
      if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v));
    }
  }
  const res = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init.headers ?? {}),
    },
    cache: 'no-store',
  });
  const text = await res.text();
  const payload = text ? JSON.parse(text) : null;
  if (!res.ok) throw new ApiError(res.status, payload);
  return payload as T;
}

// ---------- Types ----------

export type Paginated<T> = {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};

export type CustomerInputStatus =
  | 'NEW'
  | 'CONTACTING'
  | 'QUALIFIED'
  | 'CONVERTED'
  | 'LOST'
  | 'ERROR';

export interface CustomerInput {
  id: string;
  name: string;
  phone?: string;
  email?: string;
  status: CustomerInputStatus;
  errorMessage?: string;
  createdAt: string;
  updatedAt: string;
  country?: { id: string; name: string; code: string };
  channel?: { id: string; name: string; color?: string };
  source?: { id: string; name: string };
  customerType?: { id: string; name: string; color?: string };
  branch?: { id: string; name: string };
  team?: { id: string; name: string };
  assignee?: { id: string; name: string; email: string; avatarUrl?: string };
  productTags: { productTag: { id: string; name: string; color?: string } }[];
}

export interface Customer {
  id: string;
  code?: string;
  name: string;
  phone?: string;
  email?: string;
  totalOrders: number;
  totalSpent: string | number;
  createdAt: string;
  channel?: { id: string; name: string; color?: string };
  source?: { id: string; name: string };
  customerType?: { id: string; name: string };
  branch?: { id: string; name: string };
  productTags: { productTag: { id: string; name: string; color?: string } }[];
}

// ---------- Endpoints ----------

export const Endpoints = {
  customerInputs: {
    list: (params: any = {}) => api<Paginated<CustomerInput>>('/customer-inputs', { params }),
    detail: (id: string) => api<CustomerInput>(`/customer-inputs/${id}`),
    create: (body: any) => api<CustomerInput>('/customer-inputs', { method: 'POST', body: JSON.stringify(body) }),
    update: (id: string, body: any) =>
      api<CustomerInput>(`/customer-inputs/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
    remove: (id: string) => api(`/customer-inputs/${id}`, { method: 'DELETE' }),
    convert: (id: string) => api(`/customer-inputs/${id}/convert`, { method: 'POST' }),
  },
  customers: {
    list: (params: any = {}) => api<Paginated<Customer>>('/customers', { params }),
    detail: (id: string) => api<Customer>(`/customers/${id}`),
    create: (body: any) => api<Customer>('/customers', { method: 'POST', body: JSON.stringify(body) }),
    update: (id: string, body: any) =>
      api<Customer>(`/customers/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
    remove: (id: string) => api(`/customers/${id}`, { method: 'DELETE' }),
  },
  channels: { list: () => api<Paginated<any>>('/marketing-channels') },
  sources: { list: () => api<Paginated<any>>('/customer-sources') },
  paths: { list: () => api<Paginated<any>>('/customer-paths') },
  teams: { list: () => api<Paginated<any>>('/marketing-teams') },
  branches: { list: () => api<Paginated<any>>('/branches') },
  productTags: { list: () => api<Paginated<any>>('/product-tags') },
  users: { list: () => api<Paginated<any>>('/users') },
  reports: {
    overview: () => api<any>('/reports/overview'),
    bi: () => api<any>('/reports/bi'),
  },
  // Ads
  adAccounts:   { list: () => api<Paginated<any>>('/ad-accounts'),   create: (b: any) => api('/ad-accounts',   { method: 'POST', body: JSON.stringify(b) }) },
  campaigns:    { list: () => api<Paginated<any>>('/campaigns'),     create: (b: any) => api('/campaigns',     { method: 'POST', body: JSON.stringify(b) }) },
  adCreatives:  { list: () => api<Paginated<any>>('/ad-creatives'),  create: (b: any) => api('/ad-creatives',  { method: 'POST', body: JSON.stringify(b) }) },
  adAudiences:  { list: () => api<Paginated<any>>('/ad-audiences'),  create: (b: any) => api('/ad-audiences',  { method: 'POST', body: JSON.stringify(b) }) },
  adPixels:     { list: () => api<Paginated<any>>('/ad-pixels'),     create: (b: any) => api('/ad-pixels',     { method: 'POST', body: JSON.stringify(b) }) },
  adDailyCosts: { list: () => api<Paginated<any>>('/ad-daily-costs'), create: (b: any) => api('/ad-daily-costs', { method: 'POST', body: JSON.stringify(b) }), report: () => api('/ad-daily-costs/report') },
  // Sales
  salesOrders:  { list: (params: any = {}) => api<Paginated<any>>('/sales-orders', { params }), detail: (id: string) => api<any>(`/sales-orders/${id}`), create: (b: any) => api('/sales-orders', { method: 'POST', body: JSON.stringify(b) }) },
  invoices:     { list: () => api<Paginated<any>>('/invoices'), detail: (id: string) => api<any>(`/invoices/${id}`), create: (b: any) => api('/invoices', { method: 'POST', body: JSON.stringify(b) }) },
  appointments: { list: () => api<Paginated<any>>('/appointments'), create: (b: any) => api('/appointments', { method: 'POST', body: JSON.stringify(b) }) },
  // Operation
  products:     { list: () => api<Paginated<any>>('/products'), detail: (id: string) => api<any>(`/products/${id}`), byBarcode: (c: string) => api<any>(`/products/barcode/${c}`), create: (b: any) => api('/products', { method: 'POST', body: JSON.stringify(b) }) },
  warehouses:   { list: () => api<Paginated<any>>('/warehouses'), create: (b: any) => api('/warehouses', { method: 'POST', body: JSON.stringify(b) }) },
  stockMoves:   { list: () => api<Paginated<any>>('/stock-moves'), create: (b: any) => api('/stock-moves', { method: 'POST', body: JSON.stringify(b) }) },
  purchaseOrders:{ list: () => api<Paginated<any>>('/purchase-orders'), detail: (id: string) => api<any>(`/purchase-orders/${id}`), create: (b: any) => api('/purchase-orders', { method: 'POST', body: JSON.stringify(b) }) },
  // Conversations
  conversations: {
    list:    (params: any = {}) => api<Paginated<any>>('/conversations', { params }),
    detail:  (id: string) => api<any>(`/conversations/${id}`),
    create:  (b: any) => api('/conversations', { method: 'POST', body: JSON.stringify(b) }),
    update:  (id: string, b: any) => api(`/conversations/${id}`, { method: 'PATCH', body: JSON.stringify(b) }),
    sendMsg: (id: string, b: any) => api(`/conversations/${id}/messages`, { method: 'POST', body: JSON.stringify(b) }),
    read:    (id: string) => api(`/conversations/${id}/read`, { method: 'POST' }),
  },
  templates: { list: () => api<Paginated<any>>('/message-templates'), create: (b: any) => api('/message-templates', { method: 'POST', body: JSON.stringify(b) }) },
  // Auth
  auth: {
    login: (email: string, password: string) => api<{ token: string; user: any }>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
    me:    (token: string) => api<any>('/auth/me', { headers: { authorization: `Bearer ${token}` } }),
  },
};
