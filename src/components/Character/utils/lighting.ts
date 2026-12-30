import * as THREE from "three";
import { RGBELoader } from "three-stdlib";
import { gsap } from "gsap";

const setLighting = (scene: THREE.Scene) => {
  const directionalLight = new THREE.DirectionalLight(0xc7a9ff, 0);
  directionalLight.intensity = 0;
  directionalLight.position.set(-0.47, -0.32, -1);
  directionalLight.castShadow = false;
  scene.add(directionalLight);

  const pointLight = new THREE.PointLight(0xc2a4ff, 0, 100, 3);
  pointLight.position.set(3, 12, 4);
  pointLight.castShadow = false;
  scene.add(pointLight);

  let lightsTurnedOn = false;

  new RGBELoader()
    .setPath("/models/")
    .load("char_enviorment.hdr", function (texture) {
      texture.mapping = THREE.EquirectangularReflectionMapping;
      scene.environment = texture;
      scene.environmentRotation.set(5.76, 85.85, 1);
      if (!lightsTurnedOn) {
        scene.environmentIntensity = 0;
      }
    });

  function setPointLight(screenLight: any) {
    if (screenLight.material.opacity > 0.9) {
      pointLight.intensity = screenLight.material.emissiveIntensity * 20;
    } else {
      pointLight.intensity = 0;
    }
  }
  const duration = 2;
  const ease = "power2.inOut";
  function turnOnLights() {
    lightsTurnedOn = true;
    gsap.to(scene, {
      environmentIntensity: 0.64,
      duration: duration,
      ease: ease,
    });
    gsap.to(directionalLight, {
      intensity: 1,
      duration: duration,
      ease: ease,
    });
    const rimEl = document.querySelector(".character-rim") as HTMLElement | null;
    if (rimEl) {
      const currentOpacity = parseFloat(getComputedStyle(rimEl).opacity) || 0.22;
      rimEl.classList.add("rim-ready");
      gsap.fromTo(
        rimEl,
        { opacity: currentOpacity, y: "60%", scale: 1.22 },
        {
          y: "55%",
          opacity: 1,
          scale: 1.4,
          duration: 1.6,
          ease: "power2.out",
        }
      );
    }
  }

  return { setPointLight, turnOnLights };
};

export default setLighting;
