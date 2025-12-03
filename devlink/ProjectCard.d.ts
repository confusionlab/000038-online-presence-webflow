import * as React from "react";
import * as Types from "./types";

declare function ProjectCard(props: {
  as?: React.ElementType;
  variant?: "Base" | "Small";
  image?: Types.Asset.Image;
  type?: React.ReactNode;
  year?: React.ReactNode;
  title?: React.ReactNode;
}): React.JSX.Element;
