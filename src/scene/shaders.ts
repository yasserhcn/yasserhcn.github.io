const NOISE = /* glsl */ `
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));

  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 4; i++) {
    value += amplitude * valueNoise(p);
    p = p * 2.03 + vec2(11.7, 5.3);
    amplitude *= 0.5;
  }
  return value;
}
`

export const starVertex = /* glsl */ `
attribute float aSize;
attribute float aSeed;
attribute vec3 aColor;

uniform float uTime;
uniform float uStars;
uniform float uFade;
uniform float uPixelRatio;

varying vec3 vColor;
varying float vAlpha;

void main() {
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);

  float appear = smoothstep(aSeed, min(1.0, aSeed + 0.5), uStars);
  float twinkle = 0.82 + 0.18 * sin(uTime * (0.45 + aSeed * 1.3) + aSeed * 41.0);

  gl_PointSize = aSize * uPixelRatio * (320.0 / max(-mvPosition.z, 0.1));
  gl_PointSize = clamp(gl_PointSize, 0.5, 7.0);

  vColor = aColor;
  vAlpha = appear * uFade * twinkle;
  gl_Position = projectionMatrix * mvPosition;
}
`

export const starFragment = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;

void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float d = length(uv) * 2.0;
  if (d > 1.0) discard;

  float core = smoothstep(1.0, 0.12, d);
  float halo = exp(-d * d * 4.8);
  float alpha = (core * 0.5 + halo * 0.34) * vAlpha;
  if (alpha < 0.004) discard;

  vec3 color = vColor * (0.58 + core * 0.62);
  gl_FragColor = vec4(color, alpha);
}
`

export const cloudVertex = /* glsl */ `
uniform float uScale;
uniform float uRotation;

varying vec2 vUv;

void main() {
  vUv = uv;

  float c = cos(uRotation);
  float s = sin(uRotation);
  vec2 p = vec2(
    position.x * c - position.y * s,
    position.x * s + position.y * c
  );

  vec4 mvPosition = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  mvPosition.xy += p * uScale;
  gl_Position = projectionMatrix * mvPosition;
}
`

export const cloudFragment = /* glsl */ `
uniform float uTime;
uniform float uOpacity;
uniform float uSeed;
uniform float uCore;
uniform vec3 uColorA;
uniform vec3 uColorB;

varying vec2 vUv;

${NOISE}

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float d = length(p);
  float mask = smoothstep(1.0, 0.02, d);

  vec2 q = p * 2.4 + uSeed * 13.0 + vec2(uTime * 0.012, -uTime * 0.008);
  float n = fbm(q + fbm(q * 1.6 + uSeed * 3.0) * 0.55);

  float density = smoothstep(0.34, 0.94, n) * mask;
  float core = pow(max(0.0, 1.0 - d), 4.0) * uCore;

  if (density < 0.002 && core < 0.002) discard;

  vec3 color = mix(uColorA, uColorB, smoothstep(0.3, 0.9, n));
  color += vec3(0.5, 0.62, 0.82) * core * 0.6;

  float alpha = clamp(density * uOpacity + core * uOpacity * 0.7, 0.0, 1.0);
  gl_FragColor = vec4(color, alpha);
}
`

export const cosmicGasVertex = /* glsl */ `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
}
`

export const cosmicGasFragment = /* glsl */ `
uniform float uTime;
uniform float uOpacity;
uniform float uAspect;

varying vec2 vUv;

${NOISE}

void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);

  vec2 q = p * 1.6 + vec2(uTime * 0.005, -uTime * 0.0035);
  float n = fbm(q + fbm(q * 1.8 + 4.0) * 0.6);
  float n2 = fbm(p * 3.1 - q * 0.45 + 11.0);

  float density = smoothstep(0.24, 0.86, n * 0.65 + n2 * 0.35);

  vec3 color = mix(vec3(0.06, 0.08, 0.2), vec3(0.28, 0.14, 0.46), n);
  color = mix(color, vec3(0.08, 0.22, 0.34), smoothstep(0.45, 1.0, n2) * 0.65);

  float alpha = density * uOpacity;
  if (alpha < 0.002) discard;

  gl_FragColor = vec4(color, alpha);
}
`

export const glowVertex = /* glsl */ `
uniform float uSize;

