"use client";

import React, { useState } from "react";

interface Review {
  rating: number;
  text: string;
}

export default function Page() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [submittedReviews, setSubmittedReviews] = useState<Review[]>([]);

  const handleSubmit = () => {
    if (!reviewText || rating === 0) {
      alert("Please provide both a rating and a review.");
      return;
    }

    setSubmittedReviews([...submittedReviews, { rating, text: reviewText }]);

    setRating(0);
    setHoverRating(0);
    setReviewText("");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-2xl">
        <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
          Leave a Review
        </h3>

        <div className="flex justify-center gap-1 text-2xl mb-4 cursor-pointer">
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
          className="w-full p-3 text-sm border border-gray-300 rounded-lg resize-y min-h-[80px] mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
          placeholder="Write your review..."
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
        />

        <button
          className="w-full bg-green-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition"
          onClick={handleSubmit}
        >
          Submit Review
        </button>

        <div className="mt-6 space-y-4">
          {submittedReviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-gray-100 p-4 rounded-lg border border-gray-200 shadow-sm"
            >
              <div className="flex items-center text-lg">
                <span className="text-yellow-400">
                  {"★".repeat(review.rating)}
                </span>
                <span className="text-gray-300">
                  {"★".repeat(5 - review.rating)}
                </span>
              </div>
              <div className="mt-2 text-sm text-gray-700">{review.text}</div>
            </div>
          ))}
          {submittedReviews.length === 0 && (
            <p className="text-gray-500 text-center text-sm">No reviews yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
