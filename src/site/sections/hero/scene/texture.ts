import * as THREE from 'three';

const loader = new THREE.ImageBitmapLoader();
loader.setOptions({ imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' });

/** Loads a picture for the scene. The browser unpacks it in the background, so the page never freezes on it. */
export async function loadTexture(file: string) {
  const texture = new THREE.Texture(await loader.loadAsync(file));
  texture.flipY = false; // Already turned by the loader.
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}
