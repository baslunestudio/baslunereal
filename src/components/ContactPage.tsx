import React, { useState } from 'react';
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { DEMO_AGENTS, KURDISTAN_CITIES } from '../data/locations';
import { TranslationBundle } from '../i18n/translations';
import { CityId, Language } from '../types/property';
import { buildWhatsAppUrl } from '../utils/formatters';

interface ContactPageProps {
  lang: Language;
  t: TranslationBundle;
}

export const ContactPage: React.FC<ContactPageProps> = ({ lang, t }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState<CityId>('erbil');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const offices = [
    {
      title: t.contact.officeErbil,
      address: t.contact.officeErbilAddr,
      agent: DEMO_AGENTS[0],
    },
    {
      title: t.contact.officeSuli,
      address: t.contact.officeSuliAddr,
      agent: DEMO_AGENTS[1],
    },
    {
      title: t.contact.officeDuhok,
      address: t.contact.officeDuhokAddr,
      agent: DEMO_AGENTS[2],
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 6 || !message.trim()) {
      setError(t.contact.formError);
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <div className="max-w-3xl space-y-2.5">
        <p className="text-xs font-semibold text-[#114B3B]">{t.contact.kicker}</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#14171A] [text-wrap:balance]">
          {t.contact.title}
        </h1>
        <p className="text-base text-[#5A5D60]">{t.contact.subtitle}</p>
      </div>

      <div className="bg-[#FDF8ED] border border-[#E8D5A7] text-[#6B5016] rounded-xl px-4 py-3 text-sm">
        {t.contact.demoDataBanner}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Regional Demo Offices */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-lg font-bold text-[#14171A]">{t.contact.officesTitle}</h2>

          {offices.map((office) => (
            <div
              key={office.title}
              className="bg-white border border-[#E2E1DC] rounded-xl p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-[#14171A]">{office.title}</h3>
                  <p className="text-xs text-[#5A5D60] leading-relaxed flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#114B3B] shrink-0 mt-0.5" />
                    <span>{office.address}</span>
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#EFEFEA] flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono-num text-[#43464A]">
                  <Phone className="w-3.5 h-3.5 text-[#114B3B]" />
                  <span dir="ltr">{office.agent.phoneDisplay}</span>
                </span>
                <a
                  href={buildWhatsAppUrl(office.agent.whatsappDigits, office.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#EFEFEA] hover:bg-[#114B3B] hover:text-white text-[#114B3B] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{t.contact.whatsappDirect}</span>
                </a>
              </div>
            </div>
          ))}

          <div className="bg-white border border-[#E2E1DC] rounded-xl p-5 flex items-center gap-3">
            <Clock className="w-5 h-5 text-[#114B3B] shrink-0" />
            <div>
              <div className="text-xs text-[#5A5D60]">{t.contact.hoursLabel}</div>
              <div className="text-sm font-medium text-[#14171A]">{t.contact.hoursValue}</div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white border border-[#E2E1DC] rounded-2xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#14171A] mb-5">{t.contact.formTitle}</h2>

          {submitted ? (
            <div className="p-6 rounded-xl bg-[#EDF5F2] border border-[#B9DDD1] text-[#114B3B] space-y-2">
              <div className="text-base font-semibold">{t.contact.formSuccessTitle}</div>
              <p className="text-sm leading-relaxed">{t.contact.formSuccessDesc}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                    {t.contact.formName}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                    {t.contact.formPhone}
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+964 750 000 0000"
                    className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg font-mono-num focus:outline-none focus:border-[#114B3B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                    {t.contact.formEmail}
                  </label>
                  <input
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="demo@example.com"
                    className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                    {t.contact.formCity}
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value as CityId)}
                    className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
                  >
                    {KURDISTAN_CITIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name[lang]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#5A5D60] mb-1">
                  {t.contact.formMessage}
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E1DC] rounded-lg focus:outline-none focus:border-[#114B3B]"
                />
              </div>

              {error && <p className="text-xs text-[#B91C1C] font-medium">{error}</p>}

              <button
                type="submit"
                className="min-h-[48px] px-6 py-3 bg-[#114B3B] hover:bg-[#0D3B2E] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
              >
                {t.contact.formSubmit}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
