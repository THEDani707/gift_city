"use client";
import Link from "next/link"; // Add this import

export default function Cancel() {
  return (
    <div className="p-20 text-center">
      <h1 className="text-2xl font-bold mb-4">Payment Cancelled. ❌</h1>
      <Link href="/" className="text-blue-600 underline">
        Back to Gallery
      </Link>
    </div>
  );
}