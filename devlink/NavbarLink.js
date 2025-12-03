"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _utils from "./utils";
import _styles from "./NavbarLink.module.css";

export function NavbarLink({
  as: _Component = _Builtin.Link,
  text = "Manifesto",
  number = "01",

  link = {
    href: "#",
  },
}) {
  return (
    <_Component
      className={_utils.cx(_styles, "navbar-link-container")}
      button={false}
      navbar-item=""
      block="inline"
      options={link}
    >
      <_Builtin.Block
        className={_utils.cx(_styles, "navbar-link-text-container")}
        tag="div"
      >
        <_Builtin.Block
          className={_utils.cx(_styles, "navbar-link-text", "arrow")}
          tag="div"
          arrow="arrow"
        >
          {">"}
        </_Builtin.Block>
        <_Builtin.Block
          className={_utils.cx(_styles, "navbar-link-text")}
          tag="div"
        >
          {text}
        </_Builtin.Block>
      </_Builtin.Block>
      <_Builtin.Block
        className={_utils.cx(_styles, "navbar-link-text", "number")}
        tag="div"
      >
        {number}
      </_Builtin.Block>
    </_Component>
  );
}
