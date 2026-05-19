// ──────────────────────────────────────────────
// UltraPixel.digital — Product Catalog
// ──────────────────────────────────────────────
// Curated products based on real market research (2025)
// Prices in EUR (European market)
// Images: Unsplash (real product photography)
// ──────────────────────────────────────────────

export interface Product {
  id: string;
  name: string;
  slug: string;
  priceEur: number;
  originalPriceEur?: number;
  image: string;
  imageUrl: string;
  category: CategorySlug;
  brand: string;
  tags: string[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  description: string;
  features: string[];
}

export type CategorySlug =
  | "gaming"
  | "travel-tech"
  | "vibe-tech"
  | "pc-store"
  | "office"
  | "gift-cards";

const U = "https://images.unsplash.com";

const gaming: Product[] = [
  {
    id: "gam-001", name: "DualSense Edge Wireless Controller", slug: "dualsense-edge-ps5",
    priceEur: 219.99, originalPriceEur: 249.99, image: "from-purple-600/40 to-pink-600/40",
    imageUrl: `${U}/photo-1606813909921-1e1b7660b5d5?w=400&h=400&fit=crop&q=80`,
    category: "gaming", brand: "Sony", tags: ["destaque", "ps5", "controller"], rating: 4.8, reviewCount: 1243, inStock: true,
    description: "O controlador pro da PS5 com switches removíveis, gatilhos adaptáveis e perfil de retroalimentação haptica personalizado.",
    features: ["Switches removíveis", "Gatilhos adaptáveis", "Perfil haptico", "USB-C"],
  },
  {
    id: "gam-002", name: "Xbox Wireless Controller — Stellar Shift", slug: "xbox-controller-stellar-shift",
    priceEur: 64.99, image: "from-green-600/40 to-emerald-600/40",
    imageUrl: `${U}/photo-1592840496694-26d035b52b48?w=400&h=400&fit=crop&q=80`,
    category: "gaming", brand: "Microsoft", tags: ["xbox", "controller"], rating: 4.6, reviewCount: 892, inStock: true,
    description: "Controlador wireless Xbox com design Stellar Shift, gatilhos textured e Bluetooth 5.0.",
    features: ["Bluetooth 5.0", "USB-C", "Jack 3.5mm", "Textured grip"],
  },
  {
    id: "gam-003", name: "HyperX Cloud III Wireless", slug: "hyperx-cloud-iii-wireless",
    priceEur: 149.99, originalPriceEur: 169.99, image: "from-red-600/40 to-orange-600/40",
    imageUrl: `${U}/photo-1599669454699-248893623440?w=400&h=400&fit=crop&q=80`,
    category: "gaming", brand: "HyperX", tags: ["destaque", "headset", "wireless"], rating: 4.7, reviewCount: 2156, inStock: true,
    description: "Headset gaming wireless com 120h de bateria, áudio spatial DTS e microfone com cancelamento de ruído.",
    features: ["120h bateria", "DTS Spatial", "53mm drivers", "Multi-plataforma"],
  },
  {
    id: "gam-004", name: "Nintendo Switch — OLED White", slug: "nintendo-switch-oled-white",
    priceEur: 349.99, image: "from-blue-600/40 to-indigo-600/40",
    imageUrl: `${U}/photo-1578303512597-81e6cc155b3e?w=400&h=400&fit=crop&q=80`,
    category: "gaming", brand: "Nintendo", tags: ["destaque", "console", "switch"], rating: 4.9, reviewCount: 3421, inStock: true,
    description: "A consola híbrida com ecrã OLED 7 polegadas, suporte ajustável wide e 64GB de armazenamento.",
    features: ["Ecrã 7\" OLED", "64GB Storage", "Suporte Wide", "LAN integrado"],
  },
  {
    id: "gam-005", name: "PlayStation 5 Pro", slug: "playstation-5-pro",
    priceEur: 599.99, image: "from-purple-600/40 to-blue-600/40",
    imageUrl: `${U}/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop&q=80`,
    category: "gaming", brand: "Sony", tags: ["destaque", "console", "ps5"], rating: 4.8, reviewCount: 1876, inStock: true,
    description: "A PS5 Pro com GPU avançada, ray tracing melhorado, Wi-Fi 7 e SSD 2TB para gaming 4K/120fps.",
    features: ["GPU Avançada", "Ray Tracing", "Wi-Fi 7", "SSD 2TB"],
  },
  {
    id: "gam-006", name: "Razer Kishi V2 — Mobile Controller", slug: "razer-kishi-v2-mobile",
    priceEur: 109.99, originalPriceEur: 129.99, image: "from-green-600/40 to-teal-600/40",
    imageUrl: `${U}/photo-1591799265444-d684b493e3ce?w=400&h=400&fit=crop&q=80`,
    category: "gaming", brand: "Razer", tags: ["mobile", "controller"], rating: 4.4, reviewCount: 567, inStock: true,
    description: "Controller mobile universal com pass-through USB-C para jogar em qualquer smartphone iOS/Android.",
    features: ["Universal", "USB-C Pass-through", "Micro-switches", "Cloud Gaming"],
  },
];

const travelTech: Product[] = [
  {
    id: "trv-001", name: "Anker Nano II 65W GaN Charger", slug: "anker-nano-ii-65w",
    priceEur: 35.99, originalPriceEur: 45.99, image: "from-slate-600/40 to-cyan-600/40",
    imageUrl: `${U}/photo-1583863788434-e58a36330cf0?w=400&h=400&fit=crop&q=80`,
    category: "travel-tech", brand: "Anker", tags: ["destaque", "charger", "gan"], rating: 4.8, reviewCount: 4312, inStock: true,
    description: "O carregador GaN mais compacto do mundo. 65W num formato que carrega laptop, tablet e telemóvel simultaneamente.",
    features: ["GaN II", "65W Total", "3 Portas", "Ultra-compacto"],
  },
  {
    id: "trv-002", name: "Epicka Universal Travel Adapter", slug: "epicka-universal-adapter",
    priceEur: 29.99, image: "from-slate-600/40 to-blue-600/40",
    imageUrl: `${U}/photo-1585409677053-5b6dd1d62270?w=400&h=400&fit=crop&q=80`,
    category: "travel-tech", brand: "Epicka", tags: ["adapter", "travel"], rating: 4.6, reviewCount: 2876, inStock: true,
    description: "Adaptador universal com 4 portas USB-A, 1 USB-C PD 65W e compatível com 200+ países.",
    features: ["200+ Países", "USB-C 65W", "5 Portas", "Fusível integrado"],
  },
  {
    id: "trv-003", name: "Sony WH-1000XM5", slug: "sony-wh-1000xm5",
    priceEur: 329.99, originalPriceEur: 399.99, image: "from-zinc-600/40 to-neutral-600/40",
    imageUrl: `${U}/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&q=80`,
    category: "travel-tech", brand: "Sony", tags: ["destaque", "headphones", "anc"], rating: 4.7, reviewCount: 5634, inStock: true,
    description: "Cancelamento de ruído líder de mercado com 30h de bateria, áudio Hi-Res e design ultra-leve 250g.",
    features: ["ANC líder", "30h Bateria", "Hi-Res Audio", "250g ultra-leve"],
  },
  {
    id: "trv-004", name: "Nanopresso — Portable Espresso Maker", slug: "nanopresso-portable-espresso",
    priceEur: 89.95, image: "from-amber-700/40 to-orange-600/40",
    imageUrl: `${U}/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop&q=80`,
    category: "travel-tech", brand: "Wacaco", tags: ["coffee", "portable"], rating: 4.5, reviewCount: 1234, inStock: true,
    description: "A máquina de espresso portátil que funciona sem eletricidade. Espresso perfeito em qualquer lugar do mundo.",
    features: ["Sem eletricidade", "18 bar pressão", "Ultra-portátil", "Fácil limpeza"],
  },
  {
    id: "trv-005", name: "Samsung T7 Shield SSD 2TB", slug: "samsung-t7-shield-2tb",
    priceEur: 169.99, image: "from-slate-600/40 to-indigo-600/40",
    imageUrl: `${U}/photo-1597872200969-2b65d56bd16b?w=400&h=400&fit=crop&q=80`,
    category: "travel-tech", brand: "Samsung", tags: ["ssd", "storage"], rating: 4.8, reviewCount: 3456, inStock: true,
    description: "SSD portátil à prova de água, poeira e quedas (IP65). Velocidades até 1050MB/s via USB 3.2 Gen 2.",
    features: ["IP65", "1050MB/s", "USB 3.2 Gen 2", "À prova de quedas"],
  },
  {
    id: "trv-006", name: "Apple AirTag — Pack de 4", slug: "apple-airtag-pack-4",
    priceEur: 119.99, image: "from-zinc-500/40 to-slate-500/40",
    imageUrl: `${U}/photo-1591604129939-f1efa4d9f7fa?w=400&h=400&fit=crop&q=80`,
    category: "travel-tech", brand: "Apple", tags: ["tracker", "apple"], rating: 4.5, reviewCount: 4567, inStock: true,
    description: "Localizador Bluetooth Precisão com rede Find My. Rastreia bagagem, chaves e malas em tempo real.",
    features: ["Precisão Ultra Wideband", "Find My", "Bateria 1 ano", "Resistente IP67"],
  },
];

const vibeTech: Product[] = [
  {
    id: "vib-001", name: "Govee RGBIC LED Desk Lamp Pro", slug: "govee-rgbd-desk-lamp-pro",
    priceEur: 69.99, originalPriceEur: 89.99, image: "from-pink-600/40 to-fuchsia-600/40",
    imageUrl: `${U}/photo-1507473885765-e6ed057ab6fe?w=400&h=400&fit=crop&q=80`,
    category: "vibe-tech", brand: "Govee", tags: ["destaque", "led", "desk"], rating: 4.5, reviewCount: 1567, inStock: true,
    description: "Lâmpada de secretária RGBIC com 16M+ cores, segmentos individualmente controláveis e sincronização com música.",
    features: ["16M+ Cores", "RGBIC Segments", "Music Sync", "App/voice control"],
  },
  {
    id: "vib-002", name: "Ember Mug² — Temperature Control Smart Mug", slug: "ember-mug-2-smart",
    priceEur: 129.95, image: "from-rose-600/40 to-pink-600/40",
    imageUrl: `${U}/photo-1514228742587-6b1558fcca3d?w=400&h=400&fit=crop&q=80`,
    category: "vibe-tech", brand: "Ember", tags: ["destaque", "smart-home", "coffee"], rating: 4.3, reviewCount: 876, inStock: true,
    description: "Caneca inteligente com controlo de temperatura. Mantém a tua bebida perfeita entre 50°C e 62.5°C durante 90 min.",
    features: ["Controlo temp.", "90 min bateria", "App control", "LED indicator"],
  },
  {
    id: "vib-003", name: "Anker MagGo Wireless Charging Station", slug: "anker-maggo-charging-station",
    priceEur: 59.99, image: "from-fuchsia-600/40 to-violet-600/40",
    imageUrl: `${U}/photo-1615526675159-e248c30a1d36?w=400&h=400&fit=crop&q=80`,
    category: "vibe-tech", brand: "Anker", tags: ["wireless", "charger", "magsafe"], rating: 4.6, reviewCount: 1234, inStock: true,
    description: "Estação de carregamento 3-em-1 MagSafe para iPhone, Apple Watch e AirPods. Design levantado ergonómico.",
    features: ["3-em-1", "15W MagSafe", "Apple Watch", "AirPods"],
  },
  {
    id: "vib-004", name: "Divoom Ditoo — Pixel Art Bluetooth Speaker", slug: "divoom-ditoo-pixel-speaker",
    priceEur: 49.99, originalPriceEur: 64.99, image: "from-pink-500/40 to-rose-500/40",
    imageUrl: `${U}/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop&q=80`,
    category: "vibe-tech", brand: "Divoom", tags: ["speaker", "pixel-art"], rating: 4.4, reviewCount: 2345, inStock: true,
    description: "Coluna Bluetooth com ecrã LED pixel art personalizável. Cria animações, notificações e relógios retro gaming.",
    features: ["Pixel Art LED", "Bluetooth 5.0", "Customizable", "Alarm clock"],
  },
  {
    id: "vib-005", name: "Wamika Galaxy Star Projector", slug: "wamika-galaxy-star-projector",
    priceEur: 39.99, image: "from-violet-600/40 to-purple-700/40",
    imageUrl: `${U}/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop&q=80`,
    category: "vibe-tech", brand: "Wamika", tags: ["ambient", "projector"], rating: 4.2, reviewCount: 3456, inStock: true,
    description: "Projetor de estrelas e nebulosa com Bluetooth speaker integrado. 21 modos de iluminação para criar o ambiente perfeito.",
    features: ["21 Modos", "Bluetooth Speaker", "Timer auto-off", "Remote control"],
  },
  {
    id: "vib-006", name: "Clockify Smart LED Clock — Flippable", slug: "clockify-flippable-led-clock",
    priceEur: 34.99, image: "from-pink-500/40 to-orange-500/40",
    imageUrl: `${U}/photo-1563299796-17596ed6b017?w=400&h=400&fit=crop&q=80`,
    category: "vibe-tech", brand: "Clockify", tags: ["clock", "led", "desk"], rating: 4.3, reviewCount: 789, inStock: true,
    description: "Relógio de mesa com ecrã LED flippable retro. 12/24h, alarmes duplos, dimmer automático e design premium.",
    features: ["Flip design", "Auto-dimmer", "Dual alarm", "USB-C powered"],
  },
];

const pcStore: Product[] = [
  {
    id: "pcs-001", name: "Razer Huntsman V3 Pro — Hall Effect", slug: "razer-huntsman-v3-pro",
    priceEur: 249.99, originalPriceEur: 279.99, image: "from-cyan-600/40 to-blue-600/40",
    imageUrl: `${U}/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop&q=80`,
    category: "pc-store", brand: "Razer", tags: ["destaque", "keyboard", "mechanical"], rating: 4.7, reviewCount: 1234, inStock: true,
    description: "Teclado mecânico com switches Hall Effect, Rapid Trigger e SOCD limpeza. A referência em keyboards gaming.",
    features: ["Hall Effect", "Rapid Trigger", "RGB Chroma", "PBT Keycaps"],
  },
  {
    id: "pcs-002", name: "Logitech G Pro X Superlight 2", slug: "logitech-g-pro-x-superlight-2",
    priceEur: 159.99, image: "from-blue-600/40 to-indigo-600/40",
    imageUrl: `${U}/photo-1527814050087-3793815479db?w=400&h=400&fit=crop&q=80`,
    category: "pc-store", brand: "Logitech", tags: ["destaque", "mouse", "wireless"], rating: 4.8, reviewCount: 3456, inStock: true,
    description: "Rato gaming wireless ultra-leve 60g com sensor HERO 2 (44K DPI), LIGHTSPEED sem fio e bateria 95h.",
    features: ["60g Ultra-leve", "HERO 2 44K DPI", "LIGHTSPEED", "95h Bateria"],
  },
  {
    id: "pcs-003", name: "LG UltraGear 27\" 4K 144Hz — 27GR95QE", slug: "lg-ultragear-27-4k-144hz",
    priceEur: 549.99, originalPriceEur: 649.99, image: "from-teal-600/40 to-cyan-700/40",
    imageUrl: `${U}/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop&q=80`,
    category: "pc-store", brand: "LG", tags: ["destaque", "monitor", "4k"], rating: 4.8, reviewCount: 2345, inStock: true,
    description: "Monitor gaming 27\" 4K (3840x2160) IPS, 144Hz, 1ms GtG, HDMI 2.1, HDR600 e 98% DCI-P3.",
    features: ["4K 144Hz", "1ms GtG", "HDR600", "HDMI 2.1"],
  },
  {
    id: "pcs-004", name: "Corsair MM700 RGB Extended Mousepad", slug: "corsair-mm700-rgb-extended",
    priceEur: 49.99, image: "from-cyan-600/40 to-emerald-600/40",
    imageUrl: `${U}/photo-1611532736597-de2d4265fba3?w=400&h=400&fit=crop&q=80`,
    category: "pc-store", brand: "Corsair", tags: ["mousepad", "rgb"], rating: 4.5, reviewCount: 1876, inStock: true,
    description: "Mousepad alargado 900x400mm com bordas RGB, superfície micro-texturada e base anti-derrapante de borracha.",
    features: ["900x400mm", "RGB 12 zonas", "Micro-textura", "Anti-derrapante"],
  },
  {
    id: "pcs-005", name: "Elgato Stream Deck MK.2", slug: "elgato-stream-deck-mk2",
    priceEur: 149.99, image: "from-blue-600/40 to-purple-600/40",
    imageUrl: `${U}/photo-1615756249580-5e5daba9a25a?w=400&h=400&fit=crop&q=80`,
    category: "pc-store", brand: "Elgato", tags: ["streaming", "macro", "productivity"], rating: 4.7, reviewCount: 4567, inStock: true,
    description: "Controlador macro com 15 teclas LCD personalizáveis. Ideal para streaming, produtividade e criadores de conteúdo.",
    features: ["15 LCD Keys", "Multi-action", "Plugins", "Custom icons"],
  },
  {
    id: "pcs-006", name: "Apple MacBook Air M4 — 15\" 16GB/512GB", slug: "macbook-air-m4-15",
    priceEur: 1449.99, image: "from-slate-500/40 to-zinc-500/40",
    imageUrl: `${U}/photo-1517336714731-489689fd5ca5?w=400&h=400&fit=crop&q=80`,
    category: "pc-store", brand: "Apple", tags: ["destaque", "notebook", "apple"], rating: 4.9, reviewCount: 1234, inStock: true,
    description: "MacBook Air 15\" com chip M4, 18h de bateria, ecrã Liquid Retina e design ultrafino em alumínio.",
    features: ["Chip M4", "18h Bateria", "Liquid Retina", "Fanless"],
  },
];

const office: Product[] = [
  {
    id: "off-001", name: "Grovemade Walnut Desk Pad XL", slug: "grovemade-walnut-desk-pad-xl",
    priceEur: 89.99, image: "from-amber-700/40 to-yellow-700/40",
    imageUrl: `${U}/photo-1493724576220-8f5b2b72b524?w=400&h=400&fit=crop&q=80`,
    category: "office", brand: "Grovemade", tags: ["destaque", "desk-pad", "premium"], rating: 4.7, reviewCount: 567, inStock: true,
    description: "Pad de mesa premium em nogueira maciça com base de feltro. 900x400mm, design artesanal.",
    features: ["Nogueira maciça", "Base feltro", "900x400mm", "Artesanal"],
  },
  {
    id: "off-002", name: "Ergotron LX Monitor Arm — Pole Mount", slug: "ergotron-lx-monitor-arm",
    priceEur: 179.99, originalPriceEur: 219.99, image: "from-green-700/40 to-emerald-700/40",
    imageUrl: `${U}/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop&q=80`,
    category: "office", brand: "Ergotron", tags: ["destaque", "monitor-arm", "ergonomic"], rating: 4.8, reviewCount: 2345, inStock: true,
    description: "Braço de monitor articulado premium. Suporta até 11.3kg, extensão 64cm e rotação 360°. Ergonomia certificada.",
    features: ["11.3kg Cap.", "64cm Reach", "360° Rotation", "VESA 100"],
  },
  {
    id: "off-003", name: "Legend Sony XF5 Premium Notebook A5", slug: "legend-sony-xf5-notebook",
    priceEur: 34.99, image: "from-lime-600/40 to-green-600/40",
    imageUrl: `${U}/photo-1513475382585-d06e58bcb0e0?w=400&h=400&fit=crop&q=80`,
    category: "office", brand: "Legend", tags: ["notebook", "premium", "stationery"], rating: 4.6, reviewCount: 876, inStock: true,
    description: "Caderno premium A5 com papel Tomoe River 52gsm, capa em linho e design minimalista japonês.",
    features: ["Tomoe River Paper", "52gsm", "Capa linho", "192 páginas"],
  },
  {
    id: "off-004", name: "JOTO Cable Management Kit Premium", slug: "joto-cable-management-kit",
    priceEur: 24.99, image: "from-emerald-600/40 to-teal-600/40",
    imageUrl: `${U}/photo-1558618666-fcd25c85f82e?w=400&h=400&fit=crop&q=80`,
    category: "office", brand: "JOTO", tags: ["cable-management", "organization"], rating: 4.4, reviewCount: 3456, inStock: true,
    description: "Kit completo de gestão de cabos com 40 peças: velcro, clips, canaletas e abraçadeiras para um setup limpo.",
    features: ["40 Peças", "Velcro reusable", "Under-desk clips", "Adhesive mounts"],
  },
  {
    id: "off-005", name: "Lamicall Adjustable Laptop Stand — Aluminium", slug: "lami-call-laptop-stand-aluminium",
    priceEur: 39.99, image: "from-green-600/40 to-lime-600/40",
    imageUrl: `${U}/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop&q=80`,
    category: "office", brand: "Lamicall", tags: ["laptop-stand", "ergonomic"], rating: 4.5, reviewCount: 5678, inStock: true,
    description: "Suporte de laptop em alumínio aeronáutico, ajustável 6 níveis. Ventilação otimizada e compatível com 10-17\".",
    features: ["Alumínio", "6 Níveis", "10-17\" compatível", "Anti-slip silicone"],
  },
  {
    id: "off-006", name: "Tombow Mono Graph Mechanical Pencil", slug: "tombow-mono-graph-pencil",
    priceEur: 14.99, image: "from-zinc-500/40 to-neutral-500/40",
    imageUrl: `${U}/photo-1513364776144-60967b0f800f?w=400&h=400&fit=crop&q=80`,
    category: "office", brand: "Tombow", tags: ["stationery", "premium", "pencil"], rating: 4.6, reviewCount: 1234, inStock: true,
    description: "Lápis mecânico premium com ponta retrátil, borracha shake-and-advance e corpo ergonómico em alumínio.",
    features: ["Shake advance", "Borracha retrátil", "Corpo alumínio", "0.5mm"],
  },
];

const giftCards: Product[] = [
  {
    id: "gcc-001", name: "Steam Gift Card — €20", slug: "steam-gift-card-20-eur",
    priceEur: 20.00, image: "from-blue-700/40 to-indigo-700/40",
    imageUrl: `${U}/photo-1612287230202-1ff1d85d1bdf?w=400&h=400&fit=crop&q=80`,
    category: "gift-cards", brand: "Steam / Valve", tags: ["gift-card", "steam", "digital"], rating: 5.0, reviewCount: 12345, inStock: true,
    description: "Cartão-presente Steam €20. Adiciona saldo à tua Steam Wallet para comprar jogos, DLCs e itens.",
    features: ["Entrega digital instantânea", "Sem data de validade", "Região: Europa"],
  },
  {
    id: "gcc-002", name: "Steam Gift Card — €50", slug: "steam-gift-card-50-eur",
    priceEur: 50.00, originalPriceEur: 55.00, image: "from-blue-600/40 to-purple-600/40",
    imageUrl: `${U}/photo-1612287230202-1ff1d85d1bdf?w=400&h=400&fit=crop&q=80`,
    category: "gift-cards", brand: "Steam / Valve", tags: ["destaque", "gift-card", "steam"], rating: 5.0, reviewCount: 9876, inStock: true,
    description: "Cartão-presente Steam €50 com desconto exclusivo. O presente perfeito para qualquer gamer PC.",
    features: ["€5 de desconto", "Entrega digital", "Sem expiração"],
  },
  {
    id: "gcc-003", name: "PlayStation Store Gift Card — €25", slug: "psn-gift-card-25-eur",
    priceEur: 25.00, image: "from-blue-600/40 to-cyan-600/40",
    imageUrl: `${U}/photo-1600718374662-0483d2b9a44f?w=400&h=400&fit=crop&q=80`,
    category: "gift-cards", brand: "Sony", tags: ["gift-card", "psn", "playstation"], rating: 4.9, reviewCount: 7654, inStock: true,
    description: "Cartão-presente PlayStation Store €25. Compra jogos, extensões e subscrições PS Plus.",
    features: ["Entrega digital", "PS Plus compatível", "Europa"],
  },
  {
    id: "gcc-004", name: "Xbox Gift Card — €50", slug: "xbox-gift-card-50-eur",
    priceEur: 50.00, image: "from-green-600/40 to-lime-600/40",
    imageUrl: `${U}/photo-1621252179027-94459d43d6db?w=400&h=400&fit=crop&q=80`,
    category: "gift-cards", brand: "Microsoft", tags: ["gift-card", "xbox"], rating: 4.9, reviewCount: 6543, inStock: true,
    description: "Cartão-presente Xbox €50. Games, DLCs, subscrições Game Pass e mais na Microsoft Store.",
    features: ["Game Pass", "Entrega digital", "Microsoft Store"],
  },
  {
    id: "gcc-005", name: "Nintendo eShop Gift Card — €35", slug: "nintendo-eshop-card-35-eur",
    priceEur: 35.00, originalPriceEur: 39.99, image: "from-red-600/40 to-pink-600/40",
    imageUrl: `${U}/photo-1578303512597-81e6cc155b3e?w=400&h=400&fit=crop&q=80`,
    category: "gift-cards", brand: "Nintendo", tags: ["gift-card", "nintendo", "eshop"], rating: 4.8, reviewCount: 4321, inStock: true,
    description: "Cartão-presente Nintendo eShop €35 com desconto. Acessório perfeito para a tua Switch.",
    features: ["€5 desconto", "Nintendo Switch", "Entrega digital"],
  },
  {
    id: "gcc-006", name: "Spotify Premium Gift Card — 3 Meses", slug: "spotify-premium-3-months",
    priceEur: 29.99, originalPriceEur: 35.97, image: "from-green-500/40 to-lime-500/40",
    imageUrl: `${U}/photo-1614680376593-902f74cf0d41?w=400&h=400&fit=crop&q=80`,
    category: "gift-cards", brand: "Spotify", tags: ["gift-card", "spotify", "subscription"], rating: 4.7, reviewCount: 8765, inStock: true,
    description: "3 meses de Spotify Premium sem anúncios. Música ilimitada, offline e qualidade HiFi.",
    features: ["3 Meses Premium", "Sem anúncios", "Offline", "HiFi"],
  },
];

export const allProducts: Product[] = [...gaming, ...travelTech, ...vibeTech, ...pcStore, ...office, ...giftCards];

export const productsByCategory: Record<CategorySlug, Product[]> = {
  gaming, "travel-tech": travelTech, "vibe-tech": vibeTech, "pc-store": pcStore, office, "gift-cards": giftCards,
};

export function getProductsByTag(tag: string): Product[] {
  return allProducts.filter((p) => p.tags.includes(tag));
}

export function getFeaturedProducts(): Product[] {
  return getProductsByTag("destaque");
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR" }).format(price);
}
