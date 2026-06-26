// ===== HONEY G HOME — PRODUCT DATA =====
// This file holds the default product catalogue.
// Admin can add/edit/delete products via the dashboard (stored in localStorage).

const DEFAULT_PRODUCTS = [
  {
    id: "p001",
    name: "Camel Towels",
    category: "towels",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    features: [
      "Ultra-absorbent camel hair blend",
      "Soft & quick-drying",
      "Durable — retains fluffiness after washes",
      "Ideal for bath, beach & gym"
    ],
    sizes: ["Standard Bath Size", "Large (Beach/Pool)"],
    price: 950,
    wholesale: null,
    inStock: true
  },
  {
    id: "p002",
    name: "Fibre Pillows",
    category: "pillows",
    img: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=600&q=80",
    features: [
      "Premium hollow fibre fill",
      "Hypoallergenic & dust-mite resistant",
      "Maintains shape wash after wash",
      "Comfortable for all sleeping positions"
    ],
    sizes: ["Standard (50×70cm)", "King (70×90cm)"],
    price: 650,
    wholesale: null,
    inStock: true
  },
  {
    id: "p003",
    name: "Plain White Pillows (Honey G)",
    category: "pillows",
    img: "https://images.unsplash.com/photo-1631049421450-348ccd7f8949?w=600&q=80",
    features: [
      "Crisp hotel-quality white",
      "Breathable cotton shell",
      "Plush fibre fill",
      "Machine washable"
    ],
    sizes: ["Standard (50×70cm)", "King (70×90cm)"],
    price: 550,
    wholesale: null,
    inStock: true
  },
  {
    id: "p004",
    name: "Compressed White Comfy Pillows",
    category: "pillows",
    img: "https://images.unsplash.com/photo-1592789705501-f9ae4287c4cf?w=600&q=80",
    features: [
      "Space-saving compressed packaging",
      "Expands fully within minutes of opening",
      "Soft & bouncy comfy fill",
      "Great gift option"
    ],
    sizes: ["Standard Size"],
    price: 700,
    wholesale: null,
    inStock: true
  },
  {
    id: "p005",
    name: "Orthopedic Gel Memory Pillows",
    category: "pillows",
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
    features: [
      "Cooling gel-infused memory foam",
      "Supports neck & spine alignment",
      "Relieves pressure points",
      "Breathable mesh cover included"
    ],
    sizes: ["Standard (50×70cm)", "Contour Shape"],
    price: 2800,
    wholesale: null,
    inStock: true
  },
  {
    id: "p006",
    name: "Latex / Orthopedic Pillows",
    category: "pillows",
    img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
    features: [
      "Natural latex for superior support",
      "Anti-bacterial & anti-dust mite",
      "Long-lasting — holds shape for years",
      "Ideal for neck pain & snoring"
    ],
    sizes: ["Standard", "Contour / Cervical"],
    price: 3500,
    wholesale: null,
    inStock: true
  },
  {
    id: "p007",
    name: "Dashboard Cover / Bedside Mat",
    category: "covers",
    img: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&q=80",
    features: [
      "Non-slip backing",
      "Soft chenille top surface",
      "Protects dashboard from sun damage",
      "Doubles as a stylish bedside mat"
    ],
    sizes: ["Universal Fit", "Small (40×60cm)", "Medium (50×80cm)"],
    price: 800,
    wholesale: null,
    inStock: true
  },
  {
    id: "p008",
    name: "Chenille Non-Slip Sofa Covers",
    category: "covers",
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
    features: [
      "Thick chenille fabric — luxurious feel",
      "Elastic non-slip grips underneath",
      "Protects sofa from pets & wear",
      "Multiple colour options available"
    ],
    sizes: ["1-Seater", "2-Seater", "3-Seater", "L-Shape"],
    price: 1800,
    wholesale: null,
    inStock: true
  },
  {
    id: "p009",
    name: "Sausage Fibre Pillows (45cm)",
    category: "pillows",
    img: "https://images.unsplash.com/photo-1600950207944-0d63e8edbc3f?w=600&q=80",
    features: [
      "Cylindrical bolster design",
      "45cm length — perfect for lumbar support",
      "Soft fibre fill",
      "Great for sofa, bed & reading support"
    ],
    sizes: ["45cm length"],
    price: 450,
    wholesale: null,
    inStock: true
  },
  {
    id: "p010",
    name: "Heavy Rubber Kitchen Mats",
    category: "covers",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80",
    features: [
      "Anti-fatigue thick rubber base",
      "Prevents slipping on wet floors",
      "Easy to wipe clean",
      "Durable — handles heavy foot traffic"
    ],
    sizes: ["45×75cm", "60×90cm", "45×120cm (Runner)"],
    price: 1200,
    wholesale: null,
    inStock: true
  },
  {
    id: "p011",
    name: "Absorbent Hand Towels (30×40cm)",
    category: "towels",
    img: "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=600&q=80",
    features: [
      "Super absorbent microfibre blend",
      "30×40cm — perfect for hand drying",
      "Soft on skin — suitable for all ages",
      "Ideal for kitchen, bathroom & gym"
    ],
    sizes: ["30×40cm"],
    price: 80,
    wholesale: 750,
    inStock: true
  },
  {
    id: "p012",
    name: "Absorbent Hand Towels with Loop (30×40cm)",
    category: "towels",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    features: [
      "Hanging loop for easy storage",
      "30×40cm — compact & handy",
      "Quick-drying absorbent fabric",
      "Great for hooks & towel rails"
    ],
    sizes: ["30×40cm"],
    price: 80,
    wholesale: 750,
    inStock: true
  },
  {
    id: "p013",
    name: "Absorbent Hand Towels (30×60cm)",
    category: "towels",
    img: "https://images.unsplash.com/photo-1589123053646-4e8b5493d9d9?w=600&q=80",
    features: [
      "Larger 30×60cm size for full hand dry",
      "Premium terry cloth absorbency",
      "Soft, lint-free finish",
      "Perfect for hand washing stations"
    ],
    sizes: ["30×60cm"],
    price: 100,
    wholesale: 960,
    inStock: true
  },
  {
    id: "p014",
    name: "Rolling Laundry Basket",
    category: "baskets",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    features: [
      "Smooth-rolling wheels for easy transport",
      "Large capacity — fits full family load",
      "Breathable mesh design",
      "Collapsible for easy storage"
    ],
    sizes: ["Standard (60L)", "Large (80L)"],
    price: 2200,
    wholesale: null,
    inStock: true
  }
];
