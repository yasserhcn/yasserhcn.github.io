export const vertexShaderSource = `#version 300 es
in vec2 a_position;

void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

export const fragmentShaderSource = `#version 300 es
precision highp float;

out vec4 fragColor;

uniform vec2 uResolution;
uniform float uDpr;
uniform vec2 uPointer;
uniform float uPointerActive;
uniform float uScrollY;

uniform float uCellSize;
uniform float uMinorOpacity;
uniform float uMajorInterval;
uniform float uMajorOpacity;
uniform float uLineWidth;
uniform float uGrain;
uniform float uVignette;

uniform float uPointerRadius;
uniform float uPointerStrength;
uniform float uPointerFalloff;
uniform float uScrollParallax;

uniform float uDimpleDepth;
uniform float uDimpleSoftness;
uniform float uContactShadow;
uniform vec4 uSeats[2];
uniform int uSeatCount;

uniform float uStarCount;
uniform float uStarOpacity;
uniform float uStarParallax;

uniform vec3 uBackground;
uniform vec3 uLineColor;

const int MAX_SEATS = 2;
const float SEAT_RADIUS = 6.0;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

vec3 hash23(vec2 p) {
  vec3 q = vec3(
    dot(p, vec2(127.1, 311.7)),
    dot(p, vec2(269.5, 183.3)),
    dot(p, vec2(419.2, 371.9))
  );
  return fract(sin(q) * 43758.5453);
}

float sdRoundBox(vec2 p, vec2 halfSize, float radius) {
  vec2 q = abs(p) - halfSize + radius;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
}

vec2 deform(vec2 p) {
  vec2 q = p;

  if (uPointerActive > 0.001 && uPointerStrength > 0.0) {
    vec2 delta = p - uPointer;
    float dist = length(delta);
    float falloff = exp(-pow(dist / max(uPointerRadius, 1.0), uPointerFalloff * 2.0));
    q -= normalize(delta + vec2(1e-5)) * (uPointerStrength * falloff);
  }

  if (uDimpleDepth > 0.0) {
    for (int i = 0; i < MAX_SEATS; i++) {
      if (i >= uSeatCount) break;
      vec4 seat = uSeats[i];
      vec2 center = seat.xy + seat.zw * 0.5;
      float d = sdRoundBox(p - center, seat.zw * 0.5, SEAT_RADIUS);
      float falloff = exp(-max(d, 0.0) / max(uDimpleSoftness, 1.0));
      q += normalize(p - center + vec2(1e-5)) * (uDimpleDepth * falloff);
    }
  }

  q.y += uScrollY * (uScrollParallax / 1000.0);
  return q;
}

float gridLayer(vec2 p, float cell, float width) {
  vec2 coord = p / cell;
  vec2 aa = max(fwidth(coord), vec2(1e-6));
  vec2 distanceToLine = abs(fract(coord - 0.5) - 0.5) / aa;
  vec2 line = 1.0 - smoothstep(vec2(0.0), vec2(0.5 * width), distanceToLine);
  return max(line.x, line.y);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x / uDpr, uResolution.y - gl_FragCoord.y / uDpr);
  vec2 warped = deform(p);

  float minor = gridLayer(warped, uCellSize, uLineWidth);
  float major = 0.0;
  if (uMajorInterval > 0.5) {
    major = gridLayer(warped, uCellSize * uMajorInterval, uLineWidth);
  }

  // Hide the fabric beneath seated surfaces. The DOM panel covers this area,
  // but zeroing it keeps the edges clean if a surface is ever translucent.
  float inside = 0.0;
  for (int i = 0; i < MAX_SEATS; i++) {
    if (i >= uSeatCount) break;
    vec4 seat = uSeats[i];
    float d = sdRoundBox(p - (seat.xy + seat.zw * 0.5), seat.zw * 0.5, SEAT_RADIUS);
    inside = max(inside, 1.0 - smoothstep(-1.0, 0.0, d));
  }

  float gridAlpha = (minor * uMinorOpacity) * (1.0 - major) + major * uMajorOpacity;
  gridAlpha *= 1.0 - inside;

  vec3 color = uBackground;
  color = mix(color, uLineColor, clamp(gridAlpha, 0.0, 1.0));

  if (uContactShadow > 0.0) {
    float shadow = 0.0;
    for (int i = 0; i < MAX_SEATS; i++) {
      if (i >= uSeatCount) break;
      vec4 seat = uSeats[i];
      float d = sdRoundBox(p - (seat.xy + seat.zw * 0.5), seat.zw * 0.5, SEAT_RADIUS);
      shadow = max(shadow, exp(-max(d, 0.0) / 16.0));
    }
    color *= 1.0 - shadow * uContactShadow;
  }

  if (uStarOpacity > 0.0 && uStarCount > 0.0) {
    vec2 sp = p + vec2(0.0, uScrollY * (uStarParallax / 1000.0));
    float cellSize = 150.0;
    vec2 cell = floor(sp / cellSize);
    vec3 h = hash23(cell);
    float density = clamp(uStarCount / 140.0, 0.0, 0.95);
    float exists = step(1.0 - density, h.x);
    vec2 center = (cell + vec2(h.y, h.z)) * cellSize;
    float star = smoothstep(1.7, 0.0, length(sp - center)) * exists;
    star *= 0.35 + 0.65 * hash21(cell + 7.31);
    color += vec3(0.86, 0.89, 0.95) * star * uStarOpacity;
  }

  vec2 uv = p / max(uResolution, vec2(1.0));
  float edge = smoothstep(0.35, 0.92, length((uv - 0.5) * vec2(1.05, 0.95)));
  color *= 1.0 - edge * uVignette * 0.55;

  float grain = hash21(gl_FragCoord.xy + vec2(floor(uScrollY * 0.5), 3.0)) - 0.5;
  color += grain * uGrain;

  fragColor = vec4(color, 1.0);
}
`;
