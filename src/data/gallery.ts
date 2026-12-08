export type GalleryCategory =
  | "All Facilities"
  | "Cold Storage"
  | "Dry Warehouse"
  | "Warehouse Operations"
  | "Loading & Unloading"
  | "Industrial Infrastructure";

export interface GalleryPhoto {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All Facilities">;
  caption: string;
  image: string;
  aspect: "wide" | "tall" | "standard";
  isSamplePlaceholder?: boolean;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All Facilities",
  "Cold Storage",
  "Dry Warehouse",
  "Warehouse Operations",
  "Loading & Unloading",
  "Industrial Infrastructure",
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "main-complex-exterior",
    title: "Zhonglian Main Warehouse Complex",
    category: "Industrial Infrastructure",
    caption:
      "Primary warehouse facade featuring numbered loading bays 01–08, freight yard apron, and corporate office wing.",
    image: "/images/warehouse-exterior.jpg",
    aspect: "wide",
  },
  {
    id: "cold-storage-chamber",
    title: "Insulated Cold Storage Chamber",
    category: "Cold Storage",
    caption:
      "Temperature-controlled storage hall with thermal wall panels and galvanized high-bay racking (sample facility image).",
    image: "/images/cold-storage-interior.jpg",
    aspect: "standard",
    isSamplePlaceholder: true,
  },
  {
    id: "dry-warehouse-aisles",
    title: "High-Bay Dry Warehouse Racking",
    category: "Dry Warehouse",
    caption:
      "Organized ambient storage hall with selective steel pallet racks and clear forklift aisles (sample facility image).",
    image: "/images/dry-warehouse-racks.jpg",
    aspect: "tall",
    isSamplePlaceholder: true,
  },
  {
    id: "container-bay-loading",
    title: "Container Loading & Bay Operations",
    category: "Loading & Unloading",
    caption:
      "Active 40-foot shipping container positioned at the warehouse loading bay for scheduled cargo turnaround.",
    image: "/images/loading-bay-operations.jpg",
    aspect: "standard",
  },
  {
    id: "forklift-pallet-handling",
    title: "Forklift & Inventory Handling",
    category: "Warehouse Operations",
    caption:
      "Warehouse operations team coordinating pallet elevation and rack placement in the dry storage zone (sample facility image).",
    image: "/images/forklift-operations.jpg",
    aspect: "standard",
    isSamplePlaceholder: true,
  },
  {
    id: "frozen-goods-vault",
    title: "Frozen Goods Storage Zone",
    category: "Cold Storage",
    caption:
      "Heavy insulated freezer doors and palletized frozen food storage handled by cold-room operators (sample facility image).",
    image: "/images/frozen-goods-storage.jpg",
    aspect: "tall",
    isSamplePlaceholder: true,
  },
  {
    id: "container-staging-yard",
    title: "Exterior Container Staging Yard",
    category: "Industrial Infrastructure",
    caption:
      "Paved heavy-duty container yard providing secure staging capacity for inbound and outbound international freight.",
    image: "/images/container-yard.jpg",
    aspect: "standard",
  },
  {
    id: "indoor-dock-staging",
    title: "Indoor Loading Dock & Staging Lanes",
    category: "Loading & Unloading",
    caption:
      "Numbered dock doors and marked pallet staging bays preparing outbound shipments for dispatch (sample facility image).",
    image: "/images/loading-dock-interior.jpg",
    aspect: "wide",
    isSamplePlaceholder: true,
  },
  {
    id: "pallet-racking-density",
    title: "Wrapped Commercial Pallet Racking",
    category: "Dry Warehouse",
    caption:
      "Multi-tier selective racking holding shrink-wrapped commercial goods with clearly labeled bay locations (sample facility image).",
    image: "/images/pallet-racking-close.jpg",
    aspect: "standard",
    isSamplePlaceholder: true,
  },
  {
    id: "distribution-complex-overview",
    title: "Integrated Distribution Park Overview",
    category: "Dry Warehouse",
    caption:
      "Elevated view of multi-bay industrial warehousing infrastructure and freight traffic lanes (sample facility image).",
    image: "/images/distribution-hub-aerial.jpg",
    aspect: "standard",
    isSamplePlaceholder: true,
  },
];
