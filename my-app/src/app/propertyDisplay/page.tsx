"use client";

import React, { useEffect, useState } from "react";
import PropertyCard from "@/app/components/propertyCard"; // Import the card
import axios from "axios";

export default function Page() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        // ✅ Fetch from your backend
        const res = await axios.get(
          process.env.NEXT_PUBLIC_API_BASE_URL + "/properties"
        );

        if (res.data.success) {
          setProperties(res.data.data.properties); // backend sends { data: { properties: [...] } }
        } else {
          setError("Failed to load properties");
        }
      } catch (err) {
        setError("Error fetching properties: " + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  if (loading) return <p className="p-4">Loading properties...</p>;
  if (error) return <p className="p-4 text-red-500">{error}</p>;

  return (
    <div>
      {/* ✅ Display properties from backend */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
        {properties.length > 0 ? (
          properties.map((property) => (
            <PropertyCard key={property._id} property={property} />
          ))
        ) : (
          <p>No properties found</p>
        )}
      </div>
    </div>
  );
}
