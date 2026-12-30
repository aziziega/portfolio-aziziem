import * as THREE from "three";
import { sculptCommaHair, createCommaHairLock } from "./commaHair";

/**
 * Sculpts the native stylized Modern Korean Comma Hair directly on the character
 * without triggering an unnecessary network request.
 */
export const loadCustomHair = (
  headBone: THREE.Object3D,
  character: THREE.Object3D
) => {
  sculptCommaHair(character);
  const commaLock = createCommaHairLock();
  headBone.add(commaLock);
};

export default loadCustomHair;
