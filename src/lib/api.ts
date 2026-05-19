// ──────────────────────────────────────────────
// Atlas Core Banking API Service Layer
// ──────────────────────────────────────────────
// All business logic (catalog, stock, payments) is managed
// by the Atlas Core Banking API. This frontend is headless.
// ──────────────────────────────────────────────

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.atlasglobal.digital/api/v1";
const STORE_SLUG = process.env.NEXT_PUBLIC_STORE_SLUG || "ultra-pixel";
const PUBLIC_KEY = process.env.NEXT_PUBLIC_ATLAS_PUBLIC_KEY || "";

// ──────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────

export interface AtlasProduct {
  id: string;
  name: string;
  slug: string;
  priceEur: number;
  images: string[];
  metadata: {
    tags?: string[];
    category?: string;
    description?: string;
    [key: string]: unknown;
  };
}

export interface CheckoutSession {
  checkoutUrl: string;
  sessionId: string;
}

export interface CheckoutPayload {
  storeSlug: string;
  items: { productId: string; quantity: number }[];
  successUrl: string;
  cancelUrl: string;
}

export interface WebhookPayload {
  event: string;
  orderId: string;
  amountPaid: number;
  [key: string]: unknown;
}

// ──────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────

function getHeaders(): HeadersInit {
  return {
    "Content-Type": "application/json",
    "X-Store-Slug": STORE_SLUG,
    ...(PUBLIC_KEY ? { "X-Atlas-Public-Key": PUBLIC_KEY } : {}),
  };
}

async function apiFetch<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      ...getHeaders(),
      ...options?.headers,
    },
  });

  if (!res.ok) {
    throw new Error(`Atlas API Error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

// ──────────────────────────────────────────────
// API Methods
// ──────────────────────────────────────────────

/**
 * Fetch all products from the Atlas catalog
 */
export async function fetchProducts(): Promise<AtlasProduct[]> {
  return apiFetch<AtlasProduct[]>("/products");
}

/**
 * Fetch a single product by slug
 */
export async function fetchProduct(slug: string): Promise<AtlasProduct> {
  return apiFetch<AtlasProduct>(`/products/${slug}`);
}

/**
 * Create a checkout session (Hosted CaaS)
 * Redirects user to Atlas payment page
 */
export async function createCheckoutSession(
  items: { productId: string; quantity: number }[]
): Promise<CheckoutSession> {
  const payload: CheckoutPayload = {
    storeSlug: STORE_SLUG,
    items,
    successUrl: `${typeof window !== "undefined" ? window.location.origin : ""}/order/success?session_id={CHECKOUT_SESSION_ID}`,
    cancelUrl: `${typeof window !== "undefined" ? window.location.origin : ""}/cart`,
  };

  return apiFetch<CheckoutSession>("/checkout/session", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

/**
 * Verify a checkout session status
 */
export async function verifyCheckoutSession(
  sessionId: string
): Promise<{ status: string; orderId?: string }> {
  return apiFetch(`/checkout/session/${sessionId}/verify`);
}
