import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { staggerContainer, staggerItem } from '../utils/animations';

const programs = [
  {
    badge: 'MBA',
    title: 'Master of Business Administration',
    duration: '2 Years (4 Semesters)',
    tagline: 'Shape the Future of Business',
    color: 'from-navy to-blue-900',
    accentColor: 'text-gold',
    borderColor: 'border-gold/30',
    features: [
      'HLACT-UK Accredited',
      'Industry Mentorship Program',
      'Live Corporate Projects',
      'International Exchange Opportunities',
      'Dual Specialization Available',
    ],
    highlights: [
      { label: 'Batch Size', value: 'Small & Focused' },
      { label: 'Intake', value: 'June & December' },
      { label: 'Mode', value: 'Full-Time' },
    ],
  },
  {
    badge: 'MCA',
    title: 'Master of Computer Applications',
    duration: '2 Years (4 Semesters)',
    tagline: 'Engineer the Digital Future',
    color: 'from-slate-800 to-gray-900',
    accentColor: 'text-emerald-400',
    borderColor: 'border-emerald-400/30',
    features: [
      'HLACT-UK Accredited',
      'Hands-on Lab Sessions',
      'Real-World Software Projects',
      'AI / ML & Cloud Computing Tracks',
      'Placement-Focused Training',
    ],
    highlights: [
      { label: 'Batch Size', value: 'Small & Focused' },
      { label: 'Intake', value: 'June & December' },
      { label: 'Mode', value: 'Full-Time' },
    ],
  },
];

function ProgramCard({ program }) {
  return (
    <motion.div
      variants={staggerItem}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`rounded-none overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 border ${program.borderColor}`}
    >
      {/* Top: Dark Header */}
      <div className={`bg-gradient-to-br ${program.color} p-8 text-white`}>
        <div
          className={`inline-block text-xs font-black tracking-[0.25em] uppercase px-3 py-1.5 rounded-none border mb-5 ${program.borderColor} ${program.accentColor} bg-white/5`}
        >
          {program.badge} Program
        </div>
        <h3 className="text-2xl md:text-3xl font-black leading-tight mb-2">
          {program.title}
        </h3>
        <p className={`text-base font-medium ${program.accentColor}`}>
          {program.tagline}
        </p>
        <div className="flex items-center gap-2 mt-4 text-gray-300 text-sm">
          <span>🗓</span>
          <span>{program.duration}</span>
        </div>
      </div>

      {/* Bottom: Features */}
      <div className="bg-white p-8">
        <div className="mb-6">
          <h4 className="text-xs font-black text-gray-400 tracking-[0.2em] uppercase mb-4">
            Program Highlights
          </h4>
          <ul className="space-y-3">
            {program.features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-gray-700 text-sm">
                <span className="text-gold mt-0.5">✓</span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-3 gap-3 pt-6 border-t border-gray-100">
          {program.highlights.map((h) => (
            <div key={h.label} className="text-center">
              <div className="text-navy font-bold text-sm">{h.value}</div>
              <div className="text-gray-400 text-xs mt-0.5">{h.label}</div>
            </div>
          ))}
        </div>

        <motion.a
          href="#"
          className="mt-6 block w-full bg-navy hover:bg-navy-light text-white text-center py-3.5 rounded-none font-semibold text-sm transition-colors duration-200"
        >
          Learn More & Apply →
        </motion.a>
      </div>
    </motion.div>
  );
}

export default function Programs() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="section-padding bg-gray-50" id="programs">
      <div className="container-max">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-gold text-sm font-bold tracking-[0.2em] uppercase">
            Academic Programs
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-navy mt-3 mb-4">
            Choose Your Path
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
            Two flagship programs designed to produce world-class professionals
            with the skills industries demand today.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
        >
          {programs.map((program) => (
            <ProgramCard key={program.badge} program={program} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
