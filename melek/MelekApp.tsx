import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, Search, ZoomOut } from 'lucide-react';
import { HalftoneLilyCanvas } from './halftoneCanvas';
import { HelloKittyBowIcon, HelloKittySvg, type KittyMood } from './HelloKittySvg';
import './melek.css';

type Phase = 'question' | 'celebrating' | 'bouquet';

interface PoofMarker {
  id: number;
  x: number;
  y: number;
}

const ESCAPE_SUBTITLES = [
  'Doğruyu söyle bakalım...',
  'Emin misin? Elim kaydı de... 🥺',
  'Hayır butonu bugün çalışmıyor 😌',
  'Hâlâ mı deniyorsun aşkım? 👀',
  'Boşuna uğraşma, yakalayamazsın 💜',
  'Tek seçenek belli bence ✨',
];

const HOLD_WHISPERS = [
  'Kalbim hep seninle M 💜',
  'Her yaprağında sen varsın ✨',
  'İyi ki varsın sevgilim 🌸',
];

const AMBIENT_MOTES = [
  { left: '8%', dur: '17s', delay: '-3s', alpha: 0.28, h: 10, pink: true, isM: false },
  { left: '16%', dur: '21s', delay: '-11s', alpha: 0.22, h: 8, pink: false, isM: true },
  { left: '24%', dur: '19s', delay: '-6s', alpha: 0.26, h: 12, pink: false, isM: false },
  { left: '33%', dur: '23s', delay: '-15s', alpha: 0.20, h: 9, pink: true, isM: false },
  { left: '42%', dur: '18s', delay: '-9s', alpha: 0.24, h: 8, pink: false, isM: true },
  { left: '53%', dur: '22s', delay: '-2s', alpha: 0.22, h: 11, pink: true, isM: false },
  { left: '64%', dur: '16s', delay: '-12s', alpha: 0.28, h: 9, pink: false, isM: false },
  { left: '74%', dur: '20s', delay: '-5s', alpha: 0.24, h: 8, pink: true, isM: true },
  { left: '83%', dur: '24s', delay: '-17s', alpha: 0.22, h: 11, pink: false, isM: false },
  { left: '91%', dur: '18s', delay: '-8s', alpha: 0.28, h: 10, pink: true, isM: false },
  { left: '12%', dur: '25s', delay: '-19s', alpha: 0.18, h: 7, pink: false, isM: false },
  { left: '29%', dur: '17s', delay: '-1s', alpha: 0.22, h: 9, pink: true, isM: true },
  { left: '48%', dur: '26s', delay: '-14s', alpha: 0.18, h: 12, pink: false, isM: false },
  { left: '69%', dur: '19s', delay: '-4s', alpha: 0.25, h: 8, pink: true, isM: false },
  { left: '87%', dur: '21s', delay: '-10s', alpha: 0.22, h: 9, pink: false, isM: true },
  { left: '58%', dur: '23s', delay: '-16s', alpha: 0.20, h: 10, pink: false, isM: false },
];

/** Pure-CSS GPU-composited drifting code bars behind Stage 1 (0 JS/Canvas overhead) */
const AmbientCodeBackdrop: React.FC = () => (
  <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
    {AMBIENT_MOTES.map((m, idx) => (
      <span
        key={idx}
        className="melek-ambient-mote melek-mono"
        style={
          {
            left: m.left,
            '--mote-dur': m.dur,
            '--mote-delay': m.delay,
            '--mote-alpha': String(m.alpha),
            color: m.pink ? '#ff76b2' : '#d2acff',
          } as React.CSSProperties
        }
      >
        {m.isM ? (
          <span className="text-[10px] font-semibold">M</span>
        ) : (
          <span
            className="block w-[2px] rounded-full"
            style={{
              height: `${m.h}px`,
              backgroundColor: m.pink ? '#ff76b2' : '#d2acff',
            }}
          />
        )}
      </span>
    ))}
  </div>
);

