"use client";
import { useEffect } from "react";



export default function UserPage() {

  useEffect(() => {
    console.log('UserPage mounted');
  }, []); // Empty dependency array to run only on mount

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">User Profile</h1>
      <div className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">John Doe</h2>
        <p className="text-gray-600 mb-2">Email: john.doe@example.com</p>
        <p className="text-gray-600 mb-2">Phone: (123) 456-7890</p>
      </div>
    </div>
  );
}
