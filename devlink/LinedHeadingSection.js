"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import { SquareCornerLine } from "./SquareCornerLine";
import { HeadingLined } from "./HeadingLined";
import * as _utils from "./utils";
import _styles from "./LinedHeadingSection.module.css";

export function LinedHeadingSection({
  as: _Component = _Builtin.Block,
  headingLined1SectionLine1 = "APOTHECARY",
  headingLined1SectionLine2 = "GRID SYSTEM",
  content = (
    <>
      {"[Design Spirit]"}
      <br />
      <br />
      {"Do not box yourself into a rigid system."}
      <br />
      {"The goal is coherence, not consistency."}
      <br />
      {"Reuse components only when it make sense. "}
      <br />
      {"Deviate and subvert expectations."}
    </>
  ),
  text = "",
}) {
  return (
    <_Component className={_utils.cx(_styles, "row")} tag="div">
      <_Builtin.Block
        className={_utils.cx(_styles, "spacer", "vertical-10-prc")}
        tag="div"
      >
        <SquareCornerLine
          square={true}
          squareStyle="Fill"
          leftRight="right"
          upDown="down"
        />
      </_Builtin.Block>
      <_Builtin.Block
        className={_utils.cx(_styles, "line-vertical")}
        tag="div"
      />
      <_Builtin.Block className={_utils.cx(_styles, "col", "fill")} tag="div">
        <_Builtin.Block className={_utils.cx(_styles, "spacer")} tag="div" />
        <HeadingLined text={headingLined1SectionLine1} />
        <HeadingLined text={headingLined1SectionLine2} />
        <_Builtin.Block className={_utils.cx(_styles, "padding-xl")} tag="div">
          <_Builtin.RichText
            className={_utils.cx(_styles, "paragraph-4")}
            tag="div"
            slot=""
          >
            {text}
          </_Builtin.RichText>
        </_Builtin.Block>
        <SquareCornerLine
          square={true}
          squareStyle="Outline"
          leftRight="left"
        />
      </_Builtin.Block>
    </_Component>
  );
}
