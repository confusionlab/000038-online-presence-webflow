"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import { Square } from "./Square";
import * as _utils from "./utils";
import _styles from "./SquareCornerLine.module.css";

export function SquareCornerLine({
  as: _Component = _Builtin.Block,
  square = true,
  squareStyle = null,
  leftRight = "left",
  upDown = "up",
}) {
  return (
    <_Component className={_utils.cx(_styles, "square-corner-line")} tag="div">
      <_Builtin.Block
        className={_utils.cx(_styles, "line-horizontal")}
        tag="div"
      />
      <Square variant={squareStyle} />
    </_Component>
  );
}
