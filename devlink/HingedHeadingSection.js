"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import { SquareCornerLine } from "./SquareCornerLine";
import * as _utils from "./utils";
import _styles from "./HingedHeadingSection.module.css";

export function HingedHeadingSection({
  as: _Component = _Builtin.Block,
  heading = "Display & Title",
  text = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.",
}) {
  return (
    <_Component className={_utils.cx(_styles, "row")} tag="div">
      <_Builtin.Block
        className={_utils.cx(
          _styles,
          "spacer",
          "vertical-10-prc",
          "bottom-align"
        )}
        tag="div"
      >
        <SquareCornerLine
          square={true}
          squareStyle="Outline"
          leftRight="right"
          upDown="up"
        />
      </_Builtin.Block>
      <_Builtin.Block className={_utils.cx(_styles, "row")} tag="div">
        <_Builtin.Block
          className={_utils.cx(_styles, "line-vertical")}
          tag="div"
        />
        <_Builtin.Block className={_utils.cx(_styles, "col", "fill")} tag="div">
          <_Builtin.Block tag="div">
            <SquareCornerLine
              leftRight="left"
              upDown="down"
              squareStyle="Outline"
            />
            <_Builtin.Block
              className={_utils.cx(_styles, "padding-xl")}
              tag="div"
            >
              <_Builtin.Heading
                className={_utils.cx(_styles, "heading-huge")}
                tag="h1"
              >
                {heading}
              </_Builtin.Heading>
              <_Builtin.Paragraph className={_utils.cx(_styles, "paragraph-5")}>
                {text}
              </_Builtin.Paragraph>
            </_Builtin.Block>
          </_Builtin.Block>
        </_Builtin.Block>
      </_Builtin.Block>
    </_Component>
  );
}
