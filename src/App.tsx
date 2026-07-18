import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionTemplate, AnimatePresence } from 'framer-motion';
import ContactModal from './components/ContactModal';

// ============================================
// CONSTANTS
// ============================================
const CHAR_SET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><';

// ============================================
// SCRAMBLE TEXT COMPONENTS
// ============================================
function ScrambleIn({ text, delay, triggered }: { text: string; delay: number; triggered: boolean }) {
  const [display, setDisplay] = useState<string[]>([]);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!triggered) return;
    const timer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(timer);
  }, [triggered, delay]);

  useEffect(() => {
    if (!started) return;
    let frame = 0;
    const totalChars = text.length;
    const interval = setInterval(() => {
      const revealed = Math.floor(frame * 0.5);
      const newDisplay: string[] = [];
      for (let i = 0; i < totalChars; i++) {
        if (text[i] === ' ') {
          newDisplay.push(' ');
        } else if (i < revealed) {
          newDisplay.push(text[i]);
        } else if (i < revealed + 3) {
          newDisplay.push(CHAR_SET[Math.floor(Math.random() * CHAR_SET.length)]);
        } else {
          newDisplay.push('');
        }
      }
      setDisplay(newDisplay);
      frame++;
      if (revealed >= totalChars) {
        clearInterval(interval);
        setDisplay(text.split(''));
      }
    }, 25);
    return () => clearInterval(interval);
  }, [started, text]);

  if (!triggered) return <span>&nbsp;</span>;

  return (
    <span>
      {display.length > 0 ? display.map((c, i) => <span key={i}>{c || '\u00A0'}</span>) : text.split('').map((c, i) => <span key={i}>{c === ' ' ? '\u00A0' : c}</span>)}
    </span>
  );
}

function ScrambleText({ text, isHovered, className }: { text: string; isHovered: boolean; className?: string }) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (isHovered) {
      let frame = 0;
      const totalChars = text.length;
      const interval = setInterval(() => {
        const revealed = Math.floor(frame / 4);
        const newDisplay = text.split('').map((c, i) => {
          if (c === ' ') return ' ';
          if (i < revealed) return text[i];
          return CHAR_SET[Math.floor(Math.random() * CHAR_SET.length)];
        });
        setDisplay(newDisplay.join(''));
        frame++;
        if (revealed >= totalChars) {
          clearInterval(interval);
          setDisplay(text);
        }
      }, 25);
      return () => clearInterval(interval);
    } else {
      setDisplay(text);
    }
  }, [isHovered, text]);

  return <span className={className}>{display}</span>;
}

// ============================================
// LOGO COMPONENT
// ============================================
function PersonalLogo({ size = 18, color = 'white' }: { size?: number; color?: string }) {
  const path = "M 1.5,23 L 1.5,33 C 1.5,38.5 6,43 11.5,43 L 16.5,43 C 22,43 26.5,38.5 26.5,33 Q 28,28 33,26.5 C 38.5,26.5 43,22 43,16.5 L 43,11.5 C 43,6 38.5,1.5 33,1.5 L 23,1.5 Q 12,12 1.5,23 Z";
  return (
    <svg width={size} height={size} viewBox="-50 -50 100 100" fill="none">
      <g fill={color}>
        <path d={path} />
        <path d={path} transform="rotate(90)" />
        <path d={path} transform="rotate(180)" />
        <path d={path} transform="rotate(270)" />
      </g>
    </svg>
  );
}

