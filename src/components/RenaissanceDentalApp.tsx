import React, { useState } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'motion/react';
import NumberFlow from '@number-flow/react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Calendar,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  HeartHandshake,
  Menu,
  X,
  Moon,
  ExternalLink,
} from 'lucide-react';

type Lang = 'en' | 'es';
type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';
type ServiceKey = 'preventive' | 'cosmetic' | 'restorative';

const EASE = [0.22, 1, 0.36, 1] as const;
const SPRING = { type: 'spring', stiffness: 320, damping: 28, mass: 0.9 } as const;
const VIEWPORT = { once: true, amount: 0.18 } as const;

const PHOTOS = {
  heroSuite:
    'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=85',
  preventive:
    'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=85',
  cosmetic:
    'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=85',
  consultation:
    'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=85',
  restorative:
    'https://images.unsplash.com/photo-1588776813677-77aaf5595b83?auto=format&fit=crop&w=1200&q=85',
};

interface DaySchedule {
  key: DayKey;
  short: { en: string; es: string };
  label: { en: string; es: string };
  openHour: number | null;
  openPeriod: 'AM' | 'PM' | null;
  closeHour: number | null;
  closePeriod: 'AM' | 'PM' | null;
  hoursCount: number;
  rangeText: { en: string; es: string };
  note: { en: string; es: string };
  highlight?: 'evening' | 'monthly' | 'closed';
}

const SCHEDULE: DaySchedule[] = [
  {
    key: 'mon',
    short: { en: 'Mon', es: 'Lun' },
    label: { en: 'Monday', es: 'Lunes' },
    openHour: 9,
    openPeriod: 'AM',
    closeHour: 5,
    closePeriod: 'PM',
    hoursCount: 8,
    rangeText: { en: '9:00 AM – 5:00 PM', es: '9:00 AM – 5:00 PM' },
    note: {
      en: 'Standard daytime hours for exams, cleanings, and planned treatments.',
      es: 'Horario diurno habitual para exámenes, limpiezas y tratamientos programados.',
    },
  },
  {
    key: 'tue',
    short: { en: 'Tue', es: 'Mar' },
    label: { en: 'Tuesday', es: 'Martes' },
    openHour: 9,
    openPeriod: 'AM',
    closeHour: 5,
    closePeriod: 'PM',
    hoursCount: 8,
    rangeText: { en: '9:00 AM – 5:00 PM', es: '9:00 AM – 5:00 PM' },
    note: {
      en: 'Standard daytime hours for preventive, cosmetic, and restorative visits.',
      es: 'Horario diurno habitual para visitas preventivas, estéticas y restauradoras.',
    },
  },
  {
    key: 'wed',
    short: { en: 'Wed', es: 'Mié' },
    label: { en: 'Wednesday', es: 'Miércoles' },
    openHour: 9,
    openPeriod: 'AM',
    closeHour: 5,
    closePeriod: 'PM',
    hoursCount: 8,
    rangeText: { en: '9:00 AM – 5:00 PM', es: '9:00 AM – 5:00 PM' },
    note: {
      en: 'Mid-week appointments for family checkups and follow-up care.',
      es: 'Citas de mitad de semana para chequeos familiares y seguimiento.',
    },
  },
  {
    key: 'thu',
    short: { en: 'Thu', es: 'Jue' },
    label: { en: 'Thursday', es: 'Jueves' },
    openHour: 12,
    openPeriod: 'PM',
    closeHour: 8,
    closePeriod: 'PM',
    hoursCount: 8,
    rangeText: { en: '12:00 PM – 8:00 PM', es: '12:00 PM – 8:00 PM' },
    note: {
      en: 'Extended evening hours until 8:00 PM — designed for after-work and after-school visits.',
      es: 'Horario nocturno extendido hasta las 8:00 PM — ideal después del trabajo o la escuela.',
    },
    highlight: 'evening',
  },
  {
    key: 'fri',
    short: { en: 'Fri', es: 'Vie' },
    label: { en: 'Friday', es: 'Viernes' },
    openHour: 8,
    openPeriod: 'AM',
    closeHour: 4,
    closePeriod: 'PM',
    hoursCount: 8,
    rangeText: { en: '8:00 AM – 4:00 PM', es: '8:00 AM – 4:00 PM' },
    note: {
      en: 'Early morning start at 8:00 AM so you can finish your visit before the weekend.',
      es: 'Inicio temprano a las 8:00 AM para completar su visita antes del fin de semana.',
    },
  },
  {
    key: 'sat',
    short: { en: 'Sat', es: 'Sáb' },
    label: { en: 'Saturday', es: 'Sábado' },
    openHour: 8,
    openPeriod: 'AM',
    closeHour: 12,
    closePeriod: 'PM',
    hoursCount: 4,
    rangeText: { en: '8:00 AM – 12:00 PM', es: '8:00 AM – 12:00 PM' },
    note: {
      en: 'Open once a month, by appointment only. Call ahead to confirm the next Saturday date.',
      es: 'Abierto una vez al mes, únicamente con cita previa. Llame para confirmar la próxima fecha.',
    },
    highlight: 'monthly',
  },
  {
    key: 'sun',
    short: { en: 'Sun', es: 'Dom' },
    label: { en: 'Sunday', es: 'Domingo' },
    openHour: null,
    openPeriod: null,
    closeHour: null,
    closePeriod: null,
    hoursCount: 0,
    rangeText: { en: 'Closed', es: 'Cerrado' },
    note: {
      en: 'The clinic is closed on Sundays. Submit an appointment request anytime online.',
      es: 'La clínica permanece cerrada los domingos. Puede solicitar su cita en línea en cualquier momento.',
    },
    highlight: 'closed',
  },
];

