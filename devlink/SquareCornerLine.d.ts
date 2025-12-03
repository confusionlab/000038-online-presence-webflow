import * as React from "react";
import * as Types from "./types";

declare function SquareCornerLine(props: {
  as?: React.ElementType;
  square?: Types.Visibility.VisibilityConditions;
  squareStyle?: "Fill" | "Outline";
  leftRight?: React.ReactNode;
  upDown?: Types.Builtin.Text;
}): React.JSX.Element;
