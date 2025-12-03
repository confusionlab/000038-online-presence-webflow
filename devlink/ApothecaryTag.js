"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _utils from "./utils";
import _styles from "./ApothecaryTag.module.css";

export function ApothecaryTag({
  as: _Component = _Builtin.Block,
  text1 = "Type",
  text2 = "Ver. 01",
  text3 = "ConFusion Lab",
}) {
  return (
    <_Component
      className={_utils.cx(_styles, "", "apothecary-tag-container")}
      tag="div"
    >
      <_Builtin.Block className={_utils.cx(_styles, "col")} tag="div">
        <_Builtin.Block
          className={_utils.cx(_styles, "line-horizontal", "thin")}
          tag="div"
        />
        <_Builtin.Block className={_utils.cx(_styles, "row")} tag="div">
          <_Builtin.Block
            className={_utils.cx(_styles, "apothecary-text")}
            tag="div"
          >
            {text1}
          </_Builtin.Block>
          <_Builtin.Block
            className={_utils.cx(_styles, "line-vertical", "thin")}
            tag="div"
          />
          <_Builtin.Block
            className={_utils.cx(_styles, "apothecary-text")}
            tag="div"
          >
            {text2}
          </_Builtin.Block>
        </_Builtin.Block>
        <_Builtin.Block
          className={_utils.cx(_styles, "line-horizontal", "thin")}
          tag="div"
        />
        <_Builtin.Block
          className={_utils.cx(_styles, "apothecary-text")}
          tag="div"
        >
          {text3}
        </_Builtin.Block>
        <_Builtin.Block
          className={_utils.cx(_styles, "line-horizontal", "thin")}
          tag="div"
        />
      </_Builtin.Block>
    </_Component>
  );
}
