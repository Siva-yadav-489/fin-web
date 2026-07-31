"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * Rotating gold globe rendered with three.js, used as an ambient hero
 * background. Textured with the provided gold world map plus a stone grain
 * texture so the surface reads like carved, lit gold.
 *
 * Non-interactive by design: the canvas has pointer-events disabled so it
 * never steals scroll/clicks from the hero content in front of it.
 */
export default function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Flipped true once the effect tears down, so the async height-map build
    // below doesn't touch a disposed material.
    let disposed = false;
    let heightTex: THREE.CanvasTexture | null = null;

    // Respect users who prefer reduced motion — render a still frame.
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      canvas.clientWidth / canvas.clientHeight,
      0.1,
      1000,
    );
    camera.position.set(0, 0, 7.2);

    const renderer = new THREE.WebGLRenderer({
      canvas, // render straight into our own <canvas>
      antialias: true,
      alpha: true, // transparent so the dark hero shows through
    });
    // updateStyle = false so three sizes the drawing buffer but leaves the
    // canvas's CSS size (w-full h-full) to control the displayed size.
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.5;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    // Environment map so the metallic gold has something to reflect — without
    // this a reflective (metallic) material just renders black.
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envMap = pmrem.fromScene(roomEnv, 0.04).texture;
    roomEnv.dispose(); // free the room's geometry/materials; only the PMREM is kept
    scene.environment = envMap;

    // --- Textures -----------------------------------------------------------
    const textureLoader = new THREE.TextureLoader();

    const goldMap = textureLoader.load("/textures/earth-daymap-2k.jpg");
    goldMap.colorSpace = THREE.SRGBColorSpace;
    goldMap.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const stoneNormal = textureLoader.load("/textures/stone-normal-1k.jpg");
    const stoneRoughness = textureLoader.load(
      "/textures/stone-roughness-1k.jpg",
    );
    const stoneDiffuse = textureLoader.load("/textures/stone-diffuse-1k.jpg");

    // Tile the stone detail maps across the sphere for fine surface relief.
    for (const tex of [stoneNormal, stoneRoughness, stoneDiffuse]) {
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(4, 3);
    }

    // --- Earth / gold globe -------------------------------------------------
    const earthGeometry = new THREE.SphereGeometry(4.8, 256, 256);
    const earthMaterial = new THREE.MeshStandardMaterial({
      map: goldMap,
      color: new THREE.Color(0xf3dda6), // warm gold
      normalMap: stoneNormal,
      normalScale: new THREE.Vector2(0.3, 0.3),
      roughnessMap: stoneRoughness,
      roughness: 0.3, // low = glossy / reflective sheen
      metalness: 0.9, // enough to reflect, not so much the gold goes dark
      envMapIntensity: 1.6,
      emissive: new THREE.Color(0x241c0e),
      emissiveIntensity: 0.18,
    });

    // Multiply in the stone diffuse grain so the gold isn't flat, and lift
    // the whole map slightly toward gold. Injected via onBeforeCompile so we
    // keep the standard PBR lighting.
    earthMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.uStone = { value: stoneDiffuse };
      shader.fragmentShader = shader.fragmentShader
        .replace(
          "void main() {",
          `uniform sampler2D uStone;
           void main() {`,
        )
        .replace(
          "#include <map_fragment>",
          `#include <map_fragment>
           vec3 stoneGrain = texture2D( uStone, vMapUv * vec2(4.0, 3.0) ).rgb;
           // subtle multiplicative grain, centered around 1.0 so it darkens
           // and lightens rather than just darkening
           diffuseColor.rgb *= mix( vec3(0.9), stoneGrain * 1.9, 0.28 );`,
        );
    };

    // --- Raised relief: extrude the continents off the sphere ---------------
    // The gold map has GOLD land on CREAM oceans, so brightness alone won't
    // separate them (the oceans are actually lighter). Instead we derive a
    // land mask from colour "goldness" + saturation, blur it into smooth
    // coastal slopes, and use it as a displacement + bump map so the
    // countries physically pop up out of the globe.
    const heightImg = new Image();
    heightImg.src = "/textures/earth-daymap-2k.jpg";
    heightImg.onload = () => {
      if (disposed) return;

      const W = 1024;
      const H = 512;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(heightImg, 0, 0, W, H);
      const { data } = ctx.getImageData(0, 0, W, H);

      // 1. Build the land mask (1 = land, 0 = ocean).
      let mask: Float32Array = new Float32Array(W * H);
      for (let i = 0; i < W * H; i++) {
        const r = data[i * 4] / 255;
        const g = data[i * 4 + 1] / 255;
        const b = data[i * 4 + 2] / 255;
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const sat = max <= 0.001 ? 0 : (max - min) / max;
        const goldness = (r + g) * 0.5 - b; // high for gold, ~0 for cream/grey
        mask[i] = sat > 0.22 && goldness > 0.12 ? 1 : 0;
      }

      // 2. Separable box-blur so coastlines become ramps, not cliffs.
      const blur = (src: Float32Array, radius: number) => {
        const tmp = new Float32Array(W * H);
        for (let y = 0; y < H; y++) {
          for (let x = 0; x < W; x++) {
            let sum = 0;
            let count = 0;
            for (let k = -radius; k <= radius; k++) {
              const xx = x + k;
              if (xx < 0 || xx >= W) continue;
              sum += src[y * W + xx];
              count++;
            }
            tmp[y * W + x] = sum / count;
          }
        }
        for (let x = 0; x < W; x++) {
          for (let y = 0; y < H; y++) {
            let sum = 0;
            let count = 0;
            for (let k = -radius; k <= radius; k++) {
              const yy = y + k;
              if (yy < 0 || yy >= H) continue;
              sum += tmp[yy * W + x];
              count++;
            }
            src[y * W + x] = sum / count;
          }
        }
        return src;
      };
      mask = blur(blur(mask, 3), 2);

      // 3. Write the mask back out as a grayscale height texture.
      const out = ctx.createImageData(W, H);
      for (let i = 0; i < W * H; i++) {
        const v = Math.round(Math.min(1, mask[i]) * 255);
        out.data[i * 4] = v;
        out.data[i * 4 + 1] = v;
        out.data[i * 4 + 2] = v;
        out.data[i * 4 + 3] = 255;
      }
      ctx.putImageData(out, 0, 0);

      heightTex = new THREE.CanvasTexture(canvas);
      heightTex.colorSpace = THREE.NoColorSpace; // raw height data, not colour

      earthMaterial.displacementMap = heightTex;
      earthMaterial.displacementScale = 0.12; // how far land pops out
      earthMaterial.bumpMap = heightTex; // shade the raised coastlines
      earthMaterial.bumpScale = 2.5;
      earthMaterial.needsUpdate = true;
    };

    // Sit the globe low in the frame so it reads as a planet rising from the
    // bottom of the hero, leaving the headline area above it dark.
    const GLOBE_Y = -5.2;

    // Starting longitude (radians) so the globe begins facing a different
    // region rather than the same spot every load, plus a slow spin rate.
    const START_ROTATION = 5.8;
    const ROTATION_SPEED = 0.05;

    const earth = new THREE.Mesh(earthGeometry, earthMaterial);
    earth.rotation.z = 0.28; // gentle axial tilt
    earth.rotation.y = START_ROTATION;
    earth.position.y = GLOBE_Y;
    scene.add(earth);

    // --- Lighting -----------------------------------------------------------
    // Warm gold key light so only the sun-facing crescent glows; the far side
    // falls into shadow and melts into the dark hero background.
    const keyLight = new THREE.DirectionalLight(0xfff0d0, 3.2);
    keyLight.position.set(-6, 3, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffcf8a, 1.4);
    rimLight.position.set(8, -2, -6);
    scene.add(rimLight);

    const ambientLight = new THREE.AmbientLight(0x6a5f42, 1.5);
    scene.add(ambientLight);

    // --- Animation ----------------------------------------------------------
    const clock = new THREE.Clock();
    let frameId = 0;

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();
      earth.rotation.y = START_ROTATION + elapsed * ROTATION_SPEED;
      renderer.render(scene, camera);
    };

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      renderFrame();
    };

    if (prefersReducedMotion) {
      renderFrame();
    } else {
      animate();
    }

    // --- Resize -------------------------------------------------------------
    const handleResize = () => {
      const { clientWidth, clientHeight } = canvas;
      if (clientWidth === 0 || clientHeight === 0) return;
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight, false);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(canvas);

    // --- Cleanup ------------------------------------------------------------
    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      // Don't remove the canvas — React owns that element; just drop the GL
      // context (the canvas persists across remounts, so release it fully).
      renderer.dispose();
      renderer.forceContextLoss();
      earthGeometry.dispose();
      earthMaterial.dispose();
      goldMap.dispose();
      stoneNormal.dispose();
      stoneRoughness.dispose();
      stoneDiffuse.dispose();
      heightTex?.dispose();
      envMap.dispose();
      pmrem.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