// ============================================
// HAMBURGER COMPONENT
// ============================================
function SquashHamburger({ isOpen, onClick, size = 'desktop' }: { isOpen: boolean; onClick: () => void; size?: 'desktop' | 'mobile' }) {
  const isMobile = size === 'mobile';
  const containerW = isMobile ? 15 : 18;
  const containerH = isMobile ? 10 : 12;
  const barH = isMobile ? 1.2 : 1.5;
  const gap = isMobile ? 3.2 : 3.8;

  return (
    <button onClick={onClick} className="relative flex items-center justify-center" style={{ width: containerW, height: containerH }}>
      <motion.span
        className="absolute bg-white rounded-full"
        style={{ width: containerW, height: barH, top: 0 }}
        animate={isOpen ? { rotate: 45, y: gap } : { rotate: 0, y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      />
      <motion.span
        className="absolute bg-white rounded-full"
        style={{ width: containerW, height: barH, top: gap }}
        animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      />
      <motion.span
        className="absolute bg-white rounded-full"
        style={{ width: containerW, height: barH, top: gap * 2 }}
        animate={isOpen ? { rotate: -45, y: -gap } : { rotate: 0, y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      />
    </button>
  );
}

// ============================================
// NAVBAR
// ============================================
function Navbar({ entranceComplete, onContactClick }: { entranceComplete: boolean; onContactClick: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [hoveredDownload, setHoveredDownload] = useState(false);

  const scrollTo = (y: number) => {
    window.scrollTo({ top: y, behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 h-20 flex items-center justify-between px-4 sm:px-6 md:px-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: entranceComplete ? 1 : 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Desktop */}
      <div className="hidden md:flex items-center gap-2 w-full justify-between">
        <div className="flex items-center gap-2">
          {/* Logo Pill */}
          <motion.div
            className="h-12 px-5 flex items-center gap-2 rounded-[14px] backdrop-blur-md"
            style={{ background: 'rgba(255,255,255,0.15)' }}
            whileHover={{ scale: 1.02, background: 'rgba(255,255,255,0.22)' }}
            whileTap={{ scale: 0.98 }}
          >
            <PersonalLogo size={18} color="white" />
            <span className="text-white text-[16px] font-medium tracking-tight" style={{ fontFamily: '"Space Mono", monospace' }}>Gowtham</span>
          </motion.div>

          {/* Expanding Menu Pill */}
          <motion.div
            className="h-12 flex items-center rounded-[14px] backdrop-blur-md overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.15)' }}
            animate={{ width: menuOpen ? 290 : 48 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
          >
            <motion.button
              className="flex items-center justify-center shrink-0"
              animate={{
                width: menuOpen ? 36 : 48,
                height: menuOpen ? 36 : 48,
                borderRadius: menuOpen ? 11 : 14,
                marginLeft: menuOpen ? 6 : 0,
              }}
              style={{ background: menuOpen ? 'rgba(255,255,255,0.1)' : 'transparent' }}
              whileHover={{ background: 'rgba(255,255,255,0.2)' }}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <SquashHamburger isOpen={menuOpen} onClick={() => {}} />
            </motion.button>
            <AnimatePresence>
              {menuOpen && (
                <div className="flex items-center gap-6 ml-2">
                  {['About', 'Metrics'].map((link) => (
                    <motion.button
                      key={link}
                      className="text-white/85 hover:text-white text-[16px] font-normal"
                      style={{ fontFamily: '"Space Mono", monospace' }}
                      initial={{ opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 15 }}
                      onMouseEnter={() => setHoveredLink(link)}
                      onMouseLeave={() => setHoveredLink(null)}
                      onClick={() => scrollTo(link === 'About' ? window.innerHeight : window.innerHeight * 2)}
                    >
                      <ScrambleText text={link} isHovered={hoveredLink === link} />
                    </motion.button>
                  ))}
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Contact Button */}
        <motion.button
          className="h-12 px-6 bg-white rounded-full flex items-center gap-2 text-black"
          whileHover={{ scale: 1.03, backgroundColor: '#e2e2e6' }}
          whileTap={{ scale: 0.97 }}
          onMouseEnter={() => setHoveredDownload(true)}
          onMouseLeave={() => setHoveredDownload(false)}
          onClick={onContactClick}
        >
          <i className="bi bi-envelope text-[16px]"></i>
          <span className="text-[14px] font-medium" style={{ fontFamily: '"Space Mono", monospace' }}>
            <ScrambleText text="Contact" isHovered={hoveredDownload} />
          </span>
        </motion.button>
      </div>

      {/* Mobile */}
      <div className="flex md:hidden items-center gap-2 w-full justify-between">
        <div className="flex items-center gap-2 flex-1">
          <motion.div
            className="h-9 px-3 flex items-center gap-2 rounded-[10px] backdrop-blur-md overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.15)' }}
            animate={{ width: menuOpen ? 0 : 'auto', opacity: menuOpen ? 0 : 1, padding: menuOpen ? 0 : undefined }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
          >
            <PersonalLogo size={14} color="white" />
            <span className="text-white text-[13px] font-medium tracking-tight whitespace-nowrap" style={{ fontFamily: '"Space Mono", monospace' }}>Gowtham</span>
          </motion.div>

          <motion.div
            className="h-9 flex items-center rounded-[10px] backdrop-blur-md overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.15)' }}
            animate={{ width: menuOpen ? '100%' : 36 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
          >
            <button className="w-9 h-9 flex items-center justify-center" onClick={() => setMenuOpen(!menuOpen)}>
              <SquashHamburger isOpen={menuOpen} onClick={() => {}} size="mobile" />
            </button>
            <AnimatePresence>
              {menuOpen && (
                <div className="flex items-center gap-4 ml-2">
                  {['About', 'Metrics'].map((link) => (
                    <motion.button
                      key={link}
                      className="text-white/85 text-[13px]"
                      style={{ fontFamily: '"Space Mono", monospace' }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => scrollTo(link === 'About' ? window.innerHeight : window.innerHeight * 2)}
                    >
                      {link}
                    </motion.button>
                  ))}
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        <motion.button
          className="h-9 px-3.5 bg-white rounded-full flex items-center gap-1.5 text-black"
          whileHover={{ scale: 1.03, backgroundColor: '#e2e2e6' }}
          whileTap={{ scale: 0.97 }}
          onClick={onContactClick}
        >
          <i className="bi bi-envelope text-[13px]"></i>
          <span className="text-[12px] font-medium" style={{ fontFamily: '"Space Mono", monospace' }}>Contact</span>
        </motion.button>
      </div>
    </motion.nav>
  );
}

// ============================================
// HERO SECTION
// ============================================
function HeroSection({ entranceComplete, setEntranceComplete }: { entranceComplete: boolean; setEntranceComplete: (v: boolean) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isSeeking = useRef(false);
  const pendingSeek = useRef<number | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setEntranceComplete(true), 800);
    return () => clearTimeout(timer);
  }, [setEntranceComplete]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;

    const handleSeeked = () => {
      isSeeking.current = false;
      if (pendingSeek.current !== null) {
        const time = pendingSeek.current;
        pendingSeek.current = null;
        requestAnimationFrame(() => {
          if (video && video.duration) {
            isSeeking.current = true;
            video.currentTime = Math.max(0, Math.min(time, video.duration));
          }
        });
      }
    };

    video.addEventListener('seeked', handleSeeked);

    const handleMouseMove = (e: MouseEvent) => {
      if (!video || !video.duration) return;
      const x = e.clientX / window.innerWidth;
      const targetTime = x * video.duration * 0.8;

      if (!isSeeking.current) {
        isSeeking.current = true;
        video.currentTime = Math.max(0, Math.min(targetTime, video.duration));
      } else {
        pendingSeek.current = targetTime;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      video.removeEventListener('seeked', handleSeeked);
    };
  }, []);

  return (
    <section className="relative h-screen h-[100dvh] w-full overflow-hidden">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_083515_290e5a10-0b95-41af-a5e2-32b6389baa4d.mp4"
        muted
        playsInline
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          opacity: 0.05,
        }}
      />

      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        style={{ transform: 'translateY(50px)' }}
      >
        <span
          className="uppercase font-bold"
          style={{
            fontFamily: '"Anton SC", sans-serif',
            fontSize: 'clamp(120px, 30vw, 521px)',
            letterSpacing: '-4px',
            lineHeight: 1,
            background: 'radial-gradient(circle, rgba(142,127,148,0) 0%, #8E7F94 70%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            opacity: 0.10,
          }}
        >
          PRODUCT
        </span>
      </div>

      <motion.div
        className="relative z-10 h-full flex flex-col px-4 sm:px-6 md:px-8 pt-20 sm:pt-24 pb-8 sm:pb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: entranceComplete ? 1 : 0 }}
        transition={{ duration: 1 }}
      >
        <div className="flex-1" />
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <h1
              className="text-white font-light leading-[0.95] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(40px, 10vw, 100px)', fontFamily: '"Space Mono", monospace' }}
            >
              <ScrambleIn text="Building" delay={200} triggered={entranceComplete} />
              <br />
              <ScrambleIn text="AI Products" delay={500} triggered={entranceComplete} />
            </h1>
            <motion.p
              className="max-w-sm text-white/60 leading-relaxed"
              style={{ fontSize: 'clamp(13px, 1.2vw, 15px)', fontFamily: '"Space Mono", monospace' }}
              initial={{ y: 25, opacity: 0 }}
              animate={entranceComplete ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.215, 0.610, 0.355, 1.000] }}
            >
              I'm Gowtham Arivarasan, a Product Manager with nearly 6 years of experience building enterprise platforms, AI-powered experiences, and customer-centric digital products across fintech, SaaS, and operational workflows.
            </motion.p>
          </div>

          <h1
            className="text-white font-light leading-[0.95] tracking-[-0.03em] text-left md:text-right"
            style={{ fontSize: 'clamp(40px, 10vw, 100px)', fontFamily: '"Space Mono", monospace' }}
          >
            <ScrambleIn text="6+ Years" delay={700} triggered={entranceComplete} />
            <br />
            <ScrambleIn text="15+ Products" delay={1000} triggered={entranceComplete} />
          </h1>
        </div>
      </motion.div>
    </section>
  );
}

// ============================================
// CINEMATIC TEXT SECTION
// ============================================
function CinematicSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const springY = useSpring(scrollYProgress, { stiffness: 15, damping: 32, mass: 1.8 });
  const yValue = useTransform(springY, [0, 1], [60, -120]);
  const opacityValue = useTransform(scrollYProgress, [0.3, 0.5], [0, 1]);
  const rotateX = '24deg';
  const translateZ = '15px';

  const transform = useMotionTemplate`rotateX(${rotateX}) translateY(${yValue}px) translateZ(${translateZ})`;

  return (
    <section ref={sectionRef} className="relative h-screen h-[100dvh] w-full overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_092455_089c54f8-3b03-4966-9df1-e9746063d0ef.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      <div
        className="absolute top-0 left-0 right-0 z-10"
        style={{ height: '180px', background: 'linear-gradient(to bottom, #010103, transparent)' }}
      />

      <div className="relative z-20 h-full flex items-center justify-center px-6 sm:px-12" style={{ perspective: '400px' }}>
        <motion.p
          className="max-w-5xl text-center select-none"
          style={{
            fontFamily: '"Space Mono", monospace',
            fontSize: 'clamp(22px, 3vw, 42px)',
            lineHeight: 1.35,
            letterSpacing: '-0.02em',
            color: 'white',
            transform: transform,
            opacity: opacityValue,
          }}
        >
          I believe great products don't start with technology — they start with understanding people. Over the last six years, I've worked across startups, NBFCs, consulting, and enterprise product teams to design, build, and scale digital products that solve real operational and customer problems.
        </motion.p>
      </div>
    </section>
  );
}

// ============================================
// METRICS SECTION
// ============================================
function MetricsSection() {
  const metrics = [
    { value: '5.9+', label: 'Years in Product' },
    { value: '15+', label: 'Products & Platforms' },
    { value: '8+', label: 'Industries Worked' },
  ];

  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_095810_ecea3dd2-fc5e-4e41-8696-4219290b6589.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="relative z-10 flex flex-col items-center pt-32 pb-32 px-6 max-w-6xl mx-auto">
        <motion.p
          className="text-white/40 uppercase text-center mb-20"
          style={{ fontSize: 'clamp(13px, 1.2vw, 14px)', letterSpacing: '0.2em', fontFamily: '"Space Mono", monospace' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2 }}
        >
          By the Numbers
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 w-full">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              className="text-center"
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
            >
              <div
                className="text-white font-light leading-none"
                style={{ fontSize: 'clamp(48px, 10vw, 96px)', letterSpacing: '-0.04em', fontFamily: '"Space Mono", monospace' }}
              >
                {m.value}
              </div>
              <div
                className="text-white/40 mt-4 tracking-wide"
                style={{ fontSize: 'clamp(13px, 1.2vw, 15px)', fontFamily: '"Space Mono", monospace' }}
              >
                {m.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// TECHNOLOGY SECTION
// ============================================
function TechnologySection() {
  const items = [
    { title: 'AI Products', desc: 'Intelligent workflows and human-in-the-loop systems that augment decision-making.' },
    { title: 'Enterprise SaaS', desc: 'Platforms that simplify complex operational processes at scale.' },
    { title: 'Product Strategy', desc: 'Discovery, roadmapping, and execution from idea to launch.' },
    { title: 'Workflow Automation', desc: 'Reducing friction in how teams and customers get work done.' },
  ];

  return (
    <section className="relative h-screen h-[100dvh] w-full overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_095750_32a52ce0-2005-45c9-9093-41f03fde9530.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="relative z-10 h-full flex flex-col px-8 sm:px-12 md:px-16 py-12 sm:py-16">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
          <motion.h2
            className="text-white font-light leading-[0.95] tracking-[-0.03em]"
            style={{ fontSize: 'clamp(36px, 8vw, 72px)', fontFamily: '"Space Mono", monospace' }}
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.0 }}
          >
            What I
            <br />
            Work On
          </motion.h2>

          <motion.p
            className="text-white/50 leading-relaxed max-w-xs md:text-right md:pt-2"
            style={{ fontSize: 'clamp(13px, 1.2vw, 15px)', fontFamily: '"Space Mono", monospace' }}
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.0, delay: 0.2 }}
          >
            Today, I'm focused on building the next generation of AI-native enterprise products — where AI doesn't replace people but helps them work faster, make better decisions, and focus on what matters most.
          </motion.p>
        </div>

        <div className="flex-1" />

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, delay: 0.3 }}
        >
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              <h3 className="text-white mb-2" style={{ fontSize: 'clamp(14px, 1.2vw, 16px)', fontFamily: '"Space Mono", monospace' }}>
                {item.title}
              </h3>
              <p className="text-white/40 leading-relaxed" style={{ fontSize: 'clamp(12px, 1vw, 14px)', fontFamily: '"Space Mono", monospace' }}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ============================================
// ARCHITECTURE SECTION
// ============================================
function ArchitectureSection() {
  const layers = [
    { num: 'Principle 1', name: 'Empathy' },
    { num: 'Principle 2', name: 'Systems' },
    { num: 'Principle 3', name: 'Execution' },
  ];

  return (
    <section className="relative min-h-screen w-full bg-black">
      <div className="flex flex-col items-center max-w-3xl mx-auto px-6 py-32">
        <motion.div
          className="text-center"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.0 }}
        >
          <p
            className="text-white/40 uppercase mb-8"
            style={{ fontSize: 'clamp(13px, 1.2vw, 14px)', letterSpacing: '0.2em', fontFamily: '"Space Mono", monospace' }}
          >
            My Philosophy
          </p>
          <h2
            className="text-white font-light leading-[1.15] tracking-[-0.02em] mb-10"
            style={{ fontSize: 'clamp(28px, 6vw, 56px)', fontFamily: '"Space Mono", monospace' }}
          >
            Three principles. One focus.
          </h2>
          <p
            className="text-white/45 leading-relaxed max-w-xl mx-auto"
            style={{ fontSize: 'clamp(15px, 1.5vw, 17px)', fontFamily: '"Space Mono", monospace' }}
          >
            I believe great products don't succeed because they have more features — they succeed because they solve the right problem in the simplest possible way. Technology changes quickly. Human problems don't.
          </p>
        </motion.div>

        <motion.div
          className="mt-20 flex flex-col items-center gap-4 w-full"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, delay: 0.4 }}
        >
          {layers.map((layer) => (
            <div
              key={layer.num}
              className="w-full max-w-md h-[72px] border border-white/10 rounded-lg flex items-center justify-between px-6"
            >
              <span
                className="text-white/30 uppercase"
                style={{ fontSize: '12px', letterSpacing: '0.15em', fontFamily: '"Space Mono", monospace' }}
              >
                {layer.num}
              </span>
              <span
                className="text-white font-light"
                style={{ fontSize: 'clamp(16px, 1.5vw, 18px)', fontFamily: '"Space Mono", monospace' }}
              >
                {layer.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ============================================
// FOOTER
// ============================================
function Footer() {
  return (
    <footer className="relative bg-black overflow-hidden">
      <div className="flex flex-col md:flex-row min-h-[400px]">
        <div className="w-full md:w-1/2 h-[300px] md:h-auto relative">
          <video
            className="absolute inset-0 w-full h-full object-cover"
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_080203_fd7f4f85-3a86-4837-8192-85e7bfe68e75.mp4"
            autoPlay
            muted
            loop
            playsInline
          />
        </div>

        <div className="w-full md:w-1/2 flex flex-col justify-between p-10 sm:p-16">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <PersonalLogo size={18} color="rgba(255,255,255,0.7)" />
              <span
                className="text-white/70 font-medium tracking-tight"
                style={{ fontSize: '15px', fontFamily: '"Space Mono", monospace' }}
              >
                Gowtham Arivarasan
              </span>
            </div>
            <p
              className="text-white/40 leading-relaxed max-w-sm"
              style={{ fontSize: 'clamp(14px, 1.2vw, 15px)', fontFamily: '"Space Mono", monospace' }}
            >
              Building AI-native products that simplify complex work. Always excited to connect with people who love building products, solving meaningful problems, and pushing the boundaries of what's possible with AI.
            </p>
          </div>

          <p
            className="text-white/25 mt-12"
            style={{ fontSize: '12px', fontFamily: '"Space Mono", monospace' }}
          >
            (c) 2026 Gowtham Arivarasan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

// ============================================
// MAIN APP
// ============================================
export default function App() {
  const [entranceComplete, setEntranceComplete] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div style={{ fontFamily: '"Space Mono", monospace', background: '#000', color: '#fff', overflowX: 'hidden' }}>
      <Navbar entranceComplete={entranceComplete} onContactClick={() => setIsContactOpen(true)} />
      <HeroSection entranceComplete={entranceComplete} setEntranceComplete={setEntranceComplete} />
      <CinematicSection />
      <MetricsSection />
      <TechnologySection />
      <ArchitectureSection />
      <Footer />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
