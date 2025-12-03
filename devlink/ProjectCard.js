"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import * as _utils from "./utils";
import _styles from "./ProjectCard.module.css";

export function ProjectCard({
  as: _Component = _Builtin.Block,
  variant = "Base",
  image = "https://cdn.prod.website-files.com/68b8fb0fbec1a20988590f5e/68ea1cde17bdbfa7e74b6845_Temp-Img-4.jpg",
  type = "Interactive Media",
  year = "2025",
  title = "Project Title Wonderfull",
}) {
  const _styleVariantMap = {
    Base: "",
    Small: "w-variant-6466d310-daf0-acbf-b6c2-ac83d884f6ac",
  };

  const _activeStyleVariant = _styleVariantMap[variant];

  return (
    <_Component
      className={_utils.cx(_styles, "project-card-div", _activeStyleVariant)}
      tag="div"
    >
      <_Builtin.Block
        className={_utils.cx(_styles, "row", _activeStyleVariant)}
        tag="div"
      >
        <_Builtin.Block
          className={_utils.cx(_styles, "line-vertical", _activeStyleVariant)}
          tag="div"
        />
        <_Builtin.Block
          className={_utils.cx(_styles, "col", "fill", _activeStyleVariant)}
          tag="div"
        >
          <_Builtin.Block
            className={_utils.cx(
              _styles,
              "line-horizontal",
              _activeStyleVariant
            )}
            tag="div"
          />
          <_Builtin.Image
            className={_utils.cx(
              _styles,
              "project-item-img",
              _activeStyleVariant
            )}
            width="auto"
            height="auto"
            loading="lazy"
            alt=""
            src={image}
          />
          <_Builtin.Block
            className={_utils.cx(
              _styles,
              "line-horizontal",
              _activeStyleVariant
            )}
            tag="div"
          />
          <_Builtin.Block
            className={_utils.cx(_styles, "row", _activeStyleVariant)}
            tag="div"
          >
            <_Builtin.Block
              className={_utils.cx(
                _styles,
                "project-item-text",
                _activeStyleVariant
              )}
              tag="div"
            >
              {type}
            </_Builtin.Block>
            <_Builtin.Block
              className={_utils.cx(
                _styles,
                "line-vertical",
                _activeStyleVariant
              )}
              tag="div"
            />
            <_Builtin.Block
              className={_utils.cx(
                _styles,
                "project-item-text",
                "year",
                _activeStyleVariant
              )}
              tag="div"
            >
              {year}
            </_Builtin.Block>
          </_Builtin.Block>
          <_Builtin.Block
            className={_utils.cx(
              _styles,
              "line-horizontal",
              _activeStyleVariant
            )}
            tag="div"
          />
          <_Builtin.Block
            className={_utils.cx(
              _styles,
              "project-item-text",
              _activeStyleVariant
            )}
            tag="div"
          >
            {title}
          </_Builtin.Block>
          <_Builtin.Block
            className={_utils.cx(
              _styles,
              "line-horizontal",
              _activeStyleVariant
            )}
            tag="div"
          />
        </_Builtin.Block>
        <_Builtin.Block
          className={_utils.cx(_styles, "line-vertical", _activeStyleVariant)}
          tag="div"
        />
      </_Builtin.Block>
    </_Component>
  );
}
