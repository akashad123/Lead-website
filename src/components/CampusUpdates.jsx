import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { staggerContainer, staggerItem } from '../utils/animations';

const updates = [
  {
    type: 'Event',
    typeColor: 'bg-blue-100 text-blue-700',
    date: 'March 28, 2026',
    title: 'Annual Management Conclave 2026',
    description:
      'A two-day national-level management summit featuring keynotes by Fortune 500 leaders, panel discussions, and case study competitions.',
    icon: '🎤',
  },
  {
    type: 'Result',
    typeColor: 'bg-emerald-100 text-emerald-700',
    date: 'March 15, 2026',
    title: 'Semester III Results Declared',
    description:
      'MBA & MCA Semester III results are now available on the student portal. Congratulations to all students on their outstanding performance.',
    icon: '📊',
  },
  {
    type: 'Placement',
    typeColor: 'bg-gold/20 text-yellow-700',
    date: 'March 10, 2026',
    title: 'Deloitte & Wipro Campus Drive — 38 Offers Extended',
    description:
      'LEAD students received 38 placement offers in a single day from Deloitte and Wipro combined, with packages up to ₹18 LPA.',
    icon: '💼',
  },
  {
    type: 'Announcement',
    typeColor: 'bg-purple-100 text-purple-700',
    date: 'February 28, 2026',
    title: 'Applications Open: 2026–28 Batch',
    description:
      'Applications for the MBA and MCA programs for the 2026–28 academic batch are now open. Limited seats available. Apply early to secure your spot.',
    icon: '📢',
  },
  {
    type: 'Event',
    typeColor: 'bg-blue-100 text-blue-700',
    date: 'February 14, 2026',
    title: "LEAD TechFest – Innovate'26",
    description:
      'A 48-hour hackathon with participation from 200+ teams across Kerala. Theme: "Technology for Social Impact". Prize pool of ₹2 Lakhs.',
    icon: '💻',
  },
];

function UpdateCard({ update, index }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      variants={staggerItem}
      className="relative flex gap-6"
    >
      {/* Timeline Line & Node */}
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 flex-shrink-0 rounded-full bg-navy flex items-center justify-center text-lg shadow-lg z-10">
          {update.icon}
        </div>
        <div className="flex-1 w-px bg-gray-200 mt-2" />
      </div>

      {/* Content Card */}
      <div className="flex-1 pb-8">
        <div className="bg-white rounded-none p-6 shadow-sm hover:shadow-md border border-gray-200 hover:border-gold/30 transition-all duration-300">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className={`text-xs font-bold px-3 py-1 rounded-full ${update.typeColor}`}>
              {update.type}
            </span>
            <span className="text-gray-400 text-xs">{update.date}</span>
          </div>
          <h3 className="text-navy font-bold text-base md:text-lg mb-2 leading-snug">
            {update.title}
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed">{update.description}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function CampusUpdates() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="section-padding bg-white" id="campus">
      <div className="container-max">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-gold text-sm font-bold tracking-[0.2em] uppercase">
            Campus Updates
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-navy mt-3 mb-4">
            Life at LEAD
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
            Stay connected with the latest events, announcements, results, and
            milestones from the LEAD community.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="max-w-3xl mx-auto"
        >
          {updates.map((update, index) => (
            <UpdateCard key={update.title} update={update} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
