"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { propertyData } from "@/propertyData/DummyData";
import dynamic from "next/dynamic";

// Dynamically import the Map component to prevent server-side rendering issues
const Map = dynamic(() => import("@/app/components/Map"), {
  ssr: false,
});

interface Review {
  rating: number;
  text: string;
}

export default function Page() {
  const { id } = useParams();
  const property = propertyData.find((p) => p.id === Number(id));

  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [submittedReviews, setSubmittedReviews] = useState<Review[]>([]);
  const [message, setMessage] = useState<{
    text: string;
    type: "success" | "error" | "info" | null;
  }>({ text: "", type: null });

  const showMessage = (text: string, type: "success" | "error" | "info") => {
    setMessage({ text, type });
    setTimeout(() => {
      setMessage({ text: "", type: null });
    }, 3000);
  };

  const handleSubmit = () => {
    if (!reviewText || rating === 0) {
      showMessage("Please provide both a rating and a review.", "error");
      return;
    }

    setSubmittedReviews([...submittedReviews, { rating, text: reviewText }]);
    showMessage("Review submitted successfully!", "success");

    setRating(0);
    setHoverRating(0);
    setReviewText("");
  };

  if (!property) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
        <div className="text-center text-xl text-gray-700">
          Property not found.
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 sm:p-10">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
        <div className="relative h-64 sm:h-96 w-full">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="sm:flex sm:justify-between sm:items-baseline">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
              {property.title}
            </h1>
            <p className="mt-2 sm:mt-0 text-3xl font-bold text-blue-600">
              ${property.price.toLocaleString()}
            </p>
          </div>

          <p className="mt-1 text-lg text-gray-600">{property.address}</p>

          <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium text-gray-700">
            <span className="flex items-center gap-1">
              <span className="text-blue-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </span>
              {property.bedrooms} Beds
            </span>
            <span className="flex items-center gap-1">
              <span className="text-blue-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM8 12a1 1 0 100 2h4a1 1 0 100-2H8z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
              {property.bathrooms} Baths
            </span>
            <span className="flex items-center gap-1">
              <span className="text-blue-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M5 4a1 1 0 00-1 1v10a1 1 0 001 1h10a1 1 0 001-1V5a1 1 0 00-1-1H5zM4 5a3 3 0 013-3h6a3 3 0 013 3v10a3 3 0 01-3 3H7a3 3 0 01-3-3V5z" />
                </svg>
              </span>
              {property.sqft} sqft
            </span>
            <span className="flex items-center gap-1">
              <span className="text-blue-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM9 9a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
              {property.type}
            </span>
          </div>

          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Description
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {property.description}
            </p>
          </div>

          {/* Only render the Amenities section if amenities exist */}
          {property.amenities && property.amenities.length > 0 && (
            <div className="mt-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Amenities
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-gray-700">
                {property.amenities.map((amenity, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <span className="text-green-500">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                    {amenity}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Map section added here */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Location</h2>
            <div className="w-full rounded-lg shadow-lg overflow-hidden h-96">
              <Map lat={property.latitude} lng={property.longitude} />
            </div>
          </div>

          {/* Review and Rating Section */}
          <div className="mt-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Leave a Review
            </h3>

            <div className="flex justify-start gap-1 text-2xl mb-4 cursor-pointer">
              {[...Array(5)].map((_, i) => {
                const starValue = i + 1;
                return (
                  <span
                    key={i}
                    onClick={() => setRating(starValue)}
                    onMouseEnter={() => setHoverRating(starValue)}
                    onMouseLeave={() => setHoverRating(0)}
                    className={`transition-colors duration-200 ${
                      starValue <= (hoverRating || rating)
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }`}
                  >
                    ★
                  </span>
                );
              })}
            </div>

            <textarea
              className="w-full p-3 text-sm border border-gray-300 rounded-lg resize-y min-h-[80px] mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              placeholder="Write your review..."
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
            />

            <button
              className="w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition"
              onClick={handleSubmit}
            >
              Submit Review
            </button>

            <div className="mt-6 space-y-4">
              <h4 className="text-lg font-semibold text-gray-800">
                Reviews ({submittedReviews.length})
              </h4>
              {submittedReviews.map((review, idx) => (
                <div
                  key={idx}
                  className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm"
                >
                  <div className="flex items-center text-lg">
                    <span className="text-yellow-400">
                      {"★".repeat(review.rating)}
                    </span>
                    <span className="text-gray-300">
                      {"★".repeat(5 - review.rating)}
                    </span>
                  </div>
                  <div className="mt-2 text-sm text-gray-700">
                    {review.text}
                  </div>
                </div>
              ))}
              {submittedReviews.length === 0 && (
                <p className="text-gray-500 text-center text-sm">
                  No reviews yet.
                </p>
              )}
            </div>
          </div>

          <div className="mt-10 text-center">
            <button
              onClick={() =>
                showMessage("Contact agent functionality coming soon!", "info")
              }
              className="px-8 py-4 font-bold text-lg rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50 transition"
            >
              Contact Agent
            </button>
          </div>
        </div>
      </div>

      {/* Message Box */}
      {message.text && (
        <div
          className={`fixed bottom-4 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full text-white shadow-lg z-50 transition-all duration-300
          ${
            message.type === "success"
              ? "bg-green-500"
              : message.type === "error"
              ? "bg-red-500"
              : "bg-blue-500"
          }`}
        >
          {message.text}
        </div>
      )}
    </div>
  );
}
