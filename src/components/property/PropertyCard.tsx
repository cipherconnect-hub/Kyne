"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Property } from "@/data/properties";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/brand-badge";

export function PropertyCard({ property }: { property: Property }) {
  return (
    <Link href={`/properties/${property.slug}`} className="group block h-full">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] mb-5">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge variant={property.status === "For Sale" ? "success" : "warning"}>
            {property.status}
          </Badge>
          {property.tag && <Badge variant="brass">{property.tag}</Badge>}
        </div>
        <div className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <ArrowUpRight className="w-4 h-4 text-ink" />
        </div>
      </div>

      <div>
        <h3 className="font-display text-xl text-ink mb-1 group-hover:text-forest transition-colors">
          {property.title}
        </h3>
        <p className="text-stone text-sm mb-3">{property.location}</p>
        <div className="flex items-center justify-between">
          <span className="font-display text-lg text-ink">{formatCurrency(property.price)}</span>
          <div className="flex items-center gap-3 text-stone text-sm">
            <span>{property.beds} bd</span>
            <span className="w-1 h-1 rounded-full bg-stone/40" />
            <span>{property.baths} ba</span>
            <span className="w-1 h-1 rounded-full bg-stone/40" />
            <span>{property.sqft.toLocaleString()} sf</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
