"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import RegexHighlighter from "@/components/RegexHighlighter";

export default function RegexTester() {
  const [pattern, setPattern] = useState("\\b\\w{4}\\b");
  const [flags, setFlags] = useState("g");
  const [text, setText] = useState(
    "This text contains some four word size like test, code, love."
  );

  return (
    <div className="min-h-screen bg-[#0a0f1f] text-white">
      <Navbar />

      <div className="grid md:grid-cols-2 gap-6 p-8">
        {/* Left Panel */}
        <div className="space-y-4 bg-[#11182e] p-6 rounded-xl border border-cyan-900">
          <h2 className="text-2xl font-bold text-cyan-400">Regex Tester</h2>

          <input
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            className="w-full bg-black p-3 rounded border border-white/10 font-mono"
            placeholder="Enter regex pattern"
          />

          <input
            value={flags}
            onChange={(e) => setFlags(e.target.value)}
            className="w-full bg-black p-3 rounded border border-white/10 font-mono"
            placeholder="Flags (g, i, m...)"
          />

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full h-40 bg-black p-3 rounded border border-white/10 font-mono"
          />
        </div>

        {/* Right Panel */}
        <div className="bg-[#11182e] p-6 rounded-xl border border-pink-900">
          <h3 className="text-xl mb-4 text-pink-400">Live Matches</h3>
          <RegexHighlighter text={text} pattern={pattern} flags={flags} />
        </div>
      </div>
    </div>
  );
}