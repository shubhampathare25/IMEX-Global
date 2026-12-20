import {
  type FormEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Globe2,
  Leaf,
  Menu,
  MapPin,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import {
  Link,
  Route,
  Switch,
  useLocation,
  useParams,
  Router as WouterRouter,
} from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ErrorBoundary } from "@/components/error-boundary";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

const services = [
  {
    title: "Import & Export Facilitation",
    subtitle: "Cross-border trade execution & documentation",
    description:
      "Handling end-to-end import and export operations including customs clearance, documentation, port logistics, and international trade compliance.",
    path: "/services/import-export",
    icon: ShieldCheck,
  },
  {
    title: "Agriculture Export Operations",
    subtitle: "Direct farm-to-port export infrastructure",
    description:
      "Sourcing premium fresh produce, spices, and processed agro-goods directly from certified Indian growers with full quality inspection.",
    path: "/services/agriculture-export",
    icon: Leaf,
  },
  {
    title: "Digital Solutions & Trade Tech",
    subtitle: "Custom portals, B2B software & web platforms",
    description:
      "Enterprise trade portals, supply chain visibility tools, and digital platforms built specifically for exporters and global buyers.",
    path: "/services/digital-solutions",
    icon: Sparkles,
  },
  {
    title: "IMEX PRO Network Membership",
    subtitle: "Exclusive membership for verified trade partners",
    description:
      "Direct access to verified international buyer leads, premium logistics rates, priority compliance support, and exclusive trade intelligence.",
    path: "/imex-pro",
    icon: ArrowRight,
  },
];

const servicePages: Record<
  string,
  {
    title: string;
    highlight: string;
    subtitle: string;
    cta: string;
    heading: string;
    intro: string;
    items: { title: string; description: string }[];
    bottom: string;
    bottomSub: string;
  }
> = {
  "import-export": {
    title: "Import & Export Facilitation",
    highlight: "Import & Export",
    subtitle:
      "Complete cross-border trade execution — from customs clearance and documentation to port operations and international regulatory compliance.",
    cta: "Get a Quote",
    heading: "End-to-End Trade Capabilities",
    intro: "Handling every complexity of international shipment management.",
    items: [
      {
        title: "Customs Clearance & Documentation",
        description:
          "Complete filing of Bill of Entry, Shipping Bills, Phytosanitary certificates, and Certificate of Origin with zero customs delays.",
      },
      {
        title: "FOB & CIF Contract Execution",
        description:
          "Standardized trade contract management under international Incoterms protecting buyer and seller liabilities.",
      },
      {
        title: "Port & Terminal Operations",
        description:
          "On-ground representation at major Indian ports (JNPT, Mundra, Chennai, Vizag) for container stuffing and survey.",
      },
      {
        title: "Regulatory & APEDA Compliance",
        description:
          "Guaranteed adherence to APEDA, FSSAI, DGFT, and destination country import regulations.",
      },
      {
        title: "Cross-Border Payment Facilitation",
        description:
          "Letter of Credit (LC) guidance, bank documentation, and trade finance advice for safe payment settlements.",
      },
      {
        title: "Trade Duty & Tariff Advisory",
        description:
          "Expert advice on free trade agreements (FTAs), duty drawback schemes, and export incentive structures.",
      },
    ],
    bottom: "Need customs clearance or export documentation?",
    bottomSub: "Our trade compliance team is standing by to assist.",
  },
  "agriculture-export": {
    title: "Agriculture Export Operations",
    highlight: "Agriculture Export",
    subtitle:
      "Direct farm-to-port export infrastructure connecting Indian growers of fresh produce, spices, and grains to buyers worldwide.",
    cta: "Source Agro Products",
    heading: "Farm-to-Port Operations",
    intro:
      "Strict quality standards, zero intermediary loss, and direct grower connections.",
    items: [
      {
        title: "Direct Farm Sourcing",
        description:
          "Contract farming and direct procurement from certified grower clusters in Maharashtra, Gujarat, and South India.",
      },
      {
        title: "Quality Inspection & Grading",
        description:
          "On-site grading, sizing, sugar-level testing, and defect sorting before packaging.",
      },
      {
        title: "Export-Grade Packaging",
        description:
          "Corrugated boxes, modified atmosphere packaging (MAP), and custom buyer branding for global shelf life.",
      },
      {
        title: "Cold Chain Management",
        description:
          "Pre-cooling, reefer container monitoring, and temperature control from farm gate to destination port.",
      },
      {
        title: "Phytosanitary & APEDA Filing",
        description:
          "Lab testing for pesticide residue limits (MRL), quarantine certification, and APEDA clearance.",
      },
      {
        title: "Bulk Commodity Freighting",
        description:
          "Specialized handling for high-volume commodities including onions, grapes, pomegranate, spices, and rice.",
      },
    ],
    bottom: "Looking to import premium Indian agro-products?",
    bottomSub: "We source directly from growers with full quality guarantees.",
  },
  "digital-solutions": {
    title: "Digital Solutions & Trade Tech",
    highlight: "Digital Solutions",
    subtitle:
      "Custom enterprise portals, supply chain visibility tools, and digital platforms built specifically for exporters, buyers, and logistics networks.",
    cta: "Build Your Platform",
    heading: "Software Built for Trade",
    intro:
      "Digitizing paper-heavy trade operations into seamless software platforms.",
    items: [
      {
        title: "Custom Trade Portals",
        description:
          "B2B buyer/seller portals, catalog systems, and order management dashboards built for international commerce.",
      },
      {
        title: "Supply Chain Visibility Systems",
        description:
          "Real-time container tracking, status milestones, and automated milestone alerts for cargo movement.",
      },
      {
        title: "Document Vaults & ERP Integration",
        description:
          "Secure digital document management for bills of lading, invoices, and custom declarations with ERP connectors.",
      },
      {
        title: "Buyer-Seller Matchmaking Engine",
        description:
          "Algorithm-driven pairing of supplier profiles with buyer inquiries based on commodity, volume, and geography.",
      },
      {
        title: "Mobile Applications for On-Field Operations",
        description:
          "Field apps for quality inspection, farm data capture, driver dispatch, and shipment verification.",
      },
      {
        title: "Trade Analytics & Reporting",
        description:
          "Dashboards for tracking export margins, freight costs, shipment turnaround times, and buyer transaction history.",
      },
    ],
    bottom: "Have a digital trade project in mind?",
    bottomSub: "Our team will scope and deliver in record time.",
  },
};

