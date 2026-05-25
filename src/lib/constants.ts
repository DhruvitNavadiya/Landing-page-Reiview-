export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Explore Deals", href: "#deals" },
  { label: "Find Investors", href: "#investors" },
  { label: "Business for Sale", href: "#business-for-sale" },
  { label: "How It Works", href: "#how-it-works" },
];

export const TRUST_PARTNERS = [
  { name: "Private Investors", type: "Investment Network" },
  { name: "Business Owners", type: "Founder Pool" },
  { name: "Capital Advisors", type: "Deal Advisory" },
  { name: "Deal Makers", type: "Private Markets" },
  { name: "Growth Partners", type: "M&A Advisors" },
  { name: "Acquisition Fund", type: "Private Equity" },
];

export const MARKET_CATEGORIES = [
  { id: "tech", name: "Technology", icon: "Cpu", count: "156 Deals", size: "large", desc: "Software, artificial intelligence, and hardware assets." },
  { id: "health", name: "Healthcare", icon: "HeartPulse", count: "89 Deals", size: "small", desc: "Medtech, clinical networks, and biotech." },
  { id: "finance", name: "Finance", icon: "Landmark", count: "124 Deals", size: "small", desc: "Fintech, assets, and debt funding strategies." },
  { id: "real-estate", name: "Real Estate", icon: "Building", count: "67 Deals", size: "large", desc: "Commercial properties and construction funds." },
  { id: "energy", name: "Energy", icon: "Zap", count: "45 Deals", size: "small", desc: "Clean power, utility scale, and distribution." },
  { id: "consumer", name: "Consumer Goods", icon: "ShoppingBag", count: "78 Deals", size: "small", desc: "E-commerce brands and physical product lines." },
  { id: "mfg", name: "Manufacturing", icon: "Factory", count: "34 Deals", size: "large", desc: "Heavy machinery, CNC equipment, and warehouses." },
  { id: "agri", name: "Agriculture", icon: "Wheat", count: "28 Deals", size: "small", desc: "Farms, supply chains, and crop technologies." },
  { id: "edu", name: "Education", icon: "GraduationCap", count: "41 Deals", size: "small", desc: "Edtech platforms and brick-and-mortar schools." },
  { id: "ent", name: "Entertainment", icon: "Film", count: "52 Deals", size: "large", desc: "Streaming platforms, content libraries, and gaming." },
];

export interface Opportunity {
  id: string;
  category: string;
  title: string;
  location: string;
  amount: string;
  industry: string;
  description: string;
  verificationStatus: "Verified" | "Active" | "Trending" | "New";
  investorInterest: number;
  chartData: { value: number }[];
}

export const FEATURED_OPPORTUNITIES: Opportunity[] = [
  {
    id: "opp-1",
    category: "Healthcare",
    title: "HealthTech Solutions",
    location: "Boston, MA",
    amount: "Seeking $3.0M",
    industry: "Healthcare / Series A",
    description: "Digital health platform for remote patient monitoring.",
    verificationStatus: "Verified",
    investorInterest: 24,
    chartData: [{ value: 10 }, { value: 15 }, { value: 30 }, { value: 25 }, { value: 45 }, { value: 65 }, { value: 80 }],
  },
  {
    id: "opp-2",
    category: "Energy",
    title: "GreenEnergy Corp",
    location: "Austin, TX",
    amount: "Seeking $2.0M",
    industry: "Energy / Seed",
    description: "Sustainable energy solutions for commercial buildings.",
    verificationStatus: "Verified",
    investorInterest: 18,
    chartData: [{ value: 40 }, { value: 42 }, { value: 48 }, { value: 45 }, { value: 52 }, { value: 58 }, { value: 68 }],
  },
  {
    id: "opp-3",
    category: "Technology",
    title: "CloudScale AI",
    location: "San Francisco, CA",
    amount: "Seeking $5.0M",
    industry: "Technology / Series A",
    description: "AI-powered cloud infrastructure platform.",
    verificationStatus: "Verified",
    investorInterest: 31,
    chartData: [{ value: 20 }, { value: 35 }, { value: 30 }, { value: 50 }, { value: 45 }, { value: 70 }, { value: 92 }],
  },
  {
    id: "opp-4",
    category: "Manufacturing",
    title: "Premier Industrial Equipment Liquidation",
    location: "Los Angeles, CA",
    amount: "Seeking $750K",
    industry: "Manufacturing",
    description: "CNC Machining Center & Production Equipment Lot.",
    verificationStatus: "Trending",
    investorInterest: 14,
    chartData: [{ value: 30 }, { value: 28 }, { value: 35 }, { value: 45 }, { value: 42 }, { value: 50 }, { value: 55 }],
  },
  {
    id: "opp-5",
    category: "Technology",
    title: "Tech Infrastructure Auctions",
    location: "Dallas, TX",
    amount: "Seeking $185K",
    industry: "Technology",
    description: "Data Center Server Equipment & Networking Hardware.",
    verificationStatus: "Active",
    investorInterest: 9,
    chartData: [{ value: 5 }, { value: 12 }, { value: 18 }, { value: 15 }, { value: 22 }, { value: 30 }, { value: 35 }],
  },
  {
    id: "opp-6",
    category: "Healthcare",
    title: "Medical Equipment Dealers",
    location: "Phoenix, AZ",
    amount: "Seeking $420K",
    industry: "Health & Medical",
    description: "Hospital Medical Imaging & Diagnostic Equipment.",
    verificationStatus: "Trending",
    investorInterest: 29,
    chartData: [{ value: 15 }, { value: 25 }, { value: 38 }, { value: 50 }, { value: 48 }, { value: 70 }, { value: 85 }],
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Post Your Deal",
    desc: "Companies create detailed investment listings with all relevant information for potential investors.",
    mockupType: "deals",
  },
  {
    step: "02",
    title: "Discover Opportunities",
    desc: "Investors browse and filter deals by industry, stage, amount, and other criteria.",
    mockupType: "match",
  },
  {
    step: "03",
    title: "Connect Directly",
    desc: "Send inquiries and establish direct communication with company representatives.",
    mockupType: "chat",
  },
  {
    step: "04",
    title: "Close the Deal",
    desc: "Negotiate terms and finalize investments.",
    mockupType: "pipeline",
  },
];

