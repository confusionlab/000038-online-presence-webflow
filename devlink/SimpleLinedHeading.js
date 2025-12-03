"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _utils from "./utils";
import _styles from "./SimpleLinedHeading.module.css";

export function SimpleLinedHeading({
  as: _Component = _Builtin.Block,
  widthPrefix = "",
  heading = "ConFusion Sans",
  number = "(01)",
}) {
  return (
    <_Component
      className={_utils.cx(_styles, "", "simple-top-line-heading-div")}
      tag="div"
    >
      <_Builtin.Block
        className={_utils.cx(_styles, "line-horizontal", "thin")}
        tag="div"
      />
      <_Builtin.Block
        className={_utils.cx(_styles, "heading-with-mouse-div")}
        tag="div"
      >
        <_Builtin.Heading className={_utils.cx(_styles, "mouse-text")} tag="h2">
          {number}
        </_Builtin.Heading>
        <_Builtin.Heading
          className={_utils.cx(_styles, "heading-lg", "serif")}
          tag="h2"
        >
          {heading}
        </_Builtin.Heading>
      </_Builtin.Block>
    </_Component>
  );
}
