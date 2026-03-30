import { motion } from 'framer-motion';
import { slideUp, staggerContainer } from '../utils/animations';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        {/* Public domain / royalty-free campus forward-motion video */}
        <source
          src="https://www.w3schools.com/html/mov_bbb.mp4"
          type="video/mp4"
        />
        {/* Fallback background if video fails */}
      </video>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 hero-overlay" />
      <div className="absolute inset-0 bg-navy/40" />

      {/* Decorative bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white to-transparent z-10" />

      {/* Content */}
      <div className="relative z-20 container-max section-padding text-center md:text-left max-w-4xl mx-auto px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center md:items-start gap-6"
        >
          {/* Badge */}
          <motion.div variants={slideUp}>
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-gold/30 text-gold text-xs font-semibold px-4 py-2 rounded-full tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              Accredited by HLACT-UK
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={slideUp}
            className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight"
          >
            Leadership{' '}
            <span className="text-gradient-gold">in Action</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={slideUp}
            className="text-gray-200 text-lg md:text-xl leading-relaxed max-w-2xl font-light"
          >
            Experience transformative education designed to build leaders who
            innovate, inspire, and impact society through industry-integrated
            learning.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={slideUp}
            className="flex flex-col sm:flex-row gap-4 mt-2"
          >
            <motion.a
              href="#programs"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gold hover:bg-gold-dark text-navy font-bold px-8 py-4 rounded-xl text-base shadow-xl shadow-gold/30 transition-colors duration-200"
            >
              Explore Programs
            </motion.a>
            <motion.a
              href="#programs"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-xl text-base border border-white/30 transition-colors duration-200"
            >
              Apply Now →
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
        >
          <span className="text-white/40 text-xs tracking-widest uppercase font-medium">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
