"use client";

import React, { useState, ChangeEvent } from "react";

interface Listing {
  type: string;
  price: string;
  image: string;
}

export default function Page() {
  const [propertyType, setPropertyType] = useState<string>("");
  const [price, setPrice] = useState<string>("");
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [listings, setListings] = useState<Listing[]>([]);

  const handleAddListing = () => {
    if (!propertyType || !price || !imagePreview) {
      alert("Please fill in all fields and upload an image.");
      return;
    }

    const newListing: Listing = {
      type: propertyType,
      price,
      image: imagePreview,
    };

    setListings([...listings, newListing]);

    setPropertyType("");
    setPrice("");
    setImage(null);
    setImagePreview(null);
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl rounded-xl bg-white p-8 shadow-2xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Add New Listing
        </h1>

        <div className="mb-8 p-6 border border-gray-200 rounded-lg shadow-sm">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Property Type
            </label>
            <select
              className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
            >
              <option value="">-- Select Type --</option>
              <option value="1 BHK Apartment">1 BHK Apartment</option>
              <option value="2 BHK Apartment">2 BHK Apartment</option>
              <option value="3 BHK Apartment">3 BHK Apartment</option>
              <option value="House">House</option>
              <option value="Plot">Plot</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Price (in PKR)
            </label>
            <input
              type="number"
              className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter price"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Image
            </label>
            <input
              type="file"
              accept="image/*"
              className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 transition"
              onChange={handleImageChange}
            />
            {imagePreview && (
              <div className="mt-4">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded-lg shadow-md"
                />
              </div>
            )}
          </div>

          <button
            className="w-full bg-green-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition"
            onClick={handleAddListing}
          >
            Add Listing
          </button>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Current Listings
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {listings.map((listing, index) => (
            <div
              key={index}
              className="bg-gray-100 p-4 rounded-lg shadow-sm border border-gray-200"
            >
              <img
                src={listing.image}
                alt={listing.type}
                className="w-full h-48 object-cover rounded-lg mb-3"
              />
              <h3 className="text-lg font-semibold text-gray-800">
                {listing.type}
              </h3>
              <p className="text-gray-600">PKR {listing.price}</p>
            </div>
          ))}
          {listings.length === 0 && (
            <p className="text-gray-500 text-center col-span-full">
              No listings added yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
