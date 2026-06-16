import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Camera,
  Palette,
  Monitor,
  Film,
  Mail
} from 'lucide-react';
import { projects, type Project } from './data/projects';

/* ─── Animation variants ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }
  })
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};

/* ─── Navigation ─── */
function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Profile', href: '#profile' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between h-16 md:h-20">
          <a href="#" className="text-xs md:text-sm tracking-[0.3em] uppercase font-medium text-white/90 hover:text-white transition-colors">
            Papi Raborife
          </a>

          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[11px] tracking-[0.2em] uppercase text-white/50 hover:text-white transition-colors duration-300 line-reveal pb-1"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <a
              href="#contact"
              className="hidden md:inline-flex text-[11px] tracking-[0.2em] uppercase text-white/50 hover:text-white transition-colors duration-300"
            >
              Get in touch
            </a>
            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden text-white/70 hover:text-white transition-colors"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#0a0a0a]"
          >
            <div className="flex flex-col h-full px-6 py-6">
              <div className="flex justify-between items-center mb-16">
                <span className="text-xs tracking-[0.3em] uppercase font-medium text-white/90">Papi Raborife</span>
                <button onClick={() => setMenuOpen(false)} className="text-white/70 hover:text-white">
                  <X size={24} />
                </button>
              </div>
              <div className="flex flex-col gap-6">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 + 0.2 }}
                    className="text-3xl font-serif text-white/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ─── Hero ─── */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-end pb-16 md:pb-24 overflow-hidden">
      {/* Background Image */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        {/* Heavy editorial grading for the real photo */}
        <img
          src="/images/papi-hero.jpg"
          alt="Papi Raborife"
          className="absolute inset-0 w-full h-full object-cover object-top md:object-center"
          style={{
            filter: 'grayscale(100%) contrast(1.25) brightness(0.45) saturate(0.7) blur(0px)',
            transform: 'scale(1.05)',
          }}
        />
        {/* Vignette / dark wash to neutralise outdoor background */}
        <div className="absolute inset-0 bg-[#0a0a0a]/30 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/70 to-[#0a0a0a]/30 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a]/40 via-transparent to-[#0a0a0a]/50 z-10" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-20 max-w-[1400px] mx-auto px-6 md:px-10 w-full">
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-[11px] tracking-[0.3em] uppercase text-white/40 mb-6"
          >
            Art Direction · Product Design · Cinematography · Photography
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.9] tracking-tight text-white mb-8"
          >
            <span className="italic">Multi-</span>
            <br />
            <span className="not-italic">disciplinary</span>
            <br />
            <span className="italic ml-8 md:ml-20">Designer</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-sm md:text-base text-white/50 max-w-md leading-relaxed mb-10"
          >
            For more than 12 years, I have been designing and shaping digital products and campaigns for exceptional people and brands. With a deep understanding of both UX and UI, I craft intuitive experiences that merge strategy, aesthetics, and functionality.
          </motion.p>

          <motion.a
            href="#work"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="inline-flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-white/60 hover:text-white transition-colors group"
          >
            <span className="w-10 h-[1px] bg-white/30 group-hover:w-16 group-hover:bg-white/60 transition-all duration-500" />
            Scroll to explore
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}

