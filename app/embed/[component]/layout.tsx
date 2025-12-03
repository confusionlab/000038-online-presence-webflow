"use client";

import "../../../devlink/global.css";
import { DevLinkProvider } from "../../../devlink/devlinkContext";
import { useEffect } from "react";

// Script to communicate height to parent for auto-sizing iframe
function AutoResize() {
  useEffect(() => {
    const sendHeight = () => {
      const height = document.body.scrollHeight;
      window.parent.postMessage({ type: "resize", height }, "*");
    };

    // Send initial height after a small delay to let content render
    const timer = setTimeout(sendHeight, 100);

    // Watch for DOM changes and resize
    const observer = new ResizeObserver(sendHeight);
    observer.observe(document.body);

    // Also send on load and resize
    window.addEventListener("load", sendHeight);
    window.addEventListener("resize", sendHeight);

    return () => {
      clearTimeout(timer);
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
  useEffect(() => {
    // Apply transparent background styles to html and body
    document.documentElement.style.background = "transparent";
    document.body.style.background = "transparent";
    document.body.style.backgroundImage = "none";
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.overflow = "hidden";
  }, []);

  return (
    <DevLinkProvider>
      <AutoResize />
      {children}
    </DevLinkProvider>
  );
}
