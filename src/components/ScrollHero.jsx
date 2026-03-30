import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Config ────────────────────────────────────────────────────────────────
const TOTAL_FRAMES = 240;
const SCROLL_MULTIPLIER = 5; // total scroll height = 5 × viewport height

// Pad number to 3 digits → frame path
const framePath = (n) =>
  `/images/leadhero/ezgif-frame-${String(n).padStart(3, '0')}.jpg`;

// Text phases: each shows at a scroll progress range [from, to]
const phases = [
  {
    from: 0,
    to: 0.22,
    badge: 'HLACT-UK Accredited',
    heading: 'Leadership\nin Action',
    sub: 'Experience transformative education designed to build leaders who innovate, inspire, and impact society.',
    ctas: true,
  },
  {
    from: 0.23,
    to: 0.45,
    badge: 'Global Learning',
    heading: 'A World-Class\nEnvironment',
    sub: 'An internationally benchmarked curriculum with cross-cultural collaboration and multi-national industry exposure.',
    ctas: false,
  },
  {
    from: 0.46,
    to: 0.68,
    badge: 'Innovation at LEAD',
    heading: 'Where Ideas\nBecome Ventures',
    sub: 'Cutting-edge labs, incubation centres, and mentorship from industry leaders — every student is an innovator.',
    ctas: false,
  },
  {
    from: 0.69,
    to: 0.88,
    badge: 'Vibrant Campus Life',
    heading: 'More Than\nJust a Degree',
    sub: 'Cultural fests, hackathons, sports, clubs, and leadership programs that shape character and build lifelong bonds.',
    ctas: false,
  },
  {
    from: 0.89,
    to: 1.0,
    badge: '95% Placement Rate',
    heading: 'Your Career\nStarts Here',
    sub: '500+ global recruiters. ₹22 LPA highest package. Dedicated career support from day one.',
    ctas: true,
  },
];

// ─── Pre-load all frames ─────────────────────────────────────────────────────
function preloadFrames(onProgress) {
  const images = [];
  let loaded = 0;

  return new Promise((resolve) => {
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = framePath(i);
      img.onload = img.onerror = () => {
        loaded++;
        onProgress(loaded / TOTAL_FRAMES);
        if (loaded === TOTAL_FRAMES) resolve(images);
      };
      images[i - 1] = img;
    }
  });
}

