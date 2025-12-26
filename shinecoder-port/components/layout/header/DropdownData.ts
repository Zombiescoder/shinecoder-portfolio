// Import product icons
import DudecrmIcon from "@/assets/home/Ourproduct/Dudecrm.svg";
import DudeHotelIcon from "@/assets/home/Ourproduct/Dude Hotel.svg";
import RetailoIcon from "@/assets/home/Ourproduct/Dude.svg";
import SmartDhabaIcon from "@/assets/home/Ourproduct/smartdhaba.svg";
import KaroDealIcon from "@/assets/home/Ourproduct/karodeal.svg";
import ScoolexIcon from "@/assets/home/Ourproduct/scoolex.svg";
import BillwalaIcon from "@/assets/home/Ourproduct/Billwala.svg";
import DawaFoxIcon from "@/assets/home/Ourproduct/dawafox.svg";

// Helper function to get SVG source
const getSvgSrc = (src: any): string => {
  if (typeof src === "string") return src;
  if (src?.src) return src.src;
  if (src?.default) return src.default;
  return "";
};

export interface DropdownItem {
  icon: string;
  title: string;
  description: string;
  color?: string;
  url: string;
}

export interface DropdownData {
  title: string;
  url?: string;
  items: DropdownItem[];
}

export const dropdownData: Record<string, DropdownData> = {
  business: {
    title: "Business Management",
    url: "/business-management",
    items: [
      {
        icon: getSvgSrc(DudecrmIcon),
        title: "Dude CRM",
        description: "Complete customer relationship management solution",
        color: "",
        url: "/business-management/dude-crm-software",
      },
      {
        icon: getSvgSrc(DudeHotelIcon),
        title: "Dude Hotel",
        description: "Comprehensive hotel management system",
        color: "",
        url: "/business-management/hotel-management",
      },
      {
        icon: getSvgSrc(RetailoIcon),
        title: "Retailo POS",
        description: "Advanced retail point of sale system",
        color: "",
        url: "/business-management/retail-pos-system",
      },
      {
        icon: getSvgSrc(SmartDhabaIcon),
        title: "Smart Dhaba",
        description: "Restaurant management and ordering system",
        color: "",
        url: "/business-management/smart-dhaba",
      },
      {
        icon: getSvgSrc(KaroDealIcon),
        title: "Karo Deal",
        description: "Single vendor e-commerce platform",
        color: "",
        url: "/business-management/single-vendor-ecommerce",
      },
      {
        icon: getSvgSrc(ScoolexIcon),
        title: "Scoolex",
        description: "School management and education platform",
        color: "",
        url: "/business-management/scoolex",
      },
      {
        icon: getSvgSrc(BillwalaIcon),
        title: "Billwala",
        description: "Invoice and billing management system",
        color: "",
        url: "/business-management/billwala",
      },
      {
        icon: getSvgSrc(DawaFoxIcon),
        title: "Dawa Fox",
        description: "Pharmacy and medical management system",
        color: "",
        url: "/business-management/erp-system",
      },
    ],
  },
  saas: {
    title: "SaaS Solutions",
    url: "/saas",
    items: [
      {
        icon: getSvgSrc(DudecrmIcon),
        title: "Cloud CRM",
        description: "Complete customer relationship management in the cloud.",
        color: "bg-brand-secondary",
        url: "/saas/cloud-crm",
      },
      {
        icon: getSvgSrc(DudecrmIcon),
        title: "Analytics Dashboard",
        description: "Real-time business analytics and reporting platform.",
        color: "bg-brand-primary",
        url: "/saas/analytics-dashboard",
      },
      {
        icon: getSvgSrc(DudecrmIcon),
        title: "AI Assistant",
        description: "Intelligent automation and workflow management.",
        color: "bg-brand-secondary",
        url: "/saas/ai-assistant",
      },
      {
        icon: getSvgSrc(DudecrmIcon),
        title: "Mobile App",
        description: "Cross-platform mobile applications for your business.",
        color: "bg-brand-primary",
        url: "/saas/mobile-app",
      },
      {
        icon: getSvgSrc(DudecrmIcon),
        title: "Security Suite",
        description: "Enterprise-grade security and compliance tools.",
        color: "bg-brand-secondary",
        url: "/saas/security-suite",
      },
      {
        icon: getSvgSrc(DudecrmIcon),
        title: "Growth Platform",
        description: "Scalable solutions for growing businesses.",
        color: "bg-brand-primary",
        url: "/saas/growth-platform",
      },
      {
        icon: getSvgSrc(DudecrmIcon),
        title: "Integration Hub",
        description: "Connect all your tools and services seamlessly.",
        color: "bg-brand-secondary",
        url: "/saas/integration-hub",
      },
      {
        icon: getSvgSrc(DudecrmIcon),
        title: "Project Management",
        description: "Complete project tracking and team collaboration.",
        color: "bg-brand-primary",
        url: "/saas/project-management",
      },
    ],
  },
  ecommerce: {
    title: "E-commerce Solutions",
    items: [
      {
        icon: getSvgSrc(KaroDealIcon),
        title: "Multi-Vendor Marketplace",
        description: "Build your own Amazon-like marketplace platform.",
        color: "bg-brand-secondary",
        url: "/ecommerce/multi-vendor-marketplace",
      },
      {
        icon: getSvgSrc(KaroDealIcon),
        title: "Single Store",
        description: "Complete e-commerce solution for single businesses.",
        color: "bg-brand-primary",
        url: "/ecommerce/single-store",
      },
      {
        icon: getSvgSrc(KaroDealIcon),
        title: "Mobile Commerce",
        description: "Mobile-first shopping experience for customers.",
        color: "bg-brand-secondary",
        url: "/ecommerce/mobile-commerce",
      },
      {
        icon: getSvgSrc(KaroDealIcon),
        title: "Payment Gateway",
        description: "Secure payment processing and financial management.",
        color: "bg-brand-primary",
        url: "/ecommerce/payment-gateway",
      },
      {
        icon: getSvgSrc(KaroDealIcon),
        title: "Inventory Management",
        description: "Smart inventory tracking and order fulfillment.",
        color: "bg-brand-primary",
        url: "/ecommerce/inventory-management",
      },
      {
        icon: getSvgSrc(KaroDealIcon),
        title: "Shipping Solutions",
        description: "Integrated shipping and delivery management.",
        color: "bg-brand-secondary",
        url: "/ecommerce/shipping-solutions",
      },
      {
        icon: getSvgSrc(KaroDealIcon),
        title: "Analytics & Reports",
        description: "Comprehensive sales and customer analytics.",
        color: "bg-brand-secondary",
        url: "/ecommerce/analytics-reports",
      },
      {
        icon: getSvgSrc(KaroDealIcon),
        title: "Marketing Tools",
        description: "Advanced marketing and customer engagement tools.",
        color: "bg-brand-primary",
        url: "/ecommerce/marketing-tools",
      },
    ],
  },
  company: {
    title: "Our Company",
    items: [
      {
        icon: getSvgSrc(DudecrmIcon),
        title: "Blog",
        description:
          "Latest insights, tutorials, and industry news from our team.",
        color: "",
        url: "/company/blog",
      },
      {
        icon: getSvgSrc(DudecrmIcon),
        title: "News",
        description:
          "Company updates, product announcements, and industry trends.",
        color: "",
        url: "/company/news",
      },
      {
        icon: getSvgSrc(DudecrmIcon),
        title: "Support",
        description:
          "Get help with our products and services from our expert team.",
        color: "",
        url: "/company/support",
      },
      {
        icon: getSvgSrc(DudecrmIcon),
        title: "Legal Info",
        description:
          "Terms of service, privacy policy, and legal documentation.",
        color: "",
        url: "/company/legal",
      },
      {
        icon: getSvgSrc(DudecrmIcon),
        title: "Tech Stack",
        description:
          "Technologies and frameworks we use to build amazing solutions.",
        color: "",
        url: "/company/tech-stack",
      },
      {
        icon: getSvgSrc(DudecrmIcon),
        title: "About Us",
        description:
          "Learn more about our mission, vision, and company culture.",
        color: "",
        url: "/company/about",
      },
      {
        icon: getSvgSrc(DudecrmIcon),
        title: "Client Stories",
        description:
          "Real feedback and testimonials from businesses we've worked with.",
        color: "",
        url: "/company/client-stories",
      },
    ],
  },
};
