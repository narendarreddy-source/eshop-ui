"use client";
import {  useEffect } from "react";


export default function Home() {

  useEffect(() => {
    console.log('HomePage mounted');
  }, []); // Empty dependency array to run only on mount
  return (
    
    <div className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1 className="text-4xl font-bold">Welcome to My Next.js App!</h1>
      <p className="mt-4 text-lg text-gray-600">
        This is a simple page created with Next.js.
      </p>
    </div>
  );
}
