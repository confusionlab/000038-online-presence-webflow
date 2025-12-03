"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import { SimpleLinedHeading } from "./SimpleLinedHeading";
import * as _utils from "./utils";
import _styles from "./Stair.module.css";

export function Stair({ as: _Component = _Builtin.Block }) {
  return (
    <_Component className={_utils.cx(_styles, "stair-headings")} tag="div">
      <SimpleLinedHeading />
      <SimpleLinedHeading widthPrefix="_50" number="(02)" />
      <SimpleLinedHeading widthPrefix="_60" number="(03)" />
      <SimpleLinedHeading widthPrefix="_70" number="(04)" />
      <SimpleLinedHeading widthPrefix="_80" number="(05)" />
    </_Component>
  );
}
