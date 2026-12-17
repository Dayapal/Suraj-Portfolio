import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';

export default function FloatingWhatsAppButton() {
  const { settings } = useSettings();
  const [visible, setVisible] = useState(false);
  const rawNumber = settings.contact?.whatsappNumber || '';
  const digits = rawNumber.replace(/[^\d]/g, '');

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  if (digits.length >= 8) {
    const message = encodeURIComponent(
      'Hello Suraj Manjhi Studio, I would like to discuss an artwork or custom wall art project.'
    );
    return (
      <a
        href={`https://wa.me/${digits}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Inquire on WhatsApp"
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#242321] px-4 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F7F4EE] shadow-lg transition hover:bg-[#A9684D]"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp Studio</span>
      </a>
    );
  }

  return (
    <Link
      to="/contact"
      aria-label="Start an artwork inquiry"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#242321] px-4 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F7F4EE] shadow-lg transition hover:bg-[#A9684D]"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">Discuss a Project</span>
    </Link>
  );
}
