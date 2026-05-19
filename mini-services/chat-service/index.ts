import { createServer } from "http";
import { Server } from "socket.io";
import ZAI from "z-ai-web-dev-sdk";
import type { ChatMessage } from "z-ai-web-dev-sdk";

const httpServer = createServer();

const io = new Server(httpServer, {
  path: "/",
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
  pingTimeout: 60000,
  pingInterval: 25000,
});

// ──────────────────────────────────────────────
// LLM Setup
// ──────────────────────────────────────────────

let zai: InstanceType<typeof ZAI> | null = null;

async function initAI() {
  try {
    zai = await ZAI.create();
    console.log("✅ UltraPixel AI initialized successfully");
  } catch (err) {
    console.error("❌ Failed to initialize UltraPixel AI:", err);
  }
}

const SYSTEM_PROMPT = `You are UltraPixel AI, a helpful e-commerce assistant for UltraPixel.digital — a premium technology and gaming store in Portugal. You help customers find products, answer questions about orders, shipping (24h in Portugal, 3-5 days EU), returns (14 day free resolution, 3 year warranty), and provide tech recommendations. Always respond in Portuguese (European). Be concise, friendly and use emojis occasionally. Product catalog includes: Gaming (PS5, Xbox, Switch, controllers, headsets), Travel Tech (chargers, adapters, headphones, SSDs), Vibe Tech (LED lamps, smart mugs, speakers, projectors), PC Store (keyboards, mice, monitors, laptops, stream decks), Office (desk pads, monitor arms, notebooks, cable management), Gift Cards (Steam, PSN, Xbox, Nintendo, Spotify).`;

const WELCOME_MESSAGE =
  "Olá! 👋 Sou o assistente UltraPixel. Como posso ajudar-te a encontrar o produto perfeito?";

// Per-socket conversation history
const conversations = new Map<
  string,
  ChatMessage[]
>();

// ──────────────────────────────────────────────
// Socket Handlers
// ──────────────────────────────────────────────

io.on("connection", (socket) => {
  console.log(`💬 User connected: ${socket.id}`);

  // Initialize conversation with system prompt
  conversations.set(socket.id, [
    { role: "system", content: SYSTEM_PROMPT },
  ]);

  // Send welcome message
  socket.emit("ai_response", {
    message: WELCOME_MESSAGE,
    timestamp: new Date().toISOString(),
  });

  socket.on("chat_message", async (data: { message: string }) => {
    const userMessage = data.message?.trim();
    if (!userMessage) return;

    const history = conversations.get(socket.id) || [
      { role: "system", content: SYSTEM_PROMPT },
    ];

    // Add user message to history
    history.push({ role: "user", content: userMessage });
    conversations.set(socket.id, history);

    try {
      if (!zai) {
        socket.emit("ai_response", {
          message:
            "⚠️ O serviço de IA está temporariamente indisponível. Por favor, tenta novamente em alguns segundos.",
          timestamp: new Date().toISOString(),
        });
        return;
      }

      const response = await zai.chat.completions.create({
        messages: history,
      });

      const aiMessage =
        response?.choices?.[0]?.message?.content ||
        "Desculpa, não consegui processar a tua mensagem. Podes tentar novamente?";

      // Add AI response to history
      history.push({ role: "assistant", content: aiMessage });
      conversations.set(socket.id, history);

      socket.emit("ai_response", {
        message: aiMessage,
        timestamp: new Date().toISOString(),
      });
    } catch (err) {
      console.error("❌ AI error:", err);
      socket.emit("ai_response", {
        message:
          "😔 Ocorreu um erro ao processar a tua mensagem. Por favor, tenta novamente.",
        timestamp: new Date().toISOString(),
      });
    }
  });

  socket.on("disconnect", () => {
    console.log(`💬 User disconnected: ${socket.id}`);
    conversations.delete(socket.id);
  });

  socket.on("error", (error) => {
    console.error(`❌ Socket error (${socket.id}):`, error);
  });
});

// ──────────────────────────────────────────────
// Start Server
// ──────────────────────────────────────────────

const PORT = 3003;

async function start() {
  await initAI();
  httpServer.listen(PORT, () => {
    console.log(`🚀 UltraPixel Chat Service running on port ${PORT}`);
  });
}

start();

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("Received SIGTERM, shutting down...");
  httpServer.close(() => {
    console.log("Server closed");
    process.exit(0);
  });
});

process.on("SIGINT", () => {
  console.log("Received SIGINT, shutting down...");
  httpServer.close(() => {
    console.log("Server closed");
    process.exit(0);
  });
});
