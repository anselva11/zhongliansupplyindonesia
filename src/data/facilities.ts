export interface FacilityItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  specs: {
    label: string;
    value: string;
  }[];
}

export const HOME_FACILITY_HIGHLIGHTS: FacilityItem[] = [
  {
    id: "cold-storage-facilities",
    title: "Cold Storage Facilities",
    subtitle: "Temperature-Controlled Chambers",
    description:
      "Insulated cold storage rooms engineered for frozen and chilled goods requiring consistent environmental control and clean separation.",
    image: "/images/cold-storage-interior.jpg",
    imageAlt: "Cold storage warehouse interior with insulated paneling and high-bay racks",
    specs: [
      { label: "Facility Type", value: "Insulated Cold & Freezer Chambers" },
      { label: "Temperature Spec", value: "[Editable: Target °C Range Placeholder]" },
    ],
  },
  {
    id: "dry-storage-facilities",
    title: "Dry Storage Facilities",
    subtitle: "High-Clearance Ambient Warehousing",
    description:
      "Spacious, weather-protected dry warehouses designed for organized palletized and bulk commercial storage across industries.",
    image: "/images/dry-warehouse-racks.jpg",
    imageAlt: "Industrial dry warehouse interior with tall steel pallet racks",
    specs: [
      { label: "Floor Area", value: "[Editable: Total Sq. Meters Placeholder]" },
      { label: "Clear Height", value: "[Editable: Eave Height Placeholder]" },
    ],
  },
  {
    id: "loading-unloading-areas",
    title: "Loading & Unloading Areas",
    subtitle: "Dock Bays & Container Apron",
    description:
      "Numbered dock-level loading bays and wide paved truck aprons supporting smooth container trucks, trailers, and dispatch turnaround.",
    image: "/images/loading-dock-interior.jpg",
    imageAlt: "Warehouse indoor loading dock doors with staging area",
    specs: [
      { label: "Dock Bays", value: "[Editable: Number of Dock Doors Placeholder]" },
      { label: "Container Yard", value: "20ft / 40ft Container Staging Apron" },
    ],
  },
  {
    id: "warehouse-storage-racks",
    title: "Warehouse Storage Racks",
    subtitle: "Industrial Selective Racking",
    description:
      "Heavy-duty structural steel pallet racking configured for safe vertical density, forklift accessibility, and clear aisle flow.",
    image: "/images/forklift-operations.jpg",
    imageAlt: "Industrial forklift placing pallet onto steel warehouse racks",
    specs: [
      { label: "Racking System", value: "Heavy-Duty Selective Pallet Racks" },
      { label: "Capacity", value: "[Editable: Total Pallet Positions Placeholder]" },
    ],
  },
  {
    id: "distribution-handling-areas",
    title: "Distribution & Handling Areas",
    subtitle: "Staging & Container Yard Operations",
    description:
      "Dedicated indoor staging lanes and an expansive exterior container yard facilitating inspection, sorting, and outbound loading.",
    image: "/images/container-yard.jpg",
    imageAlt: "Exterior paved container yard with stacked shipping containers",
    specs: [
      { label: "Operations", value: "Inbound Staging, Sorting & Dispatch" },
      { label: "Location", value: "MM2100, Cikarang, West Java" },
    ],
  },
];

