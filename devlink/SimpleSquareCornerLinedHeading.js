"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import { SquareCornerLine } from "./SquareCornerLine";
import * as _utils from "./utils";
import _styles from "./SimpleSquareCornerLinedHeading.module.css";

export function SimpleSquareCornerLinedHeading({
  as: _Component = _Builtin.Block,
  number = "(01)",
  heading = "Heading",
}) {
  return (
    <_Component
      className={_utils.cx(_styles, "top-line-heading-div")}
      tag="div"
    >
      <_Builtin.Block
        className={_utils.cx(_styles, "boxed-large-heading-line-div")}
        tag="div"
      >
        <SquareCornerLine leftRight="right" upDown="down" />
      </_Builtin.Block>
      <_Builtin.Block
        className={_utils.cx(_styles, "heading-with-mouse-div")}
        tag="div"
      >
        <_Builtin.Heading
          className={_utils.cx(_styles, "heading-mouse")}
          tag="h2"
        >
          {number}
        </_Builtin.Heading>
        <_Builtin.Heading
          className={_utils.cx(_styles, "heading-lg-xlg")}
          tag="h2"
        >
          {heading}
        </_Builtin.Heading>
      </_Builtin.Block>
    </_Component>
  );
}
