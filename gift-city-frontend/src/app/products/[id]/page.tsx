"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const API_BASE = "http://192.168.1.104:8000"; 

  useEffect(() => {
    const getProduct = async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/products/${id}/`);
        setProduct(res.data);
      } catch (err) {
        console.error("Product fetch failed", err);
      } finally {
        setLoading(false);
      }
    };
    if (id) getProduct();
  }, [id]);

  if (loading) return <div className="p-10 text-center">Loading Gift Details...</div>;
  if (!product) return <div className="p-10 text-center">Gift not found.</div>;

  return (
    <div className="min-h-screen bg-white text-black p-6">
      <div className="max-w-2xl mx-auto">
        <img 
          src={product.image.startsWith('http') ? product.image : `${API_BASE}${product.image}`} 
          className="w-full rounded-3xl shadow-lg mb-6" 
        />
        <h1 className="text-3xl font-black mb-2">{product.title}</h1>
        <p className="text-blue-600 text-2xl font-bold mb-4">${product.price}</p>
        <p className="text-gray-600 leading-relaxed">{product.description}</p>
        
        {/* Vendor Field you asked for */}
        <div className="mt-8 p-4 bg-gray-50 rounded-2xl border border-gray-100">
           <p className="text-sm text-gray-400">Sold by</p>
           <p className="font-bold text-gray-800">{product.vendor || "Gift City Official"}</p>
        </div>

        <button className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl mt-8 shadow-xl active:scale-95 transition-all">
          Buy Now
        </button>
      </div>
    </div>
  );
}