/* ─── Services ─── */
function Services() {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      title: 'Art Direction',
      icon: Palette,
      description: 'From concept to execution, I craft visual narratives that capture attention and communicate brand stories with precision and creativity.',
      image: '/images/service-art-direction.jpg',
    },
    {
      title: 'Product Design',
      icon: Monitor,
      description: 'Designing intuitive digital products that balance user needs with business goals. From wireframes to polished interfaces.',
      image: '/images/service-product-design.jpg',
    },
    {
      title: 'Cinematography',
      icon: Film,
      description: 'Creating compelling visual stories through motion. TV commercials, brand films, and digital content that moves audiences.',
      image: '/images/service-cinematography.jpg',
    },
    {
      title: 'Photography',
      icon: Camera,
      description: 'Capturing moments and products with an editorial eye. Campaign photography that elevates brands and tells authentic stories.',
      image: '/images/service-photography.jpg',
    },
  ];

  return (
    <section id="services" className="py-24 md:py-32 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp} className="flex items-end justify-between mb-16">
            <div>
              <p className="text-[11px] tracking-[0.3em] uppercase text-white/30 mb-4">What I Do</p>
              <h2 className="font-serif text-3xl md:text-5xl text-white">Services</h2>
            </div>
            <a href="#contact" className="hidden md:flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-white/40 hover:text-white transition-colors">
              Discover my services <ArrowUpRight size={14} />
            </a>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Service tabs */}
            <div className="space-y-0">
              {services.map((service, i) => {
                const Icon = service.icon;
                return (
                  <motion.button
                    key={service.title}
                    variants={fadeUp}
                    custom={i}
                    onClick={() => setActiveService(i)}
                    className={`w-full text-left py-6 border-b border-white/5 transition-all duration-500 group ${
                      activeService === i ? 'opacity-100' : 'opacity-40 hover:opacity-70'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Icon size={18} className="text-white/60" />
                        <span className="font-serif text-xl md:text-2xl">{service.title}</span>
                      </div>
                      <ArrowRight
                        size={16}
                        className={`transition-transform duration-300 ${
                          activeService === i ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'
                        }`}
                      />
                    </div>
                    <AnimatePresence mode="wait">
                      {activeService === i && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.4 }}
                          className="text-sm text-white/40 mt-4 max-w-md leading-relaxed overflow-hidden"
                        >
                          {service.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </div>

            {/* Service image */}
            <motion.div
              variants={fadeUp}
              className="relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[300px] overflow-hidden rounded-sm"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeService}
                  src={services[activeService].image}
                  alt={services[activeService].title}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/40 to-transparent" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Work ─── */
function Work({ onOpenProject }: { onOpenProject: (p: Project) => void }) {
  return (
    <section id="work" className="py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp} className="flex items-end justify-between mb-16">
            <div>
              <p className="text-[11px] tracking-[0.3em] uppercase text-white/30 mb-4">Selected Projects</p>
              <h2 className="font-serif text-3xl md:text-5xl text-white">Work</h2>
            </div>
            <span className="text-[11px] tracking-[0.2em] uppercase text-white/30">
              {projects.length} Projects
            </span>
          </motion.div>

          {/* Featured project */}
          <motion.div variants={fadeUp} className="mb-12">
            <button
              onClick={() => onOpenProject(projects[0])}
              className="group w-full text-left cursor-pointer img-hover-zoom rounded-sm overflow-hidden block"
            >
              <div className="relative aspect-[16/9] md:aspect-[21/9]">
                <img
                  src={projects[0].coverImage}
                  alt={projects[0].title}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-[#0a0a0a]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-[11px] tracking-[0.2em] uppercase text-white/40 mb-2">{projects[0].category}</p>
                      <h3 className="font-serif text-2xl md:text-4xl text-white mb-2">{projects[0].title}</h3>
                      <p className="text-sm text-white/50 max-w-lg hidden md:block">{projects[0].subtitle}</p>
                    </div>
                    <div className="flex items-center gap-2 text-white/60 group-hover:text-white transition-colors">
                      <span className="text-[11px] tracking-[0.2em] uppercase hidden md:inline">View Project</span>
                      <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            </button>
          </motion.div>

          {/* Project grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.slice(1).map((project, i) => (
              <motion.button
                key={project.slug}
                variants={fadeUp}
                custom={i}
                onClick={() => onOpenProject(project)}
                className="group text-left cursor-pointer"
              >
                <div className="img-hover-zoom rounded-sm overflow-hidden mb-5">
                  <div className="relative aspect-[4/3]">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-[#0a0a0a]/20 group-hover:bg-transparent transition-colors duration-500" />
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#0a0a0a]/60 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <ArrowUpRight size={16} className="text-white" />
                    </div>
                  </div>
                </div>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-white/30 mb-1">{project.category}</p>
                    <h3 className="font-serif text-xl md:text-2xl text-white group-hover:text-white/80 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <span className="text-[11px] tracking-[0.1em] text-white/20 mt-1">{project.year}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Clients ─── */
function Clients() {
  const clients = [
    'Tau Foods',
    'SARS',
    'Vodacom',
    "Nando's",
    'Cornetto',
    'Pick n Pay',
    'Hollard',
    'Edcon',
  ];

  return (
    <section className="py-24 md:py-32 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp} className="mb-16">
            <p className="text-[11px] tracking-[0.3em] uppercase text-white/30 mb-4">Trusted By</p>
            <h2 className="font-serif text-3xl md:text-5xl text-white">Clients</h2>
          </motion.div>

          <motion.div variants={fadeUp} className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-sm overflow-hidden">
            {clients.map((client) => (
              <div
                key={client}
                className="bg-[#0a0a0a] flex items-center justify-center py-10 md:py-14 px-6 group hover:bg-[#111] transition-colors duration-500"
              >
                <span className="text-sm md:text-base tracking-[0.15em] uppercase text-white/30 group-hover:text-white/60 transition-colors duration-500 text-center">
                  {client}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Testimonials ─── */
function Testimonials() {
  const [current, setCurrent] = useState(0);
  const testimonials = [
    {
      quote: "Papi is a Lead with a clear vision and great product sense. He is capable of anticipating needs and juggling multiple priorities to design experiences that are intuitive yet truly business-oriented.",
      author: 'Thabo Mokoena',
      role: 'Creative Director, Tau Foods',
    },
    {
      quote: "Working with Papi on the SARS campaign was exceptional. His ability to translate complex tax concepts into a fresh, vibrant visual narrative made the campaign one of our most successful to date.",
      author: 'Sarah van der Merwe',
      role: 'Marketing Lead, SARS',
    },
    {
      quote: "The Vodacom Ready Business campaign exceeded all expectations. Papi's Monopoly concept was brilliant — it made business connectivity feel accessible and fun for every entrepreneur.",
      author: 'Lerato Dlamini',
      role: 'Brand Manager, Vodacom',
    },
  ];

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 md:py-32 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp} className="mb-16">
            <p className="text-[11px] tracking-[0.3em] uppercase text-white/30 mb-4">Kind Words</p>
            <h2 className="font-serif text-3xl md:text-5xl text-white">Testimonials</h2>
          </motion.div>

          <motion.div variants={fadeUp} className="relative max-w-4xl mx-auto text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <p className="font-serif text-xl md:text-3xl lg:text-4xl text-white/80 leading-relaxed mb-10 italic">
                  "{testimonials[current].quote}"
                </p>
                <div>
                  <p className="text-sm text-white font-medium mb-1">{testimonials[current].author}</p>
                  <p className="text-[11px] tracking-[0.1em] uppercase text-white/30">{testimonials[current].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-center gap-4 mt-12">
              <button
                onClick={prev}
                className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-full text-white/40 hover:text-white hover:border-white/30 transition-all"
              >
                <ChevronLeft size={16} />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === current ? 'bg-white w-6' : 'bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-full text-white/40 hover:text-white hover:border-white/30 transition-all"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Profile ─── */
function Profile() {
  return (
    <section id="profile" className="py-24 md:py-32 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp} className="flex items-end justify-between mb-16">
            <div>
              <p className="text-[11px] tracking-[0.3em] uppercase text-white/30 mb-4">About</p>
              <h2 className="font-serif text-3xl md:text-5xl text-white">Profile</h2>
            </div>
            <a href="#contact" className="hidden md:flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-white/40 hover:text-white transition-colors">
              Discover my profile <ArrowUpRight size={14} />
            </a>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div variants={fadeUp} className="relative">
              <div className="aspect-[3/4] rounded-sm overflow-hidden">
                <img
                  src="/images/papi-profile.jpg"
                  alt="Papi Raborife"
                  className="w-full h-full object-cover"
                  style={{ filter: 'grayscale(100%) contrast(1.1) brightness(0.75)' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/70 via-[#0a0a0a]/20 to-transparent" />
              </div>
              <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 bg-[#111] border border-white/5 px-6 py-4 rounded-sm">
                <p className="text-2xl md:text-3xl font-serif text-white">12+</p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-white/30">Years Experience</p>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="space-y-8">
              <div>
                <h3 className="font-serif text-2xl md:text-3xl text-white mb-6">
                  Driven by curiosity and passionate about new mediums
                </h3>
                <p className="text-sm md:text-base text-white/50 leading-relaxed mb-4">
                  I aim to strike the perfect balance between creativity and usability. My journey began in traditional art direction and evolved into a multi-disciplinary practice spanning product design, cinematography, and photography.
                </p>
                <p className="text-sm md:text-base text-white/50 leading-relaxed">
                  Based in South Africa, I've had the privilege of working with leading brands across finance, telecommunications, food, and retail — always pushing boundaries while staying true to the core message.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/5">
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-white/30 mb-2">Disciplines</p>
                  <p className="text-sm text-white/70">Art Direction<br />Product Design<br />Cinematography<br />Photography</p>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-white/30 mb-2">Industries</p>
                  <p className="text-sm text-white/70">Finance<br />Telecom<br />Food & Beverage<br />Retail</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Work Detail ─── */
function WorkDetail({
  project,
  onClose,
  onPrev,
  onNext,
}: {
  project: Project;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    scrollRef.current?.scrollTo(0, 0);
    return () => {
      document.body.style.overflow = '';
    };
  }, [project.slug]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[90] bg-[#0a0a0a] overflow-y-auto"
      ref={scrollRef}
    >
      {/* Top bar */}
      <div className="sticky top-0 z-10 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between h-16 md:h-20">
          <button
            onClick={onClose}
            className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-white/60 hover:text-white transition-colors group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            <span className="hidden md:inline">Back to work</span>
            <span className="md:hidden">Back</span>
          </button>
          <div className="flex items-center gap-4">
            <button
              onClick={onPrev}
              className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-full text-white/40 hover:text-white hover:border-white/30 transition-all"
              aria-label="Previous project"
            >
              <ChevronLeft size={14} />
            </button>
            <span className="text-[11px] tracking-[0.15em] uppercase text-white/30 hidden md:inline">
              {projects.findIndex((p) => p.slug === project.slug) + 1} / {projects.length}
            </span>
            <button
              onClick={onNext}
              className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-full text-white/40 hover:text-white hover:border-white/30 transition-all"
              aria-label="Next project"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Hero */}
      <div className="relative h-[70vh] md:h-[80vh] overflow-hidden">
        <motion.img
          key={project.slug}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          src={project.coverImage}
          alt={project.title}
          className="w-full h-full object-cover"
          style={{ objectPosition: project.slug === 'tau-foods' || project.slug === 'cornetto-culture' ? 'center top' : 'center' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-[#0a0a0a]/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/40 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: project.color }}
              />
              <p className="text-[11px] tracking-[0.3em] uppercase text-white/60">{project.category}</p>
            </div>
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white leading-[0.95] max-w-4xl">
              {project.title}
            </h1>
            <p className="text-white/50 mt-4 text-sm md:text-base max-w-xl">{project.subtitle}</p>
          </motion.div>
        </div>
      </div>

      {/* Meta */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16 border-b border-white/5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          <div>
            <p className="text-[10px] tracking-[0.25em] uppercase text-white/30 mb-2">Client</p>
            <p className="text-sm text-white/80">{project.client}</p>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.25em] uppercase text-white/30 mb-2">Role</p>
            <p className="text-sm text-white/80">{project.role}</p>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.25em] uppercase text-white/30 mb-2">Year</p>
            <p className="text-sm text-white/80">{project.year}</p>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.25em] uppercase text-white/30 mb-2">Disciplines</p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <span
                  key={t}
                  className="text-[10px] tracking-wider uppercase text-white/60 border border-white/10 px-2 py-1 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Brief + Idea */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[10px] tracking-[0.3em] uppercase text-white/30 mb-4">The Brief</p>
          <p className="text-base md:text-lg text-white/70 leading-relaxed font-serif">{project.brief}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <p className="text-[10px] tracking-[0.3em] uppercase text-white/30 mb-4">The Idea</p>
          <p className="text-base md:text-lg text-white/70 leading-relaxed font-serif italic">{project.idea}</p>
        </motion.div>
      </div>

      {/* Execution */}
      <div className="max-w-[900px] mx-auto px-6 md:px-10 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[10px] tracking-[0.3em] uppercase text-white/30 mb-4">Execution</p>
          <p className="text-base md:text-lg text-white/60 leading-relaxed">{project.execution}</p>
        </motion.div>
      </div>

      {/* Gallery */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pb-20">
        <div className="space-y-6">
          {project.gallery.map((g, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: (i % 2) * 0.1 }}
              className="img-hover-zoom rounded-sm overflow-hidden"
            >
              <div className={`relative ${i === 0 ? 'aspect-[16/9]' : i % 2 === 0 ? 'aspect-[4/3]' : 'aspect-[4/5]'} max-w-5xl mx-auto`}>
                <img
                  src={g.src}
                  alt={g.caption}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-[11px] tracking-[0.1em] uppercase text-white/30 mt-4 text-center">
                {g.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Credits */}
      {project.credits && project.credits.length > 0 && (
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16 border-t border-white/5">
          <p className="text-[10px] tracking-[0.3em] uppercase text-white/30 mb-8 text-center">Credits</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto text-center">
            {project.credits.map((c, i) => (
              <div key={i}>
                <p className="text-[11px] tracking-[0.2em] uppercase text-white/40 mb-2">{c.role}</p>
                <p className="text-white font-serif text-base">{c.name}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bottom nav */}
      <div className="border-t border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-10 flex items-center justify-between">
          <button
            onClick={onClose}
            className="text-[11px] tracking-[0.2em] uppercase text-white/40 hover:text-white transition-colors"
          >
            Close project
          </button>
          <button
            onClick={onNext}
            className="group flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-white/60 hover:text-white transition-colors"
          >
            <span>Next project</span>
            <div className="w-8 h-[1px] bg-white/20 group-hover:w-12 group-hover:bg-white/60 transition-all" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Contact ─── */
function Contact() {
  return (
    <section id="contact" className="py-32 md:py-48 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp} className="max-w-2xl mx-auto">
            <div className="w-16 h-16 mx-auto mb-10 flex items-center justify-center border border-white/10 rounded-full">
              <Mail size={20} className="text-white/60" />
            </div>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-white mb-6">
              I'd love to hear about<br />your next project.
            </h2>
            <p className="text-sm md:text-base text-white/40 mb-10 max-w-md mx-auto">
              Whether you need art direction, product design, or a full campaign — let's create something extraordinary together.
            </p>
            <motion.a
              href="mailto:hello@papiraborife.com"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-[#0a0a0a] text-[11px] tracking-[0.2em] uppercase font-medium rounded-sm hover:bg-white/90 transition-colors"
            >
              Get in touch
              <ArrowUpRight size={14} />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="border-t border-white/5 pt-16 pb-8">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="mb-20 overflow-hidden">
          <motion.h2
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[12vw] md:text-[10vw] leading-[0.85] text-white text-center tracking-tight"
          >
            Papi
            <br />
            <span className="italic">Raborife</span>
          </motion.h2>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/5">
          <p className="text-[11px] text-white/20">
            © {new Date().getFullYear()} Papi Raborife. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/30 hover:text-white transition-colors">
              <Camera size={16} />
            </a>
            <a href="#" className="text-white/30 hover:text-white transition-colors">
              <Monitor size={16} />
            </a>
            <a href="#" className="text-white/30 hover:text-white transition-colors">
              <Film size={16} />
            </a>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-[11px] tracking-[0.1em] text-white/20 hover:text-white/50 transition-colors">Legal</a>
            <a href="#" className="text-[11px] tracking-[0.1em] text-white/20 hover:text-white/50 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── Main App ─── */
export default function App() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const openProject = (p: Project) => {
    setActiveProject(p);
    window.history.pushState({ slug: p.slug }, '', `#work/${p.slug}`);
  };

  const closeProject = () => {
    setActiveProject(null);
    window.history.pushState({}, '', '#work');
  };

  const goToProject = (delta: number) => {
    if (!activeProject) return;
    const idx = projects.findIndex((p) => p.slug === activeProject.slug);
    const next = projects[(idx + delta + projects.length) % projects.length];
    setActiveProject(next);
    window.history.pushState({ slug: next.slug }, '', `#work/${next.slug}`);
  };

  useEffect(() => {
    const onPop = () => {
      const match = window.location.hash.match(/^#work\/(.+)$/);
      if (match) {
        const p = projects.find((x) => x.slug === match[1]);
        if (p) setActiveProject(p);
      } else {
        setActiveProject(null);
      }
    };
    window.addEventListener('popstate', onPop);
    onPop();
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!activeProject) return;
      if (e.key === 'Escape') closeProject();
      if (e.key === 'ArrowRight') goToProject(1);
      if (e.key === 'ArrowLeft') goToProject(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeProject]);

  return (
    <div className="grain bg-[#0a0a0a] min-h-screen">
      <Navigation />
      <Hero />
      <Services />
      <Work onOpenProject={openProject} />
      <Clients />
      <Testimonials />
      <Profile />
      <Contact />
      <Footer />

      <AnimatePresence>
        {activeProject && (
          <WorkDetail
            project={activeProject}
            onClose={closeProject}
            onPrev={() => goToProject(-1)}
            onNext={() => goToProject(1)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
