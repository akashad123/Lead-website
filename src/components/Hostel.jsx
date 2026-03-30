import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';

// ─── Config ────────────────────────────────────────────────────────────────
const TOTAL_FRAMES = 240;
const SCROLL_HEIGHT = '600vh'; // long scroll for 6 distinct phases

// Pad number to 3 digits → frame path
const framePath = (n) =>
  `/images/hostel/ezgif-frame-${String(n).padStart(3, '0')}.jpg`;

// Content phases mapped to scroll progress ranges
const phases = [
  {
    from: 0,
    to: 0.16,
    title: 'Hostel Facilities',
    desc: 'Our institution provides safe, comfortable, and well-maintained hostel facilities for both boys and girls. The hostels are designed to offer a homely environment that supports students’ academic and personal growth.',
    features: null,
  },
  {
    from: 0.17,
    to: 0.33,
    title: "Boys' Hostel",
    desc: 'The boys’ hostel is located within close proximity to the campus, ensuring easy accessibility to academic blocks and other facilities. It offers spacious rooms, proper ventilation, and all essential amenities required for a comfortable stay. Round-the-clock supervision and security ensure a safe living environment.',
    features: null,
  },
  {
    from: 0.34,
    to: 0.50,
    title: "Girls' Hostel",
    desc: 'The girls’ hostel is situated in a separate, secure building, providing privacy and safety. It is equipped with modern facilities, hygienic surroundings, and strict security measures. Dedicated wardens and staff ensure discipline and well-being at all times.',
    features: null,
  },
  {
    from: 0.51,
    to: 0.67,
    title: 'Key Features',
    desc: null,
    features: [
      'Separate buildings for boys and girls hostels',
      '24/7 security and surveillance',
      'Spacious and well-furnished rooms',
      'Clean and hygienic dining facilities',
      'High-speed Wi-Fi connectivity',
      'Power backup and water supply',
      'Study areas for focused learning',
      'Recreational facilities for relaxation',
    ],
  },
  {
    from: 0.68,
    to: 0.84,
    title: 'Mess & Dining',
    desc: 'The hostel mess provides nutritious, hygienic, and balanced meals catering to diverse tastes. Special attention is given to cleanliness and quality to ensure students’ health and well-being.',
    features: null,
  },
  {
    from: 0.85,
    to: 1.0,
    title: 'Safety & Discipline',
    desc: 'Student safety is our top priority. Both hostels are equipped with CCTV surveillance, secure entry systems, and experienced wardens. Strict rules and guidelines are followed to maintain discipline and a peaceful environment.',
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
export default function Hostel() {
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

      // Calculate active phase (same logic as ScrollHero)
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
      id="hostel"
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
        <div className="absolute inset-0 bg-navy/70 pointer-events-none" />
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
                        <span className="text-gold mt-1 text-sm bg-white/10 rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0 border border-gold/30">✓</span>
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