// ─── Main component ──────────────────────────────────────────────────────────
export default function ScrollHero() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const rafRef = useRef(null);
  const lastFrameRef = useRef(-1);

  const [loadProgress, setLoadProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [activePhase, setActivePhase] = useState(0);

  // Draw a specific frame on canvas
  const drawFrame = useCallback((index) => {
    const canvas = canvasRef.current;
    const img = imagesRef.current[index];
    if (!canvas || !img || !img.complete) return;

    const ctx = canvas.getContext('2d');
    const cw = canvas.width;
    const ch = canvas.height;

    // cover-fit
    const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
    const dx = (cw - img.naturalWidth * scale) / 2;
    const dy = (ch - img.naturalHeight * scale) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, img.naturalWidth * scale, img.naturalHeight * scale);
  }, []);

  // Preload on mount
  useEffect(() => {
    preloadFrames((p) => setLoadProgress(p)).then((imgs) => {
      imagesRef.current = imgs;
      setLoaded(true);
      drawFrame(0);
    });
  }, [drawFrame]);

  // Resize canvas to match viewport
  useEffect(() => {
    const setSize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (loaded) drawFrame(lastFrameRef.current < 0 ? 0 : lastFrameRef.current);
    };
    setSize();
    window.addEventListener('resize', setSize);
    return () => window.removeEventListener('resize', setSize);
  }, [loaded, drawFrame]);

  // Scroll handler — maps scroll → frame index + active phase
  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const sectionHeight = section.offsetHeight;
      const viewportH = window.innerHeight;

      // progress: 0 (top of section enters) → 1 (bottom of section exits)
      const raw = (-rect.top) / (sectionHeight - viewportH);
      const progress = Math.max(0, Math.min(1, raw));


      // Frame index
      const frameIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(progress * (TOTAL_FRAMES - 1))
      );

      // Active phase
      const idx = phases.findIndex((p) => progress >= p.from && progress <= p.to);
      setActivePhase(idx === -1 ? phases.length - 1 : idx);

      // Draw only if frame changed (RAF for smoothness)
      if (frameIndex !== lastFrameRef.current) {
        lastFrameRef.current = frameIndex;
        cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => drawFrame(frameIndex));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // initial
    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, [loaded, drawFrame]);

  const phase = phases[activePhase] ?? phases[0];

  return (
    <section
      id="home"
      ref={sectionRef}
      style={{ height: `${SCROLL_MULTIPLIER * 100}vh` }}
      className="relative"
    >
      {/* ── Sticky viewport ────────────────────────────────────────── */}
      <div className="sticky top-0 w-full h-screen overflow-hidden">

        {/* Canvas (frame animation) */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ display: 'block' }}
        />

        {/* Dark gradient overlays for contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy/80 via-navy/50 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-navy/30 pointer-events-none" />

        {/* ── Loading bar ─────────────────────────────────────────── */}
        {!loaded && (
          <div className="absolute inset-0 bg-navy flex flex-col items-center justify-center z-30 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center font-black text-navy text-lg">L</div>
              <div>
                <div className="font-black text-white text-xl">LEAD</div>
                <div className="text-gold text-[10px] tracking-[0.2em] uppercase">College</div>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-48 h-0.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gold rounded-full transition-all duration-200"
                  style={{ width: `${loadProgress * 100}%` }}
                />
              </div>
              <span className="text-gray-400 text-xs tracking-widest uppercase">
                Loading experience... {Math.round(loadProgress * 100)}%
              </span>
            </div>
          </div>
        )}

        {/* ── Scroll-synced text overlays ──────────────────────────── */}
        {loaded && (
          <div className="absolute inset-0 flex items-center z-20 pointer-events-none">
            <div className="w-full px-6 md:px-16 max-w-3xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhase}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="flex flex-col gap-5"
                >
                  {/* Badge */}
                  <span className="inline-flex w-fit items-center gap-2 bg-white/10 backdrop-blur-sm border border-gold/40 text-gold text-xs font-semibold px-4 py-2 rounded-full tracking-widest uppercase pointer-events-none">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                    {phase.badge}
                  </span>

                  {/* Heading */}
                  <h1 className="text-5xl md:text-6xl lg:text-[72px] font-black text-white leading-[1.04] tracking-tight whitespace-pre-line">
                    {phase.heading.split('\n').map((line, i) => (
                      <span key={i} className="block">
                        {i === 1 ? (
                          <span className="text-gradient-gold">{line}</span>
                        ) : line}
                      </span>
                    ))}
                  </h1>

                  {/* Sub */}
                  <p className="text-gray-200 text-lg leading-relaxed max-w-xl font-light">
                    {phase.sub}
                  </p>

                  {/* CTAs — only on first & last phase */}
                  {phase.ctas && (
                    <div className="flex flex-col sm:flex-row gap-4 pt-1 pointer-events-auto">
                      <a
                        href="#programs"
                        className="bg-transparent text-white font-bold px-8 py-4 rounded-none text-sm border border-white/50 hover:bg-white hover:border-white hover:text-black transition-colors duration-300"
                      >
                        Explore Programs
                      </a>
                      <a
                        href="#programs"
                        className="bg-gold text-navy font-bold px-8 py-4 rounded-none text-sm border border-gold hover:bg-transparent hover:text-white transition-colors duration-300"
                      >
                        Apply Now
                      </a>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* ── Progress dots (phase indicator) ─────────────────────── */}
        {loaded && (
          <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-3">
            {phases.map((_, i) => (
              <div
                key={i}
                className={`rounded-full transition-all duration-500 ${
                  i === activePhase
                    ? 'w-2 h-6 bg-gold'
                    : 'w-2 h-2 bg-white/30'
                }`}
              />
            ))}
          </div>
        )}



        {/* ── Bottom fade into next section ───────────────────────── */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/20 to-transparent z-10 pointer-events-none" />
      </div>
    </section>
  );
}
