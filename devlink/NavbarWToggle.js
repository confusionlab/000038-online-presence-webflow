"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import { Navbar } from "./Navbar";
import * as _utils from "./utils";
import _styles from "./NavbarWToggle.module.css";

export function NavbarWToggle({ as: _Component = _Builtin.Block }) {
  return (
    <_Component className={_utils.cx(_styles, "navbar")} tag="div">
      <_Builtin.HtmlEmbed
        className={_utils.cx(_styles, "code-embed-invisible")}
        value="%3Cscript%3E%0Adocument.addEventListener('DOMContentLoaded'%2C%20()%20%3D%3E%20%7B%0A%20document.querySelectorAll('.navbar-toggle').forEach(trigger%20%3D%3E%20%7B%0A%20%20trigger.addEventListener('click'%2C%20function()%7B%20%0A%20%20%20%20document.querySelectorAll('.navbar-hover').forEach(target%20%3D%3E%20target.classList.remove('disabled'))%3B%0A%20%20%20%20document.querySelectorAll('.navbar-toggle').forEach(target%20%3D%3E%20target.classList.add('disabled'))%3B%0A%20%20%20%20%7D)%3B%0A%20%7D)%3B%0A%7D)%3B%0A%0Adocument.addEventListener('DOMContentLoaded'%2C%20()%20%3D%3E%20%7B%20%20%0A%20document.querySelectorAll('.navbar-hover').forEach(trigger%20%3D%3E%20%7B%0A%20%20trigger.addEventListener('mouseleave'%2C%20function()%7B%20%0A%20%20%20%20document.querySelectorAll('.navbar-hover').forEach(target%20%3D%3E%20target.classList.add('disabled'))%3B%20%0A%20%20%20%20document.querySelectorAll('.navbar-toggle').forEach(target%20%3D%3E%20target.classList.remove('disabled'))%3B%0A%20%20%7D)%3B%0A%20%7D)%3B%20%0A%7D)%3B%0A%3C%2Fscript%3E"
      />
      <_Builtin.Block className={_utils.cx(_styles, "navbar-toggle")} tag="div">
        <_Builtin.Image
          className={_utils.cx(_styles, "image-4")}
          loading="lazy"
          width="auto"
          height="auto"
          alt=""
          src="https://cdn.prod.website-files.com/68b8fb0fbec1a20988590f5e/68e8ccbcf80491943683692b_Final_Version01-tiny.png"
        />
      </_Builtin.Block>
      <_Builtin.Block
        className={_utils.cx(_styles, "navbar-hover", "disabled")}
        tag="div"
      >
        <Navbar />
      </_Builtin.Block>
      <_Builtin.Block className={_utils.cx(_styles, "navbar-bg")} tag="div" />
    </_Component>
  );
}
