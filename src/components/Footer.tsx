import { useState, type FormEvent } from 'react';
import { Flower2, Check } from 'lucide-react';
import { CONTACT_INFO } from '../data/cafeContent';

interface FooterProps {
  floralCursorEnabled: boolean;
  onToggleFloralCursor: () => void;
}

export function Footer({ floralCursorEnabled, onToggleFloralCursor }: FooterProps) {
  const [email, setEmail] = useState('');
  const [statusMessage, setStatusMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(
    null
  );

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValidEmail) {
      setStatusMessage({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    setStatusMessage({
      type: 'success',
      text: `You’re on the list! Seasonal drops and events updates will go to ${trimmed}.`,
    });
    setEmail('');
  };

  return (
    <footer className="border-t border-[#684735]/15 bg-[#EFE2CE]/70 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#684735]/12">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-3">
            <p className="font-display text-2xl font-semibold text-[#3B261B]">
              Brew &amp; Bloom Café
            </p>
            <p className="font-script text-2xl text-[#8A4356]">Sip. Snack. Socialise.</p>
            <p className="text-xs sm:text-sm text-[#543728] leading-relaxed max-w-sm">
              Founded by Navishha Shetty. A calm floral hangout featuring 178 Vegetarian,
              Non-Vegetarian, and dedicated Jain dishes.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-2.5">
            <h3 className="text-xs font-semibold tracking-wide text-[#3B261B]">Quick Links</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#543728]">
              <li>
                <a href="#top" className="hover:text-[#3B261B] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#3B261B] transition-colors">
                  Full Menu (178 Dishes)
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#3B261B] transition-colors">
                  Founder &amp; Story
                </a>
              </li>
              <li>
                <a href="#offers" className="hover:text-[#3B261B] transition-colors">
                  Offers &amp; Perks
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#3B261B] transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#3B261B] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Handles */}
          <div className="md:col-span-2 space-y-2.5">
            <h3 className="text-xs font-semibold tracking-wide text-[#3B261B]">Socials</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#543728]">
              {CONTACT_INFO.socialHandles.map((social) => (
                <li key={social.platform}>
                  <a href={social.href} className="hover:text-[#3B261B] transition-colors">
                    {social.platform} · {social.handle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Accessibility Cursor Toggle */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#3B261B]">Stay Updated</h3>
            <p className="text-xs text-[#543728]">
              Get notified about monthly seasonal menu drops, open-mic nights, and launch dates.
            </p>
            <form onSubmit={handleSubscribe} noValidate className="flex items-center gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                aria-label="Email address for café updates"
                className="flex-1 min-w-0 px-3.5 py-2.5 rounded-lg bg-[#FFF9F0] border border-[#684735]/20 text-xs sm:text-sm text-[#3B261B] placeholder:text-[#684735]/55 focus:border-[#684735] focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-lg bg-[#684735] text-[#FFF9F0] text-xs font-semibold hover:bg-[#4F3527] transition-colors whitespace-nowrap shrink-0"
              >
                Join
              </button>
            </form>

            {statusMessage && (
              <p
                role={statusMessage.type === 'error' ? 'alert' : 'status'}
                className={`text-xs flex items-center gap-1.5 ${
                  statusMessage.type === 'error' ? 'text-[#A84438]' : 'text-[#2E6F40]'
                }`}
              >
                {statusMessage.type === 'success' && <Check className="w-3.5 h-3.5 shrink-0" />}
                <span>{statusMessage.text}</span>
              </p>
            )}

            {/* Accessible Optional Floral Cursor Toggle (FR13) */}
            <div className="pt-2 hidden md:block">
              <button
                type="button"
                onClick={onToggleFloralCursor}
                aria-pressed={floralCursorEnabled}
                className="inline-flex items-center gap-2 text-xs text-[#543728] hover:text-[#3B261B] underline underline-offset-4 transition-colors"
              >
                <Flower2 className="w-3.5 h-3.5 text-[#8A4356]" aria-hidden="true" />
                <span>
                  {floralCursorEnabled ? 'Use standard pointer cursor' : 'Enable floral bloom cursor'}
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#684735]">
          <p>&copy; {new Date().getFullYear()} Brew &amp; Bloom Café. All rights reserved.</p>
          <p>Informational café website · In-café dining &amp; community lounge</p>
        </div>
      </div>
    </footer>
  );
}