const SERVICES: Record<
  ServiceKey,
  {
    id: ServiceKey;
    photo: string;
    photoAlt: { en: string; es: string };
    title: { en: string; es: string };
    subtitle: { en: string; es: string };
    description: { en: string; es: string };
    treatments: { en: string[]; es: string[] };
  }
> = {
  preventive: {
    id: 'preventive',
    photo: PHOTOS.preventive,
    photoAlt: {
      en: 'Clinician reviewing detailed dental imaging during a preventive exam',
      es: 'Especialista revisando imágenes dentales detalladas durante un examen preventivo',
    },
    title: { en: 'Preventive & Family Care', es: 'Cuidado Preventivo y Familiar' },
    subtitle: { en: 'Exams & Cleanings', es: 'Exámenes y Limpiezas' },
    description: {
      en: 'Routine dental exams and thorough cleanings focused on keeping gums healthy, spotting small concerns early, and supporting every member of your household.',
      es: 'Exámenes dentales de rutina y limpiezas completas enfocados en mantener encías saludables, detectar problemas a tiempo y cuidar a toda la familia.',
    },
    treatments: {
      en: ['Comprehensive dental exams', 'Professional cleanings', 'Preventive family visits'],
      es: ['Exámenes dentales completos', 'Limpiezas profesionales', 'Visitas preventivas familiares'],
    },
  },
  cosmetic: {
    id: 'cosmetic',
    photo: PHOTOS.cosmetic,
    photoAlt: {
      en: 'Close-up of a natural bright smile with cosmetic whitening care',
      es: 'Primer plano de una sonrisa natural y luminosa con cuidado estético',
    },
    title: { en: 'Cosmetic Dentistry', es: 'Odontología Estética' },
    subtitle: { en: 'Whitening, Veneers & Bonding', es: 'Blanqueamiento, Carillas y Bonding' },
    description: {
      en: 'Natural-looking aesthetic treatments tailored to your smile—from brightening discoloration to refining tooth shape and closing small gaps.',
      es: 'Tratamientos estéticos de aspecto natural adaptados a su sonrisa, desde iluminar el tono dental hasta perfeccionar la forma y cerrar pequeños espacios.',
    },
    treatments: {
      en: ['Teeth whitening', 'Porcelain & composite veneers', 'Cosmetic dental bonding'],
      es: ['Blanqueamiento dental', 'Carillas dentales', 'Bonding estético dental'],
    },
  },
  restorative: {
    id: 'restorative',
    photo: PHOTOS.restorative,
    photoAlt: {
      en: 'Dentist performing precise restorative dental care under clinical lighting',
      es: 'Odontólogo realizando cuidado dental restaurador de precisión',
    },
    title: { en: 'Restorative & Emergency Care', es: 'Cuidado Restaurador y Emergencias' },
    subtitle: { en: 'Crowns, Bridges, Fillings & Dentures', es: 'Coronas, Puentes, Empastes y Prótesis' },
    description: {
      en: 'Dependable repair for chipped, decayed, painful, or missing teeth so you can chew comfortably and protect your long-term oral health.',
      es: 'Soluciones confiables para dientes fracturados, con caries, dolor o ausentes, devolviendo comodidad al masticar y protegiendo su salud bucal.',
    },
    treatments: {
      en: ['Dental crowns & bridges', 'Tooth-colored fillings', 'Full & partial dentures', 'Emergency dental visits'],
      es: ['Coronas y puentes dentales', 'Empastes estéticos', 'Prótesis totales y parciales', 'Atención de emergencias dentales'],
    },
  },
};

