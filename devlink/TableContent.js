"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _utils from "./utils";
import _styles from "./TableContent.module.css";

export function TableContent({
  as: _Component = _Builtin.Block,
  label = "Name",
  content = "ConFusion Lab",
  variant = "Base",
  image = "",
  hide,
}) {
  const _styleVariantMap = {
    Base: "",
    Fill: "w-variant-7bf984ef-ac7a-d6ec-cc26-d0047852ff4f",
    Img: "w-variant-24fce499-42a9-9b1b-51d7-9c32ea5ae38c",
    "sm text": "w-variant-575f6b90-ee60-ccb8-55dd-d2d15bd1cc73",
  };

  const _activeStyleVariant = _styleVariantMap[variant];

  return hide ? (
    <_Component
      className={_utils.cx(_styles, "table-content-div", _activeStyleVariant)}
      tag="div"
    >
      <_Builtin.Block
        className={_utils.cx(
          _styles,
          "table-content-label",
          _activeStyleVariant
        )}
        tag="div"
      >
        {label}
      </_Builtin.Block>
      <_Builtin.Block
        className={_utils.cx(
          _styles,
          "",
          "table-content-text",
          _activeStyleVariant
        )}
        tag="div"
      >
        {content}
      </_Builtin.Block>
      <_Builtin.Image
        className={_utils.cx(_styles, "table-content-img", _activeStyleVariant)}
        loading="lazy"
        width="auto"
        height="auto"
        alt=""
        src={image}
      />
    </_Component>
  ) : null;
}
