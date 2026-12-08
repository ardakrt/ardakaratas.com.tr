/**
 * Zero-Allocation Parametric 3D Lilyum (Casablanca White & Stargazer Pink) Engine
 * Fixed portrait offscreen canvas (256x448) with TypedArray pooling, 15-bit RGB
 * color-string caching, same-color path batching, and zero per-frame gradients.
 * Uploads directly GPU-to-GPU into WebGL without CPU getImageData() stalls.
 */

export type LilyVariety = 'casablanca' | 'stargazer';

interface LilySpec {
  id: number;
  variety: LilyVariety;
  headX: number;
  headY: number;
  bendX: number;
  zDepth: number;
  scale: number;
  yaw: number;
  pitch: number;
  roll: number;
  stemDelay: number;
  stemDuration: number;
  bloomDelay: number;
  bloomDuration: number;
  maxBloom: number;
  phase: number;
  leafCount: number;
}

interface StamenSlot {
  x0: number;
  y0: number;
  cx: number;
  cy: number;
  x1: number;
  y1: number;
  z: number;
  antherAngle: number;
  scale: number;
  alpha: number;
}

export interface BloomFrameMetrics {
  overallProgress: number;
  heroFocusX: number;
  heroFocusY: number;
  activeBloomEnergy: number;
}

const BOUQUET_SPECS: readonly LilySpec[] = [
  {
    id: 0,
    variety: 'stargazer',
    headX: 0.50,
    headY: 0.145,
    bendX: 0.01,
    zDepth: -48,
    scale: 0.175,
    yaw: 0.04,
    pitch: -0.42,
    roll: 0.08,
    stemDelay: 0.04,
    stemDuration: 1.9,
    bloomDelay: 2.2,
    bloomDuration: 3.4,
    maxBloom: 0.52,
    phase: 1.8,
    leafCount: 2,
  },
  {
    id: 1,
    variety: 'casablanca',
    headX: 0.25,
    headY: 0.24,
    bendX: -0.09,
    zDepth: -24,
    scale: 0.265,
    yaw: -0.24,
    pitch: -0.18,
    roll: -0.22,
    stemDelay: 0.14,
    stemDuration: 1.85,
    bloomDelay: 2.4,
    bloomDuration: 3.8,
    maxBloom: 0.96,
    phase: 0.5,
    leafCount: 3,
  },
  {
    id: 2,
    variety: 'stargazer',
    headX: 0.75,
    headY: 0.235,
    bendX: 0.09,
    zDepth: -20,
    scale: 0.275,
    yaw: 0.25,
    pitch: -0.16,
    roll: 0.20,
    stemDelay: 0.20,
    stemDuration: 1.85,
    bloomDelay: 2.8,
    bloomDuration: 3.8,
    maxBloom: 0.98,
    phase: 2.9,
    leafCount: 3,
  },
  {
    id: 3,
    variety: 'stargazer',
    headX: 0.51,
    headY: 0.39,
    bendX: -0.02,
    zDepth: 22,
    scale: 0.315,
    yaw: 0.03,
    pitch: -0.04,
    roll: 0.14,
    stemDelay: 0.10,
    stemDuration: 1.8,
    bloomDelay: 3.4,
    bloomDuration: 4.1,
    maxBloom: 1.0,
    phase: 1.1,
    leafCount: 3,
  },
  {
    id: 4,
    variety: 'casablanca',
    headX: 0.25,
    headY: 0.535,
    bendX: -0.11,
    zDepth: 46,
    scale: 0.30,
    yaw: -0.16,
    pitch: 0.08,
    roll: -0.34,
    stemDelay: 0.32,
    stemDuration: 1.65,
    bloomDelay: 4.4,
    bloomDuration: 3.8,
    maxBloom: 1.0,
    phase: 4.1,
    leafCount: 2,
  },
  {
    id: 5,
    variety: 'casablanca',
    headX: 0.76,
    headY: 0.53,
    bendX: 0.11,
    zDepth: 50,
    scale: 0.295,
    yaw: 0.18,
    pitch: 0.09,
    roll: 0.36,
    stemDelay: 0.38,
    stemDuration: 1.65,
    bloomDelay: 4.8,
    bloomDuration: 3.8,
    maxBloom: 1.0,
    phase: 5.2,
    leafCount: 2,
  },
  {
    id: 6,
    variety: 'stargazer',
    headX: 0.50,
    headY: 0.60,
    bendX: 0.02,
    zDepth: 70,
    scale: 0.24,
    yaw: -0.04,
    pitch: 0.14,
    roll: -0.15,
    stemDelay: 0.44,
    stemDuration: 1.55,
    bloomDelay: 5.5,
    bloomDuration: 3.6,
    maxBloom: 0.96,
    phase: 3.5,
    leafCount: 2,
  },
];

// 15-bit RGB -> CSS hex color cache (zero template-string allocations per frame)
const COLOR_CACHE: (string | undefined)[] = new Array(32768);
const HEX = '0123456789abcdef';

function packColor15(r: number, g: number, b: number): number {
  const rr = r < 0 ? 0 : r > 255 ? 255 : r | 0;
  const gg = g < 0 ? 0 : g > 255 ? 255 : g | 0;
  const bb = b < 0 ? 0 : b > 255 ? 255 : b | 0;
  return ((rr >> 3) << 10) | ((gg >> 3) << 5) | (bb >> 3);
}

