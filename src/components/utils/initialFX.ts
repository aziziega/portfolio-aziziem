import { SplitText } from "gsap/SplitText";
import gsap from "gsap";
import { lenis } from "../Navbar";

gsap.registerPlugin(SplitText);

export function initialFX() {
  document.body.style.overflowY = "auto";
  if (lenis) {
    lenis.start();
  }
  const mainElem = document.getElementsByTagName("main")[0];
  if (mainElem) {
    mainElem.classList.add("main-active");
  }

  const splits: SplitText[] = [];
  const ctx = gsap.context(() => {
    const landingText = new SplitText(
      [".landing-info h3", ".landing-intro h2", ".landing-intro h1"],
      {
        type: "chars,lines",
        linesClass: "split-line",
      }
    );
    splits.push(landingText);

    gsap.fromTo(
      landingText.chars,
      { opacity: 0, y: 80, filter: "blur(5px)" },
      {
        opacity: 1,
        duration: 1.0,
        filter: "blur(0px)",
        ease: "power3.inOut",
        y: 0,
        stagger: 0.025,
        delay: 0.1,
      }
    );

    const TextProps = { type: "chars,lines", linesClass: "split-h2" };

    const landingText2 = new SplitText(".landing-h2-info", TextProps);
    const landingText4 = new SplitText(".landing-h2-1", TextProps);
    splits.push(landingText2, landingText4);

    gsap.fromTo(
      [...landingText2.chars, ...landingText4.chars],
      { opacity: 0, y: 80, filter: "blur(5px)" },
      {
        opacity: 1,
        duration: 1.0,
        filter: "blur(0px)",
        ease: "power3.inOut",
        y: 0,
        stagger: 0.025,
        delay: 0.1,
      }
    );

    gsap.fromTo(
      ".landing-info-h2",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        duration: 0.9,
        ease: "power1.inOut",
        y: 0,
        delay: 0.3,
      }
    );
    gsap.fromTo(
      [".header", ".icons-section", ".nav-fade"],
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.9,
        ease: "power1.inOut",
        delay: 0.05,
      }
    );

    const landingText3 = new SplitText(".landing-h2-info-1", TextProps);
    const landingText5 = new SplitText(".landing-h2-2", TextProps);
    splits.push(landingText3, landingText5);

    LoopText(landingText4, landingText5);
    LoopText(landingText2, landingText3);
  });

  return () => {
    ctx.revert();
    splits.forEach((split) => split.revert());
  };
}

function LoopText(Text1: SplitText, Text2: SplitText) {
  const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
  const delay = 4;
  const delay2 = delay * 2 + 1;

  tl.fromTo(
    Text2.chars,
    { opacity: 0, y: 80 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power3.inOut",
      y: 0,
      stagger: 0.08,
      delay: delay,
    },
    0
  )
    .fromTo(
      Text1.chars,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        duration: 1.2,
        ease: "power3.inOut",
        y: 0,
        stagger: 0.08,
        delay: delay2,
      },
      1
    )
    .fromTo(
      Text1.chars,
      { opacity: 1, y: 0 },
      {
        opacity: 0,
        y: -80,
        duration: 1.2,
        ease: "power3.inOut",
        stagger: 0.08,
        delay: delay,
      },
      0
    )
    .to(
      Text2.chars,
      {
        opacity: 0,
        y: -80,
        duration: 1.2,
        ease: "power3.inOut",
        stagger: 0.08,
        delay: delay2,
      },
      1
    );
}
