export interface WarehousingService {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  highlights: string[];
  suitableIndustries: string[];
  image: string;
  imageAlt: string;
  configurableNote: string;
}

export const HOME_SERVICE_PILLARS: WarehousingService[] = [
  {
    id: "cold-storage",
    code: "01",
    title: "ICE & COLD STORAGE WAREHOUSE",
    shortTitle: "Ice & Cold Storage",
    summary:
      "Specialized cold storage facilities designed to accommodate temperature-sensitive products and maintain appropriate storage conditions.",
    description:
      "Dedicated cold-chain warehouse chambers engineered with insulated paneling, controlled thermal zones, and disciplined receiving protocols for perishable and frozen cargo.",
    highlights: [
      "Frozen Product Storage",
      "Temperature-Controlled Storage",
      "Cold Chain Handling",
      "Food & Beverage Storage",
    ],
    suitableIndustries: [
      "Frozen Food & Seafood",
      "Beverage & Dairy",
      "Agricultural Produce",
      "Cold-Chain Importers",
    ],
    image: "/images/cold-storage-interior.jpg",
    imageAlt:
      "Industrial cold storage warehouse interior with insulated wall panels and galvanized steel pallet racks",
    configurableNote:
      "Temperature zones and chamber allocations are configured per client product requirements upon facility inspection.",
  },
  {
    id: "dry-warehouse",
    code: "02",
    title: "DRY WAREHOUSE",
    shortTitle: "Dry Warehouse",
    summary:
      "Reliable dry warehousing facilities for businesses requiring organized storage, inventory handling, and goods management.",
    description:
      "High-clearance ambient storage facilities equipped with heavy-duty selective pallet racking, wide forklift aisles, and structured receiving and dispatch bays.",
    highlights: [
      "General Goods Storage",
      "Industrial Product Storage",
      "Commercial Goods Storage",
      "Palletized Storage",
      "Loading & Unloading",
    ],
    suitableIndustries: [
      "Manufacturing & Raw Materials",
      "Consumer & Retail Goods",
      "Industrial Components",
      "Import & Export Cargo",
    ],
    image: "/images/dry-warehouse-racks.jpg",
    imageAlt:
      "Large dry warehouse interior with high-bay industrial pallet racks and clean concrete aisles",
    configurableNote:
      "Pallet positions, rack configurations, and handling schedules are structured to match cargo dimensions and turnover.",
  },
  {
    id: "customized-solutions",
    code: "03",
    title: "CUSTOMIZED WAREHOUSING SOLUTIONS",
    shortTitle: "Customized Solutions",
    summary:
      "Flexible warehousing arrangements tailored to business requirements, storage volumes, operational needs, and partnership agreements.",
    description:
      "Structured B2B storage programs enabling companies to secure dedicated warehouse wings or scalable shared capacity backed by long-term operational cooperation.",
    highlights: [
      "Dedicated Warehouse Space",
      "Shared Warehouse Facilities",
      "Long-Term Storage Agreements",
      "Business-to-Business Storage Solutions",
    ],
    suitableIndustries: [
      "National & Regional Distributors",
      "International Trading Companies",
      "Contract Manufacturers",
      "Retail Chains",
    ],
    image: "/images/loading-dock-interior.jpg",
    imageAlt:
      "Indoor warehouse staging and loading dock area with numbered bay doors and wrapped pallets",
    configurableNote:
      "Space allocation, contract duration, and operational SLAs are finalized directly through partnership agreements.",
  },
];

