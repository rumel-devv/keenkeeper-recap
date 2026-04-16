"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export default function GlowingCard({ children, className }) {
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAngle((prev) => (prev + 1) % 360);
    }, 10);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={cn("w-full", className)}>
      <div className="relative overflow-hidden rounded-xl p-[2px]">

        {/* Glow */}
        <div
          className="absolute inset-0 blur-md"
          style={{
            background: `conic-gradient(from ${angle}deg, #669900, #99cc33, #ccee66, #006699, #3399cc, #990066, #cc3399, #ff6600, #ff9900, #ffcc00, #669900)`,
          }}
        />

        {/* Content */}
        <div className="relative bg-[#111] rounded-xl p-4 text-center text-white">
          {children}
        </div>

      </div>
    </div>
  );
}