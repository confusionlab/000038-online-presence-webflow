"use client";

import "../../../devlink/global.css";
import { DevLinkProvider } from "../../../devlink";
import { useEffect } from "react";

// Script to communicate height to parent for auto-sizing iframe
function AutoResize() {
  useEffect(() => {
    const sendHeight = () => {
      const height = document.body.scrollHeight;
      window.parent.postMessage({ type: "resize", height }, "*");
    };

    // Send initial height
    sendHeight();

    // Watch for DOM changes and resize
    const observer = new ResizeObserver(sendHeight);
    observer.observe(document.body);

    // Also send on load and resize
    window.addEventListener("load", sendHeight);
    window.addEventListener("resize", sendHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("load", sendHeight);
      window.removeEventListener("resize", sendHeight);
    };
  }, []);

  return null;
}

export default function EmbedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <style>{`
          html, body {
            background: transparent !important;
            background-image: none !important;
            margin: 0;
            padding: 0;
            overflow: hidden;
          }
        `}</style>
      </head>
      <body>
        <DevLinkProvider>
          <AutoResize />
          {children}
        </DevLinkProvider>
      </body>
    </html>
  );
}

