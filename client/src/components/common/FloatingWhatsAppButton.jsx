import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';

export default function FloatingWhatsAppButton() {
  const { settings } = useSettings();
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const rawNumber = settings.contact?.whatsappNumber || '';
  const digits = rawNumber.replace(/[^\d]/g, '');

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const commonClasses =
    'glass-surface-strong fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 rounded-full px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#F4EDE2] transition hover:border-[#C6A77B] hover:text-[#D9BB91]';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: 12 }}
          transition={{ duration: 0.25 }}
        >
          {digits.length >= 8 ? (
            <a
              href={`https://wa.me/${digits}?text=${encodeURIComponent(
                'Hello Suraj Manjhi Studio, I would like to discuss an artwork or custom wall art project.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Inquire on WhatsApp"
              className={commonClasses}
            >
              <MessageCircle className="h-4 w-4 text-[#C6A77B]" />
              <span className="hidden sm:inline">WhatsApp Studio</span>
            </a>
          ) : (
            <Link
              to="/contact"
              aria-label="Start an artwork inquiry"
              className={commonClasses}
            >
              <MessageCircle className="h-4 w-4 text-[#C6A77B]" />
              <span className="hidden sm:inline">Discuss a Project</span>
            </Link>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
