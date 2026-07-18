"use client";
import { useState, useMemo } from "react";
import { FEATURED_PROPERTIES } from "@/data/properties";
import { PropertyCard } from "@/components/property/PropertyCard";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { CtaBlock } from "@/components/sections/CtaBlock";
import { Input } from "@/components/ui/brand-input";
import { Search } from "lucide-react";

export default function PropertiesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredProperties = useMemo(() => {
    return FEATURED_PROPERTIES.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.location.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "All" || p.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  return (
    <div className="pt-32 lg:pt-40 min-h-screen flex flex-col">
      <div className="content-wrap flex-1 mb-24">
        <SectionHeader
          eyebrow="Portfolio"
          heading="Properties worth a second look."
          description="A curated selection of our current listings and exclusive off-market opportunities."
          className="mb-16"
        />

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone" />
            <Input
              placeholder="Search by neighborhood or property name..."
              className="pl-12"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="h-12 rounded-[var(--radius-md)] border border-stone-light bg-transparent px-4 text-sm focus-visible:outline-none focus-visible:border-forest"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="For Sale">For Sale</option>
            <option value="Under Contract">Under Contract</option>
            <option value="Sold">Sold</option>
          </select>
        </div>

        {/* Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.slug} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-paper-dim rounded-[var(--radius-xl)]">
            <h3 className="font-display text-2xl text-ink mb-2">No properties found</h3>
            <p className="text-ink-soft">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </div>

      <CtaBlock
        heading="Tell us what you're looking for."
        description="Many of our best properties never hit the open market. Share your requirements and we'll notify you of off-market matches."
        secondaryCta=""
      />
    </div>
  );
}
