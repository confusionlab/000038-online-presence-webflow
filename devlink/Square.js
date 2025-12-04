"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _utils from "./utils";
import _styles from "./Square.module.css";

export function Square({ as: _Component = _Builtin.Block, variant = "Fill" }) {
  const _styleVariantMap = {
    Fill: "",
    Outline: "w-variant-3d7ab828-9039-15e8-9127-5f25873c5063",
  };

  const _activeStyleVariant = _styleVariantMap[variant];

  return (
    <_Component
      className={_utils.cx(_styles, "rectangle", _activeStyleVariant)}
      tag="div"
    />
  );
}
