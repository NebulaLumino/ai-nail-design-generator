"use client";
import React, { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";

interface FormData { [key: string]: string; }

export default function Home() {
  const [form, setForm] = useState<FormData>({});
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const appTitle = "AI Nail Design Generator";
  const accent = "from-lime-500 via-emerald-400 to-teal-400";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const filled = `Design nail art. Style: {style}, Shape: {shape}, Colors: {color}, Skill: {skill}. Provide 3 design options with descriptions, difficulty rating, step-by-step instructions, tools and products needed, and tips for a salon-quality finish at home.`.replace(/\{\{(style|shape|color|skill)\}\}/g, (_, k) => form[k] || "");
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: filled, ...form })
      });
      const data = await res.json();
      setResult(data.result || "No result generated.");
    } catch { setResult("Error generating result."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white">
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className={`text-center mb-10 bg-gradient-to-r ${accent} bg-clip-text text-transparent`}>
          <h1 className="text-4xl font-bold mb-2">{appTitle}</h1>
          <p className="text-gray-400">AI-powered fashion assistant</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 mb-8">
          <div key="style">
            <label className="block text-sm font-medium text-gray-300 mb-1">Style</label>
            <input type="text" value={form["style"] || ""} onChange={e => setForm({...form, "style": e.target.value})}
              placeholder="e.g. minimalist, glam, seasonal holiday" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <div key="shape">
            <label className="block text-sm font-medium text-gray-300 mb-1">Nail Shape</label>
            <input type="text" value={form["shape"] || ""} onChange={e => setForm({...form, "shape": e.target.value})}
              placeholder="e.g. almond, square, stiletto, coffin" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <div key="color">
            <label className="block text-sm font-medium text-gray-300 mb-1">Color Palette</label>
            <input type="text" value={form["color"] || ""} onChange={e => setForm({...form, "color": e.target.value})}
              placeholder="e.g. neutrals, jewel tones, French" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <div key="skill">
            <label className="block text-sm font-medium text-gray-300 mb-1">Skill Level</label>
            <input type="text" value={form["skill"] || ""} onChange={e => setForm({...form, "skill": e.target.value})}
              placeholder="e.g. beginner, intermediate, salon" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <button type="submit" disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 bg-gradient-to-r ${accent} text-white hover:opacity-90 disabled:opacity-50 transition`}>
            {loading ? <><Loader2 className="animate-spin w-5 h-5"/>Generating...</> : <><Sparkles className="w-5 h-5"/>Generate</>}
          </button>
        </form>
        {result && (
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-3 text-pink-400">Result</h3>
            <div className="prose prose-invert prose-pink max-w-none whitespace-pre-wrap text-gray-300">{result}</div>
          </div>
        )}
      </div>
    </div>
  );
}
