import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';

// ─── Config ────────────────────────────────────────────────────────────────
const TOTAL_FRAMES = 241;
const SCROLL_HEIGHT = '600vh'; // long scroll for distinct phases

// Pad number to 3 digits → frame path
const framePath = (n) =>
  `/images/sports/ezgif-frame-${String(n).padStart(3, '0')}.jpg`;

// Content phases mapped to scroll progress ranges
const phases = [
  {
    from: 0,
    to: 0.16,
    title: 'Sports & Fitness Facilities',
    desc: 'We provide world-class sports and fitness infrastructure to ensure students maintain a healthy, active, and balanced lifestyle alongside their academics.',
    features: [
      'Modern and well-maintained facilities',
      'Access for all students',
      'Focus on physical and mental well-being',
      'Safe and supervised environment',
      'Encourages sports culture and active lifestyle'
    ],
  },
  {
    from: 0.17,
    to: 0.33,
    title: 'Turf Ground',
    desc: 'Our premium turf ground is designed for football and other outdoor sports, offering a high-quality playing surface and ample space for practice and matches. It encourages teamwork, endurance, and competitive spirit among students.',
    features: null,
  },
  {
    from: 0.34,
    to: 0.50,
    title: 'Basketball Court',
    desc: 'The campus features a well-maintained basketball court suitable for both practice sessions and competitive games. It provides the perfect environment for students to develop skills, stay active, and enjoy the sport.',
    features: null,
  },
  {
    from: 0.51,
    to: 0.67,
    title: '24-Hour Gym',
    desc: 'Our fully equipped gym is open 24/7, allowing students to work out at their convenience. It includes modern fitness equipment for strength training, cardio, and overall physical wellness.',
    features: null,
  },
  {
    from: 0.68,
    to: 0.84,
    title: 'Swimming Pool',
    desc: 'The swimming pool offers a refreshing space for relaxation and fitness. Maintained with high hygiene standards, it supports both recreational swimming and skill development.',
    features: null,
  },
  {
    from: 0.85,
    to: 1.0,
    title: 'Calisthenics Area',
    desc: 'A dedicated calisthenics zone is available for bodyweight training, helping students build strength, flexibility, and endurance naturally. It’s perfect for those who prefer functional and outdoor workouts.',
    features: null,
  },
];

// ─── Preload frames ───────────────────────────────────────────────────────
function preloadFrames(onProgress) {
  const images = [];
  let loaded = 0;

  return new Promise((resolve) => {
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = framePath(i);
      img.onload = img.onerror = () => {
        loaded++;
        if (onProgress) onProgress(loaded / TOTAL_FRAMES);
        if (loaded === TOTAL_FRAMES) resolve(images);
      };
      images[i - 1] = img;
    }
  });
}

// ─── Main Component ───────────────────────────────────────────────────────
export default function Sports() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const rafRef = useRef(null);
  const lastFrameRef = useRef(-1);

  const [loaded, setLoaded] = useState(false);
  const [activePhase, setActivePhase] = useState(0);

  // Draw a frame on canvas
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
    ctx.drawImage(
      img,
      dx,
      dy,
      img.naturalWidth * scale,
      img.naturalHeight * scale
    );
  }, []);

  // Resize canvas
  useEffect(() => {
    const setSize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (loaded)
        drawFrame(lastFrameRef.current < 0 ? 0 : lastFrameRef.current);
    };
    setSize();
    window.addEventListener('resize', setSize);
    return () => window.removeEventListener('resize', setSize);
  }, [loaded, drawFrame]);

  // Preload on mount
  useEffect(() => {
    preloadFrames(() => {}).then((imgs) => {
      imagesRef.current = imgs;
      setLoaded(true);
      drawFrame(0);
    });
  }, [drawFrame]);

  // ── Framer Motion scroll tracking ────────────────────────────────────────
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    restDelta: 0.001,
  });

  // Track fast-changing progress to drive the canvas frame + active text phase
  useEffect(() => {
    const unsub = smoothProgress.on('change', (v) => {
      if (!loaded) return;

      // Calculate frame index
      const frameIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.floor(v * (TOTAL_FRAMES - 1)))
      );
      if (frameIndex !== lastFrameRef.current) {
        lastFrameRef.current = frameIndex;
        cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => drawFrame(frameIndex));
      }

      // Calculate active phase
      const idx = phases.findIndex((p) => v >= p.from && v <= p.to);
      setActivePhase(idx === -1 ? phases.length - 1 : idx);
    });
    return () => {
      unsub();
      cancelAnimationFrame(rafRef.current);
    };
  }, [loaded, drawFrame, smoothProgress]);

  const phase = phases[activePhase] ?? phases[0];

  return (
    <section
      id="sports"
      ref={sectionRef}
      style={{ height: SCROLL_HEIGHT }}
      className="relative bg-navy"
    >
      {/* ── Sticky viewport ──────────────────────────────────────────────── */}
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        
        {/* Canvas — frame sequence */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ display: 'block' }}
        />

        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/30 pointer-events-none transition-colors duration-500" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/50 to-transparent pointer-events-none" />

        {/* ── Dynamic Text content ───────────────────────────────────────── */}
        <div className="absolute inset-0 flex items-center z-10 pointer-events-none">
          <div className="w-full px-6 md:px-16 max-w-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhase}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="flex flex-col gap-5"
              >
               

                {/* Heading */}
                <h2 className="text-4xl md:text-5xl lg:text-[56px] font-black text-white leading-[1.1] tracking-tight">
                  {phase.title}
                </h2>

                {/* Description */}
                {phase.desc && (
                  <p className="text-gray-200 text-lg md:text-xl leading-relaxed font-light">
                    {phase.desc}
                  </p>
                )}

                {/* Features List */}
                {phase.features && (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 mt-2">
                    {phase.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-gold mt-1 text-sm bg-white/10 rounded-none w-5 h-5 flex items-center justify-center flex-shrink-0 border border-gold/30">✓</span>
                        <span className="text-gray-200 text-base leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom fade into next section */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/20 to-transparent z-10 pointer-events-none" />
      </div>
    </section>
  );
}
