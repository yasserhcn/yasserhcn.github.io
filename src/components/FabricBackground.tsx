import { useEffect, useRef } from 'react';
import { getFabricConfig } from '../config/fabric';
import { theme } from '../config/theme';
import { fragmentShaderSource, vertexShaderSource } from '../fabric/grid-shader';
import { collectSeatRects, subscribeSeats } from '../fabric/seat-registry';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

function hexToRgb(hex: string): [number, number, number] {
  const normalized = hex.replace('#', '');
  const value = Number.parseInt(normalized, 16);
  return [
    ((value >> 16) & 255) / 255,
    ((value >> 8) & 255) / 255,
    (value & 255) / 255,
  ];
}

function compileShader(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('Unable to create shader.');

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(log ?? 'Shader compilation failed.');
  }

  return shader;
}

function createProgram(gl: WebGL2RenderingContext): WebGLProgram {
  const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexShaderSource);
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource);
  const program = gl.createProgram();

  if (!program) throw new Error('Unable to create program.');

  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);

  gl.deleteShader(vertex);
  gl.deleteShader(fragment);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(program);
    gl.deleteProgram(program);
    throw new Error(log ?? 'Program link failed.');
  }

  return program;
}

export function FabricBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const reducedMotionRef = useRef(reducedMotion);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      canvas.hidden = true;
      return;
    }

    let program: WebGLProgram;
    try {
      program = createProgram(gl);
    } catch (error) {
      console.warn('Fabric shader unavailable; using the static grid fallback.', error);
      canvas.hidden = true;
      return;
    }

    const uniforms = {
      resolution: gl.getUniformLocation(program, 'uResolution'),
      dpr: gl.getUniformLocation(program, 'uDpr'),
      pointer: gl.getUniformLocation(program, 'uPointer'),
      pointerActive: gl.getUniformLocation(program, 'uPointerActive'),
      scrollY: gl.getUniformLocation(program, 'uScrollY'),
      cellSize: gl.getUniformLocation(program, 'uCellSize'),
      minorOpacity: gl.getUniformLocation(program, 'uMinorOpacity'),
      majorInterval: gl.getUniformLocation(program, 'uMajorInterval'),
      majorOpacity: gl.getUniformLocation(program, 'uMajorOpacity'),
      lineWidth: gl.getUniformLocation(program, 'uLineWidth'),
      grain: gl.getUniformLocation(program, 'uGrain'),
      vignette: gl.getUniformLocation(program, 'uVignette'),
      pointerRadius: gl.getUniformLocation(program, 'uPointerRadius'),
      pointerStrength: gl.getUniformLocation(program, 'uPointerStrength'),
      pointerFalloff: gl.getUniformLocation(program, 'uPointerFalloff'),
      scrollParallax: gl.getUniformLocation(program, 'uScrollParallax'),
      dimpleDepth: gl.getUniformLocation(program, 'uDimpleDepth'),
      dimpleSoftness: gl.getUniformLocation(program, 'uDimpleSoftness'),
      contactShadow: gl.getUniformLocation(program, 'uContactShadow'),
      seats: gl.getUniformLocation(program, 'uSeats[0]'),
      seatCount: gl.getUniformLocation(program, 'uSeatCount'),
      starCount: gl.getUniformLocation(program, 'uStarCount'),
      starOpacity: gl.getUniformLocation(program, 'uStarOpacity'),
      starParallax: gl.getUniformLocation(program, 'uStarParallax'),
      background: gl.getUniformLocation(program, 'uBackground'),
      lineColor: gl.getUniformLocation(program, 'uLineColor'),
    };

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );

    gl.useProgram(program);
    const position = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const background = hexToRgb(theme.background);
    const lineColor = hexToRgb(theme.line);
    const seats = new Float32Array(8);
    let seatCount = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let scrollY = window.scrollY;
    let pointerX = width / 2;
    let pointerY = height / 2;
    let pointerTargetX = pointerX;
    let pointerTargetY = pointerY;
    let pointerActive = 0;
    let pointerTargetActive = 0;
    let finePointer =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(pointer: fine)').matches
        : true;
    let seatFrame = 0;
    let stopped = false;
    let animationFrame = 0;

    const resize = () => {
      // The canvas is inset inside the scrollbar gutter, so its client box is
      // slightly narrower than window.innerWidth. Use the layout size to keep
      // the shader grid aligned with the rendered canvas.
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      const pixelWidth = Math.max(1, Math.floor(width * dpr));
      const pixelHeight = Math.max(1, Math.floor(height * dpr));

      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }

      gl.viewport(0, 0, pixelWidth, pixelHeight);
    };

    const updateSeats = () => {
      const rects = collectSeatRects(2);
      seatCount = rects.length;

      for (let index = 0; index < rects.length; index += 1) {
        const rect = rects[index];
        seats[index * 4] = rect.left;
        seats[index * 4 + 1] = rect.top;
        seats[index * 4 + 2] = rect.width;
        seats[index * 4 + 3] = rect.height;
      }
    };

    const scheduleSeatUpdate = () => {
      if (seatFrame) return;
      seatFrame = requestAnimationFrame(() => {
        seatFrame = 0;
        updateSeats();
      });
    };

    const onScroll = () => {
      scrollY = window.scrollY;
      scheduleSeatUpdate();
    };

    const onResize = () => {
      resize();
      scheduleSeatUpdate();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      pointerTargetX = event.clientX;
      pointerTargetY = event.clientY;
      pointerTargetActive = 1;
    };

    const onPointerOut = (event: PointerEvent) => {
      if (!event.relatedTarget) pointerTargetActive = 0;
    };

    const onBlur = () => {
      pointerTargetActive = 0;
    };

    const pointerQuery = window.matchMedia('(pointer: fine)');
    const onPointerQuery = () => {
      finePointer = pointerQuery.matches;
    };

    const unsubscribeSeats = subscribeSeats(scheduleSeatUpdate);
    updateSeats();
    resize();

    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerout', onPointerOut, { passive: true });
    window.addEventListener('blur', onBlur);
    pointerQuery.addEventListener('change', onPointerQuery);

    const draw = () => {
      const config = getFabricConfig();
      const reduced = reducedMotionRef.current;
      const ease = Math.max(0.01, Math.min(0.3, config.pointerEase));

      pointerX += (pointerTargetX - pointerX) * ease;
      pointerY += (pointerTargetY - pointerY) * ease;

      const activeTarget = finePointer && !reduced ? pointerTargetActive : 0;
      pointerActive += (activeTarget - pointerActive) * 0.1;

      gl.useProgram(program);

      gl.uniform2f(uniforms.resolution, width, height);
      gl.uniform1f(uniforms.dpr, dpr);
      gl.uniform2f(uniforms.pointer, pointerX, pointerY);
      gl.uniform1f(uniforms.pointerActive, pointerActive);
      gl.uniform1f(uniforms.scrollY, scrollY);

      gl.uniform1f(uniforms.cellSize, config.cellSize);
      gl.uniform1f(uniforms.minorOpacity, config.minorOpacity);
      gl.uniform1f(uniforms.majorInterval, config.majorInterval);
      gl.uniform1f(uniforms.majorOpacity, config.majorOpacity);
      gl.uniform1f(uniforms.lineWidth, config.lineWidth);
      gl.uniform1f(uniforms.grain, config.grain);
      gl.uniform1f(uniforms.vignette, config.vignette);

      gl.uniform1f(uniforms.pointerRadius, config.pointerRadius);
      gl.uniform1f(uniforms.pointerStrength, reduced ? 0 : config.pointerStrength);
      gl.uniform1f(uniforms.pointerFalloff, config.pointerFalloff);
      gl.uniform1f(uniforms.scrollParallax, reduced ? 0 : config.scrollParallax);

      gl.uniform1f(
        uniforms.dimpleDepth,
        config.dimpleEnabled && !reduced ? config.dimpleDepth : 0,
      );
      gl.uniform1f(uniforms.dimpleSoftness, config.dimpleSoftness);
      gl.uniform1f(uniforms.contactShadow, config.dimpleEnabled ? config.contactShadow : 0);
      gl.uniform4fv(uniforms.seats, seats);
      gl.uniform1i(uniforms.seatCount, Math.min(seatCount, 2));

      gl.uniform1f(uniforms.starCount, config.starsEnabled ? config.starCount : 0);
      gl.uniform1f(uniforms.starOpacity, config.starsEnabled ? config.starOpacity : 0);
      gl.uniform1f(uniforms.starParallax, reduced ? 0 : config.starParallax);

      gl.uniform3fv(uniforms.background, background);
      gl.uniform3fv(uniforms.lineColor, lineColor);

      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = () => {
      if (stopped) return;
      animationFrame = requestAnimationFrame(loop);

      // Browsers already pause requestAnimationFrame in background tabs; this
      // guard keeps the intent explicit and avoids a wasted draw on resume.
      if (document.hidden) return;
      draw();
    };

    animationFrame = requestAnimationFrame(loop);

    return () => {
      stopped = true;
      cancelAnimationFrame(animationFrame);
      if (seatFrame) cancelAnimationFrame(seatFrame);

      unsubscribeSeats();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerout', onPointerOut);
      window.removeEventListener('blur', onBlur);
      pointerQuery.removeEventListener('change', onPointerQuery);

      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <div className="fabric-layer" aria-hidden="true">
      <div className="fabric-fallback" />
      <canvas ref={canvasRef} className="fabric-canvas" />
    </div>
  );
}