function Meta({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = `${title} | IMEX`;
    const set = (name: string, content: string, property = false) => {
      const attr = property ? "property" : "name";
      let el = document.head.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    set("description", description);
    set("og:title", `${title} | IMEX`, true);
    set("og:description", description, true);
    set("og:type", "website", true);
  }, [title, description]);
  return null;
}

function JoinModal({ close }: { close: () => void }) {
  const [role, setRole] = useState<"farmer" | "business">("farmer");
  const [sent, setSent] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [close]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const formData = new FormData(e.currentTarget);
      const params = new URLSearchParams();
      for (const [key, value] of formData.entries()) {
        params.append(key, String(value));
      }
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
      });
    } catch {
      // fail silently — show success either way
    }
    setSent(true);
  };

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === overlayRef.current) close();
      }}
    >
      <div className="max-h-[92dvh] w-full max-w-lg overflow-auto rounded-4xl bg-white shadow-2xl">
        {sent ? (
          <div className="flex flex-col items-center justify-center px-8 py-16 text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#185441] text-white">
              <Check size={28} />
            </span>
            <h2 className="mt-5 font-display text-3xl font-extrabold text-[#185441]">
              You're in!
            </h2>
            <p className="mt-3 max-w-sm leading-7 text-gray-500">
              Thank you for joining. The IMEX team will reach out to you within
              24 hours.
            </p>
            <button
              onClick={close}
              className="mt-6 rounded-full bg-[#185441] px-6 py-3 text-sm font-bold text-white"
            >
              Close
            </button>
          </div>
        ) : (
          <div className="p-6 md:p-8">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#82430d]">
                  IMEX Trade Network
                </span>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-[#185441]">
                  Join Us
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Fill in your details and we'll be in touch within 24 hours.
                </p>
              </div>
              <button
                data-testid="button-close-join-modal"
                onClick={close}
                className="rounded-full p-2 transition-colors hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="mb-5 grid grid-cols-2 gap-2 rounded-xl border border-gray-200 p-1">
              <button
                type="button"
                onClick={() => setRole("farmer")}
                className={`rounded-lg px-4 py-2.5 text-sm font-bold transition-all ${role === "farmer" ? "bg-[#185441] text-white shadow-sm" : "text-gray-500 hover:bg-gray-50"}`}
              >
                Farmer / Producer
              </button>
              <button
                type="button"
                onClick={() => setRole("business")}
                className={`rounded-lg px-4 py-2.5 text-sm font-bold transition-all ${role === "business" ? "bg-[#82430d] text-white shadow-sm" : "text-gray-500 hover:bg-gray-50"}`}
              >
                Business / Buyer
              </button>
            </div>

            <form
              name="join-us"
              data-netlify="true"
              onSubmit={submit}
              className="grid gap-4"
            >
              <input type="hidden" name="form-name" value="join-us" />
              <input type="hidden" name="role" value={role} />
              <label className="grid gap-1.5 text-xs font-bold text-gray-700">
                Full Name *
                <input
                  data-testid="input-join-name"
                  name="full-name"
                  required
                  placeholder="e.g. Rahul Sharma"
                  className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-normal outline-none transition focus:border-[#185441] focus:ring-2 focus:ring-[#185441]/15"
                />
              </label>
              <label className="grid gap-1.5 text-xs font-bold text-gray-700">
                Phone Number *
                <input
                  data-testid="input-join-phone"
                  name="phone"
                  required
                  type="tel"
                  placeholder="+91 98765 43210"
                  className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-normal outline-none transition focus:border-[#185441] focus:ring-2 focus:ring-[#185441]/15"
                />
              </label>
              <label className="grid gap-1.5 text-xs font-bold text-gray-700">
                Email Address{" "}
                {role === "business" ? (
                  "*"
                ) : (
                  <span className="font-normal text-gray-400">(optional)</span>
                )}
                <input
                  data-testid="input-join-email"
                  name="email"
                  required={role === "business"}
                  type="email"
                  placeholder={
                    role === "business"
                      ? "your@business.com"
                      : "Optional for farmers"
                  }
                  className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-normal outline-none transition focus:border-[#185441] focus:ring-2 focus:ring-[#185441]/15"
                />
              </label>
              <label className="grid gap-1.5 text-xs font-bold text-gray-700">
                Products / Commodities *
                <input
                  data-testid="input-join-products"
                  name="products"
                  required
                  placeholder="e.g. Onions, Grapes, Basmati Rice, Spices"
                  className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-normal outline-none transition focus:border-[#185441] focus:ring-2 focus:ring-[#185441]/15"
                />
              </label>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <label className="grid gap-1.5 text-xs font-bold text-gray-700">
                  Village *
                  <input
                    data-testid="input-join-village"
                    name="village"
                    required
                    placeholder="e.g. Rahuri"
                    className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-normal outline-none transition focus:border-[#185441] focus:ring-2 focus:ring-[#185441]/15"
                  />
                </label>
                <label className="grid gap-1.5 text-xs font-bold text-gray-700">
                  District *
                  <input
                    data-testid="input-join-district"
                    name="district"
                    required
                    placeholder="e.g. Nashik"
                    className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-normal outline-none transition focus:border-[#185441] focus:ring-2 focus:ring-[#185441]/15"
                  />
                </label>
                <label className="grid gap-1.5 text-xs font-bold text-gray-700">
                  Pincode *
                  <input
                    data-testid="input-join-pincode"
                    name="pincode"
                    required
                    pattern="\d{6}"
                    maxLength={6}
                    placeholder="422001"
                    className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-normal outline-none transition focus:border-[#185441] focus:ring-2 focus:ring-[#185441]/15"
                  />
                </label>
              </div>
              <button
                type="submit"
                className="imex-btn mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#185441] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_-10px_rgba(24,84,65,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#0e392d]"
              >
                Submit & Join <ArrowRight size={16} />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

function Button({
  children,
  href,
  onClick,
  secondary = false,
  type = "button",
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  secondary?: boolean;
  type?: "button" | "submit";
}) {
  const base =
    "focus-ring imex-btn inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-3 text-sm font-bold tracking-wide transition-all duration-300 hover:-translate-y-0.5";
  const primary =
    "bg-[#185441] text-white shadow-[0_12px_28px_-10px_rgba(24,84,65,0.45)] hover:bg-[#0e392d] hover:shadow-[0_18px_36px_-10px_rgba(14,57,45,0.5)]";
  const secondaryStyle =
    "border border-gray-200 bg-white text-[#185441] hover:border-[#185441] hover:bg-[#f0faf5]";
  const className = `${base} ${secondary ? secondaryStyle : primary}`;
  if (href)
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  return (
    <button type={type} onClick={onClick} className={className}>
      {children}
    </button>
  );
}

function Header({ onJoin: _onJoin }: { onJoin: () => void }) {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState(false);
  const [currency, setCurrency] = useState(false);
  const [location] = useLocation();
  const navServices = Object.entries(servicePages);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 shadow-[0_4px_18px_rgba(0,0,0,0.07)] backdrop-blur-xl">
      <div className="hidden border-b border-[#2a5c48] bg-linear-to-r from-[#0e392d] via-[#225f49] to-[#427b54] lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-[11px] font-semibold tracking-wide text-[#b8d4c4]">
          <div className="flex gap-5">
            <a data-testid="link-phone-top" href="tel:8668818668">
              +91 8668 81 8668
            </a>
            <a data-testid="link-email-top" href="mailto:connect@theimex.com">
              connect@theimex.com
            </a>
            <span className="flex items-center gap-1">
              <MapPin size={12} /> Pune, India
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <button
                data-testid="button-language"
                className="focus-ring"
                onClick={() => {
                  setLang(!lang);
                  setCurrency(false);
                }}
              >
                <Globe2 size={13} className="mr-1 inline" /> Select Language
              </button>
              {lang && (
                <div className="absolute right-16 top-6 z-50 w-40 rounded-xl border border-gray-200 bg-white p-1 shadow-xl">
                  {[
                    "English",
                    "Hindi",
                    "Marathi",
                    "Arabic",
                    "Spanish",
                    "French",
                    "Mandarin",
                    "German",
                  ].map((x) => (
                    <button
                      data-testid={`button-language-${x.toLowerCase()}`}
                      onClick={() => setLang(false)}
                      className="block w-full rounded-lg px-3 py-2 text-left text-xs hover:bg-gray-50"
                      key={x}
                    >
                      {x}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="relative">
              <button
                data-testid="button-currency"
                className="focus-ring"
                onClick={() => {
                  setCurrency(!currency);
                  setLang(false);
                }}
              >
                ₹ INR <ChevronDown size={12} className="ml-1 inline" />
              </button>
              {currency && (
                <div className="absolute right-0 top-6 z-50 w-52 rounded-xl border border-gray-200 bg-white p-3 shadow-xl">
                  <input
                    data-testid="input-currency-search"
                    className="mb-2 w-full rounded-lg border border-gray-200 bg-transparent px-2 py-1.5 text-xs outline-none"
                    placeholder="Search currency or country..."
                  />
                  {[
                    "INR — Indian Rupee",
                    "USD — US Dollar",
                    "EUR — Euro",
                    "GBP — British Pound",
                    "AED — UAE Dirham",
                  ].map((x) => (
                    <button
                      data-testid={`button-currency-${x.slice(0, 3).toLowerCase()}`}
                      onClick={() => setCurrency(false)}
                      className="block w-full rounded-lg px-2 py-1.5 text-left text-xs hover:bg-gray-50"
                      key={x}
                    >
                      {x}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-6">
        <Link
          data-testid="link-logo"
          href="/"
          className="group flex items-center"
        >
          <img
            src="/images/imex-logo.png"
            alt="IMEX Global Trade Infrastructure"
            className="h-16 w-auto object-contain md:h-18"
          />
        </Link>
        <nav className="hidden items-center gap-8 text-base font-semibold lg:flex">
          {[
            ["Home", "/"],
            ["About", "/about"],
          ].map(([label, path]) => (
            <Link
              data-testid={`link-nav-${label.toLowerCase()}`}
              href={path}
              className={`text-[16px] transition-colors hover:text-[#82430d] ${location === path ? "text-[#185441]" : "text-gray-700"}`}
              key={path}
            >
              {label}
            </Link>
          ))}
          <div className="group relative">
            <span className="flex cursor-default items-center gap-1 text-[16px] text-gray-700">
              Services <ChevronDown size={15} />
            </span>
            <div className="invisible absolute left-1/2 top-8 w-64 -translate-x-1/2 translate-y-2 rounded-2xl border border-gray-200 bg-white p-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              {navServices.map(([key, item]) => (
                <Link
                  data-testid={`link-service-${key}`}
                  href={`/services/${key}`}
                  className="block rounded-xl px-3 py-2 text-[14px] hover:bg-gray-50"
                  key={key}
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
          <Link
            data-testid="link-nav-imex-pro"
            href="/imex-pro"
            className="flex items-center gap-2 text-[16px] text-gray-700 hover:text-[#82430d]"
          >
            IMEX PRO{" "}
            <span className="rounded-full border border-[#82430d]/40 bg-[#fdf3e8] px-2 py-0.5 text-[10px] font-black text-[#82430d]">
              PRO
            </span>
          </Link>
        </nav>
        <div className="hidden lg:block">
          <Link
            href="/contact"
            className="imex-btn inline-flex items-center gap-2.5 rounded-full bg-[#185441] px-6 py-3.5 text-[15px] font-bold text-white shadow-[0_12px_28px_-10px_rgba(24,84,65,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#82430d]"
          >
            Get in Touch <ArrowRight size={17} />
          </Link>
        </div>
        <button
          data-testid="button-mobile-menu"
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 lg:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t border-gray-200 bg-white p-5 lg:hidden">
          <div className="grid gap-1">
            {[
              ["Home", "/"],
              ["About", "/about"],
              ["IMEX PRO", "/imex-pro"],
            ].map(([label, path]) => (
              <Link
                data-testid={`link-mobile-${label.toLowerCase().replace(" ", "-")}`}
                onClick={() => setOpen(false)}
                href={path}
                className="rounded-xl px-3 py-3 text-[16px] font-semibold hover:bg-gray-50"
                key={path}
              >
                {label}
              </Link>
            ))}
            <p className="px-3 pb-1 pt-4 text-xs font-bold uppercase tracking-widest text-gray-400">
              Services
            </p>
            {navServices.map(([key, item]) => (
              <Link
                data-testid={`link-mobile-service-${key}`}
                onClick={() => setOpen(false)}
                href={`/services/${key}`}
                className="rounded-xl px-3 py-2 text-[15px] hover:bg-gray-50"
                key={key}
              >
                {item.title}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="imex-btn mt-2 flex items-center justify-center gap-2 rounded-full bg-[#185441] px-5 py-3.5 text-[15px] font-bold text-white"
            >
              Get in Touch <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function Footer({ onJoin: _onJoin }: { onJoin: () => void }) {
  const links = [
    ["Home", "/"],
    ["About", "/about"],
    ["Import & Export", "/services/import-export"],
    ["Digital Solutions", "/services/digital-solutions"],
    ["IMEX PRO", "/imex-pro"],
    ["Contact", "/contact"],
  ];
  return (
    <footer className="mt-24 bg-(--sidebar) text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-6">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <img
                src="/images/imex-logo.png"
                alt="IMEX"
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            </div>
            <p className="max-w-sm text-sm leading-7 text-white/75">
              Connecting local expertise with global opportunity. Operating at
              the highest standards of international commerce across agriculture
              and digital services.
            </p>
            <div className="mt-5 grid gap-2 text-sm text-white/85">
              <a
                data-testid="link-footer-phone"
                href="tel:8668818668"
                className="transition-colors hover:text-white"
              >
                +91 8668 81 8668
              </a>
              <a
                data-testid="link-footer-email"
                href="mailto:connect@theimex.com"
                className="transition-colors hover:text-white"
              >
                connect@theimex.com
              </a>
              <span>India | Pune</span>
              <a
                data-testid="link-footer-instagram"
                href="https://instagram.com/theimex.co"
                className="transition-colors hover:text-white"
              >
                @theimex.co
              </a>
            </div>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 font-mono text-xs">
              <span className="font-semibold text-white/70">GSTIN:</span>
              <span className="font-bold tracking-wider text-white">
                27AAMFI3898Q1Z7
              </span>
            </div>
          </div>
          <div>
            <h3 className="mb-5 font-bold tracking-wide text-white">
              Quick Links
            </h3>
            <div className="grid gap-3 text-sm text-white/75">
              {links.map(([label, path]) => (
                <Link
                  data-testid={`link-footer-${label.toLowerCase().replaceAll(" ", "-")}`}
                  className="transition-colors hover:text-white"
                  href={path}
                  key={path}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-5 font-bold tracking-wide text-white">
              Credentials & Compliance
            </h3>
            <div className="grid gap-3">
              {[
                ["FOB Compliant", "Free on Board standard"],
                ["ISO Documentation", "Global standards"],
                ["APEDA Registered", "Agri-export authority"],
              ].map(([a, b]) => (
                <div className="border-l-2 border-white/40 pl-3" key={a}>
                  <p className="text-sm font-bold text-white">{a}</p>
                  <p className="mt-1 text-xs text-white/60">{b}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/20 pt-5 text-xs text-white/55 md:flex-row">
          <span>
            © 2026 IMEX Global Trade Infrastructure. All rights reserved.
          </span>
          <div className="flex gap-5">
            <a href="#" className="transition-colors hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Terms of Service
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Compliance
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

const globalProducts = [
  {
    name: "Cavendish Bananas (G9)",
    grade: "Cold-Chain Ready",
    markets: "Gulf · Middle East · Europe",
    tag: "FRESH PRODUCE",
  },
  {
    name: "Nashik Red Onions",
    grade: "Export Graded & Cured",
    markets: "Middle East · Southeast Asia · UK",
    tag: "ROOT VEGETABLE",
  },
  {
    name: "Nashik White Grapes",
    grade: "Residue Free · GlobalGAP",
    markets: "UK · Netherlands · Germany",
    tag: "FRESH FRUIT",
  },
  {
    name: "Bhagwa Pomegranates",
    grade: "High Brix ≥16 · Premium Arils",
    markets: "Europe · UAE · Southeast Asia",
    tag: "FRESH FRUIT",
  },
  {
    name: "1121 Basmati Rice",
    grade: "Extra Long · Aged 12 Months",
    markets: "Saudi Arabia · USA · Europe",
    tag: "GRAIN & CEREAL",
  },
  {
    name: "Premium Alphonso Mango",
    grade: "Vapour Heat Treated · GI Tagged",
    markets: "UK · USA · Gulf · Japan",
    tag: "SEASONAL EXPORT",
  },
  {
    name: "High-Curcumin Turmeric",
    grade: "Curcumin >3.5% · Lab Certified",
    markets: "North America · EU · Australia",
    tag: "SPICE & HERB",
  },
  {
    name: "Sanaa Green Chillies",
    grade: "Daily Air-Harvest · Chill Fresh",
    markets: "UK · Gulf Co-ops · Canada",
    tag: "FRESH VEGETABLE",
  },
  {
    name: "Dehydrated Onion Flakes",
    grade: "Food Grade · Industrial Quality",
    markets: "Germany · USA · Japan · South Korea",
    tag: "PROCESSED",
  },
  {
    name: "Cumin Seeds (Jeera)",
    grade: "Machine Cleaned · Sortex",
    markets: "USA · EU · Canada · Australia",
    tag: "SPICE & HERB",
  },
  {
    name: "Kesar Saffron Mangoes",
    grade: "GI Tagged · Aroma Grade",
    markets: "UK · UAE · USA",
    tag: "SEASONAL EXPORT",
  },
  {
    name: "Fresh Okra (Bhindi)",
    grade: "Tender Grade · Air-Freight",
    markets: "UK · Gulf · North America",
    tag: "FRESH VEGETABLE",
  },
];

function GlobalProductsSection() {
  const doubled = [...globalProducts, ...globalProducts];
  const tagColor = (tag: string) => {
    const browns = [
      "ROOT VEGETABLE",
      "GRAIN & CEREAL",
      "PROCESSED",
      "SPICE & HERB",
    ];
    return browns.includes(tag)
      ? "bg-[#fdf3e8] text-[#82430d] border border-[#82430d]/20"
      : "bg-[#e8f2bc] text-[#185441] border border-[#185441]/20";
  };
  return (
    <section className="border-y border-gray-200 bg-white py-16">
      <div className="mx-auto mb-10 max-w-7xl px-5 lg:px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[.22em] text-[#82430d]">
              <span className="h-1 w-6 rounded-full bg-[#82430d]" />
              Export Catalog
            </span>
            <h2 className="font-display text-4xl font-bold leading-tight tracking-[-0.04em] text-[#82430d] md:text-5xl lg:text-[3.5rem]">
              Products with{" "}
              <span className="italic text-[#185441]">Global</span> Potential
            </h2>
            <p className="mt-3 max-w-xl text-base leading-7 text-gray-500">
              High-demand agricultural produce and commodities primed for
              immediate international dispatch.
            </p>
          </div>
          <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.18em] text-gray-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#b9db61]" />
            High-Demand Export Corridors · IMEX Trade Network
          </span>
        </div>
      </div>

      <div className="products-marquee-track-outer relative py-4">
        <div className="products-marquee-fade-left" />
        <div className="products-marquee-fade-right" />
        <div className="products-marquee-track group flex w-max gap-4">
          {doubled.map((p, i) => {
            const isBrown = [
              "ROOT VEGETABLE",
              "GRAIN & CEREAL",
              "PROCESSED",
              "SPICE & HERB",
            ].includes(p.tag);
            const accentColor = isBrown ? "#82430d" : "#185441";
            const accentBg = isBrown
              ? "from-[#fdf8f2] to-[#fdf3e8]"
              : "from-[#f4fbf6] to-[#ecf7ef]";
            return (
              <div
                key={i}
                className={`products-marquee-card group flex w-72 shrink-0 flex-col justify-between rounded-2xl border border-gray-100 bg-linear-to-b ${accentBg} p-5 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_48px_-16px_rgba(24,84,65,0.22)]`}
                style={{ borderTop: `3px solid ${accentColor}` }}
              >
                <div>
                  <span
                    className={`mb-3 inline-block rounded-full px-3 py-1 font-mono text-[9px] font-extrabold uppercase tracking-[.2em] ${tagColor(p.tag)}`}
                  >
                    {p.tag}
                  </span>
                  <h3 className="font-display text-[17px] font-bold leading-snug tracking-[-0.04em] text-gray-900">
                    {p.name}
                  </h3>
                  <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-gray-100 bg-white/80 px-2.5 py-1">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ background: accentColor }}
                    />
                    <p className="text-[11px] font-semibold text-gray-500">
                      {p.grade}
                    </p>
                  </div>
                </div>
                <div className="mt-5 border-t border-gray-200/70 pt-4">
                  <p className="mb-2 font-mono text-[8px] font-bold uppercase tracking-[.2em] text-gray-400">
                    Export Corridors
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.markets.split(" · ").map((m) => (
                      <span
                        key={m}
                        className="rounded-md border border-gray-200 bg-white/90 px-2 py-0.5 font-mono text-[9px] font-bold text-gray-600 shadow-sm"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SectionIntro({
  badge,
  title,
  sub,
  center = false,
}: {
  badge: string;
  title: string;
  sub?: string;
  center?: boolean;
}) {
  return (
    <div
      className={`mb-10 ${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}
    >
      <span className="kicker-line mb-4 inline-flex items-center font-mono text-[11px] font-bold uppercase tracking-[.18em] text-[#82430d]">
        {badge}
      </span>
      <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-.045em] text-[#82430d] md:text-[3.6rem]">
        {title}
      </h2>
      {sub && <p className="mt-5 text-base leading-7 text-gray-500">{sub}</p>}
    </div>
  );
}

function Hero({
  title,
  subtitle,
  primary,
  onJoin,
  secondary,
  secondaryId,
}: {
  title: string;
  subtitle: string;
  primary: string;
  onJoin: () => void;
  secondary?: string;
  secondaryId?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-gray-200 bg-white">
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#b9db61]/12 blur-3xl" />
      <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[#fdf3e8] blur-3xl" />
      <div className="mx-auto max-w-7xl px-5 py-24 lg:px-6 lg:py-32">
        <div className="relative max-w-3xl">
          <span className="mb-4 inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[.2em] text-[#82430d]">
            IMEX Global Trade Infrastructure
          </span>
          <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-[#185441] md:text-6xl">
            {title}
          </h1>
          <p className="mt-5 text-base leading-8 text-gray-600 md:text-lg">
            {subtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button onClick={onJoin}>
              {primary} <ArrowRight size={17} />
            </Button>
            {secondary && (
              <Button href={secondaryId ?? "/contact"} secondary>
                {secondary}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function HomePage({ onJoin }: { onJoin: () => void }) {
  return (
    <>
      <Meta
        title="Home"
        description="Cross-border trade execution, direct farm-to-port agriculture exports, and enterprise trade software."
      />
      <Hero
        title="Connecting Indian Growers & Trade to Global Markets"
        subtitle="End-to-end import/export facilitation, cold-chain agro sourcing, and custom trade tech."
        primary="Join IMEX Network"
        onJoin={onJoin}
        secondary="Explore Services"
        secondaryId="/services/import-export"
      />
      <GlobalProductsSection />
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-6">
        <SectionIntro
          badge="Capabilities"
          title="Built for Global Commerce"
          sub="Four pillars designed for exporters, growers, and international buyers."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.path}
                href={s.path}
                className="group rounded-2xl border border-gray-200 bg-white p-6 transition hover:border-[#185441] hover:shadow-md"
              >
                <div className="mb-4 inline-flex rounded-xl bg-[#f0faf5] p-3 text-[#185441]">
                  <Icon size={20} />
                </div>
                <h3 className="font-display text-xl font-bold text-gray-900 group-hover:text-[#185441]">
                  {s.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#82430d]">
                  {s.subtitle}
                </p>
                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {s.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}

function ServiceDetailPage({ onJoin }: { onJoin: () => void }) {
  const { slug } = useParams<{ slug: string }>();
  const data = slug ? servicePages[slug] : undefined;
  if (!data) return <NotFound />;
  return (
    <>
      <Meta title={data.title} description={data.subtitle} />
      <Hero
        title={data.title}
        subtitle={data.subtitle}
        primary={data.cta}
        onJoin={onJoin}
      />
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-6">
        <SectionIntro
          badge={data.highlight}
          title={data.heading}
          sub={data.intro}
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-gray-200 bg-white p-6"
            >
              <h3 className="font-display text-lg font-bold text-[#185441]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-14 rounded-2xl border border-gray-200 bg-[#f9fbf9] p-8 text-center">
          <h3 className="font-display text-2xl font-bold text-[#185441]">
            {data.bottom}
          </h3>
          <p className="mt-2 text-sm text-gray-600">{data.bottomSub}</p>
          <div className="mt-6 flex justify-center">
            <Button onClick={onJoin}>
              {data.cta} <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

export function App() {
  const [joinOpen, setJoinOpen] = useState(false);

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter>
            <div className="min-h-screen bg-white text-gray-900">
              <Header onJoin={() => setJoinOpen(true)} />
              <main>
                <Switch>
                  <Route path="/">
                    {() => <HomePage onJoin={() => setJoinOpen(true)} />}
                  </Route>
                  <Route path="/services/:slug">
                    {() => (
                      <ServiceDetailPage onJoin={() => setJoinOpen(true)} />
                    )}
                  </Route>
                  <Route path="/about">
                    {() => <HomePage onJoin={() => setJoinOpen(true)} />}
                  </Route>
                  <Route path="/imex-pro">
                    {() => <HomePage onJoin={() => setJoinOpen(true)} />}
                  </Route>
                  <Route path="/contact">
                    {() => <HomePage onJoin={() => setJoinOpen(true)} />}
                  </Route>
                  <Route>{NotFound}</Route>
                </Switch>
              </main>
              <Footer onJoin={() => setJoinOpen(true)} />
              {joinOpen && <JoinModal close={() => setJoinOpen(false)} />}
              <Toaster />
            </div>
          </WouterRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
