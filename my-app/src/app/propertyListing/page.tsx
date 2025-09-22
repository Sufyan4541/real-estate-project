

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

/* --------------------- Types --------------------- */
interface Property {
  _id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  type: string;
  status: string;
  address: {
    city: string;
    state: string;
    country: string;
  };
  features?: {
    bedrooms?: number;
    bathrooms?: number;
    sqft?: number;
  };
  images: { url: string; isPrimary: boolean }[];
  agent: {
    _id: string;
    name: string;
  };
}

/* --------------------- Main Page --------------------- */
export default function PropertyListingPage() {
  const [view, setView] = useState<"browse" | "sell" | "myproperties">("browse");
  const [userToken, setUserToken] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    setUserToken(token);
    if (userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (e) {
        console.error("Error parsing user data:", e);
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md p-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Real Estate Hub</h1>
          
          <nav className="flex gap-4">
            <button
              onClick={() => setView("browse")}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                view === "browse" 
                  ? "bg-blue-600 text-white" 
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Browse Properties
            </button>
            
            {userToken ? (
              <>
                <button
                  onClick={() => setView("sell")}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    view === "sell" 
                      ? "bg-green-600 text-white" 
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  Sell Property
                </button>
                <button
                  onClick={() => setView("myproperties")}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    view === "myproperties" 
                      ? "bg-purple-600 text-white" 
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  My Properties
                </button>
                <span className="text-sm text-gray-600 px-3 py-2">
                  Welcome, {user?.name || "User"}
                </span>
              </>
            ) : (
              <div className="flex gap-2">
                <Link href="/login" className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                  Login
                </Link>
                <Link href="/register" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Sign Up
                </Link>
              </div>
            )}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-6">
        {view === "browse" && <BrowseProperties />}
        {view === "sell" && userToken && <SellPropertyForm />}
        {view === "myproperties" && userToken && <MyProperties userId={user?._id} />}
        {view === "sell" && !userToken && <LoginRequired />}
        {view === "myproperties" && !userToken && <LoginRequired />}
      </main>
    </div>
  );
}

/* --------------------- Browse All Properties --------------------- */
function BrowseProperties() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/properties");
        const data = await res.json();
        if (data.success) {
          setProperties(data.data.properties || []);
        } else {
          console.error("Failed:", data.message);
        }
      } catch (err) {
        console.error("Error fetching properties:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, []);

  const filteredProperties = properties.filter(prop => {
    // const matchesSearch = prop.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    //                      prop.address.city.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSearch =
  (prop.title?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
  (prop.address?.city?.toLowerCase() || "").includes(searchTerm.toLowerCase());

    const matchesType = filterType === "all" || prop.type === filterType;
    return matchesSearch && matchesType;
  });

  if (loading) return <p className="text-center text-gray-600">Loading properties...</p>;

  return (
    <div>
      {/* Search and Filter */}
      <div className="mb-6 flex gap-4 flex-wrap">
        <input
          type="text"
          placeholder="Search properties or location..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 min-w-64 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Types</option>
          <option value="House">House</option>
          <option value="Apartment">Apartment</option>
          <option value="Villa">Villa</option>
          <option value="Land">Land</option>
        </select>
      </div>

      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Available Properties ({filteredProperties.length})
      </h2>

      {filteredProperties.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No properties found.</p>
          <p className="text-gray-400">Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProperties.map((prop) => (
            <Link href={`/property/${prop._id}`} key={prop._id}>
              <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition-shadow cursor-pointer">
                <img
                  src={
                    prop.images?.find((img) => img.isPrimary)?.url ||
                    prop.images?.[0]?.url ||
                    "https://via.placeholder.com/400x250"
                  }
                  alt={prop.title}
                  className="w-full h-48 object-cover rounded-lg"
                />
                <h3 className="text-lg font-semibold mt-3 line-clamp-2">{prop.title}</h3>
                <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                  {prop.description}
                </p>
                <p className="mt-2 font-bold text-blue-700 text-lg">
                  {prop.price?.toLocaleString() || "Price on request"} {prop.currency || ""}
                </p>
                <p className="text-sm text-gray-500">
                  {prop.address?.city}, {prop.address?.state || prop.address?.country}
                </p>
                <div className="flex gap-4 mt-2 text-xs text-gray-500">
                  {prop.features?.bedrooms && <span>{prop.features.bedrooms} beds</span>}
                  {prop.features?.bathrooms && <span>{prop.features.bathrooms} baths</span>}
                  {prop.features?.sqft && <span>{prop.features.sqft} sqft</span>}
                </div>
                <p className="text-xs text-gray-400 mt-1">Listed by: {prop.agent?.name}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

/* --------------------- Sell Property Form --------------------- */
function SellPropertyForm() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    currency: "PKR",
    type: "House",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "Pakistan",
    bedrooms: "",
    bathrooms: "",
    sqft: "",
    latitude: "",
    longitude: "",
  });
  
  const [images, setImages] = useState<FileList | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.price || !images || images.length === 0) {
      setMessage("Please fill all required fields and upload at least one image.");
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const payload = new FormData();

      // Add all form fields
      Object.entries(formData).forEach(([key, value]) => {
        if (["street", "city", "state", "zipCode", "country"].includes(key)) {
          payload.append(`address.${key}`, value);
        } else if (["bedrooms", "bathrooms", "sqft"].includes(key)) {
          if (value) payload.append(`features.${key}`, value);
        } else {
          payload.append(key, value);
        }
      });

      // Add location
      if (formData.latitude && formData.longitude) {
        payload.append("location.type", "Point");
        payload.append("location.coordinates[0]", formData.longitude);
        payload.append("location.coordinates[1]", formData.latitude);
      }

      // Add images
      Array.from(images).forEach((file) => {
        payload.append("images", file);
      });

      const res = await fetch("http://localhost:5000/api/properties", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: payload,
      });

      const data = await res.json();
      if (data.success) {
        setMessage("Property added successfully!");
        // Reset form
        setFormData({
          title: "", description: "", price: "", currency: "PKR", type: "House",
          street: "", city: "", state: "", zipCode: "", country: "Pakistan",
          bedrooms: "", bathrooms: "", sqft: "", latitude: "", longitude: "",
        });
        setImages(null);
        // Reset file input
        const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
      } else {
        setMessage("Failed: " + data.message);
      }
    } catch (err) {
      console.error("Error adding property:", err);
      setMessage("Error connecting to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">List Your Property</h2>
      
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">Property Title *</label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Beautiful 3 bedroom house..."
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Price *</label>
          <input
            name="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
          <select
            name="currency"
            value={formData.currency}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="PKR">PKR</option>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="House">House</option>
            <option value="Apartment">Apartment</option>
            <option value="Villa">Villa</option>
            <option value="Land">Land</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Describe your property..."
            required
          />
        </div>

        <div className="md:col-span-2">
          <h3 className="text-lg font-semibold text-gray-700 mb-3">Address</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="street" value={formData.street} onChange={handleChange} placeholder="Street Address" className="p-3 border rounded-lg" />
            <input name="city" value={formData.city} onChange={handleChange} placeholder="City" className="p-3 border rounded-lg" />
            <input name="state" value={formData.state} onChange={handleChange} placeholder="State" className="p-3 border rounded-lg" />
            <input name="zipCode" value={formData.zipCode} onChange={handleChange} placeholder="Zip Code" className="p-3 border rounded-lg" />
          </div>
        </div>

        <div className="md:col-span-2">
          <h3 className="text-lg font-semibold text-gray-700 mb-3">Property Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input name="bedrooms" type="number" value={formData.bedrooms} onChange={handleChange} placeholder="Bedrooms" className="p-3 border rounded-lg" />
            <input name="bathrooms" type="number" value={formData.bathrooms} onChange={handleChange} placeholder="Bathrooms" className="p-3 border rounded-lg" />
            <input name="sqft" type="number" value={formData.sqft} onChange={handleChange} placeholder="Square Feet" className="p-3 border rounded-lg" />
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">Property Images *</label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => setImages(e.target.files)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition disabled:opacity-50"
          >
            {loading ? "Listing Property..." : "List Property"}
          </button>
        </div>

        {message && (
          <div className="md:col-span-2">
            <p className={`text-center p-3 rounded-lg ${
              message.includes("successfully") ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
            }`}>
              {message}
            </p>
          </div>
        )}
      </form>
    </div>
  );
}

/* --------------------- My Properties --------------------- */
function MyProperties({ userId }: { userId: string }) {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyProperties = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/properties/user/my-properties", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        if (data.success) {
          setProperties(data.data.properties || []);
        }
      } catch (err) {
        console.error("Error fetching my properties:", err);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchMyProperties();
    }
  }, [userId]);

  if (loading) return <p className="text-center text-gray-600">Loading your properties...</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        My Properties ({properties.length})
      </h2>

      {properties.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">You haven't listed any properties yet.</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            List Your First Property
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((prop) => (
            <div key={prop._id} className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition-shadow">
              <img
                src={prop.images?.[0]?.url || "https://via.placeholder.com/400x250"}
                alt={prop.title}
                className="w-full h-48 object-cover rounded-lg"
              />
              <h3 className="text-lg font-semibold mt-3">{prop.title}</h3>
              <p className="text-gray-600 text-sm mt-1 line-clamp-2">{prop.description}</p>
              <p className="mt-2 font-bold text-blue-700">
                {prop.price?.toLocaleString()} {prop.currency}
              </p>
              <p className="text-sm text-gray-500">
                {prop.address?.city}, {prop.address?.country}
              </p>
              <div className="mt-4 flex gap-2">
                <Link
                  href={`/property/${prop._id}`}
                  className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
                >
                  View
                </Link>
                <button className="px-4 py-2 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700">
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* --------------------- Login Required --------------------- */
function LoginRequired() {
  return (
    <div className="text-center py-12">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Login Required</h2>
      <p className="text-gray-600 mb-6">Please log in to access this feature.</p>
      <div className="flex gap-4 justify-center">
        <Link href="/login" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Login
        </Link>
        <Link href="/register" className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700">
          Sign Up
        </Link>
      </div>
    </div>
  );
}