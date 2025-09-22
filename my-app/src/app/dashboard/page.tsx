"use client";

import React, { useState } from "react";
import axios from "axios";

export default function DashboardPage() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    currency: "USD",
    type: "Apartment",
    status: "available",
    streetAddress: "", // Changed from streetNumber
    city: "",
    state: "",
    zipCode: "",
    country: "",
    bedrooms: "",
    bathrooms: "",
    sqft: "", // Changed from squareFootage
    yearBuilt: "", // Added missing field
    parkingSpaces: "", // Added missing field
    lotSize: "", // Added missing field
    latitude: "",
    longitude: "",
    amenities: "", // Added for comma-separated amenities
  });

  const [images, setImages] = useState<FileList | null>(null);
  const [loading, setLoading] = useState(false);

  // handle text/select input change
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle multiple images
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImages(e.target.files);
    }
  };

  // submit property
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.title ||
      !formData.description ||
      !formData.price ||
      !formData.sqft ||
      !formData.bedrooms ||
      !formData.bathrooms ||
      !formData.streetAddress ||
      !formData.city ||
      !formData.state ||
      !formData.zipCode ||
      !formData.country ||
      !formData.latitude ||
      !formData.longitude ||
      !images ||
      images.length === 0
    ) {
      alert("Please fill in all required fields and upload images.");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("You must login first before creating a property.");
        return;
      }

      setLoading(true);

      const payload = new FormData();

      // Basic property info
      payload.append("title", formData.title);
      payload.append("description", formData.description);
      payload.append("price", formData.price);
      payload.append("currency", formData.currency);
      payload.append("type", formData.type);
      payload.append("status", formData.status);

      // Address
      payload.append("address.street", formData.streetAddress);
      payload.append("address.city", formData.city);
      payload.append("address.state", formData.state);
      payload.append("address.zipCode", formData.zipCode);
      payload.append("address.country", formData.country);

      // Features (all required by backend)
      payload.append("features.bedrooms", formData.bedrooms);
      payload.append("features.bathrooms", formData.bathrooms);
      payload.append("features.sqft", formData.sqft);
      
      // Optional features
      if (formData.yearBuilt) payload.append("features.yearBuilt", formData.yearBuilt);
      if (formData.parkingSpaces) payload.append("features.parkingSpaces", formData.parkingSpaces);
      if (formData.lotSize) payload.append("features.lotSize", formData.lotSize);

      // Location (GeoJSON format)
      payload.append("location.type", "Point");
      payload.append("location.coordinates[0]", formData.longitude);
      payload.append("location.coordinates[1]", formData.latitude);

      // Amenities (convert comma-separated string to array)
      if (formData.amenities.trim()) {
        const amenitiesArray = formData.amenities.split(',').map(a => a.trim()).filter(a => a);
        amenitiesArray.forEach((amenity, index) => {
          payload.append(`amenities[${index}]`, amenity);
        });
      }

      // Images
      if (images) {
        Array.from(images).forEach((file) => {
          payload.append("images", file);
        });
      }

      const res = await axios.post(
        process.env.NEXT_PUBLIC_API_BASE_URL + "/properties",
        payload,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data.success) {
        alert("Property added successfully!");
        console.log("Created Property:", res.data);

        // reset form
        setFormData({
          title: "",
          description: "",
          price: "",
          currency: "USD",
          type: "Apartment",
          status: "available",
          streetAddress: "",
          city: "",
          state: "",
          zipCode: "",
          country: "",
          bedrooms: "",
          bathrooms: "",
          sqft: "",
          yearBuilt: "",
          parkingSpaces: "",
          lotSize: "",
          latitude: "",
          longitude: "",
          amenities: "",
        });
        setImages(null);
        
        // Reset file input
        const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
      }
    } catch (err: any) {
      console.error("Full error:", err.response?.data || err.message);

      const backendErrors = err.response?.data?.errors;
      if (backendErrors && Array.isArray(backendErrors)) {
        const messages = backendErrors.map((e: any) => e.message).join("\n");
        alert(`Failed:\n${messages}`);
      } else {
        alert(
          `Failed: ${
            err.response?.data?.message || "Validation failed, check inputs"
          }`
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-10 bg-white rounded-2xl shadow-xl">
      <h1 className="text-4xl font-extrabold mb-8 text-indigo-600 flex items-center gap-2">
        Add New Property
      </h1>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        {/* Property Details */}
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">
            Property Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="title"
              placeholder="Property Title (10-100 chars)"
              value={formData.title}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg text-black"
              required
            />
            <input
              type="number"
              name="price"
              placeholder="Price"
              value={formData.price}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg text-black"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <input
              type="number"
              name="sqft"
              placeholder="Square Footage"
              value={formData.sqft}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg text-black"
              required
            />
            <select
              name="currency"
              value={formData.currency}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg text-black"
            >
              <option value="USD">USD</option>
              <option value="PKR">PKR</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
              <option value="INR">INR</option>
            </select>
          </div>

          <textarea
            name="description"
            placeholder="Description (50-2000 chars)"
            value={formData.description}
            onChange={handleChange}
            className="border border-gray-300 p-3 rounded-lg w-full mt-4 text-black"
            rows={4}
            required
          ></textarea>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg text-black"
            >
              <option value="House">House</option>
              <option value="Apartment">Apartment</option>
              <option value="Condo">Condo</option>
              <option value="Villa">Villa</option>
              <option value="Townhouse">Townhouse</option>
              <option value="Land">Land</option>
              <option value="Commercial">Commercial</option>
              <option value="Office">Office</option>
              <option value="Other">Other</option>
            </select>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg text-black"
            >
              <option value="available">Available</option>
              <option value="sold">Sold</option>
              <option value="rented">Rented</option>
              <option value="pending">Pending</option>
            </select>
          </div>
        </div>

        {/* Address */}
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">Address</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="streetAddress"
              placeholder="Street Address"
              value={formData.streetAddress}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg text-black"
              required
            />
            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg text-black"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <input
              type="text"
              name="state"
              placeholder="State"
              value={formData.state}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg text-black"
              required
            />
            <input
              type="text"
              name="zipCode"
              placeholder="Zip Code"
              value={formData.zipCode}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg text-black"
              required
            />
            <input
              type="text"
              name="country"
              placeholder="Country"
              value={formData.country}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg text-black"
              required
            />
          </div>
        </div>

        {/* Features */}
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="number"
              name="bedrooms"
              placeholder="Bedrooms"
              value={formData.bedrooms}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg text-black"
              required
              min="0"
            />
            <input
              type="number"
              name="bathrooms"
              placeholder="Bathrooms"
              value={formData.bathrooms}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg text-black"
              required
              min="0"
              step="0.5"
            />
            <input
              type="number"
              name="yearBuilt"
              placeholder="Year Built (optional)"
              value={formData.yearBuilt}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg text-black"
              min="1800"
              max={new Date().getFullYear() + 2}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <input
              type="number"
              name="parkingSpaces"
              placeholder="Parking Spaces (optional)"
              value={formData.parkingSpaces}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg text-black"
              min="0"
            />
            <input
              type="number"
              name="lotSize"
              placeholder="Lot Size (sq ft, optional)"
              value={formData.lotSize}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg text-black"
              min="0"
            />
          </div>
        </div>

        {/* Location */}
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">Location</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="number"
              step="any"
              name="latitude"
              placeholder="Latitude"
              value={formData.latitude}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg text-black"
              required
            />
            <input
              type="number"
              step="any"
              name="longitude"
              placeholder="Longitude"
              value={formData.longitude}
              onChange={handleChange}
              className="border border-gray-300 p-3 rounded-lg text-black"
              required
            />
          </div>
        </div>

        {/* Amenities */}
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">Amenities</h2>
          <input
            type="text"
            name="amenities"
            placeholder="Enter amenities separated by commas (e.g., Swimming Pool, Gym, Garden)"
            value={formData.amenities}
            onChange={handleChange}
            className="border border-gray-300 p-3 rounded-lg w-full text-black"
          />
          <p className="text-gray-500 text-sm mt-1">
            Separate multiple amenities with commas
          </p>
        </div>

        {/* Images */}
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-2xl font-semibold mb-2 text-gray-700">Images</h2>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageChange}
            className="border border-gray-300 p-3 rounded-lg w-full"
            required
          />
          <p className="text-gray-500 text-sm mt-1">
            Upload Property Images (you can select multiple)
          </p>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="col-span-1 md:col-span-2 bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition-all duration-300 shadow-md disabled:opacity-50"
        >
          {loading ? "Saving..." : "Add Property"}
        </button>
      </form>
    </div>
  );
}