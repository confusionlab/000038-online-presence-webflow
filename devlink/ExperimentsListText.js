"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _utils from "./utils";
import _styles from "./ExperimentsListText.module.css";

export function ExperimentsListText({
  as: _Component = _Builtin.Block,
  text = "Rive and Pixi ConFusion Lab Test",
  number = "12",
  image = "",
}) {
  return (
    <_Component
      className={_utils.cx(_styles, "experiment-link-text-div")}
      tag="div"
    >
      <_Builtin.Block
        className={_utils.cx(_styles, "experiment-link-text")}
        tag="div"
      >
        {text}
      </_Builtin.Block>
      <_Builtin.Block
        className={_utils.cx(_styles, "experiment-dotted-underline")}
        tag="div"
      />
      <_Builtin.Block
        className={_utils.cx(_styles, "experiment-link-text")}
        tag="div"
      >
        {number}
      </_Builtin.Block>
      <_Builtin.HtmlEmbed value="%3Cstyle%3E%0A%0A.experiment-link-text-div%3Ahover%20%7B%0A%20%20background-color%3A%20black%3B%0A%20%20transition-duration%3A%200s%3B%20%2F*%20instant%20in%20*%2F%0A%7D%0A%0A.experiment-link-text-div%3Ahover%20.experiment-link-text%20%7B%0A%20%20color%3A%20white%3B%0A%20%20transition-duration%3A%200s%3B%20%2F*%20instant%20in%20*%2F%0A%7D%0A%0A.experiment-link-text-div%3Ahover%20.experiment-dotted-underline%20%7B%0A%20%20border-color%3A%20white%3B%0A%20%20transition-duration%3A%200s%3B%20%2F*%20instant%20in%20*%2F%0A%7D%0A%3C%2Fstyle%3E" />
      <_Builtin.Image
        className={_utils.cx(_styles, "experiment-link-image-source")}
        loading="lazy"
        width="auto"
        height="auto"
        alt=""
        src={image}
      />
    </_Component>
  );
}
