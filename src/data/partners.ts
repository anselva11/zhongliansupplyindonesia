export interface DemoPartner {
  id: string;
  name: string;
  sector: string;
  code: string;
  logo: string;
  url?: string;
}

export const DEMO_PARTNERS: DemoPartner[] = [
  {
    id: "global-expor-indonesia",
    name: "GLOBAL EXPOR INDONESIA",
    sector: "Export-Import & Ocean Freight",
    code: "GEI",
    logo: "/logos/global-expor-indonesia.png",
    url: "https://globalexporindonesia.com",
  },
  {
    id: "partner-1",
    name: "PACIFIC HARVEST FOODS",
    sector: "Cold Chain",
    code: "PHF",
    logo: "/logos/partner-1.svg",
  },
  {
    id: "partner-2",
    name: "EASTGATE INDUSTRIAL MFG",
    sector: "Manufacturing",
    code: "EIM",
    logo: "/logos/partner-2.svg",
  },
  {
    id: "partner-3",
    name: "MERIDIAN TRADE GROUP",
    sector: "Import / Export",
    code: "MTG",
    logo: "/logos/partner-3.svg",
  },
  {
    id: "partner-4",
    name: "NORTHSTAR COLD LOGISTICS",
    sector: "Frozen Goods",
    code: "NCL",
    logo: "/logos/partner-4.svg",
  },
  {
    id: "partner-5",
    name: "CONTINENTAL RETAIL SUPPLY",
    sector: "Distribution",
    code: "CRS",
    logo: "/logos/partner-5.svg",
  },
  {
    id: "partner-6",
    name: "HARBORLINE COMMERCIAL",
    sector: "Freight & Goods",
    code: "HLC",
    logo: "/logos/partner-6.svg",
  },
];
