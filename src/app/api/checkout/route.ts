import { NextRequest, NextResponse } from "next/server";

// ──────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────

interface CheckoutItem {
  productId: string;
  quantity: number;
}

interface CheckoutRequestBody {
  items: CheckoutItem[];
}

interface CheckoutSessionResponse {
  checkoutUrl: string;
  sessionId: string;
}

interface CheckoutErrorResponse {
  error: string;
}

// ──────────────────────────────────────────────
// POST /api/checkout
// Creates a checkout session with Atlas Core Banking
// ──────────────────────────────────────────────

export async function POST(request: NextRequest) {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  const storeSlug = process.env.NEXT_PUBLIC_STORE_SLUG;
  const publicKey = process.env.NEXT_PUBLIC_ATLAS_PUBLIC_KEY;

  if (!apiUrl) {
    return NextResponse.json<CheckoutErrorResponse>(
      { error: "API URL not configured" },
      { status: 500 }
    );
  }

  try {
    const body: CheckoutRequestBody = await request.json();

    // Validate request body
    if (!body.items || !Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json<CheckoutErrorResponse>(
        { error: "Cart is empty" },
        { status: 400 }
      );
    }

    // Validate each item has required fields
    for (const item of body.items) {
      if (!item.productId || typeof item.productId !== "string") {
        return NextResponse.json<CheckoutErrorResponse>(
          { error: "Each item must have a valid productId" },
          { status: 400 }
        );
      }
      if (
        !item.quantity ||
        typeof item.quantity !== "number" ||
        item.quantity < 1
      ) {
        return NextResponse.json<CheckoutErrorResponse>(
          { error: "Each item must have a valid quantity (>= 1)" },
          { status: 400 }
        );
      }
    }

    const origin = new URL(request.url).origin;
    const successUrl = `${origin}/order/success?session_id={CHECKOUT_SESSION_ID}`;
    const cancelUrl = `${origin}/cart`;

    const res = await fetch(`${apiUrl}/checkout/session`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Store-Slug": storeSlug || "",
        ...(publicKey ? { "X-Atlas-Public-Key": publicKey } : {}),
      },
      body: JSON.stringify({
        storeSlug,
        items: body.items,
        successUrl,
        cancelUrl,
      }),
    });

    if (!res.ok) {
      const errorText = await res.text().catch(() => "Unknown error");
      console.error(
        `Checkout session creation failed: ${res.status} — ${errorText}`
      );
      return NextResponse.json<CheckoutErrorResponse>(
        {
          error:
            res.status === 400
              ? "Invalid checkout request"
              : "Failed to create checkout session",
        },
        { status: 502 }
      );
    }

    const data: CheckoutSessionResponse = await res.json();
    return NextResponse.json<CheckoutSessionResponse>(data);
  } catch (error) {
    console.error("Checkout error:", error);

    // Handle JSON parse errors gracefully
    if (error instanceof SyntaxError) {
      return NextResponse.json<CheckoutErrorResponse>(
        { error: "Invalid request body" },
        { status: 400 }
      );
    }

    return NextResponse.json<CheckoutErrorResponse>(
      { error: "Failed to create checkout session" },
      { status: 502 }
    );
  }
}
