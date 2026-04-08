"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  // ✅ ALL HOOKS MUST BE HERE AT THE TOP
  const [myProducts, setMyProducts] = useState([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("luxury");
  const [image, setImage] = useState<File | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      router.push("/login");
      return;
    }
    axios.get("http://127.0.0.1:8000/api/products/", {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setMyProducts(res.data))
    .catch(() => router.push("/login"));
  }, [router]);

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("accessToken");
    
    // FormData is used to send the image file
    const formData = new FormData();
    formData.append("title", title);
    formData.append("price", price);
    formData.append("description", description);
    formData.append("category", category);
    if (image) formData.append("image", image);

    try {
      await axios.post("http://127.0.0.1:8000/api/products/", formData, {
        headers: { 
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data" 
        }
      });
      window.location.reload(); 
    } catch (err) {
      alert("Error uploading product. Check if you are logged in.");
    }
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen text-gray-900">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-blue-800">Vendor Dashboard</h1>
        <form onSubmit={handleAddProduct} className="bg-white p-6 rounded-xl shadow-md mb-10 border border-gray-100">
          <input type="text" placeholder="Title" className="w-full p-3 mb-4 border rounded bg-white" value={title} onChange={e => setTitle(e.target.value)} required />
          <input type="number" placeholder="Price" className="w-full p-3 mb-4 border rounded bg-white" value={price} onChange={e => setPrice(e.target.value)} required />
          <select className="w-full p-3 mb-4 border rounded bg-white" value={category} onChange={e => setCategory(e.target.value)}>
            <option value="electronics">Electronics</option>
            <option value="jewelry">Jewelry</option>
            <option value="home">Home Decor</option>
            <option value="toys">Toys</option>
            <option value="luxury">Luxury</option>
          </select>
          <textarea placeholder="Description" className="w-full p-3 mb-4 border rounded bg-white" value={description} onChange={e => setDescription(e.target.value)} />
          <input type="file" className="mb-6 block w-full text-sm" onChange={(e) => setImage(e.target.files ? e.target.files[0] : null)} required />
          <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition">Add Product</button>
        </form>
      </div>
    </div>
  );
}