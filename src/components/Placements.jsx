import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

// Recruiting companies list
const companies = [
  'ITC', 'Deloitte', 'Wipro', 'Infosys', 'Amazon',
  'TCS', 'HCL', 'Capgemini', 'Cognizant', 'Accenture',
  'IBM', 'Microsoft', 'Google', 'HDFC Bank', 'Axis Bank',
  'ICICI Bank', 'KPMG', 'PwC', 'EY', 'Byju\'s',
];

// Double the list for seamless marquee
const marqueeItems = [...companies, ...companies];

export default function Placements() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="section-padding bg-white" id="placements">
      <div className="container-max">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-gold text-sm font-bold tracking-[0.2em] uppercase">
            Our Recruiters
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-navy mt-3 mb-4">
            Companies That Trust LEAD
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
            Our graduates are employed by 500+ leading organizations across
            India and the globe — from Fortune 500s to fast-growing startups.
          </p>
        </motion.div>

        {/* Marquee */}
        <div className="marquee-container py-4 overflow-hidden">
          <div className="marquee-track gap-6">
            {marqueeItems.map((company, i) => (
              <div
                key={`${company}-${i}`}
                className="flex-shrink-0 mx-5 px-8 py-4 border border-gray-200 rounded-none bg-gray-50 hover:border-gold/50 hover:bg-gold/5 hover:shadow-md transition-all duration-200 cursor-default min-w-[140px] text-center"
              >
                <span className="text-navy font-bold text-sm whitespace-nowrap">
                  {company}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { icon: '🏆', label: 'Best Placement Award', sub: '2024' },
            { icon: '📈', label: '95% Placement Rate', sub: 'Consistent' },
            { icon: '💼', label: '500+ Recruiters', sub: 'Every Year' },
            { icon: '⭐', label: 'Top Employer Rated', sub: 'Industry Choice' },
          ].map((badge) => (
            <div
              key={badge.label}
              className="text-center py-5 px-4 rounded-none border border-gray-200 bg-gray-50 hover:border-gold/30 hover:shadow-md transition-all duration-300"
            >
              <div className="text-3xl mb-2">{badge.icon}</div>
              <div className="text-navy font-bold text-sm">{badge.label}</div>
              <div className="text-gray-400 text-xs mt-0.5">{badge.sub}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
