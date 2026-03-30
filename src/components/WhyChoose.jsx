import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { staggerContainer, staggerItem } from '../utils/animations';

const reasons = [
  {
    icon: '👩‍🏫',
    title: 'Expert Faculty',
    description: 'PhD scholars and industry veterans with decades of real-world and academic experience shaping every classroom.',
  },
  {
    icon: '📚',
    title: 'Modern Curriculum',
    description: 'Continuously revised, industry-aligned syllabus that bridges theory with the latest market demands and technology trends.',
  },
  {
    icon: '🤝',
    title: 'Industry Partnerships',
    description: 'Strategic tie-ups with 500+ companies for live projects, internships, and mentorship programs that begin from semester one.',
  },
  {
    icon: '🔬',
    title: 'Research Opportunities',
    description: 'Access to funded research labs, publication support, and collaboration with national and international research bodies.',
  },
  {
    icon: '✈️',
    title: 'Global Exposure',
    description: 'International exchange programs, global certifications, and study-abroad opportunities that broaden your worldview.',
  },
  {
    icon: '🚀',
    title: 'Career Support',
    description: 'Dedicated placement cell, resume workshops, mock interviews, and 1:1 career coaching throughout your journey at LEAD.',
  },
];

export default function WhyChoose() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="section-padding bg-white" id="why-lead">
      <div className="container-max">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-gold text-sm font-bold tracking-[0.2em] uppercase">
            Why Choose Us
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-navy mt-3 mb-4">
            The LEAD Advantage
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
            Six pillars that make LEAD the most sought-after institution for
            management and technology education.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reasons.map((reason) => (
            <motion.div
              key={reason.title}
              variants={staggerItem}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="flex gap-5 p-7 rounded-none border border-gray-200 hover:border-gold/40 hover:shadow-md bg-white transition-all duration-300 group"
            >
              <div className="text-3xl flex-shrink-0 mt-0.5">
                {reason.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-navy mb-2 group-hover:text-gold transition-colors duration-200">
                  {reason.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{reason.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
