"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _utils from "./utils";
import _styles from "./HeadingLined.module.css";

export function HeadingLined({
  as: _Component = _Builtin.Block,
  text = "Heading",
}) {
  return (
    <_Component className={_utils.cx(_styles, "lined-heading-div")} tag="div">
      <_Builtin.Block
        className={_utils.cx(_styles, "line-horizontal")}
        tag="div"
      />
      <_Builtin.Heading
        className={_utils.cx(_styles, "linead-header")}
        tag="h1"
      >
        {text}
      </_Builtin.Heading>
      <_Builtin.Block
        className={_utils.cx(_styles, "line-horizontal")}
        tag="div"
      />
    </_Component>
  );
}