export const TRUST_FEATURES = [
  {
    icon: "ShieldAlert",
    title: "Verified Opportunities",
    desc: "Every deal is reviewed for authenticity and compliance checks prior to publishing.",
  },
  {
    icon: "Network",
    title: "Direct Connections",
    desc: "Connect directly with decision makers and private buyers, removing intermediaries.",
  },
  {
    icon: "TrendingUp",
    title: "Diverse Portfolio",
    desc: "Access a wide variety of deals across multiple industries and funding stages.",
  },
  {
    icon: "Lock",
    title: "Secure Deal Rooms",
    desc: "Share sensitive documents, corporate audits, and legal agreements through military-grade encrypted virtual vaults.",
  },
  {
    icon: "MessageSquareLock",
    title: "Private Communication",
    desc: "Built-in direct messaging maintains user privacy until both parties explicitly agree to share contact identities.",
  },
  {
    icon: "FileSpreadsheet",
    title: "Document Sharing",
    desc: "Robust digital rights management (DRM) tracks downloads, screenshot attempts, and user logs on all attachments.",
  },
  {
    icon: "EyeCheck",
    title: "Admin Reviewed Listings",
    desc: "No public scraping or unverified listings. Capital requests are verified for corporate legitimacy prior to matching.",
  },
  {
    icon: "UserCheck",
    title: "Protected Profiles",
    desc: "Hide your company identity or investment ticket sizing from public view and request custom NDA signatures first.",
  },
];

export const FAQS = [
  {
    q: "What is WikiCapital?",
    a: "WikiCapital is a premium, automated private market investment and deal discovery platform designed to connect founders, business sellers, private investors, and business buyers directly, removing gatekeepers and friction.",
  },
  {
    q: "Who can use WikiCapital?",
    a: "WikiCapital is built for verified institutional and retail accredited investors, investment funds, family offices, startup founders, business owners looking to sell, and strategic enterprise buyers.",
  },
  {
    q: "Is WikiCapital for investors or companies?",
    a: "It is for both! Companies and founders use WikiCapital to seek funding or sell their assets. Investors use the platform to discover deal flows, evaluate financial parameters, and connect directly with company leadership.",
  },
  {
    q: "Can businesses list opportunities?",
    a: "Yes. Business owners, M&A advisors, and franchise groups can create detailed listings outlining asking prices, revenue metrics, and investment parameters. Listings can be kept anonymous or public.",
  },
  {
    q: "Are opportunities verified?",
    a: "Absolutely. Every opportunity listed is reviewed by our compliance administrators. We perform security checks, verify financial statements (where applicable), and review regulatory filings to maintain a trusted ecosystem.",
  },
  {
    q: "How do investors connect with companies?",
    a: "Investors browse opportunities through their dashboard. When they find an opportunity of interest, they send a match request. Once the listing owner accepts the match, a secure private workspace is initiated.",
  },
  {
    q: "Is communication secure?",
    a: "Yes, all messaging is end-to-end encrypted within the platform. Our deal rooms leverage strict document accessibility tracking and digital rights management (DRM) to protect intellectual property.",
  },
  {
    q: "How do I get started?",
    a: "Click on 'Get Started' in the header. Choose your profile type (Founder/Business Seller or Investor/Buyer), complete the registration questionnaire, and verify your email to access the opportunity marketplace.",
  },
];

export const TESTIMONIALS = [
  {
    quote: "WikiCapital gave us a structured way to present our opportunity and connect with relevant investors. We closed our Series A in record time.",
    name: "Sarah Jenkins",
    role: "Founder, ApexPay Fintech",
    avatar: "SJ",
  },
  {
    quote: "Instead of searching across disconnected channels, we could review high-quality opportunities in one focused platform with full financial transparency.",
    name: "Marcus Thorne",
    role: "Managing Partner, Thorne Ventures",
    avatar: "MT",
  },
  {
    quote: "Selling our family-owned hospitality business was highly confidential. WikiCapital allowed us to filter buyers before revealing our brand.",
    name: "Robert Lang",
    role: "Owner, Boutique Estates",
    avatar: "RL",
  },
  {
    quote: "The document room security and direct developer-free communication made our due diligence process 10x faster than traditional advisory channels.",
    name: "Elena Rostova",
    role: "Investment Director, Velo Capital",
    avatar: "ER",
  },
];
