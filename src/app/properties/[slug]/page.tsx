"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { FEATURED_PROPERTIES } from "@/data/properties";
import { Badge } from "@/components/ui/brand-badge";
import { ContactForm } from "@/components/forms/ContactForm";
import { formatCurrency } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";

export default function PropertyDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const property = FEATURED_PROPERTIES.find((p) => p.slug === slug);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-32">
        <div className="text-center">
          <h1 className="font-display text-4xl text-ink mb-4">Property Not Found</h1>
          <p className="text-ink-soft mb-8">
            The property you are looking for may have been sold or removed.
          </p>
          <Link href="/properties" className="text-forest hover:underline font-medium">
            ← Return to properties
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 lg:pt-40 min-h-screen">
      <div className="content-wrap mb-24">
        <Link
          href="/properties"
          className="inline-flex items-center gap-2 text-stone hover:text-forest transition-colors mb-8 text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" /> Back to listings
        </Link>

        {/* Hero Image */}
        <div className="w-full h-[50vh] md:h-[70vh] rounded-[var(--radius-xl)] overflow-hidden relative mb-12">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute top-6 left-6 flex gap-2">
            <Badge variant={property.status === "For Sale" ? "success" : "warning"}>
              {property.status}
            </Badge>
            {property.tag && <Badge variant="brass">{property.tag}</Badge>}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-7">
            <div className="mb-12 border-b border-stone-light pb-12">
              <h1 className="font-display text-4xl md:text-6xl text-ink mb-4">{property.title}</h1>
              <p className="text-xl text-stone mb-8">{property.location}</p>

              <div className="flex flex-wrap gap-8 md:gap-16">
                <div>
                  <div className="text-stone text-sm uppercase tracking-widest mb-1">Price</div>
                  <div className="font-display text-3xl text-ink">{formatCurrency(property.price)}</div>
                </div>
                <div className="flex gap-8 md:gap-12 text-ink">
                  <div>
                    <div className="text-stone text-sm uppercase tracking-widest mb-1">Beds</div>
                    <div className="font-display text-3xl">{property.beds}</div>
                  </div>
                  <div>
                    <div className="text-stone text-sm uppercase tracking-widest mb-1">Baths</div>
                    <div className="font-display text-3xl">{property.baths}</div>
                  </div>
                  <div>
                    <div className="text-stone text-sm uppercase tracking-widest mb-1">Sq.Ft.</div>
                    <div className="font-display text-3xl">{property.sqft.toLocaleString()}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="prose prose-lg text-ink-soft font-body max-w-none">
              <h3 className="font-display text-2xl text-ink mb-4">About this property</h3>
              <p>
                An exceptional opportunity to acquire a deeply significant property in one of
                Charleston&apos;s most coveted locations. This remarkably preserved residence
                perfectly balances historic architectural integrity with modern livability.
              </p>
              <p>
                Available properties at this price point rarely appear on the open market — and when
                they do, they typically trade within weeks. Our team is available to arrange a private
                showing at your earliest convenience.
              </p>
            </div>
          </div>

          {/* Sidebar: Contact Form */}
          <div className="lg:col-span-5">
            <div className="bg-paper-dim rounded-[var(--radius-xl)] p-8 border border-stone-light sticky top-28">
              <h3 className="font-display text-2xl text-ink mb-2">Enquire about this property</h3>
              <p className="text-ink-soft text-sm mb-8">
                We respond personally to every inquiry — never a queue or auto-reply.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
