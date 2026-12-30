import { useEffect, useRef } from "react";
import "./styles/Cursor.css";
import gsap from "gsap";

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) {
      return;
    }

    let hover = false;
    let rafId = 0;
    let hasMoved = false;
    const mousePos = { x: -100, y: -100 };
    const cursorPos = { x: -100, y: -100 };

    const setX = gsap.quickSetter(cursor, "x", "px");
    const setY = gsap.quickSetter(cursor, "y", "px");
    setX(cursorPos.x);
    setY(cursorPos.y);

    const loop = () => {
      if (hover) {
        rafId = 0;
        return;
      }
      const dx = mousePos.x - cursorPos.x;
      const dy = mousePos.y - cursorPos.y;

      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
        cursorPos.x = mousePos.x;
        cursorPos.y = mousePos.y;
        setX(cursorPos.x);
        setY(cursorPos.y);
        rafId = 0;
        return;
      }

      cursorPos.x += dx / 6;
      cursorPos.y += dy / 6;
      setX(cursorPos.x);
      setY(cursorPos.y);
      rafId = requestAnimationFrame(loop);
    };

    const onMouseMove = (e: MouseEvent) => {
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;
      if (!hasMoved) {
        hasMoved = true;
        cursorPos.x = e.clientX;
        cursorPos.y = e.clientY;
        setX(cursorPos.x);
        setY(cursorPos.y);
        return;
      }
      if (!hover && !rafId) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("[data-cursor]") as HTMLElement | null;
      if (!target) return;

      const cursorType = target.dataset.cursor;
      if (cursorType === "icons") {
        const rect = target.getBoundingClientRect();
        cursor.classList.remove("cursor-disable");
        cursor.classList.add("cursor-icons");
        hover = true;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        gsap.to(cursor, {
          x: rect.left,
          y: rect.top,
          duration: 0.15,
          overwrite: "auto",
        });
        cursor.style.setProperty("--cursorH", `${rect.height}px`);
      } else if (cursorType === "disable") {
        cursor.classList.remove("cursor-icons");
        cursor.classList.add("cursor-disable");
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("[data-cursor]") as HTMLElement | null;
      if (!target) return;
      const related = (e.relatedTarget as HTMLElement | null)?.closest("[data-cursor]");
      if (related === target) return;

      cursor.classList.remove("cursor-disable", "cursor-icons");
      hover = false;
      if (!rafId) {
        rafId = requestAnimationFrame(loop);
      }
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, []);

  return <div className="cursor-main" ref={cursorRef}></div>;
};

export default Cursor;
