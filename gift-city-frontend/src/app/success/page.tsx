"use client";
import Link from "next/link";
import { useEffect } from "react";

export default function Success() {
  // Optional: You could trigger a confetti effect here!
  
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
      {/* Success Icon */}
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-8 animate-bounce">
        <svg 
          className="w-12 h-12 text-green-600" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="3" 
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>

      <h1 className="text-4xl font-black text-gray-900 mb-4">
        Payment Successful! 🎉
      </h1>
      
      <p className="text-gray-600 text-lg max-w-md mb-10 leading-relaxed">
        Thank you for your purchase. Your gift is being prepared by the vendor and will be on its way soon.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link 
          href="/" 
          className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition shadow-lg active:scale-95"
        >
          Return to Shop
        </Link>
        
        <Link 
          href="/dashboard" 
          className="bg-gray-100 text-gray-700 px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition active:scale-95"
        >
          View My Account
        </Link>
      </div>

      <p className="mt-12 text-sm text-gray-400">
        A receipt has been sent to your email address.
      </p>
    </div>
  );
}