export const ALL_SERVICES: WarehousingService[] = [
  HOME_SERVICE_PILLARS[0],
  HOME_SERVICE_PILLARS[1],
  {
    id: "general-goods-storage",
    code: "03",
    title: "GENERAL GOODS STORAGE",
    shortTitle: "General Goods Storage",
    summary:
      "Organized, secure ambient warehousing for packaged commercial inventory, boxed freight, and non-perishable merchandise.",
    description:
      "Designed for importers, wholesalers, and commercial distributors needing clean, well-ventilated storage bays with systematic lot separation and straightforward inbound/outbound dispatch.",
    highlights: [
      "Structured Pallet & Bulk Floor Storage",
      "Clean, Weather-Protected Facility Envelope",
      "Lot & Batch Physical Segregation",
      "Scheduled Inbound & Outbound Dispatch",
    ],
    suitableIndustries: [
      "Wholesale Trade",
      "Packaged Consumer Goods",
      "E-Commerce Fulfillment Bulk",
      "Commercial Packaging",
    ],
    image: "/images/forklift-operations.jpg",
    imageAlt:
      "Forklift operator placing wrapped general goods pallets onto industrial warehouse steel racking",
    configurableNote:
      "Configurable storage footprint for seasonal volume shifts or steady year-round inventory.",
  },
  {
    id: "dedicated-warehouse",
    code: "04",
    title: "DEDICATED WAREHOUSE SOLUTIONS",
    shortTitle: "Dedicated Warehouse Solutions",
    summary:
      "Exclusive warehouse zones or standalone facility allocations reserved for a single corporate partner's supply chain.",
    description:
      "Built for enterprises with consistent high-volume storage needs that require controlled access, dedicated loading bays, custom racking layouts, and committed warehouse personnel.",
    highlights: [
      "Exclusive Facility Zone Allocation",
      "Dedicated Loading & Unloading Bays",
      "Tailored Racking & Floor Layout",
      "Multi-Year B2B Lease & Service Structure",
    ],
    suitableIndustries: [
      "Large-Scale Manufacturers",
      "Regional Distribution Hubs",
      "Industrial Equipment Suppliers",
      "Anchor Retail Accounts",
    ],
    image: "/images/warehouse-exterior.jpg",
    imageAlt:
      "Zhonglian Supply Chain international warehouse complex exterior with numbered loading docks",
    configurableNote:
      "Square meterage, bay allocation, and exclusivity terms are arranged per bespoke corporate agreement.",
  },
  {
    id: "shared-warehouse",
    code: "05",
    title: "SHARED WAREHOUSE SOLUTIONS",
    shortTitle: "Shared Warehouse Solutions",
    summary:
      "Cost-effective multi-client warehouse operations allowing businesses to pay for the pallet space and handling they require.",
    description:
      "Ideal for growing importers, trading companies, and seasonal distributors seeking reliable industrial infrastructure without committing to an entire standalone building.",
    highlights: [
      "Flexible Pallet-Based Space Utilization",
      "Scalable Capacity for Seasonal Demand",
      "Shared Industrial Racking & Dock Access",
      "Predictable B2B Storage Cooperation",
    ],
    suitableIndustries: [
      "Importers & Exporters",
      "Growing Brand Distributors",
      "Trading Houses",
      "Seasonal Merchandise Suppliers",
    ],
    image: "/images/frozen-goods-storage.jpg",
    imageAlt:
      "Organized multi-row industrial storage racking and pallet handling operations",
    configurableNote:
      "Minimum pallet commitments and contract flexibility are tailored during onboarding.",
  },
  {
    id: "handling-distribution-support",
    code: "06",
    title: "WAREHOUSE HANDLING & DISTRIBUTION SUPPORT",
    shortTitle: "Handling & Distribution Support",
    summary:
      "Reliable container devanning, palletization, cross-dock staging, and outbound loading coordination.",
    description:
      "Our on-site operations teams support smooth cargo flow from container arrival at the yard through pallet inspection, staging, and loading onto outbound transport fleets.",
    highlights: [
      "Container Loading & Unloading (20ft / 40ft)",
      "Palletizing, Shrink-Wrapping & Staging",
      "Cross-Dock Cargo Transfer Support",
      "Yard & Dock Scheduling Coordination",
    ],
    suitableIndustries: [
      "Freight & Shipping Partners",
      "Cross-Border Traders",
      "Regional Wholesalers",
      "Port-Linked Distributors",
    ],
    image: "/images/loading-bay-operations.jpg",
    imageAlt:
      "Container truck positioned at warehouse loading bay during active cargo handling operations",
    configurableNote:
      "Handling scope is defined strictly according to agreed operational procedures and cargo type.",
  },
];
