"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import { ApothecaryTag } from "./ApothecaryTag";
import * as _utils from "./utils";
import _styles from "./SectionMainTitle.module.css";

export function SectionMainTitle({
  as: _Component = _Builtin.Block,
  title = "Layout",
  number = "(01)",
  apothecaryTagText1 = "Brand Identity",
  apothecaryTagText2 = "Ver. 01",
  apothecaryTagText3 = "Anatomy of ConFusion Lab",
}) {
  return (
    <_Component className={_utils.cx(_styles, "center")} tag="div">
      <_Builtin.Block className={_utils.cx(_styles, "mouse-text")} tag="div">
        {number}
      </_Builtin.Block>
      <_Builtin.Heading className={_utils.cx(_styles, "heading-3xl")} tag="h1">
        {title}
      </_Builtin.Heading>
      <ApothecaryTag
        text1={apothecaryTagText1}
        text3={apothecaryTagText3}
        text2={apothecaryTagText2}
      />
    </_Component>
  );
}
