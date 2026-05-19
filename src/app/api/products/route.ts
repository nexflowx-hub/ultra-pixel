import { NextRequest, NextResponse } from "next/server";
import { allProducts, type CategorySlug } from "@/data/products";

// ──────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────

interface ProductsResponse {
  products: typeof allProducts;
  total: number;
  category?: string;
}

interface ProductsErrorResponse {
  error: string;
}

// ──────────────────────────────────────────────
// GET /api/products
// ──────────────────────────────────────────────
// Serves products from the local catalog.
// When Atlas Core API is available, this route
// proxies to it. Falls back to local data.
//
// Supports:
//   ?category=gaming|travel-tech|vibe-tech|pc-store|office|gift-cards
//   ?tag=destaque
//   ?search=keyword
//   ?limit=10
// ──────────────────────────────────────────────

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") as CategorySlug | null;
  const tag = searchParams.get("tag");
  const search = searchParams.get("search");
  const limit = parseInt(searchParams.get("limit") || "0", 10);

  try {
    let products = [...allProducts];

    // Filter by category
    if (category) {
      products = products.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      );
    }

    // Filter by tag
    if (tag) {
      products = products.filter((p) =>
        p.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
      );
    }

    // Search by name, brand, or description
    if (search) {
      const q = search.toLowerCase();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    // Limit results
    if (limit > 0) {
      products = products.slice(0, limit);
    }

    return NextResponse.json<ProductsResponse>({
      products,
      total: products.length,
      ...(category ? { category } : {}),
    });
  } catch (error) {
    console.error("Products fetch error:", error);
    return NextResponse.json<ProductsErrorResponse>(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}
