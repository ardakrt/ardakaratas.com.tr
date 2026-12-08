/**
 * GPU-Accelerated WebGL Vertical-Bar Halftone + Hidden 'M' Code Matrix Renderer
 * - Single fullscreen-quad GPU draw call (< 0.2 ms on desktop & mobile!)
 * - Zero CPU getImageData() stalls (direct GPU-to-GPU offscreen canvas upload)
 * - Portrait stage framing so wide desktop screens render identically crisp & fast
 * - Smooth bar-to-'M' shader morphing under finger touch lens or zoom
 * - Clean bounded 2D Canvas fallback if WebGL is disabled
 */

import { LilySceneRenderer, type BloomFrameMetrics } from './lilyScene';

export interface LensState {
  active: boolean;
  x: number;
  y: number;
  strength: number;
}

export interface ZoomState {
  scale: number;
  targetScale: number;
  focusX: number;
  focusY: number;
  targetFocusX: number;
  targetFocusY: number;
}

export interface MelekPerfStats {
  renderer: 'webgl' | '2d';
  avgJsMs: number;
  fps: number;
}

declare global {
  interface Window {
    __melekPerf?: MelekPerfStats;
  }
}

const VERT_SHADER = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SHADER = `
precision highp float;

varying vec2 v_uv;

uniform sampler2D u_sceneTex;
uniform sampler2D u_glyphTex;

uniform vec2 u_resolution;
uniform vec4 u_stageRect;   // x: left, y: top, z: stageW, w: stageH
uniform vec2 u_focus;       // normalized (0..1) inside stageRect
uniform float u_zoomScale;
uniform vec2 u_lensPos;     // CSS pixel coordinates (top-left origin)
uniform float u_lensStrength;
uniform float u_time;
uniform float u_bloomEnergy;
uniform float u_holdCharge;   // 0..1 ramps up while pressing & holding
uniform float u_releaseWave;  // 0..1 shockwave expanding on release
uniform vec2 u_releaseOrigin; // CSS pixel coordinates of release origin

const vec3 BG_COLOR = vec3(0.06667, 0.02745, 0.10980); // #11071C

bool isFloralPixel(vec3 rgb, float lum) {
  bool isGreenStem = (rgb.g > rgb.r * 1.15) && (rgb.g > rgb.b * 1.12);
  bool isAmberPollen = (rgb.r > 0.725) && (rgb.g > 0.275) && (rgb.b < 0.431) && (rgb.r > rgb.b * 1.85);
  return !isGreenStem && !isAmberPollen && (lum > 0.22) && (rgb.r > 0.37 || rgb.b > 0.37);
}

void main() {
  vec2 p = v_uv * u_resolution;

  float stageLeft = u_stageRect.x;
  float stageTop = u_stageRect.y;
  float stageW = u_stageRect.z;
  float stageH = u_stageRect.w;

  // Camera zoom around normalized bouquet focus point
  vec2 focusPx = vec2(stageLeft + u_focus.x * stageW, stageTop + u_focus.y * stageH);
  vec2 screenPivot = vec2(u_resolution.x * 0.5, u_resolution.y * 0.48);
  vec2 scenePos = (p - screenPivot) / u_zoomScale + focusPx;
  vec2 stageRel = scenePos - vec2(stageLeft, stageTop);
  vec2 stageUV = stageRel / vec2(stageW, stageH);

  // Instant early-out outside the centered portrait bouquet stage (0 cost on wide monitors)
  if (stageUV.x < -0.02 || stageUV.x > 1.02 || stageUV.y < -0.02 || stageUV.y > 1.02) {
    gl_FragColor = vec4(BG_COLOR, 1.0);
    return;
  }

  // Proportional fine vertical halftone cell pitch (~150 cols x ~162 rows across bouquet)
  float cellW = max(2.4, stageW / 150.0);
  float cellH = cellW * 2.0;
  vec2 cellSize = vec2(cellW, cellH);

  vec2 cellCoord = stageRel / cellSize;
  vec2 cellIdx = floor(cellCoord);
  vec2 cellLocal = fract(cellCoord);

  // Subtle reference-video horizontal scanline materialize drift while flowers open
  float rowDrift = 0.0;
  if (u_bloomEnergy > 0.02) {
    float wave = sin(cellIdx.y * 1.25 + u_time * 10.5);
    if (abs(wave) > 0.80) {
      rowDrift = wave * u_bloomEnergy * (cellW * 2.4);
    }
  }

  // Sample offscreen botanical canvas at cell center
  vec2 cellCenterStage = (cellIdx + 0.5) * cellSize;
  vec2 sampleUV = (cellCenterStage - vec2(rowDrift, 0.0)) / vec2(stageW, stageH);

  vec3 rgb = vec3(0.0);
  if (sampleUV.x >= 0.0 && sampleUV.x <= 1.0 && sampleUV.y >= 0.0 && sampleUV.y <= 1.0) {
    rgb = texture2D(u_sceneTex, sampleUV).rgb;
  }

  float lum = dot(rgb, vec3(0.299, 0.587, 0.114));
  bool isPetalOrBow = isFloralPixel(rgb, lum);

  // Touch finger lens proximity in scene space (expands across bouquet as hold charges!)
  vec2 lensScenePos = (u_lensPos - screenPivot) / u_zoomScale + focusPx;
  float baseLensR = (86.0 * (stageW / 390.0)) / sqrt(u_zoomScale);
  float holdExpandR = stageW * 1.05;
  float lensRadius = mix(baseLensR, holdExpandR, u_holdCharge * u_holdCharge);
  float distLens = length(scenePos - lensScenePos);
  float normLens = clamp(1.0 - distLens / lensRadius, 0.0, 1.0);
  float localLens = normLens * normLens * max(u_lensStrength, u_holdCharge);

  // Expanding shimmer shockwave ring upon releasing a charged hold
  float waveCrest = 0.0;
  if (u_releaseWave > 0.001 && u_releaseWave < 1.0) {
    vec2 relOriginScene = (u_releaseOrigin - screenPivot) / u_zoomScale + focusPx;
    float waveR = u_releaseWave * stageW * 1.15;
    float waveThickness = max(26.0, stageW * 0.14);
    float distToRing = abs(length(scenePos - relOriginScene) - waveR);
    waveCrest = (1.0 - smoothstep(0.0, waveThickness, distToRing)) * (1.0 - u_releaseWave);
  }

  float globalZoomReveal = clamp((u_zoomScale - 1.25) / 0.70, 0.0, 1.0);
  float reveal = max(max(localLens, globalZoomReveal), max(u_holdCharge * 0.85, waveCrest * 0.95));

  // 1. Base vertical halftone bar layer (sleek TikTok video vertical-slit look)
  vec3 barLayer = BG_COLOR;
  if (lum >= 0.068) {
    bool isHalo = lum < 0.20;
    float halfW = isHalo ? 0.19 : 0.285;
    float halfH = clamp(lum * (isHalo ? 0.29 : 0.455), 0.115, 0.43);

    float dx = abs(cellLocal.x - 0.5);
    float dy = abs(cellLocal.y - 0.5);
    float barMask =
      (1.0 - smoothstep(halfW - 0.06, halfW + 0.04, dx)) *
      (1.0 - smoothstep(halfH - 0.04, halfH + 0.04, dy));

    vec3 barCol = isHalo
      ? mix(BG_COLOR, min(vec3(1.0), rgb + vec3(0.125, 0.055, 0.18)), 0.52)
      : rgb;

    // Sparse whisper 'M' glints on brightest 1x petal highlights
    if (isPetalOrBow && lum > 0.64 && mod(cellIdx.y, 3.0) < 0.5 && mod(cellIdx.x + cellIdx.y, 5.0) < 0.5) {
      vec2 gUV = clamp((cellLocal - vec2(0.04, 0.06)) / vec2(0.92, 0.88), 0.0, 1.0);
      float gA = texture2D(u_glyphTex, gUV).a;
      barLayer = mix(BG_COLOR, rgb, gA * 0.92);
    } else {
      barLayer = mix(BG_COLOR, barCol, barMask);
    }
  }

  vec3 outColor = barLayer;

  // Shared 3x2 staggered super-block geometry for crisp 'M' glyphs (petals + coded Heart aura)
  vec2 superSize = vec2(cellW * 3.0, cellH * 2.0);
  float blockRow = floor(stageRel.y / superSize.y);
  float staggerX = mod(blockRow, 2.0) * (cellW * 1.5);
  vec2 shiftedStage = stageRel + vec2(staggerX, 0.0);
  vec2 superIdx = floor(shiftedStage / superSize);
  vec2 superLocal = fract(shiftedStage / superSize);
  vec2 superCenterStage = (superIdx + 0.5) * superSize - vec2(staggerX + rowDrift, 0.0);
  vec2 superUV = superCenterStage / vec2(stageW, stageH);

  // Sample crisp 'M' glyph alpha once for this super-block
  vec2 padMin = vec2(0.10, 0.09);
  vec2 padSpan = vec2(0.80, 0.82);
  vec2 glyphUV = (superLocal - padMin) / padSpan;
  float insideGlyph =
    step(0.0, glyphUV.x) * step(glyphUV.x, 1.0) *
    step(0.0, glyphUV.y) * step(glyphUV.y, 1.0);
  float glyphAlpha = texture2D(u_glyphTex, clamp(glyphUV, 0.0, 1.0)).a * insideGlyph;

  // 2. Crystal 'M' Code Matrix layer on flower petals (morphs in on touch, hold, zoom, or shockwave!)
  if (reveal > 0.16) {
    float mBlend = smoothstep(0.16, 0.52, reveal);

    vec3 mSample = vec3(0.0);
    if (superUV.x >= 0.0 && superUV.x <= 1.0 && superUV.y >= 0.0 && superUV.y <= 1.0) {
      mSample = texture2D(u_sceneTex, superUV).rgb;
    }
    float mLum = dot(mSample, vec3(0.299, 0.587, 0.114));
    bool mIsFloral = isFloralPixel(mSample, mLum);

    if (mIsFloral) {
      // Boost petal luminosity slightly so 'M's glow like fine jewelry
      vec3 glowCol = clamp(
        mSample * (1.0 + reveal * 0.24 + u_holdCharge * 0.12) + vec3(0.075, 0.045, 0.09) * reveal,
        0.0,
        1.0
      );

      // Subtle muted background halftone micro-dot behind glyph gaps preserves 3D petal contour
      vec3 mutedUnderlay = mix(BG_COLOR, barLayer, 0.36);
      vec3 mLayer = mix(mutedUnderlay, glowCol, glyphAlpha);

      outColor = mix(barLayer, mLayer, mBlend);
    }
  }

  // 3. Press-and-Hold Climax: Pulsing Right-Side-Up Coded 'M' Heart Aura framing the bouquet!
  if (u_holdCharge > 0.22) {
    float heartAppear = smoothstep(0.22, 0.82, u_holdCharge);
    float beat = 1.0 + 0.036 * sin(u_time * 5.2);

    // Aspect-corrected 1:1 heart coordinates with hy > 0 at TOP (two lobes) and hy < 0 at BOTTOM (tip)
    float hx = ((superUV.x - 0.50) * 2.38) / beat;
    float hy = ((0.445 - superUV.y) * (2.38 * (stageH / stageW)) + 0.10) / beat;

    float hx2 = hx * hx;
    float hy2 = hy * hy;
    float hTerm = hx2 + hy2 - 1.0;
    float hVal = hTerm * hTerm * hTerm - hx2 * hy2 * hy;

    // Gradient-normalized approximate signed distance for uniform rim thickness at lobes & tip
    float gradX = 6.0 * hx * hTerm * hTerm - 2.0 * hx * hy2 * hy;
    float gradY = 6.0 * hy * hTerm * hTerm - 3.0 * hx2 * hy2;
    float heartDist = hVal / max(0.35, length(vec2(gradX, gradY)));

    // Luminous heart outline ribbon (made of pink/gold 'M' glyphs!) + soft interior halo
    float rimRibbon = smoothstep(0.045, -0.015, heartDist) * smoothstep(-0.22, -0.025, heartDist);
    float softFill = smoothstep(0.02, -0.08, heartDist) * 0.20;
    float heartField = max(rimRibbon, softFill) * heartAppear;

    if (heartField > 0.02) {
      // Shimmering rose-pink -> warm pearl-gold color gradient around the heart
      float shimmer = 0.5 + 0.5 * sin(u_time * 4.5 + superIdx.x * 0.45 - superIdx.y * 0.35);
      vec3 heartColor = mix(vec3(1.0, 0.32, 0.64), vec3(1.0, 0.82, 0.92), shimmer * 0.65);

      // In background areas around the lilies, render the coded 'M' heart ribbon cleanly!
      if (lum < 0.24) {
        vec3 heartM = mix(outColor, heartColor, glyphAlpha * heartField * 0.94);
        // Add subtle ambient rose aura behind the heart 'M's
        outColor = heartM + heartColor * (rimRibbon * heartAppear * 0.14);
      } else {
        // On lily petals inside the heart rim, add a subtle warm rose heartbeat rim-light
        outColor += heartColor * (rimRibbon * heartAppear * 0.16);
      }
    }
  }

  // 4. Bioluminescent finger lens halo + expanding release shockwave crest
  if (localLens > 0.01) {
    outColor += vec3(0.14, 0.09, 0.17) * localLens * (1.0 - 0.35 * u_holdCharge);
  }
  if (waveCrest > 0.01) {
    outColor += vec3(0.45, 0.24, 0.42) * waveCrest;
  }

  gl_FragColor = vec4(clamp(outColor, 0.0, 1.0), 1.0);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('WebGL createShader failed');
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(`WebGL shader error: ${info}`);
  }
  return shader;
}

function createGlyphAtlasCanvas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 128, 128);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 100px "Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('M', 64, 67);
  }
  return c;
}

export class HalftoneLilyCanvas {
  private canvas: HTMLCanvasElement;
  private gl: WebGLRenderingContext | null = null;
  private fallbackCtx: CanvasRenderingContext2D | null = null;
  private scene: LilySceneRenderer;

  // WebGL resources
  private program: WebGLProgram | null = null;
  private sceneTex: WebGLTexture | null = null;
  private glyphTex: WebGLTexture | null = null;
  private quadBuf: WebGLBuffer | null = null;
  private uResolution: WebGLUniformLocation | null = null;
  private uStageRect: WebGLUniformLocation | null = null;
  private uFocus: WebGLUniformLocation | null = null;
  private uZoomScale: WebGLUniformLocation | null = null;
  private uLensPos: WebGLUniformLocation | null = null;
  private uLensStrength: WebGLUniformLocation | null = null;
  private uTime: WebGLUniformLocation | null = null;
  private uBloomEnergy: WebGLUniformLocation | null = null;
  private uHoldCharge: WebGLUniformLocation | null = null;
  private uReleaseWave: WebGLUniformLocation | null = null;
  private uReleaseOrigin: WebGLUniformLocation | null = null;

  private cssWidth = 390;
  private cssHeight = 844;
  private dpr = 1;
  private stageLeft = 0;
  private stageTop = 0;
  private stageW = 390;
  private stageH = 844;

  private rafId: number | null = null;
  private startTime = 0;
  private lastFrameTime = 0;
  private lastSceneRenderAt = -1000;
  private lastMetrics: BloomFrameMetrics = {
    overallProgress: 0,
    heroFocusX: 0.51,
    heroFocusY: 0.39,
    activeBloomEnergy: 0,
  };

  private tiltX = 0;
  private tiltY = 0;
  private targetTiltX = 0;
  private targetTiltY = 0;

  // Press-and-hold interaction state
  private isHolding = false;
  private holdCharge = 0;
  private holdEngagedNotified = false;
  private releaseWave = 0;
  private releaseOriginX = 0;
  private releaseOriginY = 0;
  public onHoldStateChange?: (engaged: boolean) => void;

  public lens: LensState = { active: false, x: 0, y: 0, strength: 0 };
  public zoom: ZoomState = {
    scale: 1,
    targetScale: 1,
    focusX: 0.51,
    focusY: 0.39,
    targetFocusX: 0.51,
    targetFocusY: 0.39,
  };

  // Lightweight rolling performance telemetry
  private perfFrameCount = 0;
  private perfJsMsAcc = 0;
  private perfWindowStart = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;

    // Prefer GPU WebGL shader path (1 draw call, 0 getImageData stalls)
    const gl =
      (canvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: false,
      }) as WebGLRenderingContext | null) ||
      (canvas.getContext('experimental-webgl', { alpha: false }) as WebGLRenderingContext | null);

    if (gl && this.initWebGL(gl)) {
      this.gl = gl;
      this.scene = new LilySceneRenderer(false);
    } else {
      const ctx2d = canvas.getContext('2d', { alpha: false });
      if (!ctx2d) {
        throw new Error('Could not initialize WebGL or 2D canvas');
      }
      this.fallbackCtx = ctx2d;
      this.scene = new LilySceneRenderer(true);
    }

    this.resize();
  }

  private initWebGL(gl: WebGLRenderingContext): boolean {
    try {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SHADER);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SHADER);
      const prog = gl.createProgram();
      if (!prog) return false;
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        gl.deleteProgram(prog);
        return false;
      }
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.useProgram(prog);
      this.program = prog;

      // Fullscreen quad triangle strip
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const posLoc = gl.getAttribLocation(prog, 'a_pos');
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
      this.quadBuf = buf;

      // TEXTURE0: Offscreen 3D botanical canvas
      const sceneTex = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, sceneTex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      this.sceneTex = sceneTex;
      gl.uniform1i(gl.getUniformLocation(prog, 'u_sceneTex'), 0);

      // TEXTURE1: One-time crisp 'M' glyph atlas
      const glyphTex = gl.createTexture();
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, glyphTex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      const glyphCanvas = createGlyphAtlasCanvas();
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, glyphCanvas);
      this.glyphTex = glyphTex;
      gl.uniform1i(gl.getUniformLocation(prog, 'u_glyphTex'), 1);

      // Re-upload crisp Geist Mono glyph once webfonts finish loading
      if (typeof document !== 'undefined' && document.fonts?.ready) {
        document.fonts.ready.then(() => {
          if (!this.gl || !this.glyphTex) return;
          const refreshed = createGlyphAtlasCanvas();
          this.gl.activeTexture(this.gl.TEXTURE1);
          this.gl.bindTexture(this.gl.TEXTURE_2D, this.glyphTex);
          this.gl.texImage2D(this.gl.TEXTURE_2D, 0, this.gl.RGBA, this.gl.RGBA, this.gl.UNSIGNED_BYTE, refreshed);
        });
      }

      this.uResolution = gl.getUniformLocation(prog, 'u_resolution');
      this.uStageRect = gl.getUniformLocation(prog, 'u_stageRect');
      this.uFocus = gl.getUniformLocation(prog, 'u_focus');
      this.uZoomScale = gl.getUniformLocation(prog, 'u_zoomScale');
      this.uLensPos = gl.getUniformLocation(prog, 'u_lensPos');
      this.uLensStrength = gl.getUniformLocation(prog, 'u_lensStrength');
      this.uTime = gl.getUniformLocation(prog, 'u_time');
      this.uBloomEnergy = gl.getUniformLocation(prog, 'u_bloomEnergy');
      this.uHoldCharge = gl.getUniformLocation(prog, 'u_holdCharge');
      this.uReleaseWave = gl.getUniformLocation(prog, 'u_releaseWave');
      this.uReleaseOrigin = gl.getUniformLocation(prog, 'u_releaseOrigin');

      return true;
    } catch {
      return false;
    }
  }

  public resize(): void {
    const rect = this.canvas.getBoundingClientRect();
    this.cssWidth = Math.max(300, Math.round(rect.width || window.innerWidth));
    this.cssHeight = Math.max(400, Math.round(rect.height || window.innerHeight));
    // Cap DPR cleanly at 2.0 (visually identical on 3x phones, 2.25x fewer fragment pixels)
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.canvas.width = Math.round(this.cssWidth * this.dpr);
    this.canvas.height = Math.round(this.cssHeight * this.dpr);

    // Centered portrait bouquet framing on wide desktop screens, full-bleed on phones
    this.stageW = Math.min(this.cssWidth, Math.round(this.cssHeight * 0.56));
    this.stageH = this.cssHeight;
    this.stageLeft = Math.round((this.cssWidth - this.stageW) * 0.5);
    this.stageTop = 0;

    if (this.gl) {
      this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    }
  }

  public start(): void {
    this.startTime = performance.now();
    this.lastFrameTime = this.startTime;
    this.lastSceneRenderAt = -1000;
    this.perfFrameCount = 0;
    this.perfJsMsAcc = 0;
    this.perfWindowStart = this.startTime;

    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    const loop = (now: number) => {
      this.tick(now);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  public replay(): void {
    this.startTime = performance.now();
    this.lastSceneRenderAt = -1000;
    this.setZoomMode(false);
  }

  public destroy(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.gl) {
      if (this.sceneTex) this.gl.deleteTexture(this.sceneTex);
      if (this.glyphTex) this.gl.deleteTexture(this.glyphTex);
      if (this.quadBuf) this.gl.deleteBuffer(this.quadBuf);
      if (this.program) this.gl.deleteProgram(this.program);
      this.gl = null;
    }
  }

  public setPointer(x: number, y: number, active: boolean): void {
    this.lens.active = active;
    if (active) {
      this.lens.x = x;
      this.lens.y = y;
      this.targetTiltX = ((x - this.stageLeft) / Math.max(1, this.stageW) - 0.5) * 1.3;
      this.targetTiltY = ((y - this.stageTop) / Math.max(1, this.stageH) - 0.5) * 1.3;
    } else {
      this.targetTiltX = 0;
      this.targetTiltY = 0;
    }
  }

  public setHolding(holding: boolean, x?: number, y?: number): void {
    if (holding) {
      if (typeof x === 'number' && typeof y === 'number') {
        this.setPointer(x, y, true);
      }
      if (!this.isHolding) {
        this.isHolding = true;
        if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
          try {
            navigator.vibrate(12);
          } catch {
            // Ignore unsupported haptic environments
          }
        }
      }
    } else if (this.isHolding) {
      this.isHolding = false;
      if (this.holdCharge > 0.30) {
        this.releaseWave = 0.001;
        this.releaseOriginX = this.lens.x || this.stageLeft + this.stageW * 0.5;
        this.releaseOriginY = this.lens.y || this.stageTop + this.stageH * 0.44;
        const normX = (this.releaseOriginX - this.stageLeft) / Math.max(1, this.stageW);
        const normY = (this.releaseOriginY - this.stageTop) / Math.max(1, this.stageH);
        this.scene.triggerReleaseBurst(normX, normY);
      }
    }
  }

  public setPinchZoom(scale: number, focusNormX?: number, focusNormY?: number): void {
    this.zoom.targetScale = Math.max(1, Math.min(3.2, scale));
    if (typeof focusNormX === 'number' && typeof focusNormY === 'number') {
      // Convert viewport-normalized tap into stage-normalized focus
      const tapPxX = focusNormX * this.cssWidth;
      const tapPxY = focusNormY * this.cssHeight;
      const sx = (tapPxX - this.stageLeft) / Math.max(1, this.stageW);
      const sy = (tapPxY - this.stageTop) / Math.max(1, this.stageH);
      this.zoom.targetFocusX = Math.max(0.15, Math.min(0.85, sx));
      this.zoom.targetFocusY = Math.max(0.15, Math.min(0.82, sy));
    }
  }

  public setZoomMode(enabled: boolean): void {
    if (enabled) {
      this.zoom.targetScale = 2.55;
      this.zoom.targetFocusX = this.lastMetrics.heroFocusX;
      this.zoom.targetFocusY = this.lastMetrics.heroFocusY;
    } else {
      this.zoom.targetScale = 1;
      this.zoom.targetFocusX = 0.5;
      this.zoom.targetFocusY = 0.44;
    }
  }

  private tick(now: number): void {
    if (typeof document !== 'undefined' && document.hidden) return;

    const frameStart = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameTime) / 1000));
    this.lastFrameTime = now;
    const elapsed = (now - this.startTime) / 1000;

    // Smooth camera parallax, zoom & touch lens interpolation
    const ease = 1 - Math.exp(-dt * 8.5);
    this.tiltX += (this.targetTiltX - this.tiltX) * ease;
    this.tiltY += (this.targetTiltY - this.tiltY) * ease;

    const targetLens = this.lens.active ? 1 : 0;
    this.lens.strength += (targetLens - this.lens.strength) * (1 - Math.exp(-dt * 10));

    const zoomEase = 1 - Math.exp(-dt * 7.5);
    this.zoom.scale += (this.zoom.targetScale - this.zoom.scale) * zoomEase;
    this.zoom.focusX += (this.zoom.targetFocusX - this.zoom.focusX) * zoomEase;
    this.zoom.focusY += (this.zoom.targetFocusY - this.zoom.focusY) * zoomEase;

    // Press-and-hold charge ramp (~1.1s up, ~0.65s smooth release decay)
    if (this.isHolding) {
      this.holdCharge = Math.min(1, this.holdCharge + dt * 0.92);
    } else if (this.holdCharge > 0) {
      this.holdCharge = Math.max(0, this.holdCharge - dt * 1.55);
    }

    // Notify React UI only on threshold crossings (zero per-frame re-renders!)
    if (!this.holdEngagedNotified && this.holdCharge >= 0.42) {
      this.holdEngagedNotified = true;
      this.onHoldStateChange?.(true);
    } else if (this.holdEngagedNotified && this.holdCharge <= 0.14 && !this.isHolding) {
      this.holdEngagedNotified = false;
      this.onHoldStateChange?.(false);
    }

    // Advance expanding shimmer shockwave ring after release
    if (this.releaseWave > 0) {
      this.releaseWave += dt * 0.95;
      if (this.releaseWave >= 1) this.releaseWave = 0;
    }

    // Smart offscreen cadence: full refresh during bloom/tilt/hold, smooth 30Hz gentle idle wind sway
    const isActivelyMoving =
      elapsed < 10.0 ||
      this.isHolding ||
      this.holdCharge > 0.01 ||
      this.releaseWave > 0.01 ||
      Math.abs(this.targetTiltX - this.tiltX) > 0.015 ||
      Math.abs(this.targetTiltY - this.tiltY) > 0.015;
    const minSceneIntervalMs = isActivelyMoving ? 15 : 32;
    const shouldRenderScene = now - this.lastSceneRenderAt >= minSceneIntervalMs;

    if (shouldRenderScene) {
      const holdNormX = (this.lens.x - this.stageLeft) / Math.max(1, this.stageW);
      const holdNormY = (this.lens.y - this.stageTop) / Math.max(1, this.stageH);
      this.lastMetrics = this.scene.render(
        elapsed,
        this.tiltX,
        this.tiltY,
        this.holdCharge,
        holdNormX,
        holdNormY,
        dt
      );
      this.lastSceneRenderAt = now;
    }

    if (this.gl && this.sceneTex) {
      const gl = this.gl;
      if (shouldRenderScene) {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, this.sceneTex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.scene.getCanvas());
      }

      gl.uniform2f(this.uResolution, this.cssWidth, this.cssHeight);
      gl.uniform4f(this.uStageRect, this.stageLeft, this.stageTop, this.stageW, this.stageH);
      gl.uniform2f(this.uFocus, this.zoom.focusX, this.zoom.focusY);
      gl.uniform1f(this.uZoomScale, this.zoom.scale);
      gl.uniform2f(this.uLensPos, this.lens.x, this.lens.y);
      gl.uniform1f(this.uLensStrength, this.lens.strength);
      gl.uniform1f(this.uTime, elapsed);
      gl.uniform1f(this.uBloomEnergy, this.lastMetrics.activeBloomEnergy);
      gl.uniform1f(this.uHoldCharge, this.holdCharge);
      gl.uniform1f(this.uReleaseWave, this.releaseWave);
      gl.uniform2f(this.uReleaseOrigin, this.releaseOriginX, this.releaseOriginY);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    } else if (this.fallbackCtx) {
      this.renderFallback2D(elapsed);
    }

    // Record rolling JS frame cost & FPS telemetry
    const jsMs = performance.now() - frameStart;
    this.perfFrameCount++;
    this.perfJsMsAcc += jsMs;
    if (this.perfFrameCount >= 30) {
      const spanSec = Math.max(0.001, (now - this.perfWindowStart) / 1000);
      const stats: MelekPerfStats = {
        renderer: this.gl ? 'webgl' : '2d',
        avgJsMs: Math.round((this.perfJsMsAcc / this.perfFrameCount) * 100) / 100,
        fps: Math.round(this.perfFrameCount / spanSec),
      };
      window.__melekPerf = stats;
      this.canvas.dataset.perf = JSON.stringify(stats);
      this.perfFrameCount = 0;
      this.perfJsMsAcc = 0;
      this.perfWindowStart = now;
    }
  }

  /** Clean bounded 2D Canvas fallback used only when WebGL is unavailable */
  private renderFallback2D(elapsed: number): void {
    const ctx = this.fallbackCtx;
    if (!ctx) return;

    const img = this.scene.getImageData();
    const pixels = img.data;
    const sw = img.width;
    const sh = img.height;

    const W = this.cssWidth;
    const H = this.cssHeight;
    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.fillStyle = '#11071C';
    ctx.fillRect(0, 0, W, H);

    const zScale = this.zoom.scale;
    const fx = this.stageLeft + this.zoom.focusX * this.stageW;
    const fy = this.stageTop + this.zoom.focusY * this.stageH;
    if (zScale > 1.002) {
      ctx.translate(W * 0.5, H * 0.48);
      ctx.scale(zScale, zScale);
      ctx.translate(-fx, -fy);
    }

    const colStep = Math.max(3.6, this.stageW / 105);
    const rowStep = colStep * 2;
    const cols = Math.floor(this.stageW / colStep);
    const rows = Math.floor(this.stageH / rowStep);
    const barW = colStep * 0.55;
    const globalReveal = Math.max(
      Math.max(0, Math.min(1, (zScale - 1.25) / 0.7)),
      this.holdCharge
    );

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${Math.round(rowStep * 1.15)}px "Geist Mono", monospace`;

    for (let rIdx = 0; rIdx < rows; rIdx++) {
      const cy = this.stageTop + (rIdx + 0.5) * rowStep;
      const sy = Math.min(sh - 1, Math.floor(((cy - this.stageTop) / this.stageH) * sh));
      const drift =
        this.lastMetrics.activeBloomEnergy > 0.02 && Math.abs(Math.sin(rIdx * 1.3 + elapsed * 10)) > 0.82
          ? Math.sin(rIdx * 1.3 + elapsed * 10) * 5
          : 0;

      for (let cIdx = 0; cIdx < cols; cIdx++) {
        const cx = this.stageLeft + (cIdx + 0.5) * colStep;
        const sx = Math.min(sw - 1, Math.floor(((cx - this.stageLeft) / this.stageW) * sw));
        const idx = (sy * sw + sx) * 4;
        const r = pixels[idx];
        const g = pixels[idx + 1];
        const b = pixels[idx + 2];
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        if (lum < 0.075) continue;

        const isFloral = !(g > r * 1.15 && g > b * 1.12) && lum > 0.24 && (r > 95 || b > 95);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        if (isFloral && globalReveal > 0.35 && rIdx % 2 === 0 && cIdx % 2 === 0) {
          ctx.fillText('M', cx + drift, cy);
        } else {
          const barH = Math.max(1.5, Math.min(rowStep * 0.85, lum * rowStep * 0.92));
          ctx.fillRect(cx + drift - barW * 0.5, cy - barH * 0.5, barW, barH);
        }
      }
    }
    ctx.restore();
  }
}
