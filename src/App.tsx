import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  X,
  MapPin,
  Phone,
  Mail,
  Clock,
  Quote,
} from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingAction from './components/FloatingAction';
import Hero3DImage from './components/Hero3DImage';
import {
  emblemLogo,
  heroLivingImg,
  aboutStudioImg,
  services,
  projects,
  aboutFeatures,
  statSlots,
  testimonialSlots,
  navItems,
  type ProjectCategory,
  type ProjectItem,
} from './data/siteData';

const projectCategories: ProjectCategory[] = [
  'All',
  'Living Rooms',
  'Kitchens',
  'Bedrooms',
  'Offices',
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [swipeDirection, setSwipeDirection] = useState(1);
  const [pauseAutoSwipe, setPauseAutoSwipe] = useState(false);
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);

  // Contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceChoice, setServiceChoice] = useState('Residential');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Track active section for navbar highlight
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Close modal with Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Auto-swipe testimonials on mobile view
  useEffect(() => {
    if (pauseAutoSwipe) return;
    const timer = setInterval(() => {
      setSwipeDirection(1);
      setActiveTestimonial((prev) => (prev + 1) % testimonialSlots.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [pauseAutoSwipe]);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleInquireService = (serviceTitle: string) => {
    setServiceChoice(serviceTitle);
    setSubmitted(false);
    scrollToSection('contact');
  };

  const handleRequestProjectStyle = (project: ProjectItem) => {
    setServiceChoice(project.category === 'Offices' ? 'Commercial' : 'Residential');
    setMessage(`I would like to inquire about a design inspired by "${project.title}".`);
    setSelectedProject(null);
    setSubmitted(false);
    setTimeout(() => scrollToSection('contact'), 120);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Please fill in your name, email address, and project message.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  const filteredProjects =
    projectFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === projectFilter);

  return (
    <div className="min-h-screen bg-ivory text-charcoal flex flex-col">
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="flex-grow">
        {/* 1. HERO SECTION */}
        <section
          id="home"
          className="relative bg-ivory pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-5 space-y-7"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-[1px] bg-champagne" />
                  <span className="section-kicker">BILAL INTERIOR</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-serif font-medium leading-[1.08] tracking-[-0.01em] text-charcoal">
                  Beautiful Interiors.
                  <br />
                  <span className="italic font-normal">Inspired Living.</span>
                </h1>

                <p className="text-base md:text-lg text-muted leading-relaxed max-w-md">
                  Thoughtful residential and commercial interiors composed with warm ivory tones, honest materials, and timeless minimalist restraint.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection('contact')}
                    className="btn-primary"
                  >
                    Book a Consultation
                    <ArrowRight size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('projects')}
                    className="btn-outline"
                  >
                    View Projects
                  </button>
                </div>
              </motion.div>

              <div className="lg:col-span-7">
                <Hero3DImage
                  src={heroLivingImg}
                  alt="Warm minimalist luxury living room designed in ivory, beige, and charcoal tones"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. SERVICES SECTION */}
        <section id="services" className="bg-white py-24 lg:py-32 border-t border-beige/60">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div className="max-w-xl">
                <span className="section-kicker block mb-3">What We Offer</span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium text-charcoal leading-tight">
                  Design Services
                </h2>
              </div>
              <p className="text-sm md:text-base text-muted max-w-md leading-relaxed">
                From initial spatial planning and photorealistic 3D previews to complete turnkey delivery, every phase is managed with quiet precision.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
              {services.map((service, idx) => {
                const isRevealed = activeServiceId === service.id;
                return (
                  <motion.article
                    key={service.id}
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    onClick={() =>
                      setActiveServiceId((prev) => (prev === service.id ? null : service.id))
                    }
                    className={`group relative overflow-hidden bg-charcoal border border-beige/70 transition-all duration-300 hover:shadow-elevated hover:border-champagne hover:-translate-y-1 cursor-pointer ${
                      idx < 2
                        ? 'lg:col-span-3 min-h-[380px] sm:min-h-[400px]'
                        : 'lg:col-span-2 min-h-[380px] sm:min-h-[410px]'
                    }`}
                  >
                    {/* Background Full-Bleed Service Image */}
                    <img
                      src={service.image}
                      alt={`${service.title} interior design`}
                      className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out will-change-transform group-hover:scale-110 ${
                        isRevealed ? 'scale-110' : 'scale-100'
                      }`}
                      referrerPolicy="no-referrer"
                    />

                    {/* Default Subtle Bottom Scrim for Resting Title */}
                    <div
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent transition-opacity duration-300 group-hover:opacity-0 ${
                        isRevealed ? 'opacity-0' : 'opacity-100'
                      }`}
                    />

                    {/* Resting Minimal Number + Title (fades out on hover) */}
                    <div
                      className={`pointer-events-none absolute inset-x-0 bottom-0 p-7 lg:p-8 flex items-end justify-between gap-4 transition-all duration-300 group-hover:opacity-0 group-hover:translate-y-2 ${
                        isRevealed ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
                      }`}
                    >
                      <div>
                        <span className="text-[11px] font-medium tabular-nums tracking-[0.22em] text-champagne block mb-1.5">
                          {service.number}
                        </span>
                        <h3 className="text-2xl font-serif text-white leading-tight">
                          {service.title}
                        </h3>
                      </div>
                      <ArrowUpRight size={18} className="text-champagne shrink-0 mb-1" />
                    </div>

                    {/* Hover Full-Text Dark Scrim Overlay */}
                    <div
                      className={`absolute inset-0 bg-charcoal/80 backdrop-blur-[2px] p-7 lg:p-8 flex flex-col justify-between transition-all duration-400 ease-out group-hover:opacity-100 group-focus-within:opacity-100 ${
                        isRevealed
                          ? 'opacity-100 pointer-events-auto'
                          : 'opacity-0 pointer-events-none group-hover:pointer-events-auto group-focus-within:pointer-events-auto'
                      }`}
                    >
                      <div
                        className={`transition-all duration-400 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0 ${
                          isRevealed ? 'translate-y-0' : 'translate-y-4'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-xs font-medium tabular-nums tracking-[0.22em] text-champagne">
                            {service.number}
                          </span>
                          <span className="w-8 h-[1px] bg-champagne/60" />
                        </div>

                        <h3 className="text-2xl font-serif text-white mb-3">
                          {service.title}
                        </h3>

                        <p className="text-sm text-white/85 leading-relaxed mb-5">
                          {service.description}
                        </p>

                        <ul className="space-y-2">
                          {service.highlights.map((item) => (
                            <li
                              key={item}
                              className="text-xs text-white/90 flex items-center gap-2.5"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-champagne shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div
                        className={`pt-4 border-t border-white/15 transition-all duration-400 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0 ${
                          isRevealed ? 'translate-y-0' : 'translate-y-4'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleInquireService(service.title);
                          }}
                          className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-champagne hover:text-white transition-colors cursor-pointer"
                        >
                          Inquire
                          <ArrowUpRight
                            size={15}
                            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </button>
                      </div>
                    </div>

                    {/* Expanding Champagne Bottom Line on Hover */}
                    <div
                      className={`pointer-events-none absolute bottom-0 left-0 h-[2px] bg-champagne transition-all duration-500 ease-out group-hover:w-full ${
                        isRevealed ? 'w-full' : 'w-0'
                      }`}
                    />
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. ABOUT SECTION */}
        <section id="about" className="bg-ivory py-24 lg:py-32 border-t border-beige/60">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
              <motion.div
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
                className="lg:col-span-6"
              >
                <div className="overflow-hidden h-full min-h-[360px] bg-beige/40 shadow-soft">
                  <motion.img
                    src={aboutStudioImg}
                    alt="Sculpted ivory plaster archway and travertine console table foyer"
                    className="w-full h-full object-cover will-change-transform"
                    referrerPolicy="no-referrer"
                    initial={{ scale: 1.07, opacity: 0.85 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
                className="lg:col-span-6 flex flex-col justify-center"
              >
                <span className="section-kicker block mb-3">About the Studio</span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium text-charcoal leading-tight mb-6">
                  Calm Architecture.{' '}
                  <span className="italic font-normal">Warm Restraint.</span>
                </h2>
                <p className="text-base text-muted leading-relaxed mb-8">
                  BILAL INTERIOR approaches every commission with discipline and sensitivity to natural light, texture, and proportion. We pair minimalist clarity with warm tactile finishes so residential and commercial spaces feel timeless rather than trend-driven.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-7 border-y border-beige mb-8">
                  {aboutFeatures.map((feature) => (
                    <div key={feature.title} className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <Check size={14} className="text-champagne shrink-0" />
                        <h3 className="font-sans text-sm font-semibold text-charcoal">
                          {feature.title}
                        </h3>
                      </div>
                      <p className="text-xs text-muted leading-relaxed pl-5.5">
                        {feature.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => scrollToSection('contact')}
                    className="btn-primary"
                  >
                    Start a Conversation
                    <ArrowRight size={15} />
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 4. PROJECTS SECTION */}
        <section id="projects" className="bg-white py-24 lg:py-32 border-t border-beige/60">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
              <div>
                <span className="section-kicker block mb-3">Selected Portfolio</span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium text-charcoal leading-tight">
                  Featured Projects
                </h2>
              </div>

              <div
                className="flex flex-wrap items-center gap-2 bg-ivory p-1.5 border border-beige/70"
                role="tablist"
                aria-label="Filter projects by room"
              >
                {projectCategories.map((category) => {
                  const active = projectFilter === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setProjectFilter(category)}
                      className={`px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-charcoal text-white'
                          : 'text-muted hover:text-charcoal'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {filteredProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setSelectedProject(project)}
                  className="group bg-white border border-beige/60 cursor-pointer transition-shadow duration-300 hover:shadow-elevated flex flex-col"
                >
                  <div className="overflow-hidden aspect-[4/3] bg-ivory relative">
                    <motion.img
                      src={project.image}
                      alt={`${project.title} — ${project.category}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 will-change-transform"
                      referrerPolicy="no-referrer"
                      initial={{ scale: 1.06, opacity: 0.85 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.75, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                  <div className="p-7 flex flex-col flex-grow justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-2">
                        <span className="section-kicker">{project.category}</span>
                        <span className="text-xs text-muted">{project.materials}</span>
                      </div>
                      <h3 className="text-2xl font-serif text-charcoal group-hover:text-champagne transition-colors mb-2">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal pt-2 border-t border-ivory">
                      View Details
                      <ArrowUpRight size={14} className="text-champagne" />
                    </span>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. STATISTICS SECTION */}
        <section
          aria-label="Studio statistics"
          className="bg-ivory py-20 lg:py-24 border-y border-beige/80"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-beige">
              {statSlots.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="py-8 md:py-4 md:px-10 first:md:pl-0 last:md:pr-0 text-center md:text-left"
                >
                  <span className="font-serif text-5xl lg:text-6xl font-normal text-champagne tabular-nums block mb-3">
                    {stat.value}
                  </span>
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-charcoal mb-1.5">
                    {stat.label}
                  </h3>
                  <p className="text-xs text-muted">{stat.note}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. TESTIMONIALS SECTION */}
        <section className="bg-ivory py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="max-w-xl mb-14">
              <span className="section-kicker block mb-3">Client Reflections</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium text-charcoal leading-tight">
                Testimonials
              </h2>
            </div>

            {/* Mobile Auto-Swiping Testimonial Carousel */}
            <div
              className="md:hidden"
              onTouchStart={() => setPauseAutoSwipe(true)}
              onTouchEnd={() => setPauseAutoSwipe(false)}
              onPointerDown={() => setPauseAutoSwipe(true)}
              onPointerUp={() => setPauseAutoSwipe(false)}
            >
              <div className="relative overflow-hidden min-h-[260px]">
                <AnimatePresence initial={false} mode="wait" custom={swipeDirection}>
                  <motion.article
                    key={activeTestimonial}
                    custom={swipeDirection}
                    initial={{ opacity: 0, x: swipeDirection > 0 ? 72 : -72 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: swipeDirection > 0 ? -72 : 72 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.2}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -50) {
                        setSwipeDirection(1);
                        setActiveTestimonial((prev) => (prev + 1) % testimonialSlots.length);
                      } else if (info.offset.x > 50) {
                        setSwipeDirection(-1);
                        setActiveTestimonial(
                          (prev) => (prev - 1 + testimonialSlots.length) % testimonialSlots.length
                        );
                      }
                    }}
                    className="bg-white border border-beige/70 p-8 shadow-soft flex flex-col justify-between gap-8 touch-pan-y cursor-grab active:cursor-grabbing"
                  >
                    <div>
                      <Quote size={24} className="text-champagne mb-6 opacity-80" />
                      <p className="italic text-base text-charcoal/80 leading-relaxed">
                        “{testimonialSlots[activeTestimonial].message}”
                      </p>
                    </div>
                    <div className="pt-5 border-t border-ivory">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-charcoal mb-1">
                        {testimonialSlots[activeTestimonial].attribution}
                      </p>
                      <p className="text-xs text-muted">
                        {testimonialSlots[activeTestimonial].projectType}
                      </p>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-center gap-2.5 mt-6" role="tablist" aria-label="Testimonial slides">
                {testimonialSlots.map((item, idx) => {
                  const isActive = idx === activeTestimonial;
                  return (
                    <button
                      key={item.projectType}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show testimonial ${idx + 1}`}
                      onClick={() => {
                        setSwipeDirection(idx > activeTestimonial ? 1 : -1);
                        setActiveTestimonial(idx);
                      }}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        isActive ? 'w-7 bg-charcoal' : 'w-2 bg-beige'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Desktop Grid */}
            <div className="hidden md:grid md:grid-cols-3 gap-7">
              {testimonialSlots.map((item, idx) => (
                <motion.article
                  key={item.projectType}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white border border-beige/70 p-8 lg:p-9 shadow-soft flex flex-col justify-between gap-8"
                >
                  <div>
                    <Quote size={24} className="text-champagne mb-6 opacity-80" />
                    <p className="italic text-base text-charcoal/80 leading-relaxed">
                      “{item.message}”
                    </p>
                  </div>
                  <div className="pt-5 border-t border-ivory">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-charcoal mb-1">
                      {item.attribution}
                    </p>
                    <p className="text-xs text-muted">{item.projectType}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. CONTACT SECTION */}
        <section id="contact" className="bg-white py-24 lg:py-32 border-t border-beige/60">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              {/* Business Information */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-5 bg-ivory border border-beige/70 p-9 lg:p-11 flex flex-col justify-between gap-10"
              >
                <div>
                  <span className="section-kicker block mb-3">Get in Touch</span>
                  <h2 className="text-3xl sm:text-4xl font-serif font-medium text-charcoal leading-tight mb-5">
                    Book a Consultation
                  </h2>
                  <p className="text-sm text-muted leading-relaxed">
                    Share your room, property type, and timeline to schedule an initial design consultation with BILAL INTERIOR.
                  </p>
                </div>

                <ul className="space-y-6 border-t border-beige pt-8">
                  <li className="flex items-start gap-4">
                    <span className="w-9 h-9 bg-white border border-beige/80 flex items-center justify-center shrink-0">
                      <MapPin size={16} className="text-champagne" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal mb-1">
                        Studio Address
                      </p>
                      <p className="text-sm text-muted">Available upon appointment confirmation</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="w-9 h-9 bg-white border border-beige/80 flex items-center justify-center shrink-0">
                      <Phone size={16} className="text-champagne" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal mb-1">
                        Phone
                      </p>
                      <a
                        href="tel:+923112910568"
                        className="text-sm text-charcoal hover:text-champagne transition-colors font-medium"
                      >
                        +92 311 2910568
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="w-9 h-9 bg-white border border-beige/80 flex items-center justify-center shrink-0">
                      <Mail size={16} className="text-champagne" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal mb-1">
                        Email
                      </p>
                      <p className="text-sm text-muted">Add your verified business email</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="w-9 h-9 bg-white border border-beige/80 flex items-center justify-center shrink-0">
                      <Clock size={16} className="text-champagne" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal mb-1">
                        Hours
                      </p>
                      <p className="text-sm text-muted">Private consultations by appointment</p>
                    </div>
                  </li>
                </ul>

                <div className="flex items-center gap-3.5 pt-2">
                  <img
                    src={emblemLogo}
                    alt="BILAL INTERIOR Emblem"
                    className="w-11 h-11 rounded-full bg-white border border-beige/80 object-contain"
                  />
                  <span className="flex flex-col">
                    <span className="font-sans text-sm font-semibold tracking-[0.08em] text-charcoal leading-tight">
                      BILAL INTERIOR
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.12em] text-muted mt-0.5 leading-tight">
                      complete interior design &amp; decoration
                    </span>
                  </span>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-7 flex flex-col justify-center"
              >
                {submitted && (
                  <div className="mb-8 p-5 bg-ivory border border-champagne flex items-start gap-3">
                    <CheckCircle2 size={19} className="text-champagne shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-charcoal">
                        Consultation request noted
                      </p>
                      <p className="text-xs text-muted mt-1 leading-relaxed">
                        Thank you for sharing your project details. Connect this form to your email or CRM backend to deliver inquiries directly.
                      </p>
                    </div>
                  </div>
                )}

                {formError && (
                  <div
                    role="alert"
                    className="mb-6 p-4 bg-[#FDF4F2] border border-[#D4A7A0] text-sm text-[#7A2B22]"
                  >
                    {formError}
                  </div>
                )}

                <form onSubmit={handleFormSubmit} className="space-y-6" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="full-name"
                        className="block text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="full-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          setFormError('');
                          setSubmitted(false);
                        }}
                        placeholder="Your name"
                        className="w-full bg-ivory/40 border border-beige px-4 py-3.5 text-sm text-charcoal placeholder:text-muted/60 focus:outline-none focus:border-charcoal transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email-address"
                        className="block text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email-address"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setFormError('');
                          setSubmitted(false);
                        }}
                        placeholder="you@example.com"
                        className="w-full bg-ivory/40 border border-beige px-4 py-3.5 text-sm text-charcoal placeholder:text-muted/60 focus:outline-none focus:border-charcoal transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="phone-number"
                        className="block text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal mb-2"
                      >
                        Phone (Optional)
                      </label>
                      <input
                        id="phone-number"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Your phone number"
                        className="w-full bg-ivory/40 border border-beige px-4 py-3.5 text-sm text-charcoal placeholder:text-muted/60 focus:outline-none focus:border-charcoal transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="service-select"
                        className="block text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal mb-2"
                      >
                        Service Interest
                      </label>
                      <select
                        id="service-select"
                        value={serviceChoice}
                        onChange={(e) => setServiceChoice(e.target.value)}
                        className="w-full bg-ivory/40 border border-beige px-4 py-3.5 text-sm text-charcoal focus:outline-none focus:border-charcoal transition-colors cursor-pointer"
                      >
                        {services.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="project-message"
                      className="block text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal mb-2"
                    >
                      Project Details *
                    </label>
                    <textarea
                      id="project-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        setFormError('');
                        setSubmitted(false);
                      }}
                      placeholder="Tell us about your space, preferred style, and timeline..."
                      className="w-full bg-ivory/40 border border-beige px-4 py-3.5 text-sm text-charcoal placeholder:text-muted/60 focus:outline-none focus:border-charcoal transition-colors resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full sm:w-auto px-10 py-4">
                    Book a Consultation
                    <ArrowRight size={15} />
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer onNavigate={scrollToSection} />
      <FloatingAction />

      {/* Project Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-charcoal/80 backdrop-blur-xs flex items-center justify-center p-4 md:p-8"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-white shadow-elevated overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 text-charcoal hover:bg-charcoal hover:text-white transition-colors flex items-center justify-center cursor-pointer border border-beige"
              >
                <X size={18} />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:min-h-[440px] bg-ivory">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="lg:col-span-5 p-8 md:p-10 flex flex-col justify-between gap-8">
                  <div>
                    <span className="section-kicker block mb-3">
                      {selectedProject.category}
                    </span>
                    <h3 className="text-3xl font-serif text-charcoal mb-4">
                      {selectedProject.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed mb-6">
                      {selectedProject.summary}
                    </p>
                    <p className="text-xs text-charcoal/80 border-t border-beige pt-4">
                      Palette &amp; Materials: {selectedProject.materials}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRequestProjectStyle(selectedProject)}
                    className="btn-primary w-full"
                  >
                    Request Similar Style
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
