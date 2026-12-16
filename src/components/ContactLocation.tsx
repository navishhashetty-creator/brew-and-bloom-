import { useState, type FormEvent } from 'react';
import { Clock, MapPin, Phone, Mail, CheckCircle2, Info } from 'lucide-react';
import { CONTACT_INFO } from '../data/cafeContent';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { ImageWithFallback } from './ImageWithFallback';

const INQUIRY_TOPICS = [
  'Custom Drink or Dietary Request',
  'Jain / Mixed Group Platter Inquiry',
  'Birthday or Study Meetup Table',
  'Themed Event or Creator Collab',
] as const;

export function ContactLocation() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [partySize, setPartySize] = useState('2–4 Guests');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name so our café team knows how to address you.');
      return;
    }
    if (trimmedContact.length < 5) {
      setError('Please provide a valid email address or mobile number.');
      return;
    }
    if (trimmedMessage.length < 8) {
      setError('Please share a brief note about your customisation, dietary preference, or meetup.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setContact('');
    setTopic(INQUIRY_TOPICS[0]);
    setPartySize('2–4 Guests');
    setMessage('');
    setError('');
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-16 lg:py-24 border-t border-[#684735]/10 bg-[#FFF9F0]/60 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs sm:text-sm font-medium text-[#4A5F43] mb-2">
            Visit &amp; Custom Requests
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3B261B] text-balance">
            Location, Hours &amp; Customisation Inquiries
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#543728] max-w-2xl">
            Drop by our Juhu Tara Road, Mumbai concept space or write to us for Jain group
            platters, personalised drink customisations, birthday tables, or themed community nights.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Location, Hours & Direct Contact */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFF1DE]/80 border border-[#684735]/15 rounded-2xl p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#4A5F43] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-[#3B261B] mb-1.5">Opening Hours</h3>
                  <ul className="space-y-1 text-xs sm:text-sm text-[#543728]">
                    {CONTACT_INFO.hoursList.map((row) => (
                      <li key={row.days} className="flex items-center justify-between gap-4">
                        <span className="font-medium text-[#3B261B]">{row.days}</span>
                        <span className="tabular-nums">{row.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-[#684735]/10">
                <MapPin className="w-5 h-5 text-[#4A5F43] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#3B261B]">Café Address</h3>
                  <p className="text-sm text-[#543728] mt-0.5">{CONTACT_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-[#684735]/10">
                <Phone className="w-5 h-5 text-[#4A5F43] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#3B261B]">Phone</h3>
                  <a
                    href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                    className="text-sm text-[#543728] hover:text-[#3B261B] underline underline-offset-4 tabular-nums mt-0.5 inline-block"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-[#684735]/10">
                <Mail className="w-5 h-5 text-[#4A5F43] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#3B261B]">Email</h3>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="text-sm text-[#543728] hover:text-[#3B261B] underline underline-offset-4 mt-0.5 inline-block"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Storefront Visual + Proposed Mumbai Concept Note */}
            <div className="rounded-2xl border border-[#684735]/15 bg-[#FFF9F0] overflow-hidden">
              <div className="aspect-[16/9] overflow-hidden">
                <ImageWithFallback
                  src="/src/assets/images/cafe_exterior_entrance_1797405575389.jpg"
                  alt="Floral archway café storefront exterior inspiration"
                  fallbackTitle="Juhu Tara Road, Mumbai 400049"
                  className="w-full h-full"
                />
              </div>
              <div className="p-4 flex items-start gap-2.5 bg-[#A8B5A2]/14">
                <Info className="w-4 h-4 text-[#4A5F43] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-xs text-[#543728] leading-relaxed">
                  {CONTACT_INFO.addressNote}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Customisation & Group Inquiry Form (FR27 - strictly informational, no checkout) */}
          <div className="lg:col-span-7 bg-[#FFF9F0] border border-[#684735]/15 rounded-3xl p-6 sm:p-9">
            <h3 className="font-display text-2xl font-semibold text-[#3B261B]">
              Ask About Customisations or Group Meetups
            </h3>
            <p className="text-xs sm:text-sm text-[#684735] mt-1 mb-6">
              Planning a study meetup, Jain celebration platter, or custom drink request? Send an
              inquiry directly to our café hosts—no online payment or ordering required.
            </p>

            {submitted ? (
              <div className="py-10 px-6 rounded-2xl bg-[#A8B5A2]/18 border border-[#4A5F43]/25 text-center space-y-4 animate-modal-pop">
                <div className="mx-auto w-12 h-12 rounded-full bg-[#4A5F43] text-[#FFF9F0] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-display text-2xl font-semibold text-[#3B261B]">
                    Inquiry Received, {name}
                  </h4>
                  <p className="text-sm text-[#543728] mt-2 max-w-md mx-auto">
                    Thank you for reaching out about <span className="font-medium">{topic}</span> (
                    {partySize}). Our hospitality team will respond to{' '}
                    <span className="font-medium">{contact}</span> shortly.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-2.5 rounded-lg border border-[#684735]/25 text-xs font-semibold text-[#3B261B] hover:bg-[#FFF1DE] transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-medium text-[#3B261B] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ananya Rao"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FFF1DE]/65 border border-[#684735]/20 text-sm text-[#3B261B] placeholder:text-[#684735]/55 focus:bg-[#FFF9F0] focus:border-[#684735] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-contact"
                      className="block text-xs font-medium text-[#3B261B] mb-1.5"
                    >
                      Email or Phone Number
                    </label>
                    <input
                      id="inquiry-contact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="you@example.com or +91 ..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FFF1DE]/65 border border-[#684735]/20 text-sm text-[#3B261B] placeholder:text-[#684735]/55 focus:bg-[#FFF9F0] focus:border-[#684735] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inquiry-topic"
                      className="block text-xs font-medium text-[#3B261B] mb-1.5"
                    >
                      Inquiry Type
                    </label>
                    <select
                      id="inquiry-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FFF1DE]/65 border border-[#684735]/20 text-sm text-[#3B261B] focus:bg-[#FFF9F0] focus:border-[#684735] focus:outline-none transition-colors"
                    >
                      {INQUIRY_TOPICS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-size"
                      className="block text-xs font-medium text-[#3B261B] mb-1.5"
                    >
                      Group Size
                    </label>
                    <select
                      id="inquiry-size"
                      value={partySize}
                      onChange={(e) => setPartySize(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FFF1DE]/65 border border-[#684735]/20 text-sm text-[#3B261B] focus:bg-[#FFF9F0] focus:border-[#684735] focus:outline-none transition-colors"
                    >
                      <option value="1–2 Guests">1–2 Guests (Solo / Study)</option>
                      <option value="2–4 Guests">2–4 Guests</option>
                      <option value="5–8 Guests">5–8 Guests (Squad Table)</option>
                      <option value="9+ Guests">9+ Guests (Celebration / Event)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-xs font-medium text-[#3B261B] mb-1.5"
                  >
                    Customisation Details or Dietary Notes
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about spice/allergen preferences, Jain menu requirements, personalised cup notes, or preferred meetup date..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FFF1DE]/65 border border-[#684735]/20 text-sm text-[#3B261B] placeholder:text-[#684735]/55 focus:bg-[#FFF9F0] focus:border-[#684735] focus:outline-none transition-colors"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#A84438]">
                    {error}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <p className="text-xs text-[#684735]">
                    Informational inquiry only · No online payment required
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-lg bg-[#684735] text-[#FFF9F0] text-sm font-semibold hover:bg-[#4F3527] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                  >
                    Send Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
