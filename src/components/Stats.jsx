import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { staggerContainer, staggerItem } from '../utils/animations';

// Self-contained count-up hook — no external library, no crash risk
function useCountUp(target, duration = 2200, started = false) {
  const [count, setCount] = useState(0);
  const frame = useRef(null);

  useEffect(() => {
    if (!started) return;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frame.current = requestAnimationFrame(tick);
      }
    };

    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [started, target, duration]);

  return count;
}

const stats = [
  {
    prefix: '₹',
    value: 22,
    suffix: ' LPA',
    label: 'Highest Package',
    description: 'Best in class placements',
    gradient: 'from-amber-400 to-yellow-300',
  },
  {
    prefix: '',
    value: 500,
    suffix: '+',
    label: 'Recruiters',
    description: 'Across top industries',
    gradient: 'from-blue-500 to-sky-400',
  },
  {
    prefix: '',
    value: 95,
    suffix: '%',
    label: 'Placement Rate',
    description: 'Consistent year after year',
    gradient: 'from-emerald-500 to-green-400',
  },
  {
    prefix: '',
    value: 3000,
    suffix: '+',
    label: 'Alumni',
    description: 'Global network of leaders',
    gradient: 'from-purple-500 to-violet-400',
  },
];

function StatCard({ stat, started }) {
  const count = useCountUp(stat.value, 2400, started);

  return (
    <motion.div
      variants={staggerItem}
      className="flex flex-col items-center text-center p-8 rounded-none bg-white shadow-sm hover:shadow-md border border-gray-200 hover:border-gold/30 transition-all duration-300 cursor-default"
    >
      <div
        className={`text-5xl md:text-6xl font-black bg-gradient-to-br ${stat.gradient} bg-clip-text text-transparent leading-tight mb-2 tabular-nums`}
      >
        {stat.prefix}
        {count.toLocaleString()}
        {stat.suffix}
      </div>
      <div className="text-navy text-lg font-bold mt-1">{stat.label}</div>
      <div className="text-gray-400 text-sm mt-1">{stat.description}</div>
    </motion.div>
  );
}

export default function Stats() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section className="section-padding bg-navy relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold opacity-5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500 opacity-5 rounded-full blur-3xl" />
      </div>

      <div className="container-max relative z-10" ref={ref}>
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-gold text-sm font-bold tracking-[0.2em] uppercase">
            By the Numbers
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-3 mb-4">
            Our Impact Speaks
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-base">
            Measurable outcomes that define the LEAD difference in every graduate's career.
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} started={inView} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
