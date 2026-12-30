import { PropsWithChildren, useEffect, useLayoutEffect } from "react";
import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import TechStackNew from "./TechStackNew";
import setSplitText from "./utils/splitText";
import { initialFX } from "./utils/initialFX";
import "../utils/soundEffects";

const MainContainer = ({ children }: PropsWithChildren) => {
  useLayoutEffect(() => {
    const cleanupFX = initialFX();
    return () => {
      cleanupFX?.();
    };
  }, []);

  useEffect(() => {
    let resizeTimer: number | undefined;
    const idleTimer = window.setTimeout(() => {
      setSplitText();
    }, 1050);

    const resizeHandler = () => {
      if (resizeTimer !== undefined) {
        clearTimeout(resizeTimer);
      }
      resizeTimer = window.setTimeout(() => {
        setSplitText();
      }, 150);
    };

    window.addEventListener("resize", resizeHandler);
    return () => {
      clearTimeout(idleTimer);
      if (resizeTimer !== undefined) {
        clearTimeout(resizeTimer);
      }
      window.removeEventListener("resize", resizeHandler);
    };
  }, []);

  return (
    <div className="container-main">
      <Cursor />
      <Navbar />
      <SocialIcons />
      <div className="container-main">
        <Landing>{children}</Landing>
        <About />
        <WhatIDo />
        <Career />
        <Work />
        <TechStackNew />
        <Contact />
      </div>
    </div>
  );
};

export default MainContainer;
