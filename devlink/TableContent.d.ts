import * as React from "react";
import * as Types from "./types";

declare function TableContent(props: {
  as?: React.ElementType;
  label?: React.ReactNode;
  content?: React.ReactNode;
  variant?: "Base" | "Fill" | "Img" | "sm text";
  image?: Types.Asset.Image;
  hide?: Types.Visibility.VisibilityConditions;
}): React.JSX.Element;
