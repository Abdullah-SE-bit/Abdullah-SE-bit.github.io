import {
  AdditiveBlending, BufferGeometry, Color, DirectionalLight, Float32BufferAttribute,
  Group, HemisphereLight, MathUtils, Mesh, MeshStandardMaterial, NeutralToneMapping, PerspectiveCamera, PMREMGenerator,
  Points, Scene, ShaderMaterial, Vector3, WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { MeshSurfaceSampler } from "three/addons/math/MeshSurfaceSampler.js";
import { makeSculpture, sculptureForms } from "./sculpture-geometry";

const views = [
  { x: .78, y: .47, tilt: .29 }, { x: .28, y: .79, tilt: -.24 }, { x: .76, y: .45, tilt: .53 },
  { x: .22, y: .58, tilt: -.37 }, { x: .79, y: .55, tilt: .13 }, { x: .27, y: .51, tilt: -.49 },
  { x: .75, y: .56, tilt: .31 }, { x: .57, y: .45, tilt: -.15 },
];
const duration = 1560;
const count = 2650;
const dispersedStage = 1;
const motionQuery = "(prefers-reduced-motion: reduce)";
const { clamp, lerp, smoothstep } = MathUtils;

function sculptureSurface(color: Color) {
  const density = { value: 1 };
  const material = new MeshStandardMaterial({
    color,
    metalness: .59,
    roughness: .27,
    envMapIntensity: .8,
  });
  material.customProgramCacheKey = () => "sculpture-dissolve";
  material.onBeforeCompile = (shader) => {
    shader.uniforms.sculptureDensity = density;
    shader.vertexShader = "varying vec3 sculpturePosition;\n" + shader.vertexShader.replace(
      "#include <begin_vertex>", "#include <begin_vertex>\n sculpturePosition = position;",
    );
    shader.fragmentShader = `
      varying vec3 sculpturePosition;
      uniform float sculptureDensity;
      float grain(vec3 point) {
        vec3 mixed = fract(point * 0.1031);
        mixed += dot(mixed, mixed.yzx + 33.33);
        return fract((mixed.x + mixed.y) * mixed.z);
      }
    ` + shader.fragmentShader.replace("#include <clipping_planes_fragment>", `
      #include <clipping_planes_fragment>
      if (sculptureDensity < 0.999 && grain(floor(sculpturePosition * 88.0)) > sculptureDensity) discard;
    `);
  };
  return { material, density };
}

function randomSeeded(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function particleCloud() {
  const random = randomSeeded(941731);
  const randomField = randomSeeded(870133);
  const kicks = new Float32Array(count * 3);
  const field = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const direction = new Vector3();
  for (let index = 0; index < count; index++) {
    direction.set(random() * 2 - 1, random() * 2 - 1, random() * 2 - 1).normalize()
      .multiplyScalar(.26 + random() ** 1.8 * .64).toArray(kicks, index * 3);
    direction.set(randomField() * 2.2 - 1.1, randomField() * 2.2 - 1.1, randomField() * 2 - 1)
      .toArray(field, index * 3);
    seeds[index] = random();
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(new Float32Array(count * 3), 3));
  geometry.setAttribute("destination", new Float32BufferAttribute(new Float32Array(count * 3), 3));
  geometry.setAttribute("kick", new Float32BufferAttribute(kicks, 3));
  geometry.setAttribute("field", new Float32BufferAttribute(field, 3));
  geometry.setAttribute("seed", new Float32BufferAttribute(seeds, 1));
  const material = new ShaderMaterial({
    uniforms: {
      phase: { value: 0 },
      time: { value: 0 },
      fromField: { value: 0 },
      toField: { value: 0 },
      fieldThreshold: { value: 0.35 },
      pixelRatio: { value: 1 },
      fromColor: { value: new Color() },
      toColor: { value: new Color() },
    },
    transparent: true,
    blending: AdditiveBlending,
    depthWrite: false,
    vertexShader: `
      uniform float phase;
      uniform float time;
      uniform float fromField;
      uniform float toField;
      uniform float fieldThreshold;
      uniform float pixelRatio;
      attribute vec3 destination;
      attribute vec3 kick;
      attribute vec3 field;
      attribute float seed;
      varying float glint;
      varying float visibility;

      void main() {
        float stagger = seed * 0.13;
        float pull = smoothstep(0.25 + stagger, 0.94, phase);
        float spread = pow(sin(3.14159 * clamp((phase - stagger * 0.7) / (1.0 - stagger * 0.7), 0.0, 1.0)), 1.35);
        vec3 shape = mix(position, destination, pull);
        vec3 radial = mix(normalize(position + vec3(0.0001)), normalize(destination + vec3(0.0001)), pull);
        vec3 tangent = cross(radial, vec3(0.15, 1.0, 0.25));
        vec3 transformed = shape + (kick + radial * 0.35 + tangent * (0.20 + seed * 0.12)) * spread;
        vec4 view = modelViewMatrix * vec4(transformed, 1.0);
        float looseness = mix(fromField, toField, pull);
        float depth = 5.7 + field.z * 1.8;
        vec2 drift = vec2(sin(time * 0.32 + seed * 15.0), cos(time * 0.26 + seed * 12.0));
        vec2 dispersed = field.xy + drift * (0.02 + seed * 0.034);
        vec2 lens = vec2(projectionMatrix[0][0], projectionMatrix[1][1]);
        view.xyz = mix(view.xyz, vec3(dispersed * depth / lens, -depth), looseness);
        gl_Position = projectionMatrix * view;
        gl_PointSize = clamp((1.03 + 2.6 * pow(seed, 1.7)) * pixelRatio * (5.9 / -view.z), 0.9, 5.0);
        visibility = smoothstep(0.025 + stagger, 0.25 + stagger, phase) * (1.0 - smoothstep(0.74, 1.0, phase));
        float ambient = (0.1 + 0.16 * sin(time * 0.75 + seed * 20.0) + seed * 0.35) * smoothstep(fieldThreshold, 0.94, seed);
        visibility = mix(visibility, ambient, looseness);
        glint = seed;
      }
    `,
    fragmentShader: `
      uniform float phase;
      uniform vec3 fromColor;
      uniform vec3 toColor;
      varying float glint;
      varying float visibility;

      void main() {
        float distanceToCenter = length(gl_PointCoord - vec2(0.5));
        if (distanceToCenter > 0.5) discard;
        float falloff = (1.0 - smoothstep(0.13, 0.5, distanceToCenter));
        vec3 pigment = mix(fromColor, toColor, smoothstep(0.28, 0.82, phase));
        vec3 color = mix(pigment, vec3(1.0, 0.94, 0.9), pow(glint, 2.5));
        gl_FragColor = vec4(color, falloff * visibility * (0.32 + 0.48 * glint));
        #include <colorspace_fragment>
      }
    `,
  });
  const points = new Points(geometry, material);
  points.visible = false;
  points.frustumCulled = false;
  return points;
}

function spotlight(scene: Scene, intensity: number, x: number, y: number, z: number) {
  const light = new DirectionalLight(0xffefe5, intensity);
  light.position.set(x, y, z);
  scene.add(light);
}

type Transition = { from: number; to: number; started: number };

export function mountSculpture(canvas: HTMLCanvasElement) {
  const layer = canvas.parentElement!;
  const page = canvas.closest<HTMLElement>("[data-portfolio]")!;
  const root = document.documentElement;
  const palette = getComputedStyle(page);
  const sculptureColor = new Color(palette.getPropertyValue("--peach").trim());
  const ambientParticleColor = new Color(palette.getPropertyValue("--text").trim());
  const preference = matchMedia(motionQuery);
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setClearColor(0, 0);
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = .78;
  const scene = new Scene();
  const camera = new PerspectiveCamera(36, 1, .1, 30);
  camera.position.z = 5.7;
  const object = new Group();
  scene.add(object);
  const studio = new RoomEnvironment();
  const generator = new PMREMGenerator(renderer);
  const lighting = generator.fromScene(studio, .07);
  scene.environment = lighting.texture;
  studio.dispose();
  generator.dispose();
  scene.add(new HemisphereLight(0xffffff, 0x777777, 1.14));
  spotlight(scene, 2.0, -3, 5, 4);
  spotlight(scene, 2.45, 5, 1, -4);
  spotlight(scene, 1.2, -3, -3, 1);

  const meshes = new Map<number, { mesh: Mesh; density: { value: number }; samples: Float32Array }>();
  const particles = particleCloud();
  object.add(particles);
  let frame = 0;
  let lastTime = 0;
  let elapsed = 0;
  let scroll = window.scrollY;
  let width = 1;
  let height = 1;
  let transition: Transition | undefined;
  let preferred = readStage();
  let settled = preferred;

  function readStage() {
    return clamp(Number(page.dataset.sculptureStep) || dispersedStage, dispersedStage, sculptureForms.length - 1);
  }

  function shape(index: number) {
    const existing = meshes.get(index);
    if (existing) return existing;
    const surface = sculptureSurface(sculptureColor);
    const geometry = makeSculpture(index);
    const mesh = new Mesh(geometry, surface.material);
    const sampler = new MeshSurfaceSampler(mesh).build();
    const samples = new Float32Array(count * 3);
    const point = new Vector3();
    for (let particle = 0; particle < count; particle++) {
      sampler.sample(point);
      point.toArray(samples, particle * 3);
    }
    mesh.visible = false;
    object.add(mesh);
    const result = { mesh, density: surface.density, samples };
    meshes.set(index, result);
    return result;
  }

  function startTransition(time: number) {
    const source = shape(settled === dispersedStage ? preferred : settled);
    const destination = shape(preferred === dispersedStage ? settled : preferred);
    for (const [attribute, samples] of [["position", source.samples], ["destination", destination.samples]] as const) {
      const buffer = particles.geometry.getAttribute(attribute) as Float32BufferAttribute;
      buffer.copyArray(samples);
      buffer.needsUpdate = true;
    }
    particles.material.uniforms.fromColor.value.copy(settled === dispersedStage ? ambientParticleColor : sculptureColor);
    particles.material.uniforms.toColor.value.copy(preferred === dispersedStage ? ambientParticleColor : sculptureColor);
    particles.material.uniforms.fromField.value = Number(settled === dispersedStage);
    particles.material.uniforms.toField.value = Number(preferred === dispersedStage);
    transition = { from: settled, to: preferred, started: time };
  }

  function motionAllowed() {
    return !preference.matches && root.dataset.motion !== "off";
  }

  function render(canMove: boolean) {
    const time = elapsed * 1000;
    if (!canMove) {
      transition = undefined;
      settled = preferred;
    }
    if (transition && time - transition.started >= duration) {
      settled = transition.to;
      transition = undefined;
    }
    if (canMove && !transition && preferred !== settled) startTransition(time);

    for (const { mesh } of meshes.values()) mesh.visible = false;
    const phase = transition ? clamp((time - transition.started) / duration, 0, 1) : 0;
    const dispersed = settled === dispersedStage;
    const uniforms = particles.material.uniforms;
    uniforms.time.value = elapsed;
    particles.visible = Boolean(transition) || dispersed;
    if (transition) {
      if (!dispersed) {
        const outgoing = shape(transition.from);
        outgoing.density.value = 1 - smoothstep(phase, .01, .33);
        outgoing.mesh.visible = outgoing.density.value > 0;
      }
      if (transition.to !== dispersedStage) {
        const incoming = shape(transition.to);
        incoming.density.value = smoothstep(phase, .66, .995);
        incoming.mesh.visible = incoming.density.value > 0;
      }
      uniforms.phase.value = phase;
      const state = !dispersed && phase < .33 ? "fracture" : phase < .66 || transition.to === dispersedStage ? "particles" : "assemble";
      if (layer.dataset.sculpturePhase !== state) layer.dataset.sculpturePhase = state;
    } else if (dispersed) {
      uniforms.phase.value = 0;
      uniforms.fromField.value = uniforms.toField.value = 1;
      uniforms.fromColor.value.copy(ambientParticleColor);
      uniforms.toColor.value.copy(ambientParticleColor);
      if (layer.dataset.sculpturePhase !== "dispersed") {
        layer.dataset.sculpturePhase = "dispersed";
        delete layer.dataset.sculptureForm;
      }
    } else {
      const solid = shape(settled);
      solid.mesh.visible = true;
      solid.density.value = 1;
      if (layer.dataset.sculpturePhase !== "solid") layer.dataset.sculpturePhase = "solid";
      const form = sculptureForms[settled].name;
      if (layer.dataset.sculptureForm !== form) layer.dataset.sculptureForm = form;
    }

    const from = views[settled];
    const to = transition ? views[transition.to] : from;
    const transfer = smoothstep(phase, .12, .86);
    const halfHeight = Math.tan(MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    const halfWidth = halfHeight * camera.aspect;
    const mobile = width < 760;
    const progress = scroll / Math.max(640, height);
    const x = lerp(from.x, to.x, transfer) + Math.sin(progress * .66) * .031;
    const y = lerp(from.y, to.y, transfer) + Math.cos(progress * .71) * .024;
    object.position.set((x * 2 - 1) * halfWidth, (1 - y * 2) * halfHeight, 0);
    const scale = Math.min(halfHeight * .73, halfWidth * (mobile ? .99 : .73));
    object.scale.setScalar(scale);
    object.rotation.set(-.38 + Math.sin(progress * .56) * .24 + elapsed * .07,
      -.39 + progress * .56 + elapsed * .12, lerp(from.tilt, to.tilt, transfer));
    renderer.render(scene, camera);
  }

  function animate(time: number) {
    const interval = width < 760 ? 36 : 30;
    if (!lastTime || time - lastTime >= interval) {
      elapsed += lastTime ? Math.min(64, time - lastTime) / 1000 : 0;
      lastTime = time;
      render(true);
    }
    frame = requestAnimationFrame(animate);
  }

  function resize() {
    width = canvas.clientWidth || 1;
    height = canvas.clientHeight || 1;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, width < 760 ? 1.4 : 1.35);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height, false);
    particles.material.uniforms.pixelRatio.value = pixelRatio;
    particles.material.uniforms.fieldThreshold.value = width < 760 ? .74 : .35;
    render(motionAllowed());
  }

  function syncMotion() {
    cancelAnimationFrame(frame);
    lastTime = 0;
    if (!motionAllowed()) render(false);
    else if (!document.hidden) frame = requestAnimationFrame(animate);
  }

  function stageChanged() {
    preferred = readStage();
    if (!motionAllowed()) render(false);
  }

  function readScroll() {
    if (motionAllowed()) scroll = window.scrollY;
  }

  function contextLost(event: Event) {
    event.preventDefault();
    cancelAnimationFrame(frame);
    layer.dataset.sculpturePhase = "unavailable";
  }

  const observe = new MutationObserver(stageChanged);
  observe.observe(page, { attributes: true, attributeFilter: ["data-sculpture-step"] });
  const settings = new MutationObserver(syncMotion);
  settings.observe(root, { attributes: true, attributeFilter: ["data-motion"] });
  const layout = new ResizeObserver(resize);
  layout.observe(layer);
  window.addEventListener("scroll", readScroll, { passive: true });
  preference.addEventListener("change", syncMotion);
  document.addEventListener("visibilitychange", syncMotion);
  canvas.addEventListener("webglcontextlost", contextLost);
  canvas.addEventListener("webglcontextrestored", syncMotion);
  resize();
  syncMotion();

  return () => {
    cancelAnimationFrame(frame);
    observe.disconnect();
    settings.disconnect();
    layout.disconnect();
    window.removeEventListener("scroll", readScroll);
    preference.removeEventListener("change", syncMotion);
    document.removeEventListener("visibilitychange", syncMotion);
    canvas.removeEventListener("webglcontextlost", contextLost);
    canvas.removeEventListener("webglcontextrestored", syncMotion);
    for (const { mesh } of meshes.values()) {
      mesh.geometry.dispose();
      (mesh.material as MeshStandardMaterial).dispose();
    }
    particles.geometry.dispose();
    particles.material.dispose();
    lighting.dispose();
    renderer.dispose();
  };
}
