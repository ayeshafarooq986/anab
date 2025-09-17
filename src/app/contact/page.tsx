"use client";

import React from "react";

const Contact: React.FC = () => {
  return (
    <div className="text-center p-6">
      <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
      <p className="mb-6">You can reach us at: contact@example.com</p>

      {/* Contact Image */}
      <img
        src="/front.jpg"   // 👉 apni image ka naam (public folder me rakho)
        alt="Contact Image"
        className="mx-auto rounded-lg shadow-lg w-32 h-32 object-cover"
      />

      <p className="mt-6 text-sm">© 2025 My Website</p>
    </div>
  );
};

export default Contact;
