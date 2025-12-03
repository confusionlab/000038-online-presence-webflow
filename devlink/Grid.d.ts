import * as React from "react";
import * as Types from "./types";

declare function Grid(props: {
  as?: React.ElementType;
  slot?: Types.Slots.SlotContent;
  title?: React.ReactNode;
  text1?: React.ReactNode;
  text2?: React.ReactNode;
  text3?: React.ReactNode;
}): React.JSX.Element;
