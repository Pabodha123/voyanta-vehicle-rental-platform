// src/services/api.ts — All API calls to the Voyanta backend

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getToken = () => localStorage.getItem('voyanta_token');

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const isFormData = options.body instanceof FormData;
  const headers: Record<string, string> = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers as Record<string, string>),
  };
  const res = await fetch(`${BASE}${endpoint}`, { ...options, headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(err.message || 'Request failed');
  }
  return res.json();
}

// ── AUTH ─────────────────────────────────────────────────────────────────────
export const authApi = {
  login: (email: string, password: string) =>
    request<{ token: string; user: any; customer: any }>('/auth/login', {
      method: 'POST', body: JSON.stringify({ email, password }),
    }),
  register: (data: { name: string; email: string; password: string; phone?: string; address?: string; drivingLicenseNo?: string }) =>
    request<{ token: string; user: any; customer: any }>('/auth/register', {
      method: 'POST', body: JSON.stringify(data),
    }),
  me: () => request<{ user: any; customer: any }>('/auth/me'),
};

// ── VEHICLES ─────────────────────────────────────────────────────────────────
export const vehiclesApi = {
  getAll: (params?: { category?: string; status?: string; search?: string }) => {
    const qs = new URLSearchParams(
      Object.fromEntries(Object.entries(params || {}).filter(([, v]) => v && v !== 'All'))
    ).toString();
    return request<any[]>(`/vehicles${qs ? `?${qs}` : ''}`);
  },
  getOne: (id: string) => request<any>(`/vehicles/${id}`),
  create: (data: FormData | Record<string, any>) =>
    request<any>('/vehicles', { method: 'POST', body: data instanceof FormData ? data : JSON.stringify(data) }),
  update: (id: string, data: FormData | Record<string, any>) =>
    request<any>(`/vehicles/${id}`, { method: 'PUT', body: data instanceof FormData ? data : JSON.stringify(data) }),
  updateStatus: (id: string, status: string) =>
    request<any>(`/vehicles/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  delete: (id: string) => request<void>(`/vehicles/${id}`, { method: 'DELETE' }),
  uploadImage: (id: string, file: File) => {
    const fd = new FormData(); fd.append('image', file);
    return request<{ imageUrl: string }>(`/vehicles/${id}/upload`, { method: 'POST', body: fd });
  },
};

// ── CUSTOMERS ─────────────────────────────────────────────────────────────────
export const customersApi = {
  getAll: ()          => request<any[]>('/customers'),
  getOne: (id: string) => request<any>(`/customers/${id}`),
  getMe:  ()          => request<any>('/customers/me'),
  updateMe: (data: any) => request<any>('/customers/me', { method: 'PUT', body: JSON.stringify(data) }),
  update: (id: string, data: any) => request<any>(`/customers/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => request<void>(`/customers/${id}`, { method: 'DELETE' }),
};

// ── RESERVATIONS ─────────────────────────────────────────────────────────────
export const reservationsApi = {
  getAll: () => request<any[]>('/reservations'),
  getOne: (id: string) => request<any>(`/reservations/${id}`),
  create: (data: any) => request<any>('/reservations', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: any) => request<any>(`/reservations/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  cancel: (id: string) => request<any>(`/reservations/${id}/cancel`, { method: 'PATCH' }),
};

// ── RENTALS ───────────────────────────────────────────────────────────────────
export const rentalsApi = {
  getAll: () => request<any[]>('/rentals'),
  create: (data: { reservationId: string; startMileage: number }) =>
    request<any>('/rentals', { method: 'POST', body: JSON.stringify(data) }),
  complete: (id: string, endMileage: number) =>
    request<any>(`/rentals/${id}/complete`, { method: 'PATCH', body: JSON.stringify({ endMileage }) }),
};

// ── PAYMENTS ──────────────────────────────────────────────────────────────────
export const paymentsApi = {
  getAll: () => request<any[]>('/payments'),
  update: (id: string, data: any) => request<any>(`/payments/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
};

// ── MAINTENANCE ───────────────────────────────────────────────────────────────
export const maintenanceApi = {
  getAll: () => request<any[]>('/maintenance'),
  create: (data: any) => request<any>('/maintenance', { method: 'POST', body: JSON.stringify(data) }),
  complete: (id: string, data: { endDate?: string; cost: number }) =>
    request<any>(`/maintenance/${id}/complete`, { method: 'PATCH', body: JSON.stringify(data) }),
};

// ── FEEDBACK ──────────────────────────────────────────────────────────────────
export const feedbackApi = {
  getAll: () => request<any[]>('/feedback'),
  create: (data: { reservationId: string; rating: number; comment: string }) =>
    request<any>('/feedback', { method: 'POST', body: JSON.stringify(data) }),
};

// ── REPORTS ───────────────────────────────────────────────────────────────────
export const reportsApi = {
  get: () => request<any>('/reports'),
};
