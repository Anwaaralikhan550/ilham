"use client";

import { useEffect } from "react";

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          background:
            "radial-gradient(circle at 18% 20%, rgba(170, 213, 250, 0.5), transparent 26%), radial-gradient(circle at 78% 16%, rgba(120, 190, 242, 0.42), transparent 24%), #F6FBFF",
          color: "#102A43",
          fontFamily:
            'Manrope, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        }}
      >
        <main
          style={{
            minHeight: "100vh",
            display: "grid",
            placeItems: "center",
            padding: "24px",
          }}
        >
          <section
            style={{
              width: "100%",
              maxWidth: "640px",
              border: "1px solid rgba(120, 167, 214, 0.24)",
              borderRadius: "16px",
              background: "rgba(255, 255, 255, 0.9)",
              boxShadow: "0 24px 60px rgba(16, 66, 117, 0.16)",
              padding: "32px",
            }}
          >
            <p
              style={{
                margin: 0,
                color: "#0E82D1",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
              }}
            >
              Application Error
            </p>

            <h1
              style={{
                margin: "16px 0 12px",
                fontFamily:
                  '"Sora", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                lineHeight: 1,
                letterSpacing: "-0.04em",
              }}
            >
              Something went wrong.
            </h1>

            <p
              style={{
                margin: 0,
                color: "#486581",
                fontSize: "16px",
                lineHeight: 1.7,
              }}
            >
              A runtime error interrupted the app. You can retry the current
              view or return to the homepage.
            </p>

            {error?.digest ? (
              <p
                style={{
                  margin: "18px 0 0",
                  color: "#486581",
                  fontSize: "13px",
                  opacity: 0.8,
                }}
              >
                Reference: {error.digest}
              </p>
            ) : null}

            <div
              style={{
                display: "grid",
                gap: "12px",
                marginTop: "28px",
              }}
            >
              <button
                onClick={() => reset()}
                style={{
                  appearance: "none",
                  border: 0,
                  borderRadius: "16px",
                  background: "#86CCFF",
                  color: "#083358",
                  cursor: "pointer",
                  fontFamily:
                    '"Sora", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  fontSize: "16px",
                  fontWeight: 700,
                  padding: "14px 18px",
                }}
                type="button"
              >
                Try Again
              </button>

              <a
                href="/"
                style={{
                  border: "1px solid rgba(128, 168, 206, 0.3)",
                  borderRadius: "16px",
                  color: "#102A43",
                  display: "inline-flex",
                  justifyContent: "center",
                  background: "#FFFFFF",
                  padding: "14px 18px",
                  textDecoration: "none",
                  fontFamily:
                    '"Sora", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  fontSize: "16px",
                  fontWeight: 700,
                }}
              >
                Back To Home
              </a>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
