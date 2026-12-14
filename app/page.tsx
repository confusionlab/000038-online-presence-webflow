"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { getComponentNames, componentProps, PropDefinition } from "../lib/generated-components";

// Main components (commonly used heading/section components)
const MAIN_COMPONENTS = [
  "Grid",
  "HeadingLined",
  "HingedHeadingSection",
  "LinedHeadingSection",
  "SimpleLinedHeading",
  "SimpleSquareCornerLinedHeading",
  "DualLineApothercary"
];

export default function HomePage() {
  const components = getComponentNames();
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);
  const [propValues, setPropValues] = useState<Record<string, string>>({});
  const [iframeHeight, setIframeHeight] = useState(200);
  const [autoHeight, setAutoHeight] = useState(true);
  const [activeTab, setActiveTab] = useState<"main" | "other">("main");
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Categorize components
  const mainComponents = components.filter((name) => MAIN_COMPONENTS.includes(name));
  const otherComponents = components.filter((name) => !MAIN_COMPONENTS.includes(name));
  const displayedComponents = activeTab === "main" ? mainComponents : otherComponents;

  // Listen for height messages from iframe
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === "resize" && typeof event.data.height === "number") {
        if (autoHeight) {
          setIframeHeight(event.data.height);
        }
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [autoHeight]);

  // Get the base URL (will be window.location.origin in browser)
  const baseUrl = typeof window !== "undefined" ? window.location.origin : "https://your-domain.vercel.app";

  // Generate URL with query params
  const embedUrl = useMemo(() => {
    if (!selectedComponent) return "";
    const params = new URLSearchParams();
    Object.entries(propValues).forEach(([key, value]) => {
      if (value !== "" && value !== undefined) {
        params.set(key, value);
      }
    });
    const queryString = params.toString();
    return `${baseUrl}/embed/${selectedComponent}${queryString ? `?${queryString}` : ""}`;
  }, [selectedComponent, propValues, baseUrl]);

  // Generate iframe code
  const iframeCode = useMemo(() => {
    if (!selectedComponent) return "";
    
    if (autoHeight) {
      return `<iframe
  id="embed-${selectedComponent}"
  src="${embedUrl}"
  width="100%"
  frameborder="0"
  scrolling="no"
  style="width:100%; display:block; border:none; overflow:visible;"
></iframe>
<script>
  window.addEventListener('message', function(e) {
    if (e.data.type === 'resize') {
      document.getElementById('embed-${selectedComponent}').style.height = e.data.height + 'px';
    }
  });
</script>`;
    }
    
    return `<iframe
  src="${embedUrl}"
  width="100%"
  height="${iframeHeight}"
  frameborder="0"
  scrolling="no"
  style="width:100%; display:block; border:none; overflow:visible;"
></iframe>`;
  }, [embedUrl, iframeHeight, selectedComponent, autoHeight]);

  const handleSelectComponent = (name: string) => {
    setSelectedComponent(name);
    // Initialize prop values with defaults
    const props = componentProps[name] || [];
    const defaults: Record<string, string> = {};
    props.forEach((prop) => {
      defaults[prop.name] = prop.default || "";
    });
    setPropValues(defaults);
  };

  const handlePropChange = (propName: string, value: string) => {
    setPropValues((prev) => ({ ...prev, [propName]: value }));
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  // Render the appropriate input for each prop type
  const renderPropInput = (prop: PropDefinition) => {
    const inputStyle = {
      width: "100%",
      padding: "10px 12px",
      fontSize: "0.9rem",
      border: "1px solid #ddd",
      borderRadius: "4px",
      fontFamily: "inherit" as const,
      background: "#fafafa",
      boxSizing: "border-box" as const,
    };

    // Select dropdown for variants/options
    if (prop.type === "select" && prop.options) {
      return (
        <select
          value={propValues[prop.name] || prop.default || ""}
          onChange={(e) => handlePropChange(prop.name, e.target.value)}
          style={inputStyle}
        >
          {prop.options.map((option) => (
            <option key={option} value={option}>
              {option}
              {option === prop.default && " (default)"}
            </option>
          ))}
        </select>
      );
    }

    // Boolean dropdown
    if (prop.type === "boolean") {
      return (
        <select
          value={propValues[prop.name] || ""}
          onChange={(e) => handlePropChange(prop.name, e.target.value)}
          style={inputStyle}
        >
          <option value="">default</option>
          <option value="true">true</option>
          <option value="false">false</option>
        </select>
      );
    }

    // Image URL input
    if (prop.type === "image") {
      return (
        <input
          type="url"
          value={propValues[prop.name] || ""}
          onChange={(e) => handlePropChange(prop.name, e.target.value)}
          placeholder={prop.default || "https://..."}
          style={inputStyle}
        />
      );
    }

    // Link input
    if (prop.type === "link") {
      return (
        <input
          type="url"
          value={propValues[prop.name] || ""}
          onChange={(e) => handlePropChange(prop.name, e.target.value)}
          placeholder={prop.default || "https://..."}
          style={inputStyle}
        />
      );
    }

    // Default text input
    return (
      <input
        type="text"
        value={propValues[prop.name] || ""}
        onChange={(e) => handlePropChange(prop.name, e.target.value)}
        placeholder={prop.default || `Enter ${prop.name}...`}
        style={inputStyle}
      />
    );
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#fafafa",
        fontFamily: "'Space Mono', 'SF Mono', monospace",
        color: "#1a1a1a",
      }}
    >
      {/* Header */}
      <header
        style={{
          background: "#1a1a1a",
          color: "#fff",
          padding: "40px 20px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h1
            style={{
              fontSize: "2rem",
              fontWeight: 400,
              marginBottom: "12px",
              letterSpacing: "-0.02em",
            }}
          >
            Confusion Lab Components
          </h1>
          <p style={{ fontSize: "0.95rem", color: "#888", lineHeight: 1.6 }}>
            Build embeddable components with custom props. Select a component, configure props, preview, and copy the embed code.
          </p>
        </div>
      </header>

      <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 20px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: selectedComponent ? "300px 1fr" : "1fr",
            gap: "30px",
            alignItems: "start",
          }}
        >
          {/* Component List */}
          <div
            style={{
              background: "#fff",
              border: "1px solid #e0e0e0",
              borderRadius: "8px",
              overflow: "hidden",
            }}
          >
            {/* Tabs */}
            <div
              style={{
                display: "flex",
                borderBottom: "1px solid #e0e0e0",
              }}
            >
              <button
                onClick={() => setActiveTab("main")}
                style={{
                  flex: 1,
                  padding: "12px 16px",
                  background: activeTab === "main" ? "#fff" : "#fafafa",
                  border: "none",
                  borderBottom: activeTab === "main" ? "2px solid #1a1a1a" : "2px solid transparent",
                  cursor: "pointer",
                  fontSize: "0.85rem",
                  fontWeight: activeTab === "main" ? 600 : 400,
                  color: activeTab === "main" ? "#1a1a1a" : "#666",
                  fontFamily: "inherit",
                  transition: "all 0.15s",
                }}
              >
                Main ({mainComponents.length})
              </button>
              <button
                onClick={() => setActiveTab("other")}
                style={{
                  flex: 1,
                  padding: "12px 16px",
                  background: activeTab === "other" ? "#fff" : "#fafafa",
                  border: "none",
                  borderBottom: activeTab === "other" ? "2px solid #1a1a1a" : "2px solid transparent",
                  cursor: "pointer",
                  fontSize: "0.85rem",
                  fontWeight: activeTab === "other" ? 600 : 400,
                  color: activeTab === "other" ? "#1a1a1a" : "#666",
                  fontFamily: "inherit",
                  transition: "all 0.15s",
                }}
              >
                Other ({otherComponents.length})
              </button>
            </div>

            {/* Component List with Previews */}
            <div style={{ maxHeight: selectedComponent ? "400px" : "none", overflowY: "auto" }}>
              {displayedComponents.map((name) => {
                const previewUrl = `${baseUrl}/embed/${name}`;
                return (
                  <div
                    key={name}
                    style={{
                      borderBottom: "1px solid #f0f0f0",
                    }}
                  >
                    <button
                      onClick={() => handleSelectComponent(name)}
                      style={{
                        display: "block",
                        width: "100%",
                        padding: "12px 20px",
                        background: selectedComponent === name ? "#f0f0f0" : "transparent",
                        border: "none",
                        textAlign: "left",
                        cursor: "pointer",
                        fontSize: "0.9rem",
                        fontFamily: "inherit",
                        color: selectedComponent === name ? "#1a1a1a" : "#555",
                        fontWeight: selectedComponent === name ? 600 : 400,
                        transition: "all 0.15s",
                      }}
                    >
                      <div style={{ marginBottom: "8px" }}>
                        {name}
                        {componentProps[name] && (
                          <span
                            style={{
                              marginLeft: "8px",
                              fontSize: "0.75rem",
                              color: "#999",
                            }}
                          >
                            {componentProps[name].length} props
                          </span>
                        )}
                      </div>
                      {/* Preview */}
                      <div
                        style={{
                          width: "100%",
                          height: "120px",
                          background: "repeating-conic-gradient(#f0f0f0 0% 25%, #fff 0% 50%) 50% / 10px 10px",
                          borderRadius: "4px",
                          overflow: "hidden",
                          border: "1px solid #e8e8e8",
                        }}
                      >
                        <iframe
                          src={previewUrl}
                          width="100%"
                          height="120"
                          style={{
                            width: "100%",
                            display: "block",
                            border: "none",
                            overflow: "visible",
                            pointerEvents: "none",
                          }}
                          scrolling="no"
                        />
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Builder Panel */}
          {selectedComponent && (
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {/* Props Form */}
              <div
                style={{
                  background: "#fff",
                  border: "1px solid #e0e0e0",
                  borderRadius: "8px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    padding: "16px 20px",
                    borderBottom: "1px solid #e0e0e0",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "#666",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span>Props for {selectedComponent}</span>
                  <button
                    onClick={() => setSelectedComponent(null)}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      fontSize: "1.2rem",
                      color: "#999",
                      padding: "0 4px",
                    }}
                  >
                    ×
                  </button>
                </div>
                <div style={{ padding: "20px" }}>
                  {componentProps[selectedComponent] ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                      {componentProps[selectedComponent].map((prop) => (
                        <div key={prop.name}>
                          <label
                            style={{
                              display: "block",
                              fontSize: "0.8rem",
                              fontWeight: 600,
                              marginBottom: "6px",
                              color: "#333",
                            }}
                          >
                            {prop.name}
                            <span style={{ fontWeight: 400, color: "#999", marginLeft: "8px" }}>
                              {prop.type}
                            </span>
                          </label>
                          {renderPropInput(prop)}
                        </div>
                      ))}
                      {/* Iframe Height */}
                      <div style={{ borderTop: "1px solid #eee", paddingTop: "16px", marginTop: "8px" }}>
                        <label
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            fontSize: "0.8rem",
                            fontWeight: 600,
                            marginBottom: "10px",
                            color: "#333",
                            cursor: "pointer",
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={autoHeight}
                            onChange={(e) => setAutoHeight(e.target.checked)}
                            style={{ width: "16px", height: "16px" }}
                          />
                          Auto-fit height
                        </label>
                        {!autoHeight && (
                          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            <input
                              type="number"
                              value={iframeHeight}
                              onChange={(e) => setIframeHeight(Number(e.target.value))}
                              style={{
                                width: "100px",
                                padding: "10px 12px",
                                fontSize: "0.9rem",
                                border: "1px solid #ddd",
                                borderRadius: "4px",
                                fontFamily: "inherit",
                                background: "#fafafa",
                              }}
                            />
                            <span style={{ fontSize: "0.85rem", color: "#666" }}>px</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <p style={{ color: "#888", fontSize: "0.9rem", margin: 0 }}>
                      This component has no configurable props.
                    </p>
                  )}
                </div>
              </div>

              {/* Generated Code */}
              <div
                style={{
                  background: "#fff",
                  border: "1px solid #e0e0e0",
                  borderRadius: "8px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    padding: "16px 20px",
                    borderBottom: "1px solid #e0e0e0",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "#666",
                  }}
                >
                  Embed Code
                </div>
                <div style={{ padding: "20px" }}>
                  {/* URL */}
                  <div style={{ marginBottom: "20px" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "8px",
                      }}
                    >
                      <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#555" }}>
                        Direct URL
                      </span>
                      <button
                        onClick={() => copyToClipboard(embedUrl)}
                        style={{
                          background: "#1a1a1a",
                          color: "#fff",
                          border: "none",
                          padding: "6px 12px",
                          fontSize: "0.75rem",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontFamily: "inherit",
                        }}
                      >
                        Copy URL
                      </button>
                    </div>
                    <div
                      style={{
                        background: "#f5f5f5",
                        padding: "12px 14px",
                        borderRadius: "4px",
                        fontSize: "0.85rem",
                        wordBreak: "break-all",
                        color: "#333",
                        border: "1px solid #e8e8e8",
                      }}
                    >
                      {embedUrl}
                    </div>
                  </div>

                  {/* Iframe Code */}
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "8px",
                      }}
                    >
                      <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#555" }}>
                        Iframe Code
                      </span>
                      <button
                        onClick={() => copyToClipboard(iframeCode)}
                        style={{
                          background: "#1a1a1a",
                          color: "#fff",
                          border: "none",
                          padding: "6px 12px",
                          fontSize: "0.75rem",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontFamily: "inherit",
                        }}
                      >
                        Copy Code
                      </button>
                    </div>
                    <pre
                      style={{
                        background: "#1a1a1a",
                        color: "#a5d6ff",
                        padding: "16px",
                        borderRadius: "4px",
                        fontSize: "0.8rem",
                        overflow: "auto",
                        margin: 0,
                        whiteSpace: "pre-wrap",
                        wordBreak: "break-all",
                      }}
                    >
                      {iframeCode}
                    </pre>
                  </div>
                </div>
              </div>

              {/* Live Preview */}
              <div
                style={{
                  background: "#fff",
                  border: "1px solid #e0e0e0",
                  borderRadius: "8px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    padding: "16px 20px",
                    borderBottom: "1px solid #e0e0e0",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "#666",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span>Live Preview</span>
                  <a
                    href={embedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: "0.75rem",
                      color: "#666",
                      textDecoration: "none",
                    }}
                  >
                    Open in new tab →
                  </a>
                </div>
                <div
                  style={{
                    background: "repeating-conic-gradient(#f0f0f0 0% 25%, #fff 0% 50%) 50% / 20px 20px",
                    minHeight: "100px",
                  }}
                >
                  <iframe
                    ref={iframeRef}
                    key={embedUrl}
                    src={embedUrl}
                    width="100%"
                    height={iframeHeight}
                    style={{ width: "100%", display: "block", border: "none", overflow: "visible" }}
                    scrolling="no"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
