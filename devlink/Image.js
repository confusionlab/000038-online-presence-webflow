"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _utils from "./utils";
import _styles from "./Image.module.css";

export function Image({
  as: _Component = _Builtin.Image,
  image = "https://cdn.prod.website-files.com/68b8fb0fbec1a20988590f5e/68e8450c9047ddd954c5ebc7_Final_Version01-mini.png",
}) {
  return (
    <_Component
      className={_utils.cx(_styles, "image-3")}
      loading="lazy"
      width="auto"
      height="auto"
      alt=""
      src="https://cdn.prod.website-files.com/68b8fb0fbec1a20988590f5e/68e8515c0906611bc593b523_Final_Version01-mini-1080.png"
    />
  );
}
