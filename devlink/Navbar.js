"use client";
import React from "react";
import * as _Builtin from "./_Builtin";
import { NavbarLink } from "./NavbarLink";
import * as _utils from "./utils";
import _styles from "./Navbar.module.css";

export function Navbar({ as: _Component = _Builtin.Block }) {
  return (
    <_Component className={_utils.cx(_styles, "navbar-menu-div")} tag="div">
      <_Builtin.HtmlEmbed
        className={_utils.cx(_styles, "code-embed-invisible")}
        value="%3Cstyle%3E%0A.navbar-link-container%3Ahover%20.navbar-link-text.arrow%7B%0A%09width%3A%2013px%3B%0A%20%20opacity%3A%20100%20!important%3B%0A%7D%0A.navbar-link-container%3Ahover%20.navbar-link-text.number%7B%0A%20%20margin-right%3A%2013px%3B%0A%0A%7D%0A%0A.navbar-links-list%3Ahas(.navbar-link-container%3Ahover)%20.navbar-link-container%3Anot(%3Ahover)%20%7B%0A%20%20opacity%3A%200.4%20!important%3B%0A%7D%0A%0A%3C%2Fstyle%3E"
      />
      <_Builtin.Block
        className={_utils.cx(_styles, "navbar-header")}
        tag="div"
        navbar-item=""
      >
        <_Builtin.HtmlEmbed
          className={_utils.cx(_styles, "animated-logo-code")}
          value="%3Cdiv%20id%3D%22animated-logo%22%20style%3D%22position%3Arelative%3B%22%3E%3C%2Fdiv%3E%0A%0A%3Cscript%3E%0Adocument.addEventListener('DOMContentLoaded'%2C%20()%20%3D%3E%20%7B%0A%20%20const%20container%20%3D%20document.getElementById('animated-logo')%3B%0A%20%20const%20videoUrl%20%3D%20'https%3A%2F%2Fpub-1e9619a93bf74fd897bf85626ca71380.r2.dev%2FText%2520Logo%2520Fast.webm'%3B%0A%20%20const%20fallbackImg%20%3D%20'https%3A%2F%2Fpub-1e9619a93bf74fd897bf85626ca71380.r2.dev%2FText%2520Logo%2520Fast%2520Fallback.png'%3B%0A%0A%20%20%2F%2F%20Fallback%20image%20stays%20in%20DOM%3B%20we%20just%20toggle%20visibility%0A%20%20const%20img%20%3D%20document.createElement('img')%3B%0A%20%20img.src%20%3D%20fallbackImg%3B%0A%20%20Object.assign(img.style%2C%20%7B%0A%20%20%20%20width%3A%20'100%25'%2C%20height%3A%20'100%25'%2C%20objectFit%3A%20'cover'%2C%20display%3A%20'block'%0A%20%20%7D)%3B%0A%20%20container.appendChild(img)%3B%0A%0A%20%20%2F%2F%20Safari%3F%20Always%20use%20fallback%20(even%20if%20it%20claims%20WebM%20support)%0A%20%20const%20ua%20%3D%20navigator.userAgent%3B%0A%20%20const%20isSafari%20%3D%20%2FSafari%2Fi.test(ua)%20%26%26%20!%2F(Chrome%7CChromium%7CCriOS%7CEdg%7CEdgiOS%7COPR%7COPiOS%7CFxiOS)%2Fi.test(ua)%3B%0A%20%20if%20(isSafari)%20return%3B%0A%0A%20%20%2F%2F%20Non-Safari%3A%20use%20WebM%20if%20supported%0A%20%20const%20testVideo%20%3D%20document.createElement('video')%3B%0A%20%20if%20(testVideo.canPlayType('video%2Fwebm%3B%20codecs%3D%22vp9%22'))%20%7B%0A%20%20%20%20const%20video%20%3D%20document.createElement('video')%3B%0A%20%20%20%20video.src%20%3D%20videoUrl%3B%0A%20%20%20%20video.loop%20%3D%20false%3B%0A%20%20%20%20video.muted%20%3D%20true%3B%0A%20%20%20%20video.playsInline%20%3D%20true%3B%0A%20%20%20%20video.preload%20%3D%20'auto'%3B%0A%20%20%20%20Object.assign(video.style%2C%20%7B%0A%20%20%20%20%20%20width%3A%20'100%25'%2C%20height%3A%20'100%25'%2C%20objectFit%3A%20'cover'%2C%20display%3A%20'none'%20%2F%2F%20start%20hidden%0A%20%20%20%20%7D)%3B%0A%20%20%20%20container.appendChild(video)%3B%0A%0A%20%20%20%20let%20isPlaying%20%3D%20false%3B%0A%0A%20%20%20%20video.addEventListener('loadeddata'%2C%20()%20%3D%3E%20%7B%0A%20%20%20%20%20%20video.pause()%3B%0A%20%20%20%20%20%20video.currentTime%20%3D%200.001%3B%0A%20%20%20%20%7D)%3B%0A%0A%20%20%20%20video.addEventListener('ended'%2C%20()%20%3D%3E%20%7B%0A%20%20%20%20%20%20isPlaying%20%3D%20false%3B%0A%20%20%20%20%20%20video.pause()%3B%0A%20%20%20%20%20%20if%20(!isNaN(video.duration))%20video.currentTime%20%3D%20Math.max(0%2C%20video.duration%20-%200.001)%3B%0A%20%20%20%20%7D)%3B%0A%0A%20%20%20%20const%20startPlayback%20%3D%20()%20%3D%3E%20%7B%0A%20%20%20%20%20%20img.style.display%20%3D%20'none'%3B%0A%20%20%20%20%20%20video.style.display%20%3D%20'block'%3B%0A%20%20%20%20%20%20if%20(video.currentTime%20%3E%200.002)%20video.currentTime%20%3D%200.001%3B%0A%20%20%20%20%20%20const%20p%20%3D%20video.play()%3B%0A%20%20%20%20%20%20if%20(p%20%26%26%20typeof%20p.catch%20%3D%3D%3D%20'function')%20p.catch(()%20%3D%3E%20%7B%7D)%3B%0A%20%20%20%20%20%20isPlaying%20%3D%20true%3B%0A%20%20%20%20%7D%3B%0A%0A%20%20%20%20const%20resetToFirstFrame%20%3D%20()%20%3D%3E%20%7B%0A%20%20%20%20%20%20video.pause()%3B%0A%20%20%20%20%20%20video.style.display%20%3D%20'none'%3B%0A%20%20%20%20%20%20img.style.display%20%3D%20'block'%3B%0A%20%20%20%20%20%20video.addEventListener('seeked'%2C%20()%20%3D%3E%20%7B%20video.pause()%3B%20isPlaying%20%3D%20false%3B%20%7D%2C%20%7B%20once%3A%20true%20%7D)%3B%0A%20%20%20%20%20%20video.currentTime%20%3D%200.001%3B%0A%20%20%20%20%7D%3B%0A%0A%20%20%20%20document.querySelectorAll('.navbar-toggle').forEach(trigger%20%3D%3E%20%7B%0A%20%20%20%20%20%20trigger.addEventListener('click'%2C%20()%20%3D%3E%20%7B%0A%20%20%20%20%20%20%20%20if%20(!isPlaying)%20startPlayback()%3B%0A%20%20%20%20%20%20%20%20else%20resetToFirstFrame()%3B%0A%20%20%20%20%20%20%7D)%3B%0A%20%20%20%20%7D)%3B%0A%20%20%7D%0A%7D)%3B%0A%3C%2Fscript%3E"
        />
      </_Builtin.Block>
      <_Builtin.Block
        className={_utils.cx(_styles, "navbar-links-list")}
        tag="div"
      >
        <NavbarLink
          link={{
            href: "/",
          }}
        />
        <NavbarLink
          text="Projects"
          number="02"
          link={{
            href: "/projects",
          }}
        />
        <NavbarLink
          text="Experiments"
          number="03"
          link={{
            href: "/experiments",
          }}
        />
        <NavbarLink
          text="Collaborate"
          number="04"
          link={{
            href: "/collaborate",
          }}
        />
      </_Builtin.Block>
    </_Component>
  );
}
