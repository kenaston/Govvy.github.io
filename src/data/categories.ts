import type { Category, CategoryId } from "./types";

export const categories: Category[] = [
  {
    id: "saving-money",
    name: "Saving Money",
    tagline: "Put cash back in your pocket",
    description:
      "Programs that lower your everyday costs — help buying a home, food assistance, utility and phone discounts, tax exemptions, and free tax filing.",
    icon: "savings",
    accent: "#1f9d6b",
  },
  {
    id: "food",
    name: "Food & Nutrition",
    tagline: "Help putting food on the table",
    description:
      "Food assistance for families, children, seniors, and people with low incomes — from SNAP and WIC to free summer meals for kids.",
    icon: "nutrition",
    accent: "#e07a3f",
  },
  {
    id: "health",
    name: "Health & Medical",
    tagline: "Care you can afford",
    description:
      "Low-cost and free health coverage, clinics, prescription savings, mental health support, and the public health services in your community.",
    icon: "health",
    accent: "#d65780",
  },
  {
    id: "housing",
    name: "Housing & Utilities",
    tagline: "Keep a roof overhead",
    description:
      "Down-payment assistance, rent and energy bill help, weatherization, storm-hardening grants, and protection from foreclosure.",
    icon: "housing",
    accent: "#3a7ca5",
  },
  {
    id: "disability",
    name: "Disability Services",
    tagline: "Independence and access",
    description:
      "Free specialized phones, relay services, vocational rehabilitation, services for the blind, and support for Floridians with disabilities.",
    icon: "accessibility",
    accent: "#5f6caf",
  },
  {
    id: "family",
    name: "Family & Children",
    tagline: "Support for growing families",
    description:
      "Free pre-K, child care subsidies, child support services, healthy-start programs, and adoption and foster care.",
    icon: "family",
    accent: "#c1574b",
  },
  {
    id: "seniors",
    name: "Seniors & Elder Care",
    tagline: "Aging well in Florida",
    description:
      "The Elder Helpline, free insurance counseling, in-home support, caregiver help, and long-term care planning.",
    icon: "seniors",
    accent: "#9c6644",
  },
  {
    id: "jobs",
    name: "Jobs & Career",
    tagline: "Find work and build skills",
    description:
      "Reemployment assistance, free job placement, training, and career centers across the state.",
    icon: "jobs",
    accent: "#2a9d8f",
  },
  {
    id: "education",
    name: "Education",
    tagline: "Learning at every age",
    description:
      "Scholarships, prepaid college plans, state financial aid, adult education, and GED programs.",
    icon: "education",
    accent: "#6a4c93",
  },
  {
    id: "legal",
    name: "Legal & Consumer Help",
    tagline: "Know and protect your rights",
    description:
      "Consumer protection, free and low-cost legal aid, fraud and scam reporting, and help resolving complaints.",
    icon: "legal",
    accent: "#577590",
  },
  {
    id: "veterans",
    name: "Veterans & Military",
    tagline: "Earned benefits and support",
    description:
      "Benefits assistance, property-tax breaks, employment help, and services for veterans and their families.",
    icon: "veterans",
    accent: "#4d5c3f",
  },
  {
    id: "transportation",
    name: "Transportation",
    tagline: "Getting around the state",
    description:
      "Driver licenses and tags, toll savings, disabled parking permits, and rides for people who can't drive.",
    icon: "transportation",
    accent: "#3d6b8e",
  },
  {
    id: "business",
    name: "Business & Licensing",
    tagline: "Start and run a business",
    description:
      "Register a business, get professional and occupational licenses, and find small-business support.",
    icon: "business",
    accent: "#7d6608",
  },
  {
    id: "safety",
    name: "Safety & Disaster",
    tagline: "Be ready, stay safe",
    description:
      "Emergency preparedness, the 2-1-1 help line, abuse hotlines, and storm recovery resources.",
    icon: "safety",
    accent: "#bc4b51",
  },
  {
    id: "civic",
    name: "Civic & Records",
    tagline: "Documents and democracy",
    description:
      "Register to vote, request birth and death certificates, and access public records.",
    icon: "civic",
    accent: "#4c6e8a",
  },
];

export const categoryMap: Record<CategoryId, Category> = Object.fromEntries(
  categories.map((c) => [c.id, c]),
) as Record<CategoryId, Category>;