export default function MelekApp() {
  const [phase, setPhase] = useState<Phase>('question');
  const [escapeCount, setEscapeCount] = useState(0);
  const [noPosition, setNoPosition] = useState<{ left: number; top: number } | null>(null);
  const [poof, setPoof] = useState<PoofMarker | null>(null);

  // Stage 2 state
  const [zoomedIn, setZoomedIn] = useState(false);
  const [hasInteractedCanvas, setHasInteractedCanvas] = useState(false);
  const [captionSettled, setCaptionSettled] = useState(false);
  const [holdEngaged, setHoldEngaged] = useState(false);
  const [holdWhisperIdx, setHoldWhisperIdx] = useState(0);

  const yesBtnRef = useRef<HTMLButtonElement | null>(null);
  const noBtnRef = useRef<HTMLButtonElement | null>(null);
  const kittyAreaRef = useRef<HTMLDivElement | null>(null);
  const lastEscapeAtRef = useRef(0);
  const yesPointerArmedRef = useRef(false);

  const bouquetCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<HalftoneLilyCanvas | null>(null);
  const pinchStartDistRef = useRef<number | null>(null);
  const pinchStartScaleRef = useRef<number>(1);
  const lastTapRef = useRef<number>(0);

  const kittyMood: KittyMood =
    phase === 'celebrating' ? 'happy' : escapeCount > 0 ? 'pleading' : 'curious';

  const subtitle =
    ESCAPE_SUBTITLES[Math.min(escapeCount, ESCAPE_SUBTITLES.length - 1)];

  /** Compute a guaranteed viewport-safe, non-overlapping jump target for "Hayır" */
  const fleeNoButton = useCallback(
    (pointerX?: number, pointerY?: number) => {
      yesPointerArmedRef.current = false;
      const now = performance.now();
      // Guard double-firing when touchstart + pointerdown occur on same tap
      if (now - lastEscapeAtRef.current < 90) return;
      lastEscapeAtRef.current = now;

      const vv = window.visualViewport;
      const vw = vv ? vv.width : window.innerWidth;
      const vh = vv ? vv.height : window.innerHeight;

      const noRect = noBtnRef.current?.getBoundingClientRect();
      const yesRect = yesBtnRef.current?.getBoundingClientRect();
      const kittyRect = kittyAreaRef.current?.getBoundingClientRect();

      const btnW = noRect?.width || 112;
      const btnH = noRect?.height || 48;

      if (noRect) {
        setPoof({
          id: Math.round(now),
          x: noRect.left + noRect.width * 0.5,
          y: noRect.top + noRect.height * 0.5,
        });
      }

      const padX = 20;
      const padTop = 28;
      const padBottom = 34;
      const minX = padX;
      const maxX = Math.max(minX + 10, vw - btnW - padX);
      const minY = padTop;
      const maxY = Math.max(minY + 10, vh - btnH - padBottom);

      const curX = noRect ? noRect.left : vw * 0.6;
      const curY = noRect ? noRect.top : vh * 0.6;

      let bestX = minX + Math.random() * (maxX - minX);
      let bestY = minY + Math.random() * (maxY - minY);
      let bestScore = -Infinity;

      for (let attempt = 0; attempt < 36; attempt++) {
        const cx = minX + Math.random() * (maxX - minX);
        const cy = minY + Math.random() * (maxY - minY);
        const centerX = cx + btnW * 0.5;
        const centerY = cy + btnH * 0.5;

        // Avoid overlapping the "Evet" button or Hello Kitty's face
        const overlapsRect = (rect: DOMRect | undefined, margin: number) =>
          !!rect &&
          cx < rect.right + margin &&
          cx + btnW > rect.left - margin &&
          cy < rect.bottom + margin &&
          cy + btnH > rect.top - margin;

        if (overlapsRect(yesRect, 24) || overlapsRect(kittyRect, 14)) continue;

        const distPrev = Math.hypot(cx - curX, cy - curY);
        const distPointer =
          typeof pointerX === 'number' && typeof pointerY === 'number'
            ? Math.hypot(centerX - pointerX, centerY - pointerY)
            : distPrev;

        // Strong preference for jumping visibly away from both finger/cursor and previous position
        const score = Math.min(distPointer, 260) * 1.2 + Math.min(distPrev, 220);
        if (distPointer >= 105 && distPrev >= 85) {
          bestX = cx;
          bestY = cy;
          bestScore = score + 1000;
          break;
        }
        if (score > bestScore) {
          bestScore = score;
          bestX = cx;
          bestY = cy;
        }
      }

      setNoPosition({ left: Math.round(bestX), top: Math.round(bestY) });
      setEscapeCount((c) => c + 1);
    },
    []
  );

  // Clear poof marker cleanly
  useEffect(() => {
    if (!poof) return;
    const t = window.setTimeout(() => setPoof(null), 460);
    return () => window.clearTimeout(t);
  }, [poof]);

  // Keep runaway button inside viewport if screen rotates/resizes
  useEffect(() => {
    if (!noPosition) return;
    const onResize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setNoPosition((prev) =>
        prev
          ? {
              left: Math.max(16, Math.min(prev.left, vw - 124)),
              top: Math.max(24, Math.min(prev.top, vh - 72)),
            }
          : null
      );
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [noPosition]);

  const handleYesClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      if (phase !== 'question') return;
      const isKeyboardActivation = e.detail === 0;
      if (
        !isKeyboardActivation &&
        (!yesPointerArmedRef.current || performance.now() - lastEscapeAtRef.current < 420)
      ) {
        return;
      }
      yesPointerArmedRef.current = false;
      setPhase('celebrating');
      window.setTimeout(() => {
        setPhase('bouquet');
      }, 480);
    },
    [phase]
  );

  // Initialize Stage 2 Coded Lilyum Canvas
  useEffect(() => {
    if (phase !== 'bouquet') return;
    const canvas = bouquetCanvasRef.current;
    if (!canvas) return;

    const engine = new HalftoneLilyCanvas(canvas);
    engine.onHoldStateChange = (engaged) => {
      setHoldEngaged(engaged);
      if (engaged) {
        setHasInteractedCanvas(true);
      } else {
        setHoldWhisperIdx((prev) => (prev + 1) % HOLD_WHISPERS.length);
      }
    };
    engineRef.current = engine;
    engine.start();

    const settleTimer = window.setTimeout(() => {
      setCaptionSettled(true);
    }, 2350);

    const onResize = () => engine.resize();
    window.addEventListener('resize', onResize);

    return () => {
      window.clearTimeout(settleTimer);
      window.removeEventListener('resize', onResize);
      engine.destroy();
      engineRef.current = null;
    };
  }, [phase]);

  // Non-passive touch handlers on Stage 2 canvas for smooth lens drag & pinch-to-zoom
  useEffect(() => {
    if (phase !== 'bouquet') return;
    const canvas = bouquetCanvasRef.current;
    if (!canvas) return;

    const getCanvasCoords = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      return { x: clientX - rect.left, y: clientY - rect.top, rect };
    };

    const onTouchStart = (e: TouchEvent) => {
      e.preventDefault();
      setHasInteractedCanvas(true);
      const engine = engineRef.current;
      if (!engine) return;

      if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        pinchStartDistRef.current = Math.hypot(dx, dy);
        pinchStartScaleRef.current = engine.zoom.targetScale;
        engine.setHolding(false);
        engine.setPointer(0, 0, false);
        return;
      }

      if (e.touches.length === 1) {
        const now = performance.now();
        const t = e.touches[0];
        const { x, y, rect } = getCanvasCoords(t.clientX, t.clientY);

        // Double-tap toggles M-petal zoom right where she tapped!
        if (now - lastTapRef.current < 280) {
          lastTapRef.current = 0;
          engine.setHolding(false);
          const nextZoom = engine.zoom.targetScale < 1.5;
          setZoomedIn(nextZoom);
          if (nextZoom) {
            engine.setPinchZoom(2.18, x / rect.width, y / rect.height);
          } else {
            engine.setZoomMode(false);
          }
          return;
        }
        lastTapRef.current = now;
        engine.setHolding(true, x, y);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      const engine = engineRef.current;
      if (!engine) return;

      if (e.touches.length === 2 && pinchStartDistRef.current) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy);
        const midX = (e.touches[0].clientX + e.touches[1].clientX) * 0.5;
        const midY = (e.touches[0].clientY + e.touches[1].clientY) * 0.5;
        const { x, y, rect } = getCanvasCoords(midX, midY);

        const nextScale = pinchStartScaleRef.current * (dist / pinchStartDistRef.current);
        engine.setPinchZoom(nextScale, x / rect.width, y / rect.height);
        setZoomedIn(nextScale > 1.35);
        return;
      }

      if (e.touches.length === 1) {
        const { x, y } = getCanvasCoords(e.touches[0].clientX, e.touches[0].clientY);
        engine.setHolding(true, x, y);
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length < 2) {
        pinchStartDistRef.current = null;
      }
      if (e.touches.length === 0) {
        engineRef.current?.setHolding(false);
        engineRef.current?.setPointer(0, 0, false);
      }
    };

    canvas.addEventListener('touchstart', onTouchStart, { passive: false });
    canvas.addEventListener('touchmove', onTouchMove, { passive: false });
    canvas.addEventListener('touchend', onTouchEnd);
    canvas.addEventListener('touchcancel', onTouchEnd);

    return () => {
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);
      canvas.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [phase]);

  const handleToggleZoom = () => {
    const next = !zoomedIn;
    setZoomedIn(next);
    setHasInteractedCanvas(true);
    engineRef.current?.setZoomMode(next);
  };

  const handleReplay = () => {
    setZoomedIn(false);
    setCaptionSettled(false);
    engineRef.current?.replay();
    window.setTimeout(() => setCaptionSettled(true), 2350);
  };

  const yesScale = Math.min(1 + escapeCount * 0.055, 1.28);

  return (
    <div className="melek-shell">
      {/* ==================== STAGE 1: HELLO KITTY QUESTION ==================== */}
      {phase !== 'bouquet' && (
        <>
          <AmbientCodeBackdrop />

          <main className="relative z-10 flex h-full w-full flex-col items-center justify-center px-5">
            <section
              className={`relative w-full max-w-[350px] rounded-[28px] border border-[#FF9EC9]/22 bg-gradient-to-b from-[#220E36]/96 to-[#160824]/98 px-6 pt-6 pb-7 text-center shadow-[0_24px_70px_-14px_rgba(0,0,0,0.78)] ${
                phase === 'celebrating' ? 'melek-card-exit' : 'melek-card-enter'
              }`}
            >
              {/* Soft top specular highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#FF9EC9]/55 to-transparent"
              />

              {/* Authentic Hello Kitty SVG */}
              <div ref={kittyAreaRef} className="mx-auto mb-3 flex w-[148px] items-center justify-center">
                <HelloKittySvg mood={kittyMood} className="w-full h-auto" />
              </div>

              {/* Headline */}
              <h1 className="melek-serif text-[30px] leading-[1.15] font-semibold tracking-tight text-[#FFF7FC]">
                Aşkım beni seviyor musun?
              </h1>

              {/* Playful evolving sub-caption */}
              <p className="mt-2.5 min-h-[22px] text-[13.5px] font-medium text-[#E4B8D8]/85 transition-all duration-300">
                {subtitle}
              </p>

              {/* Action Buttons */}
              <div className="mt-6 flex items-center justify-center">
                <button
                  ref={yesBtnRef}
                  type="button"
                  onPointerDown={() => {
                    yesPointerArmedRef.current = true;
                  }}
                  onTouchStart={() => {
                    yesPointerArmedRef.current = true;
                  }}
                  onPointerCancel={() => {
                    yesPointerArmedRef.current = false;
                  }}
                  onClick={handleYesClick}
                  style={{ transform: `scale(${yesScale})` }}
                  className="melek-yes-btn relative z-20 inline-flex min-w-[116px] cursor-pointer items-center justify-center gap-1.5 rounded-full px-6 py-3 text-[15px] font-semibold tracking-wide text-white"
                >
                  <span>Evet</span>
                  <span aria-hidden="true" className="text-[14px]">
                    💜
                  </span>
                </button>

                {/* Collapsing slot prevents "Evet" from jumping under the cursor mid-click when "Hayır" flees */}
                <div
                  className={`flex shrink-0 items-center justify-center transition-[width,margin] duration-300 delay-150 ${
                    noPosition ? 'ml-0 w-0 overflow-hidden pointer-events-none' : 'ml-3.5 w-[112px]'
                  }`}
                >
                  {!noPosition && (
                    <button
                      ref={noBtnRef}
                      type="button"
                      onTouchStart={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        const t = e.touches[0];
                        fleeNoButton(t?.clientX, t?.clientY);
                      }}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        fleeNoButton(e.clientX, e.clientY);
                      }}
                      onPointerDown={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        fleeNoButton(e.clientX, e.clientY);
                      }}
                      onMouseEnter={(e) => fleeNoButton(e.clientX, e.clientY)}
                      onFocus={() => fleeNoButton()}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        fleeNoButton(e.clientX, e.clientY);
                      }}
                      className="melek-no-btn inline-flex min-w-[112px] cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-[15px] font-medium text-[#E8DAF0]/85 hover:border-white/25"
                    >
                      Hayır
                    </button>
                  )}
                </div>
              </div>
            </section>
          </main>

          {/* Escaped "Hayır" floating freely within safe viewport bounds */}
          {noPosition && phase === 'question' && (
            <button
              ref={noBtnRef}
              type="button"
              style={{ left: `${noPosition.left}px`, top: `${noPosition.top}px` }}
              onTouchStart={(e) => {
                e.preventDefault();
                e.stopPropagation();
                const t = e.touches[0];
                fleeNoButton(t?.clientX, t?.clientY);
              }}
              onMouseDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                fleeNoButton(e.clientX, e.clientY);
              }}
              onPointerDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                fleeNoButton(e.clientX, e.clientY);
              }}
              onMouseEnter={(e) => fleeNoButton(e.clientX, e.clientY)}
              onFocus={() => fleeNoButton()}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                fleeNoButton(e.clientX, e.clientY);
              }}
              className="melek-no-btn fixed z-40 inline-flex min-w-[108px] cursor-pointer items-center justify-center rounded-full border border-[#FF9EC9]/28 bg-[#240F38]/96 px-6 py-3 text-[15px] font-medium text-[#EBDDF5] shadow-lg"
            >
              Hayır
            </button>
          )}

          {/* Fleeting sparkle ring left behind where Hayır escaped */}
          {poof && (
            <div
              key={poof.id}
              aria-hidden="true"
              style={{ left: `${poof.x}px`, top: `${poof.y}px` }}
              className="melek-poof-ring pointer-events-none fixed z-30 h-10 w-10 rounded-full border border-[#FF85B8]/60"
            />
          )}
        </>
      )}

      {/* ==================== STAGE 2: CODED LILYUM BOUQUET ==================== */}
      {phase === 'bouquet' && (
        <div className="relative h-full w-full overflow-hidden">
          <canvas
            ref={bouquetCanvasRef}
            onPointerDown={(e) => {
              if (e.pointerType !== 'touch') {
                const rect = e.currentTarget.getBoundingClientRect();
                e.currentTarget.setPointerCapture?.(e.pointerId);
                engineRef.current?.setHolding(true, e.clientX - rect.left, e.clientY - rect.top);
              }
            }}
            onPointerMove={(e) => {
              if (e.pointerType !== 'touch') {
                const rect = e.currentTarget.getBoundingClientRect();
                engineRef.current?.setPointer(e.clientX - rect.left, e.clientY - rect.top, true);
              }
            }}
            onPointerUp={(e) => {
              if (e.pointerType !== 'touch') {
                engineRef.current?.setHolding(false);
              }
            }}
            onPointerCancel={(e) => {
              if (e.pointerType !== 'touch') {
                engineRef.current?.setHolding(false);
              }
            }}
            onPointerLeave={(e) => {
              if (e.pointerType !== 'touch') {
                engineRef.current?.setHolding(false);
                engineRef.current?.setPointer(0, 0, false);
              }
            }}
            onDoubleClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const next = !zoomedIn;
              setZoomedIn(next);
              setHasInteractedCanvas(true);
              if (next) {
                engineRef.current?.setPinchZoom(
                  2.55,
                  (e.clientX - rect.left) / rect.width,
                  (e.clientY - rect.top) / rect.height
                );
              } else {
                engineRef.current?.setZoomMode(false);
              }
            }}
            className="block h-full w-full touch-none"
          />

          {/* Minimal top-right M-lens zoom & replay controls */}
          <div
            className="fixed right-4 z-30 flex items-center gap-2"
            style={{ top: 'max(16px, env(safe-area-inset-top))' }}
          >
            <button
              type="button"
              onClick={handleToggleZoom}
              aria-label={zoomedIn ? 'Uzaklaştır' : 'M kod detayına yakınlaş'}
              className={`melek-mono inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-[12px] font-semibold backdrop-blur-md transition-all duration-200 ${
                zoomedIn
                  ? 'border-[#FF7EB6]/65 bg-[#FF4D8D]/28 text-[#FFF5FA] shadow-[0_0_20px_rgba(255,77,141,0.35)]'
                  : 'border-white/14 bg-[#1A0B29]/65 text-[#EAD8F8]/85 hover:border-white/28 hover:text-white'
              }`}
            >
              {zoomedIn ? <ZoomOut size={13} /> : <Search size={13} />}
              <span>M</span>
            </button>

            <button
              type="button"
              onClick={handleReplay}
              aria-label="Çiçekleri yeniden açtır"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/14 bg-[#1A0B29]/65 text-[#EAD8F8]/85 backdrop-blur-md transition-colors hover:border-white/28 hover:text-white"
            >
              <RotateCcw size={14} />
            </button>
          </div>

          {/* "Bu çiçek sana" + Hello Kitty bow accent */}
          <div
            className={`pointer-events-none fixed inset-x-0 z-20 flex flex-col items-center px-5 transition-all duration-1000 ease-out ${
              captionSettled ? 'bottom-5' : 'bottom-[44%]'
            }`}
            style={
              captionSettled
                ? { paddingBottom: 'env(safe-area-inset-bottom)' }
                : undefined
            }
          >
            <div
              className={`melek-caption-enter inline-flex items-center gap-2.5 rounded-full border px-5 py-2 shadow-[0_12px_36px_rgba(0,0,0,0.45)] transition-colors duration-300 ${
                holdEngaged
                  ? 'border-[#FF7BB4]/55 bg-[#260D3B]/92 shadow-[0_0_28px_rgba(255,77,141,0.35)]'
                  : 'border-[#FF9EC9]/22 bg-[#170926]/82'
              }`}
            >
              <HelloKittyBowIcon className="h-4 w-6 shrink-0" />
              <span className="melek-serif text-[23px] leading-none font-medium italic tracking-wide text-[#FFF5FB]">
                Bu çiçek sana
              </span>
              <span aria-hidden="true" className="text-[14px]">
                💜
              </span>
            </div>

            <p
              className={`mt-2 min-h-[18px] text-[12px] tracking-wide transition-all duration-500 ${
                holdEngaged
                  ? 'opacity-100 font-medium text-[#FFD0E8]'
                  : captionSettled && !hasInteractedCanvas
                    ? 'opacity-100 text-[#D9B8E8]/80'
                    : 'opacity-0'
              }`}
            >
              {holdEngaged
                ? HOLD_WHISPERS[holdWhisperIdx]
                : "Çiçeklere basılı tut veya M'ye yakınlaş ✨"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
