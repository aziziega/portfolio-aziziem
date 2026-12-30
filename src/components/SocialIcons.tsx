import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect, useState } from "react";
import HoverLinks from "./HoverLinks";
import { config } from "../config";
import { TerminalModal } from "./TerminalModal";
import { soundFx } from "../utils/soundEffects";

const SocialIcons = () => {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) {
      return;
    }

    const social = document.getElementById("social");
    if (!social) return;

    const cleanups: (() => void)[] = [];

    social.querySelectorAll("span").forEach((item) => {
      const elem = item as HTMLElement;
      const link = elem.querySelector("a") as HTMLElement | null;
      if (!link) return;

      let targetX = 0;
      let targetY = 0;
      let currentX = 0;
      let currentY = 0;
      let rafId = 0;

      const updatePosition = () => {
        const dx = targetX - currentX;
        const dy = targetY - currentY;

        if (Math.abs(dx) < 0.08 && Math.abs(dy) < 0.08) {
          currentX = targetX;
          currentY = targetY;
          link.style.setProperty("--siX", `${currentX}px`);
          link.style.setProperty("--siY", `${currentY}px`);
          rafId = 0;
          return;
        }

        currentX += dx * 0.14;
        currentY += dy * 0.14;
        link.style.setProperty("--siX", `${currentX.toFixed(2)}px`);
        link.style.setProperty("--siY", `${currentY.toFixed(2)}px`);
        rafId = requestAnimationFrame(updatePosition);
      };

      const ensureTicking = () => {
        if (!rafId) {
          rafId = requestAnimationFrame(updatePosition);
        }
      };

      const onMouseMove = (e: MouseEvent) => {
        const rect = elem.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (x > 0 && x < rect.width && y > 0 && y < rect.height) {
          targetX = (x - rect.width / 2) * 0.45;
          targetY = (y - rect.height / 2) * 0.45;
          ensureTicking();
        } else if (targetX !== 0 || targetY !== 0) {
          targetX = 0;
          targetY = 0;
          ensureTicking();
        }
      };

      const onMouseLeave = () => {
        if (targetX !== 0 || targetY !== 0) {
          targetX = 0;
          targetY = 0;
          ensureTicking();
        }
      };

      elem.addEventListener("mousemove", onMouseMove);
      elem.addEventListener("mouseleave", onMouseLeave);

      cleanups.push(() => {
        elem.removeEventListener("mousemove", onMouseMove);
        elem.removeEventListener("mouseleave", onMouseLeave);
        if (rafId) {
          cancelAnimationFrame(rafId);
        }
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <a href={config.contact.github} target="_blank" rel="noopener noreferrer">
            <FaGithub />
          </a>
        </span>
        <span>
          <a href={config.contact.linkedin} target="_blank" rel="noopener noreferrer">
            <FaLinkedinIn />
          </a>
        </span>
        <span>
          <a href={config.contact.twitter} target="_blank" rel="noopener noreferrer">
            <FaXTwitter />
          </a>
        </span>
        <span>
          <a href={config.contact.instagram} target="_blank" rel="noopener noreferrer">
            <FaInstagram />
          </a>
        </span>
      </div>
      <a
        className="resume-button"
        href="/CV-Azizi%20Egatri%20Mu'thi.pdf"
        target="_blank"
        rel="noopener noreferrer"
        download="CV-Azizi-Egatri-Muthi.pdf"
        onClick={(e) => {
          e.preventDefault();
          soundFx.playPop();
          setIsTerminalOpen(true);
        }}
        title="Open Developer Resume & Terminal"
      >
        <HoverLinks text="RESUME" />
        <span>
          <TbNotes />
        </span>
      </a>
      <TerminalModal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
      />
    </div>
  );
};

export default SocialIcons;
