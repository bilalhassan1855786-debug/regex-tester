"use client";
import Navbar from "@/components/Navbar";

const patterns = [
  { name: "Email", regex: "[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$" },
  { name: "Phone (PK)", regex: "^03[0-9]{9}$" },
  { name: "URL", regex: "https?:\\/\\/[^\\s]+" },
  { name: "4 Letter Words", regex: "\\b\\w{4}\\b" },
];

export default function Library() {
  return (
    <div className="min-h-screen bg-[#0a0f1f] text-white">
      <Navbar />
      <div className="p-10 grid gap-6">
        {patterns.map((p, i) => (
          <div
            key={i}
            className="bg-[#11182e] p-4 rounded border border-cyan-900"
          >
            <h4 className="text-cyan-400 font-bold">{p.name}</h4>
            <code className="text-pink-400">{p.regex}</code>
          </div>
        ))}
      </div>
    </div>
  );
}