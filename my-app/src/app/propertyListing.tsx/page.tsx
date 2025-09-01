"use client";

import React, { useState, useEffect } from "react";

// The following variables are provided by the hosting environment.
// DO NOT CHANGE them.
const appId = typeof __app_id !== "undefined" ? __app_id : "default-app-id";
const firebaseConfig = JSON.parse(
  typeof __firebase_config !== "undefined" ? __firebase_config : "{}"
);
const initialAuthToken =
  typeof __initial_auth_token !== "undefined" ? __initial_auth_token : null;

// A simple custom message box component
const Message = ({ message, onClose }) => {
  if (!message) return null;
  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
      <div className="relative p-5 border w-96 shadow-lg rounded-md bg-white">
        <div>
          <div className="text-center">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Notification
            </h3>
            <div className="mt-2 px-7 py-3">
              <p className="text-sm text-gray-500">{message}</p>
            </div>
            <div className="items-center px-4 py-3">
              <button
                id="ok-btn"
                onClick={onClose}
                className="px-4 py-2 bg-green-500 text-white text-base font-medium rounded-md w-full shadow-sm hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Component for a single property listing card
const PropertyCard = ({ property }) => (
  <div className="bg-white p-4 rounded-xl shadow-md border border-gray-200 transform hover:scale-105 transition-transform duration-300">
    <img
      src={property.image}
      alt={property.type}
      className="w-full h-48 object-cover rounded-lg mb-4"
    />
    <h3 className="text-lg font-bold text-gray-800">{property.type}</h3>
    <p className="text-gray-600 font-semibold mt-1">PKR {property.price}</p>
  </div>
);

// Main App Component with Page Routing
export default function App() {
  const [currentPage, setCurrentPage] = useState("home"); // 'home', 'buyer', 'seller'
  const [userId, setUserId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  // State to hold Firebase services
  const [firebaseServices, setFirebaseServices] = useState({
    app: null,
    auth: null,
    db: null,
  });
  const [isFirebaseLoaded, setIsFirebaseLoaded] = useState(false);

  // Load Firebase services dynamically from CDN
  useEffect(() => {
    const loadFirebase = async () => {
      try {
        const [appModule, authModule, firestoreModule] = await Promise.all([
          import("https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js"),
          import("https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js"),
          import(
            "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js"
          ),
        ]);
        const app = appModule.initializeApp(firebaseConfig);
        const auth = authModule.getAuth(app);
        const db = firestoreModule.getFirestore(app);
        setFirebaseServices({ app, auth, db });
        setIsFirebaseLoaded(true);
      } catch (error) {
        console.error("Failed to load Firebase services:", error);
        setMessage("Failed to load Firebase. Please try again later.");
      }
    };
    loadFirebase();
  }, []);

  const { auth, db } = firebaseServices;

  // Handle Firebase authentication
  useEffect(() => {
    if (!auth) return;
    const initializeAuth = async () => {
      try {
        if (initialAuthToken) {
          await auth.signInWithCustomToken(auth, initialAuthToken);
        } else {
          await auth.signInAnonymously(auth);
        }
      } catch (error) {
        console.error("Firebase Auth Error:", error);
      }
    };
    initializeAuth();
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setUserId(user.uid);
      } else {
        setUserId(null);
      }
    });
    return () => unsubscribe();
  }, [auth]);

  const listingsCollectionPath = `/artifacts/${appId}/public/data/listings`;

  if (!isFirebaseLoaded) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-t-4 border-gray-200 border-t-indigo-500 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading application...</p>
      </div>
    );
  }

  // Landing Page View
  const renderHomePage = () => (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-2xl text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-6">Welcome</h1>
        <p className="text-lg text-gray-600 mb-8">
          Are you here to buy or sell property?
        </p>
        <div className="space-y-4">
          <button
            onClick={() => setCurrentPage("buyer")}
            className="w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:bg-blue-700 transition"
          >
            I'm a Buyer
          </button>
          <button
            onClick={() => setCurrentPage("seller")}
            className="w-full bg-green-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:bg-green-700 transition"
          >
            I'm a Seller
          </button>
        </div>
      </div>
    </div>
  );

  // Buyer Dashboard View
  const renderBuyerPage = () => {
    const [listings, setListings] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
      if (!db) return;
      const q = firebaseServices.firestoreModule.query(
        firebaseServices.firestoreModule.collection(db, listingsCollectionPath)
      );
      const unsubscribe = firebaseServices.firestoreModule.onSnapshot(
        q,
        (querySnapshot) => {
          const fetchedListings = [];
          querySnapshot.forEach((doc) => {
            fetchedListings.push({ ...doc.data(), id: doc.id });
          });
          setListings(fetchedListings);
          setIsLoading(false);
        },
        (error) => {
          console.error("Error fetching listings:", error);
          setIsLoading(false);
        }
      );
      return () => unsubscribe();
    }, [db, listingsCollectionPath]);

    return (
      <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8 font-sans antialiased">
        <div className="w-full max-w-6xl mx-auto rounded-xl bg-white p-6 sm:p-8 shadow-2xl space-y-10">
          <button
            onClick={() => setCurrentPage("home")}
            className="mb-4 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
          >
            &larr; Back to Home
          </button>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Available Listings
          </h2>
          {isLoading ? (
            <div className="text-center py-10">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-t-4 border-gray-200 border-t-indigo-500 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading listings...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {listings.length === 0 ? (
                <p className="text-gray-500 text-center col-span-full">
                  No listings have been added yet.
                </p>
              ) : (
                listings.map((listing) => (
                  <PropertyCard key={listing.id} property={listing} />
                ))
              )}
            </div>
          )}
        </div>
      </div>
    );
  };

  // Seller Dashboard View
  const renderSellerPage = () => {
    const [propertyType, setPropertyType] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);

    const handleAddListing = async () => {
      if (!propertyType || !price || !imagePreview) {
        setMessage("Please fill in all fields and upload an image.");
        return;
      }
      try {
        const newListing = {
          type: propertyType,
          price,
          image: imagePreview,
          createdAt: firebaseServices.firestoreModule.serverTimestamp(),
        };
        await firebaseServices.firestoreModule.addDoc(
          firebaseServices.firestoreModule.collection(
            db,
            listingsCollectionPath
          ),
          newListing
        );
        setPropertyType("");
        setPrice("");
        setImage(null);
        setImagePreview(null);
        setMessage("Listing added successfully!");
      } catch (e) {
        console.error("Error adding document: ", e);
        setMessage("Failed to add listing. Please try again.");
      }
    };

    const handleImageChange = (e) => {
      const file = e.target.files?.[0] || null;
      if (file) {
        setImage(file);
        const reader = new FileReader();
        reader.onloadend = () => {
          setImagePreview(reader.result);
        };
        reader.readAsDataURL(file);
      }
    };

    return (
      <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8 font-sans antialiased">
        <Message message={message} onClose={() => setMessage(null)} />
        <div className="w-full max-w-6xl mx-auto rounded-xl bg-white p-6 sm:p-8 shadow-2xl space-y-10">
          <button
            onClick={() => setCurrentPage("home")}
            className="mb-4 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
          >
            &larr; Back to Home
          </button>
          <div className="flex justify-between items-center bg-indigo-50 p-3 rounded-lg text-sm text-indigo-800">
            <span>Your User ID:</span>
            <span className="font-mono break-all">
              {userId || "Loading..."}
            </span>
          </div>
          <div className="bg-gray-100 p-6 sm:p-8 rounded-xl shadow-inner border border-gray-200">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">
              Add New Listing
            </h1>
            <div className="space-y-6">
              <div className="relative">
                <label
                  htmlFor="property-type"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Property Type
                </label>
                <select
                  id="property-type"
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
              <div className="relative">
                <label
                  htmlFor="price"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Price (in PKR)
                </label>
                <input
                  id="price"
                  type="number"
                  className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Enter price"
                />
              </div>
              <div className="relative">
                <label
                  htmlFor="image-upload"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Upload Image
                </label>
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-100 file:text-indigo-700 hover:file:bg-indigo-200 transition cursor-pointer"
                  onChange={handleImageChange}
                />
                {imagePreview && (
                  <div className="mt-6 border-2 border-dashed border-gray-300 rounded-xl p-2">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-48 object-cover rounded-lg shadow-md"
                    />
                  </div>
                )}
              </div>
              <button
                onClick={handleAddListing}
                className="w-full bg-green-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition"
              >
                Add Listing
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Main rendering logic based on currentPage
  switch (currentPage) {
    case "home":
      return renderHomePage();
    case "buyer":
      return renderBuyerPage();
    case "seller":
      return renderSellerPage();
    default:
      return renderHomePage();
  }
}
