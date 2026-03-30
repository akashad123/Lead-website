import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { staggerContainer, staggerItem } from '../utils/animations';

const footerLinks = {
  Programs: [
    { label: 'MBA Program', href: '#programs' },
    { label: 'MCA Program', href: '#programs' },
    { label: 'Admissions', href: '#' },
    { label: 'Scholarships', href: '#' },
  ],
  'Quick Links': [
    { label: 'About LEAD', href: '#about' },
    { label: 'Placements', href: '#placements' },
    { label: 'Campus Life', href: '#campus' },
    { label: 'Contact Us', href: '#contact' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Use', href: '#' },
    { label: 'Accreditation', href: '#' },
  ],
};

export default function Footer() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <footer className="bg-navy text-white" id="contact">
      {/* Main Footer */}
      <div className="section-padding border-b border-white/10" ref={ref}>
        <div className="container-max">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10"
          >
            {/* Brand */}
            <motion.div variants={staggerItem} className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 bg-gold rounded-xl flex items-center justify-center font-black text-navy text-xl shadow-lg">
                  L
                </div>
                <div>
                  <div className="font-black text-white text-2xl leading-none">LEAD</div>
                  <div className="text-gold text-[10px] tracking-[0.2em] uppercase font-semibold">College</div>
                </div>
              </div>

              <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
                Transformative education designed to build leaders who innovate,
                inspire, and impact society through industry-integrated learning.
              </p>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-gold mt-0.5 flex-shrink-0">📍</span>
                  <span className="text-gray-400 text-sm">
                    LEAD Campus, Kerala, India
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gold flex-shrink-0">📞</span>
                  <a href="tel:+919876543210" className="text-gray-400 text-sm hover:text-gold transition-colors">
                    +91 98765 43210
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gold flex-shrink-0">✉️</span>
                  <a href="mailto:admissions@leadcollege.ac.in" className="text-gray-400 text-sm hover:text-gold transition-colors">
                    admissions@leadcollege.ac.in
                  </a>
                </div>
              </div>

              {/* Social */}
              <div className="flex items-center gap-3 mt-6">
                {[
                  { icon: '𝕏', label: 'Twitter' },
                  { icon: 'in', label: 'LinkedIn' },
                  { icon: 'f', label: 'Facebook' },
                  { icon: '▶', label: 'YouTube' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href="#"
                    aria-label={s.label}
                    className="w-9 h-9 rounded-lg bg-white/10 hover:bg-gold/20 hover:text-gold flex items-center justify-center text-xs font-bold text-gray-400 transition-all duration-200"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([section, links]) => (
              <motion.div key={section} variants={staggerItem}>
                <h4 className="text-white font-bold text-sm tracking-wide mb-5">{section}</h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-gray-400 hover:text-gold text-sm transition-colors duration-200"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Accreditation Banner */}
      <div className="py-5 border-b border-white/10">
        <div className="container-max mx-auto px-4 md:px-8 flex flex-wrap items-center justify-center gap-6">
          <span className="text-xs text-gray-400 tracking-widest uppercase">Accredited By</span>
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-5 py-2.5">
            <span className="text-gold font-black text-sm">HLACT-UK</span>
            <span className="text-gray-400 text-xs">Higher Learning Accreditation Council of Technology, United Kingdom</span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="py-5">
        <div className="container-max mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs text-center">
            © {new Date().getFullYear()} LEAD College. All rights reserved. Designed with ❤️ for tomorrow's leaders.
          </p>
          <p className="text-gray-600 text-xs">
            HLACT-UK Accredited Institution
          </p>
        </div>
      </div>
    </footer>
  );
}
