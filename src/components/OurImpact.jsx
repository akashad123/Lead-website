import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

const FIRST_FRAME = 26;
const LAST_FRAME = 240;
const TOTAL_FRAMES = LAST_FRAME - FIRST_FRAME + 1;
const SCROLL_HEIGHT = '400vh';

const framePath = (n) =>
  `/images/curio/ezgif-frame-${String(n).padStart(3, '0')}.jpg`;

function preloadFrames(onProgress) {
  const images = [];
  let loaded = 0;

  return new Promise((resolve) => {
    for (let i = FIRST_FRAME; i <= LAST_FRAME; i++) {
      const img = new Image();
      img.src = framePath(i);
      img.onload = img.onerror = () => {
        loaded++;
        onProgress(loaded / TOTAL_FRAMES);
        if (loaded === TOTAL_FRAMES) resolve(images);
      };
      images[i - FIRST_FRAME] = img;
    }
  });
}

export default function OurImpact() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const rafRef = useRef(null);
  const lastFrameRef = useRef(-1);

  const [loaded, setLoaded] = useState(false);

  const drawFrame = useCallback((index) => {
    const canvas = canvasRef.current;
    const img = imagesRef.current[index];
    if (!canvas || !img || !img.complete) return;

    const ctx = canvas.getContext('2d');
    const cw = canvas.width;
    const ch = canvas.height;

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

  useEffect(() => {
    preloadFrames(() => {}).then((imgs) => {
      imagesRef.current = imgs;
      setLoaded(true);
      drawFrame(0);
    });
  }, [drawFrame]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    restDelta: 0.001,
  });

  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.2, 0.5]);

  useEffect(() => {
    const unsub = smoothProgress.on('change', (v) => {
      if (!loaded) return;
      const frameIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.floor(v * (TOTAL_FRAMES - 1)))
      );
      if (frameIndex !== lastFrameRef.current) {
        lastFrameRef.current = frameIndex;
        cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => drawFrame(frameIndex));
      }
    });
    return () => {
      unsub();
      cancelAnimationFrame(rafRef.current);
    };
  }, [loaded, drawFrame, smoothProgress]);

  return (
    <section
      id="our-impact"
      ref={sectionRef}
      style={{ height: SCROLL_HEIGHT }}
      className="relative"
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ display: 'block' }}
        />

        {/* ── Cinematic Scroll Overlay ─────────────────────────────────────── */}
        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-black pointer-events-none z-[1]"
        />

        {/* ── Animated CURIO + Cafe Overlay ──────────────────────────────── */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-[2]">
          
          {/* CURIO Row */}
          <div className="flex space-x-3 sm:space-x-5 md:space-x-8">
            {['C', 'U', 'R', 'I', 'O'].map((letter, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: false, margin: '-10%' }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className="text-white text-5xl sm:text-7xl md:text-8xl font-black tracking-widest drop-shadow-2xl text-shadow-glow"
              >
                {letter}
              </motion.span>
            ))}
          </div>

          {/* CAFE Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: '-10%' }}
            transition={{
              duration: 0.6,
              delay: 0.9, // 0.5 (last letter) + 0.4 wait
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="mt-3 sm:mt-4 text-white/80 text-xl sm:text-2xl font-bold tracking-[0.4em] uppercase drop-shadow-md"
          >
            Cafe
          </motion.div>
        </div>
      </div>
    </section>
  );
}