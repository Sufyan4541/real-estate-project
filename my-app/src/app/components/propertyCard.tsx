// app/components/PropertyCard.tsx
"use client";

import React from "react";
import Link from "next/link";

interface ImageObj {
  url?: string;
  publicId?: string;
  isPrimary?: boolean;
  id?: string;
  _id?: string;
}

interface Address {
  street?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
}

interface Features {
  bedrooms?: number;
  bathrooms?: number;
  sqft?: number;
  yearBuilt?: number;
  parkingSpaces?: number;
}

interface Property {
  _id?: string;
  id?: string;
  title?: string;
  price?: number;
  currency?: string;
  address?: Address;
  fullAddress?: string;
  images?: ImageObj[];
  primaryImage?: ImageObj;
  features?: Features;
}

export default function PropertyCard({ property }: { property: Property }) {
  // Choose image: primaryImage -> first images item -> fallback
  const imageUrl =
    property.primaryImage?.url ||
    property.images?.[0]?.url ||
    "/placeholder.jpg";

  // Prefer fullAddress if backend provided it, otherwise build address string
  const addressString =
    property.fullAddress ||
    [
      property.address?.street,
      property.address?.city,
      property.address?.state,
      property.address?.zipCode,
      property.address?.country,
    ]
      .filter(Boolean)
      .join(", ");

  // bedrooms/bathrooms might be under features
  const bedrooms = property.features?.bedrooms ?? "-";
  const bathrooms = property.features?.bathrooms ?? "-";

  // map currency to symbol (simple)
  const currencySymbol = property.currency === "USD" ? "$" : property.currency ?? "";

  return (
    <Link href={`/property/${property._id || property.id}`} className="block">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
        <div className="relative h-48 w-full bg-gray-100">
          <img
            src={imageUrl}
            alt={property.title ?? "Property image"}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = "/placeholder.jpg";
            }}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-4">
          <h2 className="text-lg font-bold text-gray-900 truncate">
            {property.title ?? "Untitled Property"}
          </h2>

          <p className="text-sm text-gray-500">{addressString}</p>

          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-xl font-bold text-blue-600">
              {currencySymbol}
              {property.price !== undefined ? property.price.toLocaleString() : "-"}
            </span>

            <div className="flex items-center gap-4 text-sm text-gray-700">
              <span>{bedrooms} Beds</span>
              <span>{bathrooms} Baths</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
