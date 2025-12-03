"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _utils from "./utils";
import _styles from "./FooterSimple.module.css";

export function FooterSimple({ as: _Component = _Builtin.HFlex }) {
  return (
    <_Component className={_utils.cx(_styles, "footer-div")} tag="div">
      <_Builtin.Block
        className={_utils.cx(_styles, "caption-block-div")}
        tag="div"
      >
        <_Builtin.Block
          className={_utils.cx(_styles, "caption-spread-div")}
          tag="div"
        >
          <_Builtin.Block className={_utils.cx(_styles, "caption")} tag="div">
            {"(02)"}
          </_Builtin.Block>
          <_Builtin.Block className={_utils.cx(_styles, "caption")} tag="div">
            {"rationale"}
          </_Builtin.Block>
          <_Builtin.Block className={_utils.cx(_styles, "caption")} tag="div">
            {"sentin"}
          </_Builtin.Block>
        </_Builtin.Block>
        <_Builtin.Paragraph
          className={_utils.cx(_styles, "caption", "justify")}
        >
          {
            "Some think confusion means being lost. That’s just ignorance. True confusion begins after mastery, When every known formula is exhausted, And you’re forced to plunge into the unknown.Some think confusion means being lost. That’s just ignorance. True confusion begins after mastery, When every known formula is exhausted, And you’re forced to plunge into the unknown."
          }
        </_Builtin.Paragraph>
      </_Builtin.Block>
      <_Builtin.Paragraph className={_utils.cx(_styles, "caption", "justify")}>
        {"ConFusion Lab™"}
      </_Builtin.Paragraph>
    </_Component>
  );
}
