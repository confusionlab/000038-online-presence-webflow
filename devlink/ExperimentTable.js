"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import { TableContent } from "./TableContent";
import * as _utils from "./utils";
import _styles from "./ExperimentTable.module.css";

export function ExperimentTable({ as: _Component = _Builtin.Block }) {
  return (
    <_Component className={_utils.cx(_styles, "table-container-div")} tag="div">
      <_Builtin.Block className={_utils.cx(_styles, "col")} tag="div">
        <_Builtin.Block
          className={_utils.cx(_styles, "line-horizontal")}
          tag="div"
        />
        <_Builtin.Block className={_utils.cx(_styles, "row")} tag="div">
          <TableContent variant="Fill" content="Peek Therapy" />
          <_Builtin.Block
            className={_utils.cx(_styles, "line-vertical")}
            tag="div"
          />
          <TableContent label="No." content="003" />
          <_Builtin.Block
            className={_utils.cx(_styles, "line-vertical")}
            tag="div"
            data-hide-mobile=""
          />
          <TableContent label="Date" content="03/10/25" hide={false} />
        </_Builtin.Block>
        <_Builtin.Block
          className={_utils.cx(_styles, "line-horizontal")}
          tag="div"
        />
        <_Builtin.Block
          className={_utils.cx(_styles, "table-row-spacer")}
          tag="div"
        />
        <_Builtin.Block
          className={_utils.cx(_styles, "line-horizontal")}
          tag="div"
        />
        <_Builtin.Block
          className={_utils.cx(_styles, "row", "mobile-reverse")}
          tag="div"
        >
          <_Builtin.Block
            className={_utils.cx(_styles, "col", "mobile-reverse")}
            tag="div"
          >
            <TableContent content="Web design" label="Kind" />
            <_Builtin.Block
              className={_utils.cx(
                _styles,
                "line-horizontal",
                "mobile-reverse"
              )}
              tag="div"
            />
            <TableContent
              content={
                <>
                  {"Web design, "}
                  <br />
                  {"Lovely, "}
                  <br />
                  {"Severance, "}
                  <br />
                  {"Helena"}
                </>
              }
              label="Tags"
            />
          </_Builtin.Block>
          <_Builtin.Block
            className={_utils.cx(_styles, "line-vertical", "mobile-reverse")}
            tag="div"
          />
          <_Builtin.Block className={_utils.cx(_styles, "col")} tag="div">
            <_Builtin.Block className={_utils.cx(_styles, "row")} tag="div">
              <TableContent
                content={
                  <>
                    {
                      "The sky shifted from blue to gold as the sun dipped below the horizon?"
                    }
                    <br />
                  </>
                }
                label="Question"
              />
              <_Builtin.Block
                className={_utils.cx(_styles, "line-vertical")}
                tag="div"
              />
              <TableContent
                label="Hypothesis"
                content={
                  <>
                    {
                      "The sky shifted from blue to gold as the sun dipped below the horizon, casting long shadows over the quiet street and why did Helena?"
                    }
                    <br />
                  </>
                }
              />
            </_Builtin.Block>
            <_Builtin.Block
              className={_utils.cx(_styles, "line-horizontal")}
              tag="div"
            />
            <_Builtin.Block className={_utils.cx(_styles, "row")} tag="div">
              <TableContent
                content={
                  <>
                    {
                      "The sky shifted from blue to gold as the sun dipped below the horizon, casting long shadows over the quiet street and why did Helena?"
                    }
                    <br />
                  </>
                }
                label="Reflection"
              />
              <_Builtin.Block
                className={_utils.cx(_styles, "line-vertical")}
                tag="div"
              />
              <TableContent
                label="Ref."
                content="003"
                variant="Img"
                image="https://cdn.prod.website-files.com/68b8fb0fbec1a20988590f5e/68e899467e6036e1f513bb68_MacBook%20Pro%2014_%20-%2010.jpeg"
              />
            </_Builtin.Block>
          </_Builtin.Block>
        </_Builtin.Block>
        <_Builtin.Block
          className={_utils.cx(_styles, "line-horizontal")}
          tag="div"
        />
      </_Builtin.Block>
    </_Component>
  );
}
