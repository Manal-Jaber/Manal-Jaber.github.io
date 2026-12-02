// Spiral galaxy drawn with plain three.js: one Points object and one shader.
// This module is loaded on demand by GalaxyCanvas, so three.js stays out of
// the initial page bundle.
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Timer,
  WebGLRenderer,
} from "three";

export type GalaxyOptions = {
  /** Number of stars. Fewer on small screens. */
  count: number;
  /** When false, a single still frame is drawn and nothing animates. */
  animate: boolean;
  /** Called once, after the first frame has been drawn. */
  onReady?: () => void;
};

const RADIUS = 5;
const BRANCHES = 3;
const SPIN = 0.85; // how tightly the arms wind
const SCATTER = 0.5; // how far stars stray from their arm
const COLOR_CORE = "#f3d6ff";
const COLOR_MID = "#a97cf8";
const COLOR_EDGE = "#4a1d96";

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uSpeed;
  attribute float aScale;
  attribute vec3 aColor;
  varying vec3 vColor;

  void main() {
    // Differential rotation in the galaxy plane: inner stars orbit faster.
    vec3 p = position;
    float dist = length(p.xz);
    float angle = atan(p.x, p.z) + uTime * uSpeed / (dist + 0.6);
    p.x = sin(angle) * dist;
    p.z = cos(angle) * dist;

    vec4 viewPosition = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = uSize * aScale / -viewPosition.z;
    vColor = aColor;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;

  void main() {
    // Soft round glow. No discard and no branches: the falloff reaches zero
    // at the edge of the point, and additive blending hides the corners.
    float d = distance(gl_PointCoord, vec2(0.5));
    float glow = 1.0 - smoothstep(0.0, 0.5, d);
    glow = glow * glow;
    gl_FragColor = vec4(vColor, glow * uOpacity);
    #include <colorspace_fragment>
  }
`;

function buildGeometry(count: number) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const scales = new Float32Array(count);

  const core = new Color(COLOR_CORE);
  const mid = new Color(COLOR_MID);
  const edge = new Color(COLOR_EDGE);
  const color = new Color();
  // Cubing a random number keeps most stars close to their arm.
  const stray = () =>
    Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1);

  for (let i = 0; i < count; i++) {
    const radius = Math.pow(Math.random(), 1.35) * RADIUS;
    const angle = ((i % BRANCHES) / BRANCHES) * Math.PI * 2 + radius * SPIN;
    const spread = SCATTER * (0.35 + radius * 0.3);

    positions[i * 3] = Math.cos(angle) * radius + stray() * spread;
    positions[i * 3 + 1] = stray() * spread * 0.45;
    positions[i * 3 + 2] = Math.sin(angle) * radius + stray() * spread;

    const t = radius / RADIUS;
    if (t < 0.35) color.lerpColors(core, mid, t / 0.35);
    else color.lerpColors(mid, edge, (t - 0.35) / 0.65);
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;

    scales[i] = 0.4 + Math.random() * 0.6;
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.setAttribute("aColor", new BufferAttribute(colors, 3));
  geometry.setAttribute("aScale", new BufferAttribute(scales, 1));
  return geometry;
}

/**
 * Draws the galaxy into `canvas`, sized to the canvas's CSS box.
 * Returns a function that stops everything and frees GPU memory.
 * Throws if WebGL is not available.
 */
export function createGalaxy(
  canvas: HTMLCanvasElement,
  { count, animate, onReady }: GalaxyOptions,
) {
  // WebGLRenderer on purpose: a GLSL ShaderMaterial does not run under
  // WebGPURenderer.
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: false,
    powerPreference: "low-power",
  });
  renderer.setClearColor(0x000000, 0);
  // A pixel ratio of 2 draws four times the pixels of 1, so cap it.
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

  const scene = new Scene();
  const camera = new PerspectiveCamera(50, 1, 0.1, 50);
  camera.position.set(0, 0, 7.6);

  const geometry = buildGeometry(count);
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      uTime: { value: 0 },
      uSize: { value: 1 },
      uSpeed: { value: 0.12 },
      uOpacity: { value: 0.8 },
    },
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const galaxy = new Points(geometry, material);
  galaxy.rotation.set(0.95, 0, 0.3); // tilt the disc towards the viewer
  galaxy.frustumCulled = false; // the shader moves the points
  scene.add(galaxy);

  const render = () => renderer.render(scene, camera);

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (width === 0 || height === 0) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    // Point size follows the drawing buffer height, so stars keep the same
    // apparent size at any resolution.
    material.uniforms.uSize.value = renderer.domElement.height * 0.1;
    if (!looping) render();
  };

  const timer = new Timer();
  timer.connect(document); // no huge delta after the tab was hidden
  let looping = false;

  const frame = () => {
    timer.update();
    const delta = Math.min(Math.max(timer.getDelta(), 0), 0.1);
    material.uniforms.uTime.value += delta;
    render();
  };
  const start = () => {
    if (looping || !animate) return;
    looping = true;
    renderer.setAnimationLoop(frame);
  };
  const stop = () => {
    looping = false;
    renderer.setAnimationLoop(null);
  };

  // Follow the element's size, and only animate while it is on screen.
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) start();
    else stop();
  });
  visibilityObserver.observe(canvas);

  // three.js rebuilds its GPU state after a context loss. A still frame has
  // no loop to redraw it, so draw once more when the context comes back.
  const onContextRestored = () => {
    if (!looping) render();
  };
  canvas.addEventListener("webglcontextrestored", onContextRestored);

  resize();
  render();
  onReady?.();

  return function dispose() {
    stop();
    resizeObserver.disconnect();
    visibilityObserver.disconnect();
    canvas.removeEventListener("webglcontextrestored", onContextRestored);
    timer.dispose();
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
}
