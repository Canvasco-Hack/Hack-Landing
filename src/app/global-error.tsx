"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          background: "#0F0F0F",
          color: "#FFFFFF",
          fontFamily: "system-ui, sans-serif",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          textAlign: "center",
          padding: 24,
        }}
      >
        <h1 style={{ fontSize: 32, fontWeight: 800 }}>Something went wrong</h1>
        <p style={{ color: "rgba(255,255,255,0.6)" }}>A critical error occurred.</p>
        <button
          onClick={reset}
          style={{
            padding: "12px 24px",
            borderRadius: 999,
            background: "#E85D24",
            color: "#000",
            fontWeight: 700,
            border: "none",
            cursor: "pointer",
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
