import { NextRequest, NextResponse } from "next/server";

// ──────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────

interface AtlasProduct {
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

interface ProductsResponse {
  products: AtlasProduct[];
  total?: number;
}

interface ProductsErrorResponse {
  error: string;
}

// ──────────────────────────────────────────────
// GET /api/products
// Proxies product requests to Atlas Core API
// Supports ?category=gaming and ?tag=destaque filtering
// ──────────────────────────────────────────────

export async function GET(request: NextRequest) {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  const storeSlug = process.env.NEXT_PUBLIC_STORE_SLUG;
  const publicKey = process.env.NEXT_PUBLIC_ATLAS_PUBLIC_KEY;

  if (!apiUrl) {
    return NextResponse.json<ProductsErrorResponse>(
      { error: "API URL not configured" },
      { status: 500 }
    );
  }

  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const tag = searchParams.get("tag");

  // Build query string for Atlas API
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (tag) params.set("tag", tag);

  const queryString = params.toString();
  const endpoint = `/products${queryString ? `?${queryString}` : ""}`;

  try {
    const res = await fetch(`${apiUrl}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        "X-Store-Slug": storeSlug || "",
        ...(publicKey ? { "X-Atlas-Public-Key": publicKey } : {}),
      },
      next: { revalidate: 300 }, // Cache for 5 minutes
    });

    if (!res.ok) {
      console.error(`Atlas API responded with ${res.status}: ${res.statusText}`);
      return NextResponse.json<ProductsErrorResponse>(
        { error: `Failed to fetch products from upstream (${res.status})` },
        { status: 502 }
      );
    }

    const data = await res.json();

    // If Atlas doesn't support server-side filtering, apply client-side filtering
    let products: AtlasProduct[] = Array.isArray(data)
      ? data
      : data.products || [];

    if (category) {
      products = products.filter(
        (p) => p.metadata?.category?.toLowerCase() === category.toLowerCase()
      );
    }

    if (tag) {
      products = products.filter(
        (p) =>
          p.metadata?.tags?.some(
            (t) => t.toLowerCase() === tag.toLowerCase()
          )
      );
    }

    return NextResponse.json<ProductsResponse>({
      products,
      total: products.length,
    });
  } catch (error) {
    console.error("Products fetch error:", error);
    return NextResponse.json<ProductsErrorResponse>(
      { error: "Failed to fetch products" },
      { status: 502 }
    );
  }
}
