import * as React from "react";
import * as Types from "./types";

declare function NavbarLink(props: {
  as?: React.ElementType;
  text?: React.ReactNode;
  number?: React.ReactNode;
  link?: Types.Basic.Link;
}): React.JSX.Element;
