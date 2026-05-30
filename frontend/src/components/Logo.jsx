import React from "react";
import { Leaf } from "lucide-react";

export default function Logo({ compact = false }) {
  return (
    <div className={`brand ${compact ? "brand-compact" : ""}`}>
      <span className="brand-mark">
        <Leaf size={compact ? 20 : 28} />
      </span>
      {!compact && (
        <span className="brand-text">
          SAAKH<span>SETU</span>
        </span>
      )}
    </div>
  );
}
