"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  // 🚨 MUST MATCH YOUR LAPTOP IP
  const API_BASE = "http://192.168.1.104:8000"; 

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_BASE}/api/products/`, {
          params: { category, search: searchTerm }
        });
        setProducts(res.data);
      } catch (err) {
        console.error("Network Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [category, searchTerm]);

  return (
    <main className="min-h-screen bg-white p-4 text-black">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center py-6">
          <h1 className="text-2xl font-black text-blue-600">GIFT CITY</h1>
          <Link href="/dashboard" className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold shadow-md">
            Vendor Portal
          </Link>
        </header>

        <input
          type="text"
          placeholder="Search gifts..."
          className="w-full p-4 bg-gray-100 rounded-2xl text-black border border-gray-200 mb-6 outline-none focus:ring-2 focus:ring-blue-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="flex gap-2 mb-8 overflow-x-auto py-2">
          {["all", "Electronics", "Jewelry", "Luxury", "Home"].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-6 py-2 rounded-full font-bold whitespace-nowrap transition-all ${
                category === cat ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-500"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20 text-blue-600 font-bold animate-pulse">Connecting to Gift City...</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {products.map((p: any) => (
              <Link key={p.id} href={`/products/${p.id}`}>
                <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 p-2">
                  <div className="aspect-square rounded-2xl overflow-hidden bg-gray-50">
                    <img 
                      src={p.image.startsWith('http') ? p.image : `${API_BASE}${p.image}`} 
                      className="w-full h-full object-cover" 
                      alt={p.title} 
                    />
                  </div>
                  <div className="p-2">
                    <h3 className="font-bold text-sm text-gray-800 truncate">{p.title}</h3>
                    <p className="text-blue-600 font-black">${p.price}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}