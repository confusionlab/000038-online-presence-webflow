"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import { Stair } from "./Stair";
import { FooterSimple } from "./FooterSimple";

export function FooterExpanded({ as: _Component = _Builtin.Block }) {
  return (
    <_Component tag="div">
      <Stair />
      <FooterSimple />
    </_Component>
  );
}