varying vec2 vUv;

void main() {
  vUv = uv;

  vec4 mvPosition = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  mvPosition.xy += position.xy * uSize;
  gl_Position = projectionMatrix * mvPosition;
}
`

export const glowFragment = /* glsl */ `
uniform float uIntensity;

varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float d2 = dot(p, p);

  float core = exp(-d2 * 16.0);
  float halo = exp(-d2 * 3.2) * 0.32;
  float alpha = (core + halo) * uIntensity;
  if (alpha < 0.003) discard;

  vec3 color = mix(vec3(1.0, 0.63, 0.27), vec3(1.0, 0.91, 0.72), core);
  gl_FragColor = vec4(color, alpha);
}
`

export const supernovaVertex = /* glsl */ `
uniform float uSize;

varying vec2 vUv;

void main() {
  vUv = uv;

  vec4 mvPosition = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  mvPosition.xy += position.xy * uSize;
  gl_Position = projectionMatrix * mvPosition;
}
`

export const supernovaFragment = /* glsl */ `
uniform float uProgress;
uniform float uIntensity;
uniform float uSeed;
uniform vec3 uColor;

varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  float t = clamp(uProgress, 0.0, 1.0);

  // Short, bright ignition with a compact core.
  float life = pow(1.0 - t, 6.0);
  float core = exp(-r * r * 120.0) * life * 4.0;
  float halo = exp(-r * r * 16.0) * life * 0.9;

  // Slowly expanding shock front.
  float ringRadius = 0.08 + 0.82 * pow(t, 0.65);
  float ringWidth = 0.012 + 0.05 * t;
  float ring = smoothstep(ringWidth, 0.0, abs(r - ringRadius)) * pow(1.0 - t, 2.6);

  // Faint afterglow around the event.
  float glow = exp(-r * r * 4.0) * (1.0 - t) * 0.12;

  float alpha = (core + halo * 0.55 + ring * 0.45 + glow) * uIntensity;
  if (alpha < 0.003) discard;

  float heat = clamp(core * 0.35, 0.0, 1.0);
  vec3 color = mix(uColor, vec3(1.0), heat);
  color = mix(color, uColor * vec3(1.1, 0.72, 0.52), smoothstep(0.3, 1.0, t) * 0.35);

  gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0));
}
`

export const galaxyGlowVertex = /* glsl */ `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

export const galaxyGlowFragment = /* glsl */ `
uniform float uIntensity;
uniform float uTime;

varying vec2 vUv;

${NOISE}

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);

  float disk = exp(-r * r * 7.5);
  float halo = exp(-r * 2.9) * 0.14;

  float angle = atan(p.y, p.x);
  float armPhase = 4.0 * angle + log(max(r, 0.02) / 0.4) * 7.4;
  float spiral = pow(0.5 + 0.5 * cos(armPhase), 2.6);

  float armMask = smoothstep(0.92, 0.12, r) * smoothstep(0.015, 0.16, r);
  float arms = spiral * armMask * 1.15;

  float n = fbm(p * 3.1 + uTime * 0.002 + 2.0);
  float brightness = (disk * 0.62 + halo + arms) * (0.72 + n * 0.5);

  vec3 coreColor = vec3(1.0, 0.7, 0.38);
  vec3 armColor = vec3(0.42, 0.56, 1.0);
  vec3 color = mix(armColor, coreColor, smoothstep(0.38, 0.0, r));

  float alpha = brightness * uIntensity;
  if (alpha < 0.002) discard;

  gl_FragColor = vec4(color * (0.85 + brightness * 0.35), alpha);
}
`
