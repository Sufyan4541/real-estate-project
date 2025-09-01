"use client";

import React, { useState } from "react";
import PropertyCard from "@/app/components/propertyCard"; // Import the new component

const propertyData = [
  {
    id: 1,
    title: "Luxury Villa with Ocean View",
    address: "123 Coastal Drive, Malibu, CA 90265",
    price: 1200000,
    bedrooms: 5,
    bathrooms: 4,
    sqft: 3500,
    type: "House",
    image:
      "https://images.unsplash.com/photo-1560518883-ce0926715f36?q=80&w=1978&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    location: { lat: 34.0384, lng: -118.7798 },
    description:
      "A stunning villa with panoramic ocean views, located in the heart of Malibu. The property features an open-concept living space, state-of-the-art kitchen, and a private infinity pool overlooking the Pacific Ocean.",
    amenities: ["Ocean View", "Infinity Pool", "Gated Community", "Smart Home"],
  },
  {
    id: 2,
    title: "Downtown Loft with City Views",
    address: "456 Urban Ave, New York, NY 10001",
    price: 750000,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1800,
    type: "Apartment",
    image:
      "https://images.unsplash.com/photo-1570129477492-45e88414995b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    location: { lat: 40.7128, lng: -74.006 },
    description:
      "A modern loft in a bustling downtown neighborhood. This loft boasts floor-to-ceiling windows with incredible city views, a chef's kitchen, and a spacious master suite.",
    amenities: ["City View", "Gym", "Concierge", "Pet-friendly"],
  },
  {
    id: 3,
    title: "Cozy Suburban Family Home",
    address: "789 Green St, Austin, TX 78704",
    price: 450000,
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2200,
    type: "House",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    location: { lat: 30.2672, lng: -97.7431 },
    description:
      "A charming family home in a quiet, friendly neighborhood. The home has a large backyard, a modern kitchen, and is perfect for a growing family.",
    amenities: ["Large Backyard", "Community Pool", "Fireplace", "Playground"],
  },
  {
    id: 4,
    title: "Beachfront Condo",
    address: "101 Ocean Blvd, Miami, FL 33139",
    price: 950000,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1500,
    type: "Apartment",
    image:
      "https://images.unsplash.com/photo-1502672260266-9c1777b37d40?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    location: { lat: 25.7617, lng: -80.1918 },
    description:
      "Experience luxury living with this beautiful beachfront condo. The unit offers direct beach access, stunning views of the ocean, and access to a private gym.",
    amenities: ["Beach Access", "Ocean View", "Gym", "Balcony"],
  },
];

export default function Page() {
  const [filterType, setFilterType] = useState("");
  // ... other state and functions

  return (
    <div>
      {/* ... filters and other UI ... */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
        {propertyData.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
}
