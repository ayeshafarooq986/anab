"use client";

import React from "react";

const Home: React.FC = () => {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">Welcome to My Website</h2>
      <p className="mb-6">This is the Home page made with Next.js 15, TS, Tailwind.</p>
      <img
        src="/front.jpg"
        alt="Front Image"
        className="mx-auto rounded-lg shadow-lg w-80"
      />
    </div>
  );
};

export default Home;
