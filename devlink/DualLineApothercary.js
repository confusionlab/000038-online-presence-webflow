"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import { HeadingLined } from "./HeadingLined";
import * as _utils from "./utils";
import _styles from "./DualLineApothercary.module.css";

export function DualLineApothercary({
  as: _Component = _Builtin.HFlex,
  headingLined1Text1 = "APOTHECARY",
  headingLined1Text2 = "GRID SYSTEM",
}) {
  return (
    <_Component
      className={_utils.cx(_styles, "dual-line-apothecary")}
      tag="div"
    >
      <HeadingLined text={headingLined1Text1} />
      <HeadingLined text={headingLined1Text2} />
    </_Component>
  );
}
