import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { staggerContainer, staggerItem } from '../utils/animations';

const features = [
  {
    icon: '🌍',
    title: 'Global Learning Environment',
    description:
      'An internationally benchmarked curriculum that prepares students for global challenges through cross-cultural collaboration, global case studies, and multi-national industry exposure.',
  },
  {
    icon: '🏅',
    title: 'Accreditation of HLACT-UK',
    description:
      'LEAD is proudly accredited by the Higher Learning Accreditation Council of Technology, United Kingdom — validating the world-class standards of our academic excellence.',
  },
  {
    icon: '💡',
    title: 'Innovation at LEAD',
    description:
      'From cutting-edge labs to incubation centers, LEAD fosters an ecosystem of innovation where students transform ideas into ventures with mentorship from industry leaders.',
  },
  {
    icon: '👨‍💼',
    title: 'The Man Behind LEAD',
    description:
      'Under the visionary leadership of Dr. Thomas George K., LEAD was built with a singular mission — to craft ethical, impactful leaders who drive real-world change.',
  },
  {
    icon: '🎭',
    title: 'Vibrant Campus Life',
    description:
      'Experience a dynamic campus with cultural fests, sports, clubs, hackathons, and leadership programs that build character, teamwork, and lifelong memories.',
  },
];

function FeatureCard({ feature, index }) {
  return (
    <motion.div
      variants={staggerItem}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="bg-white rounded-none p-8 shadow-sm hover:shadow-md border border-gray-200 hover:border-gold/40 transition-all duration-300 cursor-default group"
    >
      <div className="text-4xl mb-5">
        {feature.icon}
      </div>
      <h3 className="text-xl font-bold text-navy mb-3 group-hover:text-gold transition-colors duration-200">
        {feature.title}
      </h3>
      <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
    </motion.div>
  );
}

export default function Features() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="section-padding bg-gray-50" id="features">
      <div className="container-max">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
          ref={ref}
        >
          <span className="text-gold text-sm font-bold tracking-[0.2em] uppercase">
            What Sets Us Apart
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-navy mt-3 mb-5">
            Built for the{' '}
            <span className="text-gradient-gold">Leaders of Tomorrow</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-base leading-relaxed">
            LEAD brings together academic rigor, real-world relevance, and a culture
            of excellence to prepare you for a future without limits.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