export const FACILITIES_PAGE_SHOWCASE: FacilityItem[] = [
  {
    id: "warehouse-exterior",
    title: "Warehouse Exterior",
    subtitle: "Main Industrial Complex & Corporate Wing",
    description:
      "Purpose-built industrial warehouse complex featuring wide concrete maneuvering aprons, numbered loading dock bays, perimeter fencing, and an integrated corporate operations office.",
    image: "/images/warehouse-exterior.jpg",
    imageAlt: "Exterior view of Zhonglian Supply Chain Co., Ltd. warehouse building and loading docks",
    specs: [
      { label: "Site Location", value: "MM2100, Cikarang, West Java" },
      { label: "Total Site Area", value: "[Editable: Land & Building Footprint]" },
      { label: "Access", value: "[Editable: Highway / Port Proximity]" },
    ],
  },
  {
    id: "cold-storage-area",
    title: "Cold Storage Area",
    subtitle: "Insulated Chilled & Frozen Storage Rooms",
    description:
      "Dedicated cold-chain warehouse chambers constructed with high-density insulated thermal panels, sealed freezer doors, and galvanized racking for food, beverage, and temperature-sensitive goods.",
    image: "/images/frozen-goods-storage.jpg",
    imageAlt: "Cold storage chamber with insulated freezer door and palletized frozen goods",
    specs: [
      { label: "Chamber Zones", value: "[Editable: Chilled & Frozen Zone Spec]" },
      { label: "Pallet Capacity", value: "[Editable: Cold Storage Capacity]" },
      { label: "Certification", value: "[Editable: Verified Quality / Cold Certifications]" },
    ],
  },
  {
    id: "dry-storage-area",
    title: "Dry Storage Area",
    subtitle: "Ambient General & Industrial Cargo Halls",
    description:
      "Clean, dry, high-bay warehousing halls built to protect commercial inventory, packaged manufacturing inputs, and bulk palletized shipments from weather and moisture.",
    image: "/images/dry-warehouse-racks.jpg",
    imageAlt: "Dry storage warehouse hall with organized pallet racks",
    specs: [
      { label: "Storage Floor", value: "[Editable: Dry Storage Area Spec]" },
      { label: "Floor Load", value: "[Editable: Tons / Sq. Meter Spec]" },
      { label: "Clearance", value: "[Editable: Ceiling Clear Height]" },
    ],
  },
  {
    id: "loading-docks",
    title: "Loading Docks",
    subtitle: "Multi-Bay Freight Receiving & Dispatch",
    description:
      "Elevated loading docks equipped with overhead sectional doors, protective dock shelters, and generous staging lanes for simultaneous container loading and unloading.",
    image: "/images/loading-dock-interior.jpg",
    imageAlt: "Interior loading dock corridor with staged pallets and open dock doors",
    specs: [
      { label: "Dock Count", value: "[Editable: Active Loading Bays]" },
      { label: "Equipment", value: "Dock Levelers & Container Ramp Access" },
      { label: "Truck Yard", value: "Heavy Trailer Turning & Staging Apron" },
    ],
  },
  {
    id: "warehouse-racking-systems",
    title: "Warehouse Racking Systems",
    subtitle: "Engineered Pallet Density & Aisle Safety",
    description:
      "Industrial steel selective pallet racking designed for safe reach-truck and counterbalance forklift operations, systematic bay numbering, and rapid pallet retrieval.",
    image: "/images/forklift-operations.jpg",
    imageAlt: "Forklift operating between high-bay steel warehouse storage racks",
    specs: [
      { label: "Rack Type", value: "Selective & Heavy-Duty Pallet Racking" },
      { label: "Pallet Standard", value: "[Editable: Supported Pallet Dimensions]" },
      { label: "Safety", value: "Marked Aisles & Rack Load Signage" },
    ],
  },
  {
    id: "handling-operational-areas",
    title: "Handling & Operational Areas",
    subtitle: "Container Yard & Active Cargo Turnaround",
    description:
      "Expansive paved container yard and covered bay apron enabling smooth container staging, truck marshaling, cargo inspection, and coordinated B2B distribution.",
    image: "/images/loading-bay-operations.jpg",
    imageAlt: "Container haulage truck positioned at warehouse loading bay",
    specs: [
      { label: "Yard Operations", value: "Container Staging & Bay Dispatch" },
      { label: "Container Handling", value: "20ft & 40ft Shipping Containers" },
      { label: "Facility Overview", value: "[Editable: Yard Dimensions Placeholder]" },
    ],
  },
];
