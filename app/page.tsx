"use client";

import { getComponentNames, componentProps } from "../lib/components";

export default function HomePage() {
  const components = getComponentNames();

  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "0 auto",
        padding: "40px 20px",
        fontFamily: "'Space Mono', monospace",
        color: "#1a1a1a",
      }}
    >
      <header style={{ marginBottom: "60px" }}>
        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: 400,
            marginBottom: "16px",
            letterSpacing: "-0.02em",
          }}
        >
          Confusion Lab Components
        </h1>
        <p style={{ fontSize: "1.1rem", color: "#666", lineHeight: 1.6 }}>
          Embeddable Webflow DevLink components. Use these components in any
          HTML page via iframe.
        </p>
      </header>

      <section style={{ marginBottom: "60px" }}>
        <h2
          style={{
            fontSize: "1.2rem",
            fontWeight: 600,
            marginBottom: "24px",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Usage
        </h2>
        <div
          style={{
            background: "#f5f5f5",
            padding: "24px",
            borderRadius: "4px",
            border: "1px solid #e0e0e0",
          }}
        >
          <code
            style={{
              fontSize: "0.9rem",
              whiteSpace: "pre-wrap",
              wordBreak: "break-all",
            }}
          >
            {`<iframe 
  src="https://your-domain.vercel.app/embed/ComponentName?prop1=value1&prop2=value2"
  width="100%"
  height="400"
  frameborder="0"
></iframe>`}
          </code>
        </div>
      </section>

      <section>
        <h2
          style={{
            fontSize: "1.2rem",
            fontWeight: 600,
            marginBottom: "24px",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Available Components
        </h2>

        <div style={{ display: "grid", gap: "16px" }}>
          {components.map((name) => (
            <div
              key={name}
              style={{
                border: "1px solid #e0e0e0",
                padding: "20px",
                borderRadius: "4px",
                background: "#fff",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                <div>
                  <h3
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: 600,
                      marginBottom: "8px",
                    }}
                  >
                    {name}
                  </h3>
                  <code
                    style={{
                      fontSize: "0.85rem",
                      color: "#666",
                      background: "#f5f5f5",
                      padding: "4px 8px",
                      borderRadius: "3px",
                    }}
                  >
                    /embed/{name}
                  </code>
                </div>
                <a
                  href={`/embed/${name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: "0.85rem",
                    color: "#1a1a1a",
                    textDecoration: "none",
                    padding: "8px 16px",
                    border: "1px solid #1a1a1a",
                    borderRadius: "3px",
                    transition: "all 0.2s",
                  }}
                >
                  Preview →
                </a>
              </div>

              {componentProps[name] && (
                <div style={{ marginTop: "16px" }}>
                  <h4
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: "#888",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      marginBottom: "8px",
                    }}
                  >
                    Props
                  </h4>
                  <div
                    style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}
                  >
                    {componentProps[name].map((prop) => (
                      <span
                        key={prop.name}
                        style={{
                          fontSize: "0.8rem",
                          background: "#f0f0f0",
                          padding: "4px 10px",
                          borderRadius: "12px",
                          color: "#555",
                        }}
                      >
                        {prop.name}
                        {prop.default && (
                          <span style={{ color: "#999" }}>
                            ={`"${prop.default}"`}
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <footer
        style={{
          marginTop: "60px",
          paddingTop: "30px",
          borderTop: "1px solid #e0e0e0",
          fontSize: "0.85rem",
          color: "#888",
        }}
      >
        <p>
          When you update components in Webflow and re-sync with DevLink, just
          redeploy to Vercel. All embeds will automatically use the updated
          components.
        </p>
      </footer>
    </div>
  );
}