const COPY = {
  en: {
    nav: {
      services: 'Services',
      hours: 'Hours',
      visit: 'Location',
      book: 'Request Appointment',
    },
    badge: 'West Kendall, Miami · Hablamos Español',
    heroTitle: 'Thoughtful dental care in West Kendall, built around your week.',
    heroBody:
      'Preventive, cosmetic, restorative, and emergency dentistry at Renaissance Dental Clinic—with extended Thursday evening hours until 8:00 PM.',
    heroCtaPrimary: 'Request an Appointment',
    heroCtaCall: 'Call (786) 776-3328',
    hoursCardTitle: 'Clinic Hours',
    hoursCardSub: 'West Kendall · Suite 210',
    eveningTag: 'Extended Evening',
    monthlyTag: 'Once a month · By appt',
    closedTag: 'Closed',
    suiteCaption: 'Modern treatment room · 12002 SW 128th Ct, Suite 210, Miami, FL 33186',
    scheduleEyebrow: 'Weekly Schedule',
    scheduleTitle: 'Plan a visit that fits your routine.',
    scheduleLead:
      'Select any day below to check opening hours, including Thursday evening appointments until 8:00 PM and monthly Saturday availability.',
    opensLabel: 'Opens',
    closesLabel: 'Closes',
    totalHoursLabel: 'Open hours',
    closedDayTitle: 'Closed on Sundays',
    bookThisDay: 'Request this day',
    servicesEyebrow: 'Dental Services',
    servicesTitle: 'Focused care for every stage of your smile.',
    servicesLead:
      'From routine cleanings to cosmetic enhancements and restorative repairs, every visit starts with clear explanations in English or Spanish.',
    includedLabel: 'Included treatments',
    requestServiceCta: 'Request this service',
    approachEyebrow: 'Patient-First Visits',
    approachTitle: 'Clear guidance in English and Spanish.',
    approachBody:
      'Whether you are scheduling a family cleaning, exploring whitening or veneers, or need restorative care for a crown, bridge, filling, or denture, we take time to walk through your options clearly.',
    approachPoints: [
      'Bilingual team — Hablamos Español',
      'Extended Thursday evening hours (12:00 PM – 8:00 PM)',
      'Convenient West Kendall office in Suite 210',
    ],
    locationEyebrow: 'Visit the Clinic',
    locationTitle: 'Renaissance Dental Clinic',
    addressLabel: 'Address',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    directionsCta: 'Open in Google Maps',
    formEyebrow: 'Appointment Request',
    formTitle: 'Request your next visit.',
    formLead:
      'Share your preferred service and day. Our front desk will reach out by phone or email to confirm your exact appointment time.',
    fields: {
      name: 'Full name',
      namePlaceholder: 'Your name',
      phone: 'Phone number',
      phonePlaceholder: '(786) 000-0000',
      email: 'Email address',
      emailPlaceholder: 'you@example.com',
      service: 'Service needed',
      day: 'Preferred day',
      notes: 'Notes or preferred time (optional)',
      notesPlaceholder: 'e.g., Thursday after 5:30 PM, or urgent tooth sensitivity',
      submit: 'Send Appointment Request',
    },
    dayOptions: {
      monWed: 'Monday – Wednesday (9:00 AM – 5:00 PM)',
      thu: 'Thursday Evening (12:00 PM – 8:00 PM)',
      fri: 'Friday (8:00 AM – 4:00 PM)',
      sat: 'Saturday (8:00 AM – 12:00 PM · Once a month, by appointment)',
    },
    confirmation: {
      title: 'Request received',
      body: 'Thank you. Our West Kendall front desk will contact you to confirm your appointment time. For urgent dental care, please call us directly.',
      newRequest: 'Send another request',
    },
    footerNote: 'Renaissance Dental Clinic · West Kendall, Miami, FL · Hablamos Español',
  },
  es: {
    nav: {
      services: 'Servicios',
      hours: 'Horario',
      visit: 'Ubicación',
      book: 'Solicitar Cita',
    },
    badge: 'West Kendall, Miami · Hablamos Español',
    heroTitle: 'Cuidado dental atento en West Kendall, adaptado a su semana.',
    heroBody:
      'Odontología preventiva, estética, restauradora y de emergencias en Renaissance Dental Clinic—con horario extendido los jueves hasta las 8:00 PM.',
    heroCtaPrimary: 'Solicitar una Cita',
    heroCtaCall: 'Llamar (786) 776-3328',
    hoursCardTitle: 'Horario de la Clínica',
    hoursCardSub: 'West Kendall · Suite 210',
    eveningTag: 'Horario Extendido',
    monthlyTag: '1 vez al mes · Con cita',
    closedTag: 'Cerrado',
    suiteCaption: 'Consultorio moderno · 12002 SW 128th Ct, Suite 210, Miami, FL 33186',
    scheduleEyebrow: 'Horario Semanal',
    scheduleTitle: 'Planifique su visita según su rutina.',
    scheduleLead:
      'Seleccione cualquier día para ver el horario de atención, incluyendo citas nocturnas los jueves hasta las 8:00 PM y disponibilidad mensual los sábados.',
    opensLabel: 'Abre',
    closesLabel: 'Cierra',
    totalHoursLabel: 'Horas abiertas',
    closedDayTitle: 'Cerrado los domingos',
    bookThisDay: 'Solicitar este día',
    servicesEyebrow: 'Servicios Dentales',
    servicesTitle: 'Cuidado dedicado para cada etapa de su sonrisa.',
    servicesLead:
      'Desde limpiezas de rutina hasta estética dental y restauraciones, cada visita comienza con explicaciones claras en inglés o español.',
    includedLabel: 'Tratamientos incluidos',
    requestServiceCta: 'Solicitar este servicio',
    approachEyebrow: 'Atención Personalizada',
    approachTitle: 'Orientación clara en español e inglés.',
    approachBody:
      'Ya sea que agende una limpieza familiar, consulte sobre blanqueamiento o carillas, o necesite una corona, puente, empaste o prótesis, nos tomamos el tiempo para explicar cada opción con claridad.',
    approachPoints: [
      'Equipo bilingüe — Hablamos Español',
      'Horario nocturno extendido los jueves (12:00 PM – 8:00 PM)',
      'Ubicación conveniente en West Kendall, Suite 210',
    ],
    locationEyebrow: 'Visite la Clínica',
    locationTitle: 'Renaissance Dental Clinic',
    addressLabel: 'Dirección',
    phoneLabel: 'Teléfono',
    emailLabel: 'Correo',
    directionsCta: 'Abrir en Google Maps',
    formEyebrow: 'Solicitud de Cita',
    formTitle: 'Solicite su próxima visita.',
    formLead:
      'Indíquenos el servicio y el día de su preferencia. Nuestro equipo se comunicará por teléfono o correo para confirmar su hora exacta.',
    fields: {
      name: 'Nombre completo',
      namePlaceholder: 'Su nombre',
      phone: 'Teléfono',
      phonePlaceholder: '(786) 000-0000',
      email: 'Correo electrónico',
      emailPlaceholder: 'usted@ejemplo.com',
      service: 'Servicio deseado',
      day: 'Día preferido',
      notes: 'Notas u horario preferido (opcional)',
      notesPlaceholder: 'Ej. jueves después de las 5:30 PM, o sensibilidad dental urgente',
      submit: 'Enviar Solicitud de Cita',
    },
    dayOptions: {
      monWed: 'Lunes – Miércoles (9:00 AM – 5:00 PM)',
      thu: 'Jueves por la tarde/noche (12:00 PM – 8:00 PM)',
      fri: 'Viernes (8:00 AM – 4:00 PM)',
      sat: 'Sábado (8:00 AM – 12:00 PM · Una vez al mes, con cita)',
    },
    confirmation: {
      title: 'Solicitud enviada',
      body: 'Gracias. Nuestro equipo en West Kendall se pondrá en contacto para confirmar el horario de su cita. Para atención dental urgente, llámenos directamente.',
      newRequest: 'Enviar otra solicitud',
    },
    footerNote: 'Renaissance Dental Clinic · West Kendall, Miami, FL · Hablamos Español',
  },
} as const;