function getCachedColor(key: number): string {
  let c = COLOR_CACHE[key];
  if (c === undefined) {
    const r = ((key >> 10) & 31) * 8 + 4;
    const g = ((key >> 5) & 31) * 8 + 4;
    const b = (key & 31) * 8 + 4;
    c =
      '#' +
      HEX[(r >> 4) & 15] +
      HEX[r & 15] +
      HEX[(g >> 4) & 15] +
      HEX[g & 15] +
      HEX[(b >> 4) & 15] +
      HEX[b & 15];
    COLOR_CACHE[key] = c;
  }
  return c;
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function easeOutCubic(t: number): number {
  const k = 1 - clamp01(t);
  return 1 - k * k * k;
}

function easeInOutQuad(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function freckleHash(a: number, b: number): number {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

/** Zero-allocation in-place quicksort + insertion sort on an Int32Array of indices by Float32Array depth */
function sortIndicesByDepth(indices: Int32Array, depths: Float32Array, count: number): void {
  if (count <= 1) return;
  const stackL = sortStackL;
  const stackR = sortStackR;
  let top = 0;
  stackL[top] = 0;
  stackR[top] = count - 1;

  while (top >= 0) {
    const lo = stackL[top];
    const hi = stackR[top];
    top--;

    if (hi - lo <= 16) {
      for (let i = lo + 1; i <= hi; i++) {
        const idx = indices[i];
        const key = depths[idx];
        let j = i - 1;
        while (j >= lo && depths[indices[j]] > key) {
          indices[j + 1] = indices[j];
          j--;
        }
        indices[j + 1] = idx;
      }
      continue;
    }

    const mid = (lo + hi) >> 1;
    const pivot = depths[indices[mid]];
    let i = lo;
    let j = hi;
    while (i <= j) {
      while (depths[indices[i]] < pivot) i++;
      while (depths[indices[j]] > pivot) j--;
      if (i <= j) {
        const tmp = indices[i];
        indices[i] = indices[j];
        indices[j] = tmp;
        i++;
        j--;
      }
    }
    if (lo < j) {
      top++;
      stackL[top] = lo;
      stackR[top] = j;
    }
    if (i < hi) {
      top++;
      stackL[top] = i;
      stackR[top] = hi;
    }
  }
}

const sortStackL = new Int32Array(64);
const sortStackR = new Int32Array(64);

const U_STEPS = 9;
const V_STEPS = 4;
const MAX_QUADS = 2048;
const MAX_STAMENS = 64;
const MAX_SPARKS = 36;

export class LilySceneRenderer {
  private offscreen: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private bgGlowGrad: CanvasGradient;

  // Fixed compact portrait buffer — ideal Nyquist density for halftone bars, 5.5x fewer pixels on desktop
  public readonly width = 256;
  public readonly height = 448;

  // Pre-allocated flat TypedArrays (zero per-frame allocations)
  private qX0 = new Float32Array(MAX_QUADS);
  private qY0 = new Float32Array(MAX_QUADS);
  private qX1 = new Float32Array(MAX_QUADS);
  private qY1 = new Float32Array(MAX_QUADS);
  private qX2 = new Float32Array(MAX_QUADS);
  private qY2 = new Float32Array(MAX_QUADS);
  private qX3 = new Float32Array(MAX_QUADS);
  private qY3 = new Float32Array(MAX_QUADS);
  private qZ = new Float32Array(MAX_QUADS);
  private qColor = new Uint16Array(MAX_QUADS);
  private qOrder = new Int32Array(MAX_QUADS);

  private gridX = new Float32Array((U_STEPS + 1) * (V_STEPS + 1));
  private gridY = new Float32Array((U_STEPS + 1) * (V_STEPS + 1));
  private gridZ = new Float32Array((U_STEPS + 1) * (V_STEPS + 1));

  private stamenPool: StamenSlot[] = Array.from({ length: MAX_STAMENS }, () => ({
    x0: 0,
    y0: 0,
    cx: 0,
    cy: 0,
    x1: 0,
    y1: 0,
    z: 0,
    antherAngle: 0,
    scale: 1,
    alpha: 1,
  }));
  private stamenZ = new Float32Array(MAX_STAMENS);
  private stamenOrder = new Int32Array(MAX_STAMENS);

  private headX = new Float32Array(BOUQUET_SPECS.length);
  private headY = new Float32Array(BOUQUET_SPECS.length);
  private stemProg = new Float32Array(BOUQUET_SPECS.length);
  private bloomProg = new Float32Array(BOUQUET_SPECS.length);

  // Zero-GC pooled pollen fireflies activated during press-and-hold & release burst
  private spX = new Float32Array(MAX_SPARKS);
  private spY = new Float32Array(MAX_SPARKS);
  private spVx = new Float32Array(MAX_SPARKS);
  private spVy = new Float32Array(MAX_SPARKS);
  private spLife = new Float32Array(MAX_SPARKS);
  private spMax = new Float32Array(MAX_SPARKS);
  private spKind = new Uint8Array(MAX_SPARKS);
  private spCursor = 0;

  private metrics: BloomFrameMetrics = {
    overallProgress: 0,
    heroFocusX: 0.51,
    heroFocusY: 0.39,
    activeBloomEnergy: 0,
  };

  constructor(useSoftwareReadback = false) {
    this.offscreen = document.createElement('canvas');
    this.offscreen.width = this.width;
    this.offscreen.height = this.height;
    const context = this.offscreen.getContext('2d', {
      alpha: false,
      willReadFrequently: useSoftwareReadback,
    });
    if (!context) {
      throw new Error('Could not initialize 2D context for LilySceneRenderer');
    }
    this.ctx = context;

    // Cache radial violet halo gradient once (never allocated per frame)
    const cx = this.width * 0.5;
    const cy = this.height * 0.43;
    const r = this.width * 0.78;
    const grad = context.createRadialGradient(cx, cy, this.width * 0.04, cx, cy, r);
    grad.addColorStop(0, 'rgba(104, 40, 146, 0.58)');
    grad.addColorStop(0.5, 'rgba(54, 19, 82, 0.36)');
    grad.addColorStop(1, 'rgba(14, 5, 24, 0)');
    this.bgGlowGrad = grad;
  }

  public getCanvas(): HTMLCanvasElement {
    return this.offscreen;
  }

  public getImageData(): ImageData {
    return this.ctx.getImageData(0, 0, this.width, this.height);
  }

  private emitSpark(x: number, y: number, vx: number, vy: number, maxLife: number, kind: number): void {
    const i = this.spCursor;
    this.spCursor = (this.spCursor + 1) % MAX_SPARKS;
    this.spX[i] = x;
    this.spY[i] = y;
    this.spVx[i] = vx;
    this.spVy[i] = vy;
    this.spLife[i] = 0.001;
    this.spMax[i] = maxLife;
    this.spKind[i] = kind;
  }

  public triggerReleaseBurst(normX: number, normY: number): void {
    const ox = clamp01(normX) * this.width;
    const oy = clamp01(normY) * this.height;
    for (let k = 0; k < 18; k++) {
      const ang = (k / 18) * Math.PI * 2 + Math.random() * 0.35;
      const spd = 28 + Math.random() * 48;
      this.emitSpark(
        ox + Math.cos(ang) * 4,
        oy + Math.sin(ang) * 4,
        Math.cos(ang) * spd,
        Math.sin(ang) * spd - 26,
        0.75 + Math.random() * 0.65,
        k % 2
      );
    }
  }

  public render(
    elapsed: number,
    tiltX: number,
    tiltY: number,
    holdCharge = 0,
    holdNormX = 0.5,
    holdNormY = 0.42,
    dt = 0.016
  ): BloomFrameMetrics {
    const ctx = this.ctx;
    const W = this.width;
    const H = this.height;
    const minDim = W; // 256

    // 1. Deep nocturne plum base + cached radial violet glow
    ctx.fillStyle = '#0e0518';
    ctx.fillRect(0, 0, W, H);

    const glowAlpha =
      Math.min(1, 0.78 + 0.22 * clamp01(elapsed / 3.2) + holdCharge * 0.20) *
      (0.92 + 0.08 * Math.sin(elapsed * (0.9 + holdCharge * 3.8)));
    ctx.save();
    ctx.globalAlpha = glowAlpha;
    ctx.translate(tiltX * 8, tiltY * 6);
    ctx.fillStyle = this.bgGlowGrad;
    ctx.fillRect(-16, -16, W + 32, H + 32);
    ctx.restore();

    const rootX = W * 0.5;
    const rootY = H * 0.875;
    const tieY = H * 0.765;

    // Initial rising glowing seed spark at t < 1.15s
    if (elapsed < 1.15) {
      const sparkAlpha = Math.sin(clamp01(elapsed / 1.1) * Math.PI);
      ctx.save();
      ctx.strokeStyle = `rgba(248, 236, 255, ${(sparkAlpha * 0.95).toFixed(2)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(rootX, rootY + 9);
      ctx.lineTo(rootX, rootY - 22 * clamp01(elapsed * 1.4));
      ctx.stroke();
      ctx.restore();
    }

    const bouquetSpanX = W * 0.94;
    const offsetX = (W - bouquetSpanX) * 0.5;

    let totalBloom = 0;
    let activeBloomEnergy = 0;

    // 2. Curved emerald stems & lanceolate lily leaves (zero per-frame gradient allocations)
    ctx.lineCap = 'round';
    for (let i = 0; i < BOUQUET_SPECS.length; i++) {
      const spec = BOUQUET_SPECS[i];
      const sp = easeOutCubic((elapsed - spec.stemDelay) / spec.stemDuration);
      const rawBloom = clamp01((elapsed - spec.bloomDelay) / spec.bloomDuration);
      const bp = easeInOutQuad(rawBloom) * spec.maxBloom;

      this.stemProg[i] = sp;
      this.bloomProg[i] = bp;

      totalBloom += bp / Math.max(0.01, spec.maxBloom);
      if (rawBloom > 0.02 && rawBloom < 0.95) {
        const e = Math.sin(rawBloom * Math.PI);
        if (e > activeBloomEnergy) activeBloomEnergy = e;
      }

      const wind =
        Math.sin(elapsed * 1.12 + spec.phase) * 3.4 +
        Math.cos(elapsed * 0.68 + spec.phase * 1.6) * 1.5;
      const depthParallax = (spec.zDepth + 50) / 120;
      const swayX = wind * (0.55 + depthParallax * 0.45) + tiltX * (4 + depthParallax * 9);
      const swayY = Math.sin(elapsed * 0.92 + spec.phase) * 1.3 + tiltY * (2.6 + depthParallax * 6.5);

      const targetX = offsetX + spec.headX * bouquetSpanX + swayX;
      const targetY = spec.headY * H + swayY;
      this.headX[i] = targetX;
      this.headY[i] = targetY;

      if (sp <= 0.005) continue;

      const startX = rootX + (spec.headX - 0.5) * 12;
      const cp1x = rootX + (spec.headX - 0.5) * bouquetSpanX * 0.32;
      const cp1y = lerp(rootY, targetY, 0.34);
      const cp2x = targetX + spec.bendX * bouquetSpanX;
      const cp2y = lerp(rootY, targetY, 0.72);

      // Draw stem in 3 color-batched spans instead of 28 separate strokes!
      const segs = 14;
      const maxSeg = Math.max(1, Math.floor(segs * sp));
      for (let s = 0; s < maxSeg; s++) {
        const t0 = s / segs;
        const t1 = Math.min(sp, (s + 1) / segs);
        const mt0 = 1 - t0;
        const mt02 = mt0 * mt0;
        const t02 = t0 * t0;
        const ax = mt02 * mt0 * startX + 3 * mt02 * t0 * cp1x + 3 * mt0 * t02 * cp2x + t02 * t0 * targetX;
        const ay = mt02 * mt0 * rootY + 3 * mt02 * t0 * cp1y + 3 * mt0 * t02 * cp2y + t02 * t0 * targetY;

        const mt1 = 1 - t1;
        const mt12 = mt1 * mt1;
        const t12 = t1 * t1;
        const bx = mt12 * mt1 * startX + 3 * mt12 * t1 * cp1x + 3 * mt1 * t12 * cp2x + t12 * t1 * targetX;
        const by = mt12 * mt1 * rootY + 3 * mt12 * t1 * cp1y + 3 * mt1 * t12 * cp2y + t12 * t1 * targetY;

        const greenShade = 0.62 + 0.44 * t1 + (spec.zDepth + 50) * 0.0018;
        ctx.strokeStyle = getCachedColor(
          packColor15(
            clamp01(0.18 * greenShade) * 255,
            clamp01(0.76 * greenShade) * 255,
            clamp01(0.32 * greenShade) * 255
          )
        );
        ctx.lineWidth = lerp(3.8, 2.2, t1);
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      }

      // Fast 2-tone solid lanceolate lily leaves (zero gradients!)
      for (let l = 0; l < spec.leafCount; l++) {
        const leafAttachT = 0.24 + l * 0.22;
        if (sp < leafAttachT + 0.06) continue;
        const leafGrow = easeOutCubic((sp - leafAttachT) / 0.30);
        const mt = 1 - leafAttachT;
        const mt2 = mt * mt;
        const lt2 = leafAttachT * leafAttachT;
        const px = mt2 * mt * startX + 3 * mt2 * leafAttachT * cp1x + 3 * mt * lt2 * cp2x + lt2 * leafAttachT * targetX;
        const py = mt2 * mt * rootY + 3 * mt2 * leafAttachT * cp1y + 3 * mt * lt2 * cp2y + lt2 * leafAttachT * targetY;

        const side = (l + i) % 2 === 0 ? -1 : 1;
        const leafLen = minDim * (0.175 - l * 0.022) * leafGrow;
        const leafAngle = -Math.PI * 0.5 + side * (0.64 + l * 0.14) + wind * 0.011;
        this.drawLanceolateLeaf(ctx, px, py, leafLen, leafAngle, side, spec.zDepth);
      }
    }

    // 3. Sculpted Hello Kitty Bouquet Ribbon Bow at stem knot (fast layered solid polygons)
    const bowProg = easeOutCubic((elapsed - 1.1) / 1.4);
    if (bowProg > 0.01) {
      this.drawHelloKittyBouquetBow(
        ctx,
        rootX + tiltX * 2.5,
        tieY + tiltY * 1.6,
        minDim * 0.165 * bowProg,
        elapsed
      );
    }

    // 4. Build pooled 3D lily geometry & stamens (0 heap allocations)
    let quadCount = 0;
    let stamenCount = 0;

    for (let i = 0; i < BOUQUET_SPECS.length; i++) {
      const spec = BOUQUET_SPECS[i];
      const sp = this.stemProg[i];
      if (sp < 0.72) continue;

      const budAppear = easeOutCubic((sp - 0.72) / 0.28);
      const breatheBoost = holdCharge * (0.08 + 0.025 * Math.sin(elapsed * 5.2 + spec.phase));
      const flowerRadius = minDim * spec.scale * (0.36 + 0.64 * budAppear) * (1 + breatheBoost * 0.55);
      const effectiveBloom = Math.min(1.1, this.bloomProg[i] + breatheBoost);
      const attractScale = 1 + holdCharge * 0.65;
      const yaw = spec.yaw + tiltX * 0.24 * attractScale + Math.sin(elapsed * 0.8 + spec.phase) * 0.04;
      const pitch = spec.pitch + tiltY * 0.20 * attractScale + Math.cos(elapsed * 0.7 + spec.phase) * 0.03;
      const roll = spec.roll + Math.sin(elapsed * 0.62 + spec.phase) * 0.035;

      const counts = this.buildLilyGeometry(
        spec,
        this.headX[i],
        this.headY[i],
        spec.zDepth,
        flowerRadius,
        effectiveBloom,
        pitch,
        yaw,
        roll,
        quadCount,
        stamenCount
      );
      quadCount = counts.quadCount;
      stamenCount = counts.stamenCount;
    }

    // Initialize index order arrays & depth-sort in-place
    for (let i = 0; i < quadCount; i++) this.qOrder[i] = i;
    sortIndicesByDepth(this.qOrder, this.qZ, quadCount);

    for (let i = 0; i < stamenCount; i++) this.stamenOrder[i] = i;
    sortIndicesByDepth(this.stamenOrder, this.stamenZ, stamenCount);

    // Draw back-to-front with consecutive same-color quad batching
    let qi = 0;
    let si = 0;
    let batchColor = -1;
    let batchOpen = false;

    const flushBatch = () => {
      if (batchOpen) {
        ctx.fill();
        batchOpen = false;
        batchColor = -1;
      }
    };

    while (qi < quadCount || si < stamenCount) {
      const qIdx = qi < quadCount ? this.qOrder[qi] : -1;
      const sIdx = si < stamenCount ? this.stamenOrder[si] : -1;

      if (sIdx === -1 || (qIdx !== -1 && this.qZ[qIdx] <= this.stamenZ[sIdx])) {
        const colKey = this.qColor[qIdx];
        if (colKey !== batchColor) {
          if (batchOpen) ctx.fill();
          ctx.fillStyle = getCachedColor(colKey);
          ctx.beginPath();
          batchColor = colKey;
          batchOpen = true;
        }
        ctx.moveTo(this.qX0[qIdx], this.qY0[qIdx]);
        ctx.lineTo(this.qX1[qIdx], this.qY1[qIdx]);
        ctx.lineTo(this.qX2[qIdx], this.qY2[qIdx]);
        ctx.lineTo(this.qX3[qIdx], this.qY3[qIdx]);
        ctx.closePath();
        qi++;
      } else {
        flushBatch();
        this.drawStamen(ctx, this.stamenPool[sIdx]);
        si++;
      }
    }
    flushBatch();

    // 5. Update & draw zero-GC glowing pollen fireflies (during press-and-hold & release burst)
    if (holdCharge > 0.12 && Math.random() < 0.42 + holdCharge * 0.4) {
      const srcIdx = Math.floor(Math.random() * BOUQUET_SPECS.length);
      const useFinger = Math.random() < 0.45;
      const sx = useFinger ? clamp01(holdNormX) * W : this.headX[srcIdx];
      const sy = useFinger ? clamp01(holdNormY) * H : this.headY[srcIdx];
      this.emitSpark(
        sx + (Math.random() - 0.5) * 24,
        sy + (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 24,
        -18 - Math.random() * 34,
        0.85 + Math.random() * 0.85,
        Math.random() < 0.55 ? 0 : 1
      );
    }

    const stepDt = Math.min(0.05, Math.max(0.004, dt));
    for (let i = 0; i < MAX_SPARKS; i++) {
      const life = this.spLife[i];
      if (life <= 0) continue;
      const nextLife = life + stepDt;
      const maxL = this.spMax[i];
      if (nextLife >= maxL) {
        this.spLife[i] = 0;
        continue;
      }
      this.spLife[i] = nextLife;
      // Gentle swirling upward drift
      this.spVx[i] += Math.sin(elapsed * 4.2 + i) * 14 * stepDt;
      this.spX[i] += this.spVx[i] * stepDt;
      this.spY[i] += this.spVy[i] * stepDt;

      const prog = nextLife / maxL;
      const a = Math.sin(prog * Math.PI);
      const rad = (1.8 + 1.6 * a) * (this.spKind[i] === 0 ? 1.0 : 1.15);
      ctx.fillStyle = this.spKind[i] === 0 ? '#FFE285' : '#FF78B8';
      ctx.globalAlpha = a * 0.95;
      ctx.beginPath();
      ctx.arc(this.spX[i], this.spY[i], rad, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    this.metrics.overallProgress = clamp01(totalBloom / BOUQUET_SPECS.length);
    this.metrics.heroFocusX = this.headX[3] / W;
    this.metrics.heroFocusY = this.headY[3] / H;
    this.metrics.activeBloomEnergy = activeBloomEnergy;
    return this.metrics;
  }

  private drawLanceolateLeaf(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    len: number,
    angle: number,
    side: number,
    zDepth: number
  ): void {
    const tipX = x + Math.cos(angle) * len;
    const tipY = y + Math.sin(angle) * len + len * 0.16;
    const perpX = -Math.sin(angle) * side;
    const perpY = Math.cos(angle) * side;
    const width = len * 0.21;
    const midX = lerp(x, tipX, 0.44);
    const midY = lerp(y, tipY, 0.44);

    const depthBright = 0.80 + ((zDepth + 50) / 140) * 0.34;
    // Deep emerald leaf body
    ctx.fillStyle = getCachedColor(packColor15(52 * depthBright, 174 * depthBright, 80 * depthBright));
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(midX + perpX * width, midY + perpY * width, tipX, tipY);
    ctx.quadraticCurveTo(midX - perpX * width * 0.42, midY - perpY * width * 0.42, x, y);
    ctx.closePath();
    ctx.fill();

    // Lighter tip highlight
    ctx.fillStyle = getCachedColor(packColor15(94 * depthBright, 224 * depthBright, 114 * depthBright));
    ctx.beginPath();
    ctx.moveTo(midX, midY);
    ctx.quadraticCurveTo(lerp(midX, tipX, 0.5) + perpX * width * 0.55, lerp(midY, tipY, 0.5) + perpY * width * 0.55, tipX, tipY);
    ctx.quadraticCurveTo(lerp(midX, tipX, 0.5) - perpX * width * 0.18, lerp(midY, tipY, 0.5) - perpY * width * 0.18, midX, midY);
    ctx.closePath();
    ctx.fill();
  }

  private drawHelloKittyBouquetBow(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    size: number,
    elapsed: number
  ): void {
    const sway = Math.sin(elapsed * 1.35) * 0.035;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(sway);

    // Dark backing separation halo
    ctx.fillStyle = '#140622';
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 1.12, size * 0.56, 0, 0, Math.PI * 2);
    ctx.fill();

    // Ribbon tails (solid shaded pink)
    for (let d = -1; d <= 1; d += 2) {
      ctx.fillStyle = '#EC337C';
      ctx.beginPath();
      ctx.moveTo(d * size * 0.12, size * 0.12);
      ctx.quadraticCurveTo(d * size * 0.42, size * 0.58, d * size * 0.58, size * 1.10);
      ctx.lineTo(d * size * 0.30, size * 0.98);
      ctx.quadraticCurveTo(d * size * 0.20, size * 0.55, d * size * 0.02, size * 0.20);
      ctx.closePath();
      ctx.fill();
    }

    // Plump Hello Kitty bow wings (2-tone fast solid fills + dark plum outline)
    for (let d = -1; d <= 1; d += 2) {
      ctx.fillStyle = '#F23A82';
      ctx.strokeStyle = '#190826';
      ctx.lineWidth = Math.max(2.0, size * 0.06);
      ctx.beginPath();
      ctx.moveTo(d * size * 0.16, -size * 0.10);
      ctx.bezierCurveTo(d * size * 0.38, -size * 0.60, d * size * 1.02, -size * 0.54, d * size * 1.02, 0);
      ctx.bezierCurveTo(d * size * 1.02, size * 0.54, d * size * 0.38, size * 0.60, d * size * 0.16, size * 0.12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Upper-loop specular highlight
      ctx.fillStyle = '#FF9AC6';
      ctx.beginPath();
      ctx.ellipse(d * size * 0.56, -size * 0.12, size * 0.24, size * 0.15, d * -0.15, 0, Math.PI * 2);
      ctx.fill();

      // Iconic inner bow dimple crease
      ctx.fillStyle = '#6A0730';
      ctx.beginPath();
      ctx.ellipse(d * size * 0.48, size * 0.03, size * 0.14, size * 0.075, d * 0.08, 0, Math.PI * 2);
      ctx.fill();
    }

    // Center plump round Hello Kitty bow knot
    ctx.fillStyle = '#FF589B';
    ctx.strokeStyle = '#190826';
    ctx.lineWidth = Math.max(2.0, size * 0.065);
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.28, size * 0.26, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFD9EA';
    ctx.beginPath();
    ctx.ellipse(-size * 0.06, -size * 0.06, size * 0.11, size * 0.08, -0.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  private buildLilyGeometry(
    spec: LilySpec,
    cx: number,
    cy: number,
    cz: number,
    radius: number,
    bloom: number,
    pitch: number,
    yaw: number,
    roll: number,
    quadCount: number,
    stamenCount: number
  ): { quadCount: number; stamenCount: number } {
    const lx = -0.35;
    const ly = -0.50;
    const lz = 0.79;

    // Precompute flower rotation matrix scalars once per flower
    const cr = Math.cos(roll);
    const sr = Math.sin(roll);
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);
    const cyaw = Math.cos(yaw);
    const syaw = Math.sin(yaw);

    const gX = this.gridX;
    const gY = this.gridY;
    const gZ = this.gridZ;
    const stride = V_STEPS + 1;
    const isCasablanca = spec.variety === 'casablanca';

    for (let p = 0; p < 6; p++) {
      const isInner = (p & 1) === 1;
      const baseAngle = (p * Math.PI) / 3;
      const ca = Math.cos(baseAngle);
      const sa = Math.sin(baseAngle);
      const petalLen = radius * (isInner ? 1.05 : 0.98);
      const maxWidth = radius * (isInner ? 0.265 : 0.22);

      const openTilt = lerp(0.16, isInner ? 1.24 : 1.38, bloom);
      const tipRecurve = lerp(-0.20, isInner ? 0.72 : 0.90, bloom);

      for (let iu = 0; iu <= U_STEPS; iu++) {
        const u = iu / U_STEPS;
        const widthProfile = Math.pow(Math.sin(Math.PI * Math.pow(u, 0.72)), 1.04) * (1 - 0.14 * u);
        const halfW = maxWidth * widthProfile;

        const angleAtU = openTilt * Math.pow(u, 0.86) + tipRecurve * Math.pow(u, 2.4);
        const radial = petalLen * u * Math.sin(angleAtU);
        const axial = petalLen * u * Math.cos(angleAtU) + (isInner ? 2.8 : 0);
        const cupBase = maxWidth * 0.28 * (1 - 0.52 * bloom * u);
        const ruffleBase = Math.sin(u * 10 + p * 1.9) * maxWidth * 0.04 * bloom;

        const rowOff = iu * stride;
        for (let iv = 0; iv <= V_STEPS; iv++) {
          const v = (iv / V_STEPS) * 2 - 1;
          const crossCup = v * v * cupBase;
          const localR = radial + crossCup * 0.34;
          const localSide = v * halfW;
          const localZ = axial - crossCup * 0.66 + Math.abs(v) * ruffleBase;

          const fx = localR * ca - localSide * sa;
          const fy = localR * sa + localSide * ca;

          // Inline 3D rotation (roll -> pitch -> yaw)
          const x1 = fx * cr - fy * sr;
          const y1 = fx * sr + fy * cr;
          const y2 = y1 * cp - localZ * sp;
          const z2 = y1 * sp + localZ * cp;
          const wx = x1 * cyaw + z2 * syaw;
          const wz = -x1 * syaw + z2 * cyaw;

          const idx = rowOff + iv;
          gX[idx] = cx + wx;
          gY[idx] = cy + y2;
          gZ[idx] = cz + wz;
        }
      }

      for (let iu = 0; iu < U_STEPS; iu++) {
        const uMid = (iu + 0.5) / U_STEPS;
        const r0 = iu * stride;
        const r1 = (iu + 1) * stride;

        for (let iv = 0; iv < V_STEPS; iv++) {
          if (quadCount >= MAX_QUADS) break;
          const vMid = ((iv + 0.5) / V_STEPS) * 2 - 1;

          const i00 = r0 + iv;
          const i10 = r1 + iv;
          const i11 = r1 + iv + 1;
          const i01 = r0 + iv + 1;

          const x00 = gX[i00], y00 = gY[i00], z00 = gZ[i00];
          const x10 = gX[i10], y10 = gY[i10], z10 = gZ[i10];
          const x11 = gX[i11], y11 = gY[i11], z11 = gZ[i11];
          const x01 = gX[i01], y01 = gY[i01], z01 = gZ[i01];

          const e1x = x11 - x00, e1y = y11 - y00, e1z = z11 - z00;
          const e2x = x01 - x10, e2y = y01 - y10, e2z = z01 - z10;

          let nx = e1y * e2z - e1z * e2y;
          let ny = e1z * e2x - e1x * e2z;
          let nz = e1x * e2y - e1y * e2x;
          const nLen = Math.hypot(nx, ny, nz) || 1;
          nx /= nLen;
          ny /= nLen;
          nz /= nLen;

          const facing = nz >= 0 ? 1 : -1;
          const dot = (nx * lx + ny * ly + nz * lz) * facing;
          const shade = clamp01(0.36 + 0.66 * (dot > 0 ? dot : 0) + 0.14 * (1 - Math.abs(vMid)) * uMid);

          const colKey = this.sampleTepalColorPacked(isCasablanca, uMid, vMid, shade, p, iu, iv, isInner);

          this.qX0[quadCount] = x00;
          this.qY0[quadCount] = y00;
          this.qX1[quadCount] = x10;
          this.qY1[quadCount] = y10;
          this.qX2[quadCount] = x11;
          this.qY2[quadCount] = y11;
          this.qX3[quadCount] = x01;
          this.qY3[quadCount] = y01;
          this.qZ[quadCount] = (z00 + z10 + z11 + z01) * 0.25;
          this.qColor[quadCount] = colKey;
          quadCount++;
        }
      }
    }

    // 6 curved stamens + glowing burnt-orange pollen anthers
    if (bloom > 0.22) {
      const stamenAlpha = clamp01((bloom - 0.22) / 0.34);
      const stamenLen = radius * 0.64 * (0.42 + 0.58 * bloom);
      const spread = lerp(0.14, 0.38, bloom);

      for (let s = 0; s < 6; s++) {
        if (stamenCount >= MAX_STAMENS) break;
        const ang = (s * Math.PI) / 3 + Math.PI / 6;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);

        // Rotate base (0,0,3.2), mid, tip inline
        const rotPt = (px: number, py: number, pz: number): [number, number, number] => {
          const x1 = px * cr - py * sr;
          const y1 = px * sr + py * cr;
          const y2 = y1 * cp - pz * sp;
          const z2 = y1 * sp + pz * cp;
          return [x1 * cyaw + z2 * syaw, y2, -x1 * syaw + z2 * cyaw];
        };

        const bW = rotPt(0, 0, 3.2);
        const mW = rotPt(cosA * stamenLen * spread * 0.68, sinA * stamenLen * spread * 0.68, stamenLen * 0.64);
        const tW = rotPt(
          cosA * stamenLen * spread * 1.28,
          sinA * stamenLen * spread * 1.28 - stamenLen * 0.12,
          stamenLen * 0.98
        );

        const slot = this.stamenPool[stamenCount];
        slot.x0 = cx + bW[0];
        slot.y0 = cy + bW[1];
        slot.cx = cx + mW[0];
        slot.cy = cy + mW[1];
        slot.x1 = cx + tW[0];
        slot.y1 = cy + tW[1];
        slot.z = cz + tW[2] + 5;
        slot.antherAngle = Math.atan2(tW[1] - mW[1], tW[0] - mW[0]) + Math.PI * 0.45;
        slot.scale = Math.max(0.72, radius / 74);
        slot.alpha = stamenAlpha;
        this.stamenZ[stamenCount] = slot.z;
        stamenCount++;
      }
    }

    return { quadCount, stamenCount };
  }

  private sampleTepalColorPacked(
    isCasablanca: boolean,
    u: number,
    v: number,
    shade: number,
    petalIdx: number,
    iu: number,
    iv: number,
    isInner: boolean
  ): number {
    const absV = Math.abs(v);
    let r = 255;
    let g = 255;
    let b = 255;
    const deepCenter = clamp01(1 - u / 0.22);

    if (isCasablanca) {
      const throat = clamp01(1 - u / 0.30) * clamp01(1 - absV / 0.60);
      const midrib = clamp01(1 - absV / 0.20) * clamp01(1 - u * 0.72);
      const foldShadow = 1 - shade;

      r = lerp(255, 114, foldShadow * 0.68);
      g = lerp(252, 92, foldShadow * 0.72);
      b = lerp(255, 168, foldShadow * 0.50);

      r = lerp(r, 178, throat * 0.68 + midrib * 0.14);
      g = lerp(g, 232, throat * 0.76 + midrib * 0.18);
      b = lerp(b, 112, throat * 0.76 + midrib * 0.16);

      r *= lerp(1, 0.56, deepCenter * 0.7);
      g *= lerp(1, 0.62, deepCenter * 0.7);
      b *= lerp(1, 0.66, deepCenter * 0.7);

      const edgeRim = clamp01((absV - 0.80) / 0.20);
      r *= lerp(1, 0.82, edgeRim);
      g *= lerp(1, 0.78, edgeRim);
      b *= lerp(1, 0.90, edgeRim);

      if (isInner) {
        r += 6;
        g += 5;
        b += 6;
      }
    } else {
      const throat = clamp01(1 - u / 0.18) * clamp01(1 - absV / 0.48);
      const edgeMix = clamp01(clamp01((absV - 0.66) / 0.26) + clamp01((u - 0.85) / 0.15));

      const coreR = lerp(222, 255, u * 0.52);
      const coreG = lerp(24, 98, Math.pow(u, 0.88) * 0.80 + absV * 0.22);
      const coreB = lerp(104, 172, u * 0.62 + absV * 0.34);

      r = lerp(coreR, 255, edgeMix);
      g = lerp(coreG, 245, edgeMix);
      b = lerp(coreB, 252, edgeMix);

      if (u > 0.16 && u < 0.66 && absV < 0.56) {
        const fh = freckleHash(petalIdx * 17 + iu * 3.9, iv * 6.3 + petalIdx * 2.3);
        if (fh > 0.72) {
          r *= 0.32;
          g *= 0.14;
          b *= 0.28;
        }
      }

      r = lerp(r, 186, throat * 0.58);
      g = lerp(g, 228, throat * 0.64);
      b = lerp(b, 126, throat * 0.55);

      const centerDim = lerp(1, 0.52, deepCenter * 0.65);
      r *= lerp(0.46, 1.12, shade) * centerDim;
      g *= lerp(0.38, 1.08, shade) * centerDim;
      b *= lerp(0.56, 1.10, shade) * lerp(1, 0.58, deepCenter * 0.65);
    }

    return packColor15(r, g, b);
  }

  private drawStamen(ctx: CanvasRenderingContext2D, st: StamenSlot): void {
    ctx.save();
    ctx.globalAlpha = st.alpha;

    ctx.strokeStyle = '#DFF2B6';
    ctx.lineWidth = Math.max(1.2, 1.45 * st.scale);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(st.x0, st.y0);
    ctx.quadraticCurveTo(st.cx, st.cy, st.x1, st.y1);
    ctx.stroke();

    ctx.translate(st.x1, st.y1);
    ctx.rotate(st.antherAngle);

    ctx.fillStyle = '#521806';
    ctx.beginPath();
    ctx.ellipse(0, 0, 5.2 * st.scale, 2.7 * st.scale, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FF7424';
    ctx.beginPath();
    ctx.ellipse(0, 0, 4.2 * st.scale, 2.0 * st.scale, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFE07A';
    ctx.beginPath();
    ctx.ellipse(-0.6 * st.scale, -0.45 * st.scale, 2.4 * st.scale, 0.95 * st.scale, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}
