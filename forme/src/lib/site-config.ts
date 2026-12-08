/**
 * FORME: single source of truth for public website content.
 *
 * Phase 10 (the founder admin center) will replace this static file with
 * database-backed content, so every page reads from here and nowhere else.
 * Anything marked TODO(founder) is a placeholder that only the founder can fill in truthfully.
 */

export type ProductId = "automatehq" | "marketloop" | "routex";

/** One bold signal colour per product. Used by the 3D scene, previews and accents. Change them here. */
export const productColors: Record<ProductId, string> = {
  automatehq: "#7B61FF", // electric violet
  marketloop: "#1FE08F", // signal green
  routex: "#FF7A1A", // vivid orange
};

export interface Product {
  id: ProductId;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  href: string;
  status: "in-development" | "available";
  highlights: string[];
  featureGroups: { title: string; items: string[] }[];
  connects: string[];
}

export const company = {
  name: "FORME",
  tagline: "Shape the Future of Business.",
  positioning: "International Business Technology Company",
  philosophy:
    "One ecosystem. Three powerful solutions. Everything your business needs to operate, automate and scale.",
  email: "richmanolanrewaju@gmail.com",
  phone: null as string | null, // TODO(founder)
  address: null as string | null, // TODO(founder)
  socials: [] as { label: string; href: string }[], // TODO(founder): e.g. { label: "LinkedIn", href: "https://..." }
  platformStatus: "In development",
};

export const founder = {
  name: "Olanrewaju Israel Richman",
  title: "Founder & CEO",
  statement:
    "Founder and CEO of FORME, building one connected platform for business automation, commerce and logistics.",
  bio: null as string | null, // TODO(founder): write your own biography. Do not add anything untrue.
  photo: null as string | null, // TODO(founder): put a portrait in /public and set the path, e.g. "/founder.jpg"
  links: [] as { label: string; href: string }[], // TODO(founder): professional profile links
};

