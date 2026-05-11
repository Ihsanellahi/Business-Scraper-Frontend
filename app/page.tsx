"use client";

import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    sector: "",
    city: "",
    country: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("http://localhost:5678/webhook-test/2c048db2-d51c-47d1-8332-9e0296b78b3f", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      await res.json();

      setMessage("✅ Request sent successfully!");
    } catch (err) {
      setMessage("❌ Error sending request");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white px-4">
      <div className="w-full max-w-md bg-zinc-900 p-6 rounded-2xl shadow-lg">
        
        <h1 className="text-2xl font-semibold mb-4 text-center">
          Business Lead Agent
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="sector"
            placeholder="Sector (e.g. Real Estate)"
            value={form.sector}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-zinc-800 outline-none"
          />

          <input
            type="text"
            name="city"
            placeholder="City (e.g. Lahore)"
            value={form.city}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-zinc-800 outline-none"
          />

          <input
            type="text"
            name="country"
            placeholder="Country (e.g. Pakistan)"
            value={form.country}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-zinc-800 outline-none"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full p-3 bg-blue-600 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            {loading ? "Processing..." : "Find Businesses"}
          </button>
        </form>

        {message && (
          <p className="text-center mt-4 text-sm">{message}</p>
        )}
      </div>
    </div>
  );
}