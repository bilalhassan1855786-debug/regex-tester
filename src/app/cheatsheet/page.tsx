"use client";
import Navbar from "@/components/Navbar";

export default function Cheatsheet() {
  return (
    <div className="min-h-screen bg-[#0a0f1f] text-white">
      <Navbar />
      <div className="p-10 space-y-4 font-mono">
        <p><span className="text-cyan-400">\\d</span> → Digit</p>
        <p><span className="text-cyan-400">\\w</span> → Word character</p>
        <p><span className="text-cyan-400">\\s</span> → Whitespace</p>
        <p><span className="text-cyan-400">^</span> → Start of line</p>
        <p><span className="text-cyan-400">$</span> → End of line</p>
        <p><span className="text-cyan-400">[]</span> → Character set</p>
        <p><span className="text-cyan-400">()</span> → Group</p>
      </div>
    </div>
  );
}