export const mainNav = [
  { label: "Products", href: "/products" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const products: Product[] = [
  {
    id: "automatehq",
    name: "AutomateHQ",
    category: "Business Automation",
    tagline: "Let routine work run itself.",
    summary:
      "Design workflows on a visual canvas. Connect triggers, conditions and actions, then test, activate and monitor them from one place.",
    href: "/automatehq",
    status: "in-development",
    highlights: [
      "Visual drag-and-drop workflow builder",
      "Triggers, schedules and conditional logic",
      "Execution history with error monitoring",
    ],
    featureGroups: [
      {
        title: "Build",
        items: [
          "Visual workflow builder",
          "Drag-and-drop automation",
          "Conditional logic",
          "Workflow templates",
        ],
      },
      {
        title: "Run",
        items: [
          "Trigger-based workflows",
          "Scheduled automation",
          "Email automation",
          "Customer follow-ups",
          "Task automation",
          "Notifications",
        ],
      },
      {
        title: "Control",
        items: [
          "Integration management",
          "Workflow permissions",
          "Execution history",
          "Automation analytics",
          "Error monitoring",
        ],
      },
    ],
    connects: [
      "Starts a follow-up when a MarketLoop order is placed.",
      "Sends delivery updates when a RouteX shipment changes status.",
      "Reports automation activity on the FORME dashboard.",
    ],
  },
  {
    id: "marketloop",
    name: "MarketLoop",
    category: "Commerce Management",
    tagline: "Run every store from one screen.",
    summary:
      "Manage products, stock, orders, customers and payments across one store or many, with sales and revenue reporting built in.",
    href: "/marketloop",
    status: "in-development",
    highlights: [
      "Products, categories and inventory across multiple stores",
      "Cart, checkout, discounts and promotions",
      "Order fulfillment, transactions and revenue reports",
    ],
    featureGroups: [
      {
        title: "Catalog",
        items: [
          "Product management",
          "Product categories",
          "Inventory management",
          "Stock notifications",
          "Multiple stores",
        ],
      },
      {
        title: "Sell",
        items: [
          "Shopping cart and checkout",
          "Discounts and promotions",
          "Payment integration",
          "Order management",
          "Order fulfillment",
        ],
      },
      {
        title: "Understand",
        items: [
          "Customer management",
          "Transaction history",
          "Sales analytics",
          "Revenue reporting",
        ],
      },
    ],
    connects: [
      "Hands paid orders to RouteX as shipments.",
      "Triggers AutomateHQ workflows on new orders and low stock.",
      "Feeds revenue and order totals to the FORME dashboard.",
    ],
  },
  {
    id: "routex",
    name: "RouteX",
    category: "Logistics Management",
    tagline: "Know where every delivery is.",
    summary:
      "Create shipments, assign drivers, plan routes and follow each delivery through to proof of delivery, for your own fleet or third-party carriers.",
    href: "/routex",
    status: "in-development",
    highlights: [
      "Shipments, dispatch and driver assignments",
      "Route planning and live delivery tracking",
      "Customer tracking portal and proof of delivery",
    ],
    featureGroups: [
      {
        title: "Dispatch",
        items: [
          "Shipment creation",
          "Shipment management",
          "Dispatch management",
          "Driver management",
          "Delivery assignments",
        ],
      },
      {
        title: "Move",
        items: [
          "Route planning",
          "Delivery tracking",
          "Shipment status updates",
          "Delivery notifications",
        ],
      },
      {
        title: "Prove",
        items: [
          "Proof of delivery",
          "Delivery history",
          "Customer tracking portal",
          "Logistics analytics",
          "Operational reports",
        ],
      },
    ],
    connects: [
      "Receives shipments from MarketLoop orders.",
      "Lets AutomateHQ notify customers at every status change.",
      "Adds shipment and delivery figures to the FORME dashboard.",
    ],
  },
];

export const ecosystemFlow = [
  {
    title: "An order is placed",
    product: "MarketLoop",
    body: "A customer checks out. The order, the customer and the payment record are saved in one place.",
  },
  {
    title: "A shipment is created",
    product: "RouteX",
    body: "The paid order becomes a shipment, a driver is assigned and the route is planned.",
  },
  {
    title: "The customer is kept informed",
    product: "AutomateHQ",
    body: "Delivery updates and the follow-up message are sent automatically. Nobody copies data between tools.",
  },
];

export const whyForme = [
  {
    title: "Operational efficiency",
    body: "Routine work moves out of inboxes and spreadsheets and into workflows that run on their own.",
  },
  {
    title: "Business intelligence",
    body: "Revenue, orders, shipments and automation activity are reported from the same records, so the numbers agree.",
  },
  {
    title: "Connected workflows",
    body: "An order can start a shipment and a delivery can start a follow-up, with no re-typing between tools.",
  },
  {
    title: "Centralized management",
    body: "One account, one navigation and one workspace cover commerce, logistics and automation.",
  },
  {
    title: "Scalable infrastructure",
    body: "Separate workspaces, role-based access and server-enforced data isolation let a business grow from one team to many.",
  },
];

export const intelligence = [
  "Business overview across all three products",
  "Revenue analytics and financial reports",
  "Orders, active shipments and automation activity",
  "Customer statistics and recent transactions",
  "Notifications, recent activity and quick actions",
];

export const plans = [
  { id: "free", name: "Free", audience: "To explore FORME with a first workspace.", price: "Free" },
  {
    id: "starter",
    name: "Starter",
    audience: "For small businesses starting to automate.",
    price: "Announced at launch",
  },
  {
    id: "growth",
    name: "Growth",
    audience: "For growing teams that connect commerce, logistics and automation.",
    price: "Announced at launch",
  },
  {
    id: "business",
    name: "Business",
    audience: "For established businesses with larger teams and tighter control.",
    price: "Announced at launch",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    audience: "Tailored arrangements for large organizations.",
    price: "Custom",
  },
];

export const billingNotes = [
  { title: "Monthly or annual", body: "Subscriptions will be billed monthly or annually." },
  {
    title: "One product or all three",
    body: "Subscribe to AutomateHQ, MarketLoop or RouteX on its own, or to the full ecosystem.",
  },
  {
    title: "Upgrade or cancel",
    body: "Change plan or cancel from your billing settings, with invoices and billing history in one place.",
  },
];

export const principles = [
  {
    title: "Real software, real data",
    body: "Every number on a FORME dashboard comes from your own records. We do not show placeholder statistics or pretend an integration is connected.",
  },
  {
    title: "Built to connect",
    body: "Automation, commerce and logistics share one data model, so work moves between them without copying.",
  },
  {
    title: "Honest about progress",
    body: "We say what works, what is waiting on an external service and what is still being built.",
  },
  {
    title: "Secure by design",
    body: "Each business keeps its own isolated workspace, and access is enforced on the server.",
  },
];

export function getProduct(id: ProductId): Product {
  const product = products.find((p) => p.id === id);
  if (!product) throw new Error(`Unknown product: ${id}`);
  return product;
}
