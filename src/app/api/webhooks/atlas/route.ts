import { NextRequest, NextResponse } from "next/server";

// ──────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────

interface WebhookPayload {
  event: string;
  orderId: string;
  amountPaid: number;
  session_id?: string;
  customerId?: string;
  customerEmail?: string;
  paymentMethod?: string;
  currency?: string;
  createdAt?: string;
  [key: string]: unknown;
}

type WebhookEvent =
  | "payment.success"
  | "payment.failed"
  | "payment.pending"
  | "payment.refunded"
  | "payment.partially_refunded";

interface WebhookSuccessResponse {
  received: true;
}

interface WebhookErrorResponse {
  error: string;
}

// ──────────────────────────────────────────────
// POST /api/webhooks/atlas
// Webhook receiver for Atlas Core payment events
// ──────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    const payload: WebhookPayload = await request.json();

    // Verify the webhook signature
    // Atlas sends an X-Atlas-Signature header for verification
    const signature = request.headers.get("X-Atlas-Signature");
    const webhookSecret = process.env.ATLAS_WEBHOOK_SECRET;

    if (webhookSecret && !signature) {
      console.warn(
        "[Webhook] Received without signature header — rejecting (secret is configured)"
      );
      return NextResponse.json<WebhookErrorResponse>(
        { error: "Invalid signature" },
        { status: 401 }
      );
    }

    // In production, verify the signature:
    // const expectedSignature = crypto
    //   .createHmac("sha256", webhookSecret)
    //   .update(JSON.stringify(payload))
    //   .digest("hex");
    // if (signature !== expectedSignature) {
    //   return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    // }

    const event = payload.event as WebhookEvent;

    switch (event) {
      case "payment.success": {
        console.log(
          `[Webhook] ✅ Payment successful — Order: ${payload.orderId}, Amount: €${payload.amountPaid}, Session: ${payload.session_id ?? "N/A"}`
        );
        // TODO: Integrate with database
        // 1. Update order status to "paid" in database
        // 2. Send confirmation email to customer (payload.customerEmail)
        // 3. Trigger fulfillment workflow (inventory decrement, shipping label)
        // 4. Notify storefront via WebSocket for real-time updates
        break;
      }

      case "payment.failed": {
        console.log(
          `[Webhook] ❌ Payment failed — Order: ${payload.orderId}, Session: ${payload.session_id ?? "N/A"}`
        );
        // TODO:
        // 1. Update order status to "failed"
        // 2. Notify customer about payment failure
        // 3. Optionally restore reserved inventory
        break;
      }

      case "payment.pending": {
        console.log(
          `[Webhook] ⏳ Payment pending — Order: ${payload.orderId}, Session: ${payload.session_id ?? "N/A"}`
        );
        // TODO:
        // 1. Update order status to "pending"
        // 2. Schedule a timeout check (e.g., 30 min) to auto-cancel if unpaid
        break;
      }

      case "payment.refunded": {
        console.log(
          `[Webhook] ↩️ Payment refunded — Order: ${payload.orderId}, Amount: €${payload.amountPaid}`
        );
        // TODO:
        // 1. Update order status to "refunded"
        // 2. Send refund confirmation email
        // 3. Restore inventory
        break;
      }

      case "payment.partially_refunded": {
        console.log(
          `[Webhook] ↩️ Partial refund — Order: ${payload.orderId}, Amount: €${payload.amountPaid}`
        );
        // TODO:
        // 1. Update order status to "partially_refunded"
        // 2. Handle partial inventory restoration
        break;
      }

      default: {
        console.log(
          `[Webhook] 📌 Unknown event: "${payload.event}" — Order: ${payload.orderId}`
        );
      }
    }

    // Always acknowledge receipt promptly
    return NextResponse.json<WebhookSuccessResponse>({ received: true });
  } catch (error) {
    console.error("[Webhook] Processing error:", error);

    if (error instanceof SyntaxError) {
      return NextResponse.json<WebhookErrorResponse>(
        { error: "Invalid webhook payload" },
        { status: 400 }
      );
    }

    return NextResponse.json<WebhookErrorResponse>(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}