export default function RenaissanceDentalApp() {
  const [lang, setLang] = useState<Lang>('en');
  const [selectedDay, setSelectedDay] = useState<DayKey>('thu');
  const [activeService, setActiveService] = useState<ServiceKey>('preventive');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'preventive' as ServiceKey,
    day: 'thu',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const t = COPY[lang];
  const currentDay = SCHEDULE.find((d) => d.key === selectedDay) ?? SCHEDULE[3];
  const currentService = SERVICES[activeService];

  const jumpToBook = (opts?: { service?: ServiceKey; day?: string }) => {
    if (opts?.service) {
      setFormState((prev) => ({ ...prev, service: opts.service! }));
    }
    if (opts?.day) {
      setFormState((prev) => ({ ...prev, day: opts.day! }));
    }
    setSubmitted(false);
    setMobileMenuOpen(false);
    const el = document.getElementById('appointment');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink">
        {/* Sticky Header */}
        <header className="sticky top-0 z-40 border-b border-ink/8 bg-canvas/92 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
            <a
              href="#"
              className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-deep rounded-lg"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-canvas font-serif text-lg font-medium tracking-tight">
                R
              </span>
              <div className="leading-tight">
                <span className="block font-serif text-base sm:text-lg font-medium tracking-tight text-ink">
                  Renaissance Dental
                </span>
                <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                  West Kendall · Miami
                </span>
              </div>
            </a>

            <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-muted">
              <a href="#services" className="hover:text-ink transition-colors">
                {t.nav.services}
              </a>
              <a href="#hours" className="hover:text-ink transition-colors">
                {t.nav.hours}
              </a>
              <a href="#location" className="hover:text-ink transition-colors">
                {t.nav.visit}
              </a>
            </nav>

            <div className="flex items-center gap-2.5 sm:gap-3">
              {/* Bilingual EN / ES Toggle */}
              <div
                role="group"
                aria-label="Language selector"
                className="relative inline-flex items-center rounded-full border border-ink/12 bg-surface p-1 text-xs font-semibold"
              >
                {(['en', 'es'] as const).map((code) => {
                  const active = lang === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      className={`relative z-10 cursor-pointer rounded-full px-3 py-1 transition-colors duration-150 ${
                        active ? 'text-canvas' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="langPill"
                          transition={SPRING}
                          className="absolute inset-0 -z-10 rounded-full bg-ink"
                        />
                      )}
                      {code.toUpperCase()}
                    </button>
                  );
                })}
              </div>

              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16, ease: EASE }}
                onClick={() => jumpToBook()}
                className="hidden sm:inline-flex cursor-pointer items-center gap-2 rounded-full bg-teal-deep px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-ink transition-colors"
              >
                <Calendar className="h-3.5 w-3.5" />
                {t.nav.book}
              </motion.button>

              <button
                type="button"
                aria-label="Toggle navigation menu"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-ink/12 bg-surface text-ink"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="md:hidden border-t border-ink/8 bg-surface px-5 py-4"
              >
                <div className="flex flex-col gap-3 text-sm font-medium">
                  <a
                    href="#services"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-1 text-ink"
                  >
                    {t.nav.services}
                  </a>
                  <a
                    href="#hours"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-1 text-ink"
                  >
                    {t.nav.hours}
                  </a>
                  <a
                    href="#location"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-1 text-ink"
                  >
                    {t.nav.visit}
                  </a>
                  <div className="pt-2 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => jumpToBook()}
                      className="w-full rounded-full bg-teal-deep px-4 py-2.5 text-center text-sm font-semibold text-white"
                    >
                      {t.nav.book}
                    </button>
                    <a
                      href="tel:+17867763328"
                      className="w-full rounded-full border border-ink/15 px-4 py-2.5 text-center text-sm font-semibold text-ink"
                    >
                      +1 (786) 776-3328
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main>
          {/* HERO SECTION */}
          <section className="mx-auto max-w-6xl px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-20">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              {/* Left Column: Editorial Headline + Direct Actions */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="lg:col-span-7"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-teal-deep/20 bg-teal-soft/70 px-3.5 py-1.5 text-xs font-semibold text-teal-deep">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-deep" />
                  {t.badge}
                </div>

                <h1 className="mt-5 font-serif text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.35rem]">
                  {t.heroTitle}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                  {t.heroBody}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <motion.button
                    type="button"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.16, ease: EASE }}
                    onClick={() => jumpToBook()}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-canvas shadow-sm hover:bg-teal-deep transition-colors"
                  >
                    {t.heroCtaPrimary}
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>

                  <motion.a
                    href="tel:+17867763328"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.16, ease: EASE }}
                    className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-surface px-5 py-3.5 text-sm font-semibold text-ink hover:border-ink/35 transition-colors"
                  >
                    <Phone className="h-4 w-4 text-teal-deep" />
                    {t.heroCtaCall}
                  </motion.a>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-teal-deep" />
                    12002 SW 128th Ct, Suite 210, Miami, FL 33186
                  </span>
                  <a
                    href="mailto:renaissancedentalclinic@gmail.com"
                    className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 text-teal-deep" />
                    renaissancedentalclinic@gmail.com
                  </a>
                </div>
              </motion.div>

              {/* Right Column: Clean Right-Aligned Clinic Hours Card */}
              <motion.aside
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.62, delay: 0.08, ease: EASE }}
                className="lg:col-span-5 lg:ml-auto w-full max-w-md"
              >
                <div className="rounded-3xl border border-ink/10 bg-surface p-6 shadow-[0_12px_36px_-18px_rgba(15,41,40,0.16)]">
                  <div className="flex items-start justify-between gap-3 border-b border-ink/8 pb-4">
                    <div>
                      <h2 className="font-serif text-xl font-medium text-ink">
                        {t.hoursCardTitle}
                      </h2>
                      <p className="mt-0.5 text-xs font-medium text-muted">{t.hoursCardSub}</p>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-soft text-teal-deep">
                      <Clock className="h-4 w-4" />
                    </span>
                  </div>

                  <dl className="mt-4 space-y-2.5 text-sm">
                    <div className="flex items-center justify-between gap-4 py-1">
                      <dt className="font-medium text-muted">
                        {lang === 'en' ? 'Mon – Wed' : 'Lun – Mié'}
                      </dt>
                      <dd className="text-right font-semibold tabular-nums text-ink">
                        9:00 AM – 5:00 PM
                      </dd>
                    </div>

                    <div className="flex items-center justify-between gap-4 rounded-2xl bg-sand/85 px-3.5 py-2.5 border border-gold/25">
                      <div>
                        <dt className="font-semibold text-ink">
                          {lang === 'en' ? 'Thursday' : 'Jueves'}
                        </dt>
                        <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold text-teal-deep">
                          <Moon className="h-3 w-3" />
                          {t.eveningTag}
                        </span>
                      </div>
                      <dd className="text-right font-bold tabular-nums text-ink">
                        12:00 PM – 8:00 PM
                      </dd>
                    </div>

                    <div className="flex items-center justify-between gap-4 py-1">
                      <dt className="font-medium text-muted">
                        {lang === 'en' ? 'Friday' : 'Viernes'}
                      </dt>
                      <dd className="text-right font-semibold tabular-nums text-ink">
                        8:00 AM – 4:00 PM
                      </dd>
                    </div>

                    <div className="flex items-center justify-between gap-4 py-1">
                      <div>
                        <dt className="font-medium text-muted">
                          {lang === 'en' ? 'Saturday' : 'Sábado'}
                        </dt>
                        <span className="block text-[11px] text-muted">{t.monthlyTag}</span>
                      </div>
                      <dd className="text-right font-semibold tabular-nums text-ink">
                        8:00 AM – 12:00 PM
                      </dd>
                    </div>

                    <div className="flex items-center justify-between gap-4 border-t border-ink/8 pt-2.5">
                      <dt className="font-medium text-muted">
                        {lang === 'en' ? 'Sunday' : 'Domingo'}
                      </dt>
                      <dd className="text-right text-xs font-semibold uppercase tracking-wider text-muted">
                        {t.closedTag}
                      </dd>
                    </div>
                  </dl>
                </div>
              </motion.aside>
            </div>

            {/* Hero Editorial Photograph */}
            <motion.figure
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
              className="mt-10 overflow-hidden rounded-3xl border border-ink/10 bg-surface shadow-[0_18px_50px_-28px_rgba(15,41,40,0.22)]"
            >
              <div className="aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden">
                <img
                  src={PHOTOS.heroSuite}
                  alt={
                    lang === 'en'
                      ? 'Bright, sunlit modern dental treatment suite'
                      : 'Consultorio dental moderno y luminoso'
                  }
                  fetchPriority="high"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-xs font-medium text-muted bg-surface">
                <span>{t.suiteCaption}</span>
                <span className="font-semibold text-teal-deep">Hablamos Español</span>
              </figcaption>
            </motion.figure>
          </section>

          {/* INTERACTIVE WEEKLY SCHEDULE + NUMBERFLOW */}
          <section id="hours" className="border-y border-ink/8 bg-surface py-16 sm:py-20">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.58, ease: EASE }}
                className="max-w-2xl"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-deep">
                  {t.scheduleEyebrow}
                </p>
                <h2 className="mt-2 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                  {t.scheduleTitle}
                </h2>
                <p className="mt-3 text-base text-muted">{t.scheduleLead}</p>
              </motion.div>

              {/* Day Selector Pills */}
              <div
                role="tablist"
                aria-label="Days of the week"
                className="mt-8 grid grid-cols-4 gap-2 sm:grid-cols-7"
              >
                {SCHEDULE.map((day) => {
                  const isActive = selectedDay === day.key;
                  const isThu = day.key === 'thu';
                  return (
                    <button
                      key={day.key}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => setSelectedDay(day.key)}
                      className={`relative cursor-pointer rounded-2xl border px-3 py-3 text-left transition-colors duration-150 ${
                        isActive
                          ? 'border-ink text-canvas'
                          : isThu
                            ? 'border-gold/45 bg-sand/55 text-ink hover:border-gold'
                            : 'border-ink/10 bg-canvas text-ink hover:border-ink/25'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="dayTabBg"
                          transition={SPRING}
                          className="absolute inset-0 rounded-2xl bg-ink"
                        />
                      )}
                      <span className="relative z-10 flex items-center justify-between gap-1">
                        <span className="text-sm font-semibold">{day.short[lang]}</span>
                        {isThu && (
                          <Moon
                            className={`h-3.5 w-3.5 ${
                              isActive ? 'text-sand' : 'text-teal-deep'
                            }`}
                          />
                        )}
                      </span>
                      <span
                        className={`relative z-10 mt-1 block text-[11px] font-medium ${
                          isActive ? 'text-canvas/80' : 'text-muted'
                        }`}
                      >
                        {day.highlight === 'closed'
                          ? t.closedTag
                          : day.highlight === 'evening'
                            ? '12–8 PM'
                            : day.highlight === 'monthly'
                              ? '8–12 PM'
                              : day.key === 'fri'
                                ? '8–4 PM'
                                : '9–5 PM'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Day Readout Card with NumberFlow */}
              <div className="mt-6 rounded-3xl border border-ink/10 bg-canvas p-6 sm:p-8">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-6">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
                        {currentDay.label[lang]}
                      </h3>
                      {currentDay.highlight === 'evening' && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-sand px-3 py-1 text-xs font-semibold text-ink border border-gold/35">
                          <Moon className="h-3 w-3 text-teal-deep" />
                          {t.eveningTag}
                        </span>
                      )}
                      {currentDay.highlight === 'monthly' && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-teal-soft px-3 py-1 text-xs font-semibold text-teal-deep">
                          {t.monthlyTag}
                        </span>
                      )}
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.p
                        key={`${currentDay.key}-${lang}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.24, ease: EASE }}
                        className="mt-3 text-sm sm:text-base leading-relaxed text-muted"
                      >
                        {currentDay.note[lang]}
                      </motion.p>
                    </AnimatePresence>

                    {currentDay.highlight !== 'closed' && (
                      <motion.button
                        type="button"
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.16, ease: EASE }}
                        onClick={() =>
                          jumpToBook({
                            day:
                              currentDay.key === 'thu'
                                ? 'thu'
                                : currentDay.key === 'fri'
                                  ? 'fri'
                                  : currentDay.key === 'sat'
                                    ? 'sat'
                                    : 'monWed',
                          })
                        }
                        className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-teal-deep px-5 py-2.5 text-xs font-semibold text-white hover:bg-ink transition-colors"
                      >
                        {t.bookThisDay}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </motion.button>
                    )}
                  </div>

                  {/* Smooth NumberFlow Metrics */}
                  <div className="lg:col-span-6 grid grid-cols-3 gap-3 sm:gap-4">
                    <div className="rounded-2xl border border-ink/8 bg-surface p-4 text-center">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted">
                        {t.opensLabel}
                      </span>
                      <div className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-ink tabular-nums">
                        {currentDay.openHour !== null ? (
                          <>
                            <NumberFlow value={currentDay.openHour} />
                            <span className="text-base sm:text-lg">:00</span>
                            <span className="ml-1 text-xs font-sans font-semibold text-teal-deep">
                              {currentDay.openPeriod}
                            </span>
                          </>
                        ) : (
                          <span className="text-lg font-sans text-muted">—</span>
                        )}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-ink/8 bg-surface p-4 text-center">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted">
                        {t.closesLabel}
                      </span>
                      <div className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-ink tabular-nums">
                        {currentDay.closeHour !== null ? (
                          <>
                            <NumberFlow value={currentDay.closeHour} />
                            <span className="text-base sm:text-lg">:00</span>
                            <span className="ml-1 text-xs font-sans font-semibold text-teal-deep">
                              {currentDay.closePeriod}
                            </span>
                          </>
                        ) : (
                          <span className="text-lg font-sans text-muted">—</span>
                        )}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-ink/8 bg-surface p-4 text-center">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted">
                        {t.totalHoursLabel}
                      </span>
                      <div className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-teal-deep tabular-nums">
                        <NumberFlow value={currentDay.hoursCount} />
                        <span className="ml-1 text-xs font-sans font-semibold text-muted">
                          hrs
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SERVICES SHOWCASE */}
          <section id="services" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-22">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.58, ease: EASE }}
              className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
            >
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-deep">
                  {t.servicesEyebrow}
                </p>
                <h2 className="mt-2 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                  {t.servicesTitle}
                </h2>
                <p className="mt-3 text-base text-muted">{t.servicesLead}</p>
              </div>

              {/* Service Tabs */}
              <div
                role="tablist"
                aria-label="Dental service categories"
                className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-ink/10 bg-surface p-1.5"
              >
                {(['preventive', 'cosmetic', 'restorative'] as const).map((key) => {
                  const active = activeService === key;
                  const Icon =
                    key === 'preventive'
                      ? ShieldCheck
                      : key === 'cosmetic'
                        ? Sparkles
                        : HeartHandshake;
                  return (
                    <button
                      key={key}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => setActiveService(key)}
                      className={`relative cursor-pointer inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                        active ? 'text-canvas' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="serviceTabPill"
                          transition={SPRING}
                          className="absolute inset-0 rounded-xl bg-ink"
                        />
                      )}
                      <Icon className="relative z-10 h-3.5 w-3.5" />
                      <span className="relative z-10">{SERVICES[key].title[lang]}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Active Service Featured Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeService}-${lang}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: EASE }}
                className="mt-8 grid grid-cols-1 overflow-hidden rounded-3xl border border-ink/10 bg-surface shadow-[0_14px_40px_-24px_rgba(15,41,40,0.18)] lg:grid-cols-12"
              >
                <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[360px] overflow-hidden bg-sand/40">
                  <img
                    src={currentService.photo}
                    alt={currentService.photoAlt[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-9">
                  <div>
                    <span className="inline-block rounded-full bg-teal-soft px-3 py-1 text-xs font-semibold text-teal-deep">
                      {currentService.subtitle[lang]}
                    </span>
                    <h3 className="mt-4 font-serif text-2xl sm:text-3xl font-medium text-ink">
                      {currentService.title[lang]}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
                      {currentService.description[lang]}
                    </p>

                    <div className="mt-6">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                        {t.includedLabel}
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {currentService.treatments[lang].map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 text-sm font-medium text-ink"
                          >
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-deep" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-ink/8">
                    <motion.button
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ duration: 0.16, ease: EASE }}
                      onClick={() => jumpToBook({ service: activeService })}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-canvas hover:bg-teal-deep transition-colors"
                    >
                      {t.requestServiceCta}
                      <ArrowRight className="h-4 w-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Quick 3-Card Overview Strip */}
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {(['preventive', 'cosmetic', 'restorative'] as const).map((key) => {
                const svc = SERVICES[key];
                const isSelected = activeService === key;
                return (
                  <motion.button
                    key={key}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.16, ease: EASE }}
                    onClick={() => setActiveService(key)}
                    className={`cursor-pointer rounded-2xl border p-5 text-left transition-colors ${
                      isSelected
                        ? 'border-teal-deep bg-teal-soft/45'
                        : 'border-ink/10 bg-surface hover:border-ink/25'
                    }`}
                  >
                    <p className="text-xs font-semibold text-teal-deep">{svc.subtitle[lang]}</p>
                    <h4 className="mt-1 font-serif text-lg font-medium text-ink">
                      {svc.title[lang]}
                    </h4>
                  </motion.button>
                );
              })}
            </div>
          </section>

          {/* PATIENT CONSULTATION & BILINGUAL CARE */}
          <section className="border-y border-ink/8 bg-surface py-16 sm:py-20">
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.6, ease: EASE }}
                className="lg:col-span-6 overflow-hidden rounded-3xl border border-ink/10"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={PHOTOS.consultation}
                    alt={
                      lang === 'en'
                        ? 'Dentist reviewing a panoramic dental scan with a patient'
                        : 'Odontólogo explicando una radiografía dental panorámica a un paciente'
                    }
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
                className="lg:col-span-6"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-deep">
                  {t.approachEyebrow}
                </p>
                <h2 className="mt-2 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                  {t.approachTitle}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted">{t.approachBody}</p>
                <ul className="mt-6 space-y-3">
                  {t.approachPoints.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-3 text-sm font-medium text-ink"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-deep" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </section>

          {/* LOCATION & APPOINTMENT REQUEST */}
          <section id="location" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-22">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              {/* Location Details */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.58, ease: EASE }}
                className="lg:col-span-5 rounded-3xl border border-ink/10 bg-ink p-7 sm:p-8 text-canvas"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sand">
                  {t.locationEyebrow}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium">{t.locationTitle}</h2>

                <div className="mt-7 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sand" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-canvas/65">
                        {t.addressLabel}
                      </p>
                      <p className="mt-1 font-medium text-canvas">
                        12002 SW 128th Ct, Suite 210
                        <br />
                        Miami, FL 33186 (West Kendall)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sand" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-canvas/65">
                        {t.phoneLabel}
                      </p>
                      <a
                        href="tel:+17867763328"
                        className="mt-1 block font-semibold text-canvas hover:text-sand transition-colors"
                      >
                        +1 (786) 776-3328
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sand" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-canvas/65">
                        {t.emailLabel}
                      </p>
                      <a
                        href="mailto:renaissancedentalclinic@gmail.com"
                        className="mt-1 block break-all font-medium text-canvas hover:text-sand transition-colors"
                      >
                        renaissancedentalclinic@gmail.com
                      </a>
                    </div>
                  </div>
                </div>

                <a
                  href="https://maps.google.com/?q=12002+SW+128th+Ct,+Suite+210,+Miami,+FL+33186"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-link mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-sand px-5 py-3 text-sm font-semibold text-ink hover:bg-white"
                >
                  {t.directionsCta}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </motion.div>

              {/* Appointment Form */}
              <motion.div
                id="appointment"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.6, delay: 0.06, ease: EASE }}
                className="lg:col-span-7 rounded-3xl border border-ink/10 bg-surface p-7 sm:p-9 shadow-[0_14px_40px_-24px_rgba(15,41,40,0.16)]"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-deep">
                  {t.formEyebrow}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium text-ink">{t.formTitle}</h2>
                <p className="mt-2 text-sm text-muted">{t.formLead}</p>

                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="confirm"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.28, ease: EASE }}
                      className="mt-7 rounded-2xl border border-teal-deep/25 bg-teal-soft/50 p-6"
                    >
                      <div className="flex items-start gap-3.5">
                        <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-teal-deep" />
                        <div>
                          <h3 className="font-serif text-xl font-medium text-ink">
                            {t.confirmation.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-muted">
                            {t.confirmation.body}
                          </p>
                          <div className="mt-5 flex flex-wrap gap-3">
                            <a
                              href="tel:+17867763328"
                              className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-canvas"
                            >
                              <Phone className="h-3.5 w-3.5" />
                              +1 (786) 776-3328
                            </a>
                            <button
                              type="button"
                              onClick={() => setSubmitted(false)}
                              className="cursor-pointer rounded-full border border-ink/15 bg-surface px-4 py-2 text-xs font-semibold text-ink hover:border-ink/35"
                            >
                              {t.confirmation.newRequest}
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.24, ease: EASE }}
                      onSubmit={handleSubmit}
                      className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
                    >
                      <div>
                        <label
                          htmlFor="patient-name"
                          className="block text-xs font-semibold text-ink"
                        >
                          {t.fields.name}
                        </label>
                        <input
                          id="patient-name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, name: e.target.value }))
                          }
                          placeholder={t.fields.namePlaceholder}
                          className="mt-1.5 w-full rounded-xl border border-ink/15 bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-teal-deep focus:outline-none focus:ring-2 focus:ring-teal-deep/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="patient-phone"
                          className="block text-xs font-semibold text-ink"
                        >
                          {t.fields.phone}
                        </label>
                        <input
                          id="patient-phone"
                          type="tel"
                          required
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, phone: e.target.value }))
                          }
                          placeholder={t.fields.phonePlaceholder}
                          className="mt-1.5 w-full rounded-xl border border-ink/15 bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-teal-deep focus:outline-none focus:ring-2 focus:ring-teal-deep/15"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="patient-email"
                          className="block text-xs font-semibold text-ink"
                        >
                          {t.fields.email}
                        </label>
                        <input
                          id="patient-email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, email: e.target.value }))
                          }
                          placeholder={t.fields.emailPlaceholder}
                          className="mt-1.5 w-full rounded-xl border border-ink/15 bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-teal-deep focus:outline-none focus:ring-2 focus:ring-teal-deep/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="patient-service"
                          className="block text-xs font-semibold text-ink"
                        >
                          {t.fields.service}
                        </label>
                        <select
                          id="patient-service"
                          value={formState.service}
                          onChange={(e) =>
                            setFormState((s) => ({
                              ...s,
                              service: e.target.value as ServiceKey,
                            }))
                          }
                          className="mt-1.5 w-full rounded-xl border border-ink/15 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-teal-deep focus:outline-none focus:ring-2 focus:ring-teal-deep/15"
                        >
                          <option value="preventive">{SERVICES.preventive.title[lang]}</option>
                          <option value="cosmetic">{SERVICES.cosmetic.title[lang]}</option>
                          <option value="restorative">{SERVICES.restorative.title[lang]}</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="patient-day"
                          className="block text-xs font-semibold text-ink"
                        >
                          {t.fields.day}
                        </label>
                        <select
                          id="patient-day"
                          value={formState.day}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, day: e.target.value }))
                          }
                          className="mt-1.5 w-full rounded-xl border border-ink/15 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-teal-deep focus:outline-none focus:ring-2 focus:ring-teal-deep/15"
                        >
                          <option value="monWed">{t.dayOptions.monWed}</option>
                          <option value="thu">{t.dayOptions.thu}</option>
                          <option value="fri">{t.dayOptions.fri}</option>
                          <option value="sat">{t.dayOptions.sat}</option>
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="patient-notes"
                          className="block text-xs font-semibold text-ink"
                        >
                          {t.fields.notes}
                        </label>
                        <textarea
                          id="patient-notes"
                          rows={3}
                          value={formState.notes}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, notes: e.target.value }))
                          }
                          placeholder={t.fields.notesPlaceholder}
                          className="mt-1.5 w-full rounded-xl border border-ink/15 bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-teal-deep focus:outline-none focus:ring-2 focus:ring-teal-deep/15"
                        />
                      </div>

                      <div className="sm:col-span-2 pt-1">
                        <motion.button
                          type="submit"
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.98 }}
                          transition={{ duration: 0.16, ease: EASE }}
                          className="inline-flex w-full sm:w-auto cursor-pointer items-center justify-center gap-2 rounded-full bg-teal-deep px-7 py-3.5 text-sm font-semibold text-white shadow-xs hover:bg-ink transition-colors"
                        >
                          {t.fields.submit}
                          <ArrowRight className="h-4 w-4" />
                        </motion.button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </section>
        </main>

        <footer className="border-t border-ink/8 bg-surface py-8">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-5 text-xs text-muted sm:flex-row sm:items-center sm:px-8">
            <p className="font-medium text-ink">{t.footerNote}</p>
            <div className="flex flex-wrap items-center gap-4">
              <a href="tel:+17867763328" className="hover:text-ink transition-colors">
                +1 (786) 776-3328
              </a>
              <a
                href="mailto:renaissancedentalclinic@gmail.com"
                className="hover:text-ink transition-colors"
              >
                renaissancedentalclinic@gmail.com
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
