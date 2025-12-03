"use client";

import { use } from "react";
import { getComponent, parseQueryProps } from "../../../lib/components";

interface EmbedPageProps {
  params: Promise<{ component: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default function EmbedPage({ params, searchParams }: EmbedPageProps) {
  const resolvedParams = use(params);
  const resolvedSearchParams = use(searchParams);

  const componentName = resolvedParams.component;
  const Component = getComponent(componentName);

  if (!Component) {
    return (
      <div
        style={{
          padding: "20px",
          fontFamily: "system-ui, sans-serif",
          color: "#e74c3c",
        }}
      >
        <h1>Component Not Found</h1>
        <p>
          The component &quot;{componentName}&quot; does not exist. Check the
          component name and try again.
        </p>
      </div>
    );
  }

  const props = parseQueryProps(resolvedSearchParams);

  return (
    <div
      style={{
        minHeight: "100%",
        width: "100%",
      }}
    >
      <Component {...props} />
    </div>
  );
}

