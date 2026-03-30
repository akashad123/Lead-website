import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { slideLeft, slideRight } from '../utils/animations';

export default function Founder() {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section className="section-padding bg-gray-50" id="about">
      <div className="container-max" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="relative flex justify-center lg:justify-start"
          >
            {/* Decorative frame */}
            <div className="absolute -top-4 -left-4 w-full h-full rounded-3xl border-2 border-gold/30 z-0" />
            <div className="absolute -bottom-4 -right-4 w-full h-full rounded-3xl bg-navy/5 z-0" />

            <div className="relative z-10 w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-navy">
              {/* Founder Image */}
              <img
                src="/images/thomman/thomman.png"
                alt="Dr. Thomas George K."
                className="w-full h-full object-cover relative z-[1]"
              />
              
              {/* Subtle global dark overlay for premium texture */}
              <div className="absolute inset-0 bg-navy/10 z-[2] pointer-events-none mix-blend-multiply" />

              {/* Name card overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-navy via-navy/90 to-transparent z-[3]">
                <div className="text-gold text-xs font-bold tracking-widest uppercase mb-1">Founder & Director</div>
                <div className="text-white text-xl font-black">Dr. Thomas George K.</div>
                <div className="text-gray-300 text-sm mt-1">PhD, MBA, Leadership & Education Expert</div>
              </div>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="flex flex-col gap-6"
          >
            <div>
              <span className="text-gold text-sm font-bold tracking-[0.2em] uppercase">
                Visionary Leadership
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-navy mt-3 leading-tight">
                The Man Behind{' '}
                <span className="text-gradient-gold">LEAD</span>
              </h2>
            </div>

            <div className="space-y-4 text-gray-600 text-base leading-relaxed">
              <p>
                <strong className="text-navy">Dr. Thomas George K.</strong> is a
                distinguished academician, entrepreneur, and education reformer whose
                vision gave birth to LEAD — an institution committed to producing
                graduates who don't just enter the workforce, but transform it.
              </p>
              <p>
                With decades of experience spanning academia, corporate leadership,
                and public service, Dr. George recognized the gap between traditional
                education and what the modern world truly demands — leaders with
                integrity, adaptability, and the courage to innovate.
              </p>
              <p>
                Under his guidance, LEAD secured the prestigious HLACT-UK accreditation,
                forged partnerships with global corporations, and built an ecosystem
                where every student is nurtured to their fullest potential.
              </p>
            </div>

            {/* Quote */}
            <blockquote className="relative pl-6 border-l-4 border-gold py-2 mt-2">
              <p className="text-lg italic text-navy font-medium leading-relaxed">
                "Education is not the filling of a pail, but the lighting of a fire.
                At LEAD, we ignite that fire in every student."
              </p>
              <footer className="text-gray-400 text-sm mt-3">
                — Dr. Thomas George K., Founder, LEAD
              </footer>
            </blockquote>

            <motion.a
              href="#"
              whileHover={{ y: -2 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="self-start mt-2 flex items-center gap-3 bg-navy hover:bg-navy-light text-white font-semibold px-7 py-3.5 rounded-none transition-colors duration-200 shadow-md shadow-navy/20"
            >
              <span>Dr. George's Vision</span>
              <span className="text-gold">→</span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
