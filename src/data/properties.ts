export type Property = {
  slug: string; title: string; location: string; price: number;
  status: "For Sale" | "Under Contract" | "Sold"; beds: number; baths: number; sqft: number;
  image: string; tag?: string;
};
export const FEATURED_PROPERTIES: Property[] = [
  { slug: "the-battery-residence", title: "The Battery Residence", location: "South of Broad, Charleston", price: 4250000, status: "For Sale", beds: 5, baths: 6, sqft: 6200, image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80&auto=format&fit=crop", tag: "Waterfront" },
  { slug: "wraggborough-carriage-house", title: "Wraggborough Carriage House", location: "Wraggborough, Charleston", price: 2180000, status: "For Sale", beds: 3, baths: 4, sqft: 3400, image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80&auto=format&fit=crop", tag: "Historic" },
  { slug: "sullivans-island-retreat", title: "Sullivan's Island Retreat", location: "Sullivan's Island", price: 5980000, status: "Under Contract", beds: 6, baths: 7, sqft: 7100, image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80&auto=format&fit=crop", tag: "Oceanfront" },
  { slug: "cannonborough-loft", title: "Cannonborough Loft", location: "Cannonborough-Elliottborough", price: 1450000, status: "For Sale", beds: 2, baths: 2, sqft: 1980, image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80&auto=format&fit=crop", tag: "Design-Forward" },
];