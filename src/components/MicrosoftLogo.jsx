import React from "react";

export default function MicrosoftLogo({ size = 21 }) {
  return (
    <div className="d-flex align-items-center gap-2">
      <svg
        width={size}
        height={size}
        viewBox="0 0 21 21"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Microsoft"
      >
        <rect x="0" y="0" width="10" height="10" fill="#F25022" />
        <rect x="11" y="0" width="10" height="10" fill="#7FBA00" />
        <rect x="0" y="11" width="10" height="10" fill="#00A4EF" />
        <rect x="11" y="11" width="10" height="10" fill="#FFB900" />
      </svg>
      <span
        style={{
          color: "#5E5E5E",
          fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
          fontWeight: 600,
          fontSize: "1.35rem",
          letterSpacing: "-0.01em",
          lineHeight: 1,
        }}
      >
        Microsoft
      </span>
    </div>
  );
}