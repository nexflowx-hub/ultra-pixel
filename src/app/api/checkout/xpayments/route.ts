import { NextRequest, NextResponse } from "next/server";

// ──────────────────────────────────────────────
// XPayments S2S Proxy Route
// The API key is NEVER exposed to the client.
// Frontend → This Route → XPayments API
// ──────────────────────────────────────────────

const XPAYMENTS_BASE_URL = "https://api.xpayments.digital/api/v1";

// ──────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────

type PaymentMethodType = "mb_way" | "multibanco" | "card" | "pix";

interface XPaymentsCustomer {
  phone?: string;
  email?: string;
  name?: string;
}

interface XPaymentsChargeBody {
  amount: number; // in cents (e.g. 1500 = €15.00)
  currency: string;
  payment_method_types: PaymentMethodType[];
  customer: XPaymentsCustomer;
  metadata?: Record<string, string>;
}

interface XPaymentsIntentBody extends XPaymentsChargeBody {
  // Card payments use /intent endpoint, which may accept extra fields
  return_url?: string;
}

interface CheckoutRequest {
  amount: number; // in cents
  currency: string;
  paymentMethod: PaymentMethodType;
  customer: {
    phone?: string;
    email?: string;
    name?: string;
  };
  metadata?: Record<string, string>;
  returnUrl?: string; // for card payments
}

// ──────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────

function getApiKey(): string {
  const key = process.env.XPAYMENTS_SECRET_KEY;
  if (!key) {
    throw new Error("XPAYMENTS_SECRET_KEY is not configured in environment variables.");
  }
  return key;
}

function validateRequest(body: unknown): { valid: boolean; error?: string; data?: CheckoutRequest } {
  if (!body || typeof body !== "object") {
    return { valid: false, error: "Corpo do pedido inválido." };
  }

  const req = body as Record<string, unknown>;

  if (typeof req.amount !== "number" || req.amount <= 0) {
    return { valid: false, error: "O montante deve ser um número positivo." };
  }

  if (typeof req.currency !== "string" || req.currency.length !== 3) {
    return { valid: false, error: "Moeda inválida (esperado código ISO 4217 de 3 letras)." };
  }

  const validMethods: PaymentMethodType[] = ["mb_way", "multibanco", "card", "pix"];
  if (typeof req.paymentMethod !== "string" || !validMethods.includes(req.paymentMethod as PaymentMethodType)) {
    return { valid: false, error: "Método de pagamento inválido. Use: mb_way, multibanco, card ou pix." };
  }

  const method = req.paymentMethod as PaymentMethodType;

  // Validate customer fields based on payment method
  const customer = (req.customer as Record<string, unknown>) || {};

  if ((method === "mb_way") && (typeof customer.phone !== "string" || customer.phone.trim().length < 9)) {
    return { valid: false, error: "MB WAY requer um número de telemóvel válido." };
  }

  if ((method === "multibanco" || method === "card") && (typeof customer.email !== "string" || !customer.email.includes("@"))) {
    return { valid: false, error: "Este método de pagamento requer um email válido." };
  }

  if ((method === "pix") && (typeof customer.email !== "string" || !customer.email.includes("@"))) {
    return { valid: false, error: "PIX requer um email válido." };
  }

  return {
    valid: true,
    data: {
      amount: req.amount as number,
      currency: req.currency as string,
      paymentMethod: method,
      customer: {
        phone: customer.phone as string | undefined,
        email: customer.email as string | undefined,
        name: customer.name as string | undefined,
      },
      metadata: req.metadata as Record<string, string> | undefined,
      returnUrl: req.returnUrl as string | undefined,
    },
  };
}

// ──────────────────────────────────────────────
// POST /api/checkout/xpayments
// ──────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    // 1. Parse and validate the incoming request
    const rawBody = await request.json();
    const validation = validateRequest(rawBody);

    if (!validation.valid || !validation.data) {
      return NextResponse.json(
        { error: validation.error },
        { status: 400 }
      );
    }

    const { amount, currency, paymentMethod, customer, metadata, returnUrl } = validation.data;

    // 2. Determine endpoint: /payments/intent for cards, /payments/charge for the rest
    const isCard = paymentMethod === "card";
    const endpoint = isCard ? "/payments/intent" : "/payments/charge";

    // 3. Build the XPayments payload
    const xpaymentsBody: XPaymentsChargeBody | XPaymentsIntentBody = {
      amount,
      currency,
      payment_method_types: [paymentMethod],
      customer: {
        ...customer,
      },
      ...(metadata ? { metadata } : {}),
      ...(isCard && returnUrl ? { return_url: returnUrl } : {}),
    };

    // 4. Get the secret API key (server-side only, never sent to client)
    const apiKey = getApiKey();

    // 5. Forward the request to XPayments
    const xpaymentsResponse = await fetch(`${XPAYMENTS_BASE_URL}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
      },
      body: JSON.stringify(xpaymentsBody),
    });

    // 6. Forward the XPayments response back to the client
    const responseText = await xpaymentsResponse.text();
    let responseData: Record<string, unknown>;

    try {
      responseData = JSON.parse(responseText);
    } catch {
      // If XPayments returns non-JSON, wrap it
      responseData = { raw: responseText };
    }

    if (!xpaymentsResponse.ok) {
      console.error(
        `[XPayments] ${endpoint} failed (${xpaymentsResponse.status}):`,
        responseText.substring(0, 500)
      );

      // Map common error codes to user-friendly messages
      const statusCode = xpaymentsResponse.status;
      let userMessage = "Ocorreu um erro ao processar o pagamento. Tente novamente.";

      if (statusCode === 400) {
        userMessage = "Dados de pagamento inválidos. Verifique os dados e tente novamente.";
      } else if (statusCode === 401 || statusCode === 403) {
        userMessage = "Erro de autenticação com o provedor de pagamentos. Contacte o suporte.";
        // Don't expose the real reason to the client
        console.error("[XPayments] Authentication failed — check XPAYMENTS_SECRET_KEY");
      } else if (statusCode === 409) {
        userMessage = "Já existe um pagamento em curso para este valor. Aguarde ou tente novamente.";
      } else if (statusCode === 422) {
        userMessage = "Os dados fornecidos não são válidos para este método de pagamento.";
      } else if (statusCode >= 500) {
        userMessage = "O serviço de pagamentos está temporariamente indisponível. Tente novamente dentro de momentos.";
      }

      return NextResponse.json(
        {
          error: userMessage,
          code: statusCode,
          xpayments_id: (responseData as Record<string, unknown>).id ?? null,
        },
        { status: statusCode === 401 || statusCode === 403 ? 502 : statusCode }
      );
    }

    // 7. Success — return the full XPayments response to the client
    return NextResponse.json({
      success: true,
      payment_method: paymentMethod,
      data: responseData,
    });
  } catch (error) {
    console.error("[XPayments] Unexpected error:", error);

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: "O corpo do pedido não é um JSON válido." },
        { status: 400 }
      );
    }

    if (error instanceof Error && error.message.includes("XPAYMENTS_SECRET_KEY")) {
      // Server config error — don't expose internals
      return NextResponse.json(
        { error: "Serviço de pagamentos temporariamente indisponível." },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { error: "Ocorreu um erro inesperado. Tente novamente." },
      { status: 500 }
    );
  }
}