// @ts-nocheck
import { motion, useScroll, useTransform, useSpring, useInView, AnimatePresence, useVelocity, useMotionTemplate, useMotionValue } from 'motion/react';
import React, { useRef, useEffect, useState } from 'react';
import { Mail, ArrowRight, Code, MapPin, Terminal, ExternalLink, Database, Layers, Cpu, Music, Volume2, VolumeX } from 'lucide-react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaTiktok, FaInstagram, FaWhatsapp, FaDatabase } from 'react-icons/fa6';
import { SiPerl, SiRuby, SiKotlin, SiSwift, SiPhp, SiPython, SiTypescript } from 'react-icons/si';
import Lenis from 'lenis';

function useSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.8,
      touchMultiplier: 1.5,
    });

    let scrollTimeout: NodeJS.Timeout;

    lenis.on('scroll', (e: any) => {
      clearTimeout(scrollTimeout);
      
      // Only snap if velocity is very low
      if (Math.abs(e.velocity) > 0.1) return;

      scrollTimeout = setTimeout(() => {
        const sections = Array.from(document.querySelectorAll('section'));
        if (!sections.length) return;
        
        let closestSection = null;
        let minDistance = Infinity;
        
        sections.forEach(section => {
          const rect = section.getBoundingClientRect();
          const distanceToTop = Math.abs(rect.top);
          
          // Soft snap if it's within 25% of the viewport height from the top
          if (distanceToTop < window.innerHeight * 0.25 && distanceToTop > 5) {
            if (distanceToTop < minDistance) {
              minDistance = distanceToTop;
              closestSection = section;
            }
          }
        });

        if (closestSection) {
          lenis.scrollTo(closestSection, {
            offset: 0,
            duration: 1.5,
            easing: (t) => 1 - Math.pow(1 - t, 5), // Super soft quintic ease out
          });
        }
      }, 150); // Small delay to ensure user actually stopped
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);
}

// --- Global Custom Cursor ---
const Cursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, [role="button"]')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 bg-white rounded-full mix-blend-difference pointer-events-none z-[100] hidden md:block"
        animate={{
          x: mousePosition.x - 8,
          y: mousePosition.y - 8,
          scale: isHovering ? 2 : 1,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
      />
    </>
  );
};

// --- Initial Page Loader ---
const PageLoader = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500); // Wait a bit before unmounting
          return 100;
        }
        return p + Math.floor(Math.random() * 15) + 5;
      });
    }, 100);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 z-[1000] bg-[#030303] flex items-center justify-center flex-col"
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeOut" } }}
    >
      <div className="w-48 h-[1px] bg-white/10 relative overflow-hidden">
        <motion.div 
          className="absolute inset-y-0 left-0 bg-white"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ ease: "easeOut" }}
        />
      </div>
      <div className="mt-4 text-xs font-mono text-neutral-500 uppercase tracking-widest">
        Loading System // {progress}%
      </div>
    </motion.div>
  );
};

// --- Depth Layer Background (Particles & Glows) ---
const AmbientBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#020202]">
      {/* 0. STATIC BASE LAYER */}

      {/* 1. FAR LAYER (Dark Navy to Black Gradient) */}
      <div className="absolute inset-x-0 w-full h-[150vh] -top-[20vh] -z-30">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#051024] via-[#010101] to-[#000000]"></div>
      </div>

      {/* Soft Animated Wave / Liquid Gradient Elements */}
      <div className="absolute inset-0 -z-20 opacity-40 mix-blend-screen">
        {/* Wave 1 - Top/Blue */}
        <motion.div 
          className="absolute top-[-5%] left-[-30%] w-[160vw] h-[40vh] bg-blue-700/25 blur-[120px] rounded-[100%]"
          animate={{
            x: ["0%", "5%", "0%"],
            y: ["0%", "10%", "0%"],
            rotate: [-3, 3, -3],
            scale: [1, 1.08, 1],
          }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Wave 2 - Mid/Indigo */}
        <motion.div 
          className="absolute top-[35%] right-[-30%] w-[180vw] h-[45vh] bg-indigo-700/25 blur-[140px] rounded-[100%]"
          animate={{
            x: ["8%", "0%", "8%"],
            y: ["-5%", "8%", "-5%"],
            rotate: [3, -2, 3],
            scale: [1.05, 1, 1.05],
          }}
          transition={{ duration: 36, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Wave 3 - Bottom/Purple */}
        <motion.div 
          className="absolute bottom-[-10%] left-[-25%] w-[170vw] h-[50vh] bg-purple-700/25 blur-[150px] rounded-[100%]"
          animate={{
            x: ["-3%", "7%", "-3%"],
            y: ["5%", "-5%", "5%"],
            rotate: [-2, 2, -2],
            scale: [1, 1.05, 1],
          }}
          transition={{ duration: 42, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* FAR FOG OVERLAY to ensure readability is maintained */}
      <div className="absolute inset-0 bg-[#020202]/10 pointer-events-none -z-10"></div>
    </div>
  );
};

const TypewriterText = ({ text, delay = 0 }: { text: string, delay?: number }) => {
  const [displayText, setDisplayText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  
  useEffect(() => {
    let interval: NodeJS.Timeout;
    const timeout = setTimeout(() => {
      let i = 0;
      interval = setInterval(() => {
        setDisplayText(text.slice(0, i + 1));
        i++;
        if (i >= text.length) {
          clearInterval(interval);
          setTimeout(() => setShowCursor(false), 2000); // Hide cursor after 2s
        }
      }, 150); // typing speed
    }, delay * 1000); // convert delay to ms
    
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [text, delay]);

  return (
    <>
      {displayText}
      <span className={`text-blue-400/40 inline-block w-[0.2em] -ml-[0.05em] ${showCursor ? 'animate-pulse' : 'opacity-0 transition-opacity duration-1000'}`}>
        {displayText.length === text.length ? '.' : '|'}
      </span>
    </>
  );
};

// --- Glass Card ---
const SpotlightCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative rounded-3xl border border-white/[0.04] bg-[#050505]/40 backdrop-blur-xl overflow-hidden transition-all duration-700 ease-out hover:border-white/[0.1] hover:-translate-y-1 hover:shadow-[0_20px_60px_-15px_rgba(255,255,255,0.05)] ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-700 z-10 hidden sm:block"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255,255,255,0.03), transparent 40%)`,
        }}
      />
      <div className="relative z-20 h-full w-full">
        {children}
      </div>
    </div>
  );
};

// --- Components ---
const RevealText = ({ text, className = "" }: { text: string, className?: string }) => {
  const words = text.split(" ");
  return (
    <div className={`overflow-hidden flex flex-wrap gap-x-3 gap-y-2 justify-center ${className}`}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "100%", opacity: 0, filter: "blur(12px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: i * 0.12 + 0.4, ease: "easeOut" }}
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
};

const FadeUp = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, filter: 'blur(12px)' }}
      animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 50, filter: 'blur(12px)' }}
      transition={{ duration: 1.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const StaggerContainer = ({ children, className = "", delay = 0, staggerDelay = 0.2 }: { children: React.ReactNode, className?: string, delay?: number, staggerDelay?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
           transition: {
             staggerChildren: staggerDelay,
             delayChildren: delay,
           }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const StaggerItem = ({ children, className = "", yOffset = 40 }: { children: React.ReactNode, className?: string, yOffset?: number }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: yOffset, filter: 'blur(12px)' },
        visible: { 
          opacity: 1, 
          y: 0, 
          filter: 'blur(0px)', 
          transition: { duration: 1.6, ease: "easeOut" } 
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// --- TiltCard Component ---
const TiltCard = ({ children }: { children: React.ReactNode }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["4deg", "-4deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-4deg", "4deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;
    
    const xPct = (clientX / width) - 0.5;
    const yPct = (clientY / height) - 0.5;

    x.set(xPct);
    y.set(yPct);
    mouseX.set(clientX);
    mouseY.set(clientY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: "1500px" }} className="w-full">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ scale: 1.02 }}
        transition={{ type: "tween", ease: [0.16, 1, 0.3, 1], duration: 0.7 }}
        className="w-full h-full relative group/tilt"
      >
        <motion.div
          className="pointer-events-none absolute inset-0 z-10 rounded-[2rem] opacity-0 group-hover/tilt:opacity-100 transition-opacity duration-700"
          style={{
            background: useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.06), transparent 40%)`
          }}
        />
        {children}
      </motion.div>
    </div>
  );
};

export default function App() {
  const [appLoaded, setAppLoaded] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isAudioPending, setIsAudioPending] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleMusic = async () => {
    if (audioRef.current && !isAudioPending) {
      if (isMusicPlaying) {
        audioRef.current.pause();
        setIsMusicPlaying(false);
      } else {
        setIsAudioPending(true);
        audioRef.current.volume = 0.2;
        try {
          await audioRef.current.play();
          setIsMusicPlaying(true);
        } catch (error) {
          console.error("Audio playback failed:", error);
          setIsMusicPlaying(false);
        } finally {
          setIsAudioPending(false);
        }
      }
    }
  };

  useSmoothScroll();
  const { scrollYProgress, scrollY } = useScroll();
  
  // Luxury smooth slow scroll progress.
  // Use scrollYProgress directly to let Lenis handle the ease and avoid double bounce jumps
  const smoothProgress = scrollYProgress;
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  
  // Extra calm, floaty parallax transforms
  const heroY = useTransform(smoothProgress, [0, 0.3], ["0%", "35%"]);
  const heroOpacity = useTransform(smoothProgress, [0, 0.15, 0.3], [1, 1, 0]);
  const heroScale = useTransform(smoothProgress, [0, 0.3], [1, 0.95]);
  const profileY = useTransform(smoothProgress, [0, 0.3], ["0%", "15%"]);
  const textY = useTransform(smoothProgress, [0, 0.3], ["0%", "25%"]);
  const aboutY = useTransform(smoothProgress, [0.15, 0.3], ["2%", "0%"]);
  const aboutOpacity = useTransform(smoothProgress, [0.15, 0.3], [0, 1]);
  const orbY = useTransform(smoothProgress, [0.1, 0.5], ["0%", "40%"]);
  
  const trans1Y = useTransform(smoothProgress, [0, 0.5], ["0%", "20%"]);
  const trans15Y = useTransform(smoothProgress, [0.1, 0.4], ["0%", "15%"]);
  const trans2Y = useTransform(smoothProgress, [0.3, 0.7], ["0%", "15%"]);
  const trans3Y = useTransform(smoothProgress, [0.6, 1], ["0%", "10%"]);

  return (
    <>
      {/* Minimal Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[1px] bg-blue-400/80 z-[2000] origin-left shadow-[0_0_12px_rgba(96,165,250,0.4)]"
        style={{ scaleX }}
      />

      <AnimatePresence>
        {!appLoaded && <PageLoader onComplete={() => setAppLoaded(true)} />}
      </AnimatePresence>

      <Cursor />

      {appLoaded && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ duration: 2.5, ease: "easeOut" }}
          className="min-h-screen bg-[#020202] text-neutral-300 font-sans selection:bg-white/20 selection:text-white"
        >
          <AmbientBackground />

          <main className="relative z-10 w-full max-w-[1200px] mx-auto px-6 sm:px-12 md:px-24">
            
            {/* HERO SECTION */}
            <motion.section 
              style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
              className="min-h-[100vh] w-full flex flex-col justify-center items-center relative pt-20 origin-center"
            >
              <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24 text-center lg:text-left relative z-10 max-w-7xl mx-auto px-4">
                
                {/* Profile Image */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9, filter: 'blur(20px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  transition={{ duration: 1.8, ease: "easeOut" }}
                  style={{ y: profileY }}
                  className="relative group w-28 h-28 sm:w-36 sm:h-36 lg:w-56 lg:h-56 mx-auto lg:mx-0 rounded-full p-[1px] bg-gradient-to-b from-white/20 to-transparent flex-shrink-0 overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.05)]"
                >
                  <div className="absolute inset-0 bg-blue-500/20 blur-xl"></div>
                  <img 
                    src="https://i.top4top.io/p_377799avk0.jpg" 
                    alt="Profile" 
                    className="relative w-full h-full object-cover rounded-full filter grayscale opacity-90 transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 rounded-full border border-white/10"></div>
                </motion.div>

                {/* Text Content */}
                <motion.div style={{ y: textY }} className="flex flex-col items-center lg:items-start max-w-3xl relative">
                  <motion.div 
                    initial={{ opacity: 0, y: 30, filter: 'blur(20px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 1.8, delay: 0.1, ease: "easeOut" }}
                    className="mb-8 lg:mb-10"
                  >
                    <span className="text-blue-400/90 font-mono text-xs sm:text-sm tracking-[0.3em] uppercase drop-shadow-[0_0_10px_rgba(59,130,246,0.3)]">Frontend Developer & UI Designer</span>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 40, filter: 'blur(20px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 1.8, delay: 0.3, ease: "easeOut" }}
                    className="relative mb-10 sm:mb-12 lg:mb-16"
                  >
                    <div className="absolute top-1/2 left-1/2 lg:left-[40%] -translate-x-1/2 lg:-translate-x-1/2 -translate-y-1/2 w-full h-[150%] max-w-3xl bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.08)_0%,transparent_60%)] blur-[40px] pointer-events-none -z-10 mix-blend-screen"></div>
                    <h1 className="text-6xl sm:text-8xl md:text-[8rem] lg:text-[10rem] font-medium tracking-tighter leading-[0.85] text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-blue-300/50 drop-shadow-[0_0_25px_rgba(147,197,253,0.15)]">
                      <TypewriterText text="surya4k" delay={0.6} />
                    </h1>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 1.8, delay: 0.5, ease: "easeOut" }}
                    className="max-w-2xl px-4 lg:px-0 mb-12 lg:mb-20"
                  >
                    <p className="text-lg sm:text-xl md:text-2xl text-neutral-400/60 font-light tracking-wide leading-[1.8]">
                      Building <span className="text-neutral-300 font-normal">clean</span>, modern, and cinematic web experiences with <span className="text-neutral-300 font-normal">smooth</span> interaction.
                    </p>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 1.5, delay: 0.7, ease: "easeOut" }}
                    className="flex flex-col sm:flex-row gap-4 sm:gap-5 w-full sm:w-auto px-4 sm:px-8 lg:px-0"
                  >
                    <a href="#contact" className="group rounded-full bg-white text-[#030303] px-10 py-5 font-medium text-sm flex items-center justify-center gap-3 transition-all duration-500 ease-out hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[0_10px_40px_-10px_rgba(255,255,255,0.2)] w-full sm:w-auto">
                      Let's Talk <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-500 ease-out" />
                    </a>
                    <a href="#projects" className="group rounded-full border border-white/[0.05] bg-white/[0.02] backdrop-blur-xl text-neutral-300 px-10 py-5 font-medium text-sm flex items-center justify-center gap-2 transition-all duration-500 ease-out hover:-translate-y-0.5 hover:bg-white/[0.05] hover:text-white hover:border-white/[0.1] hover:scale-[1.02] w-full sm:w-auto">
                      View Work
                    </a>
                  </motion.div>
                </motion.div>
              </div>
            </motion.section>

            {/* SEAMLESS TRANSITION AREA */}
            <motion.div style={{ y: trans1Y }} className="relative w-full h-0 pointer-events-none z-10 flex flex-col items-center justify-center">
               {/* Removed visual dividers for true seamless flow */}
            </motion.div>

            {/* ABOUT SECTION */}
            <section id="about" className="pt-16 pb-40 sm:pt-24 sm:pb-56 relative z-10">
              <motion.div style={{ y: aboutY, opacity: aboutOpacity }} className="relative z-10">
                <div className="flex flex-col items-center text-center mb-16 sm:mb-24 relative">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, delay: 0.1, ease: "easeOut" }}
                  >
                    <span className="text-blue-400/80 font-mono text-xs sm:text-sm tracking-[0.3em] uppercase mb-4 block">About</span>
                    <h2 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-white drop-shadow-xl">About Me</h2>
                  </motion.div>
                </div>
                
                <FadeUp delay={0.2} className="relative max-w-4xl mx-auto">
                  <SpotlightCard className="p-8 sm:p-16 md:p-24 text-center bg-white/[0.01] border-white/[0.03] shadow-[0_0_50px_rgba(0,0,0,0.2)]">
                    <div className="space-y-8 max-w-3xl mx-auto">
                      <p className="text-xl sm:text-2xl md:text-3xl text-neutral-300 font-light leading-[1.7] tracking-tight">
                        I'm a <span className="text-white font-normal">Creative Developer</span> specializing in building high-performance, immersive digital experiences. I believe in bridging the gap between deep engineering and clean, functional design.
                      </p>
                      <p className="text-base sm:text-lg text-neutral-500/80 font-light leading-relaxed">
                        My approach is rooted in simplicity, ensuring every interface feels intuitive and every animation serves a purpose.
                      </p>
                    </div>
                  </SpotlightCard>
                </FadeUp>
              </motion.div>
            </section>

            {/* SKILLS SECTION */}
            <section id="skills" className="py-32 sm:py-48 relative">
              <FadeUp>
                <div className="mb-20 sm:mb-28 flex flex-col items-center text-center">
                  <h2 className="text-4xl sm:text-5xl font-medium tracking-tight text-white drop-shadow-xl">Skills</h2>
                </div>
              </FadeUp>

              <StaggerContainer delay={0.1} className="flex flex-wrap justify-center gap-4 lg:gap-6 max-w-4xl mx-auto px-4 lg:px-8">
                {[
                  { icon: SiPerl, label: "Perl", color: "#39457E" },
                  { icon: SiRuby, label: "Ruby", color: "#CC342D" },
                  { icon: SiKotlin, label: "Kotlin", color: "#7F52FF" },
                  { icon: SiSwift, label: "Swift", color: "#F05138" },
                  { icon: FaDatabase, label: "SQL", color: "#336791" },
                  { icon: SiPhp, label: "PHP", color: "#777BB4" },
                  { icon: SiPython, label: "Python", color: "#3776AB" },
                  { icon: FaJs, label: "JavaScript", color: "#F7DF1E" },
                  { icon: SiTypescript, label: "TypeScript", color: "#3178C6" },
                  { icon: FaCss3Alt, label: "CSS", color: "#1572B6" },
                  { icon: FaHtml5, label: "HTML", color: "#E34F26" }
                ].map((skill, i) => (
                  <StaggerItem key={i} className="inline-block">
                    <div className="group flex items-center gap-3 flex-row px-6 py-3 rounded-xl bg-white/[0.02] border border-white/[0.05] backdrop-blur-md hover:bg-white/[0.06] hover:border-white/[0.15] transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_10px_20px_-10px_rgba(255,255,255,0.05)] cursor-default">
                      <skill.icon 
                        className="w-5 h-5 opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 ease-out group-hover:scale-110" 
                        style={{ color: skill.color }}
                      />
                      <span className="text-[15px] font-medium text-neutral-400 group-hover:text-white transition-colors duration-500 ease-out">{skill.label}</span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </section>

            {/* SEAMLESS TRANSITION AREA 2 */}
            <motion.div style={{ y: trans2Y }} className="relative w-full h-24 sm:h-48 pointer-events-none z-10 flex flex-col items-center justify-center">
               {/* Removed visual dividers for true seamless flow */}
            </motion.div>

            {/* PROJECTS SECTION */}
            <section id="projects" className="py-32 sm:py-48 relative z-10 block">
              <FadeUp>
                <div className="flex flex-col items-center text-center mb-28 sm:mb-32 relative">
                  <span className="text-blue-400/80 font-mono text-xs sm:text-sm tracking-[0.3em] uppercase mb-4 block">03 — Portfolio</span>
                  <h2 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-white drop-shadow-xl">Projects</h2>
                </div>
              </FadeUp>

              <StaggerContainer delay={0.3} staggerDelay={0.8} className="space-y-24 max-w-4xl mx-auto px-4 lg:px-8 z-20 relative">
                {/* Project 1 */}
                <StaggerItem yOffset={10}>
                  <TiltCard>
                    <div className="group flex flex-col items-center text-center p-8 sm:p-12 rounded-[2rem] bg-white/[0.02] border border-white/[0.04] backdrop-blur-md transition-all duration-700 hover:bg-white/[0.03] hover:border-white/[0.06] hover:shadow-[0_20px_80px_-15px_rgba(255,255,255,0.08)] cursor-pointer" style={{ transformStyle: "preserve-3d" }}>
                      <div className="w-full relative mb-10 overflow-hidden rounded-2xl" style={{ transform: "translateZ(30px)" }}>
                        <img src="https://i.top4top.io/p_3777n2t0x0.jpg" alt="Kuroinfo" className="w-full h-auto aspect-video object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 ease-out group-hover:scale-105 transform" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60"></div>
                      </div>
                      <h3 className="text-3xl sm:text-4xl font-light text-white tracking-tight mb-6 transition-colors duration-500 group-hover:text-blue-400" style={{ transform: "translateZ(20px)" }}>Kuroinfo</h3>
                      <p className="text-lg text-neutral-500 font-light leading-relaxed mb-12 max-w-2xl mx-auto" style={{ transform: "translateZ(10px)" }}>
                        Platform berita & cuaca real-time yang dibangun dengan fokus kecepatan, akurasi, dan pengalaman pengguna modern.
                      </p>
                      <div className="flex flex-wrap justify-center gap-3 mb-10">
                        {['TypeScript', 'GraphQL', 'Redis'].map(t => (
                          <span key={t} className="px-4 py-2 text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-400 bg-white/[0.03] rounded-full border border-white/[0.05]">{t}</span>
                        ))}
                      </div>
                      <a href="https://kuro-info.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.05] hover:border-white/[0.1] transition-all duration-300 text-sm text-white" style={{ transform: "translateZ(15px)" }}>
                        <span>View Project</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </TiltCard>
                </StaggerItem>

                {/* Project 2 */}
                <StaggerItem yOffset={10}>
                  <TiltCard>
                    <div className="group flex flex-col items-center text-center p-8 sm:p-12 rounded-[2rem] bg-white/[0.02] border border-white/[0.04] backdrop-blur-md transition-all duration-700 hover:bg-white/[0.03] hover:border-white/[0.06] hover:shadow-[0_20px_80px_-15px_rgba(255,255,255,0.08)] cursor-pointer" style={{ transformStyle: "preserve-3d" }}>
                      <div className="w-full relative mb-10 overflow-hidden rounded-2xl" style={{ transform: "translateZ(30px)" }}>
                        <img src="https://g.top4top.io/p_3777xh6m30.png" alt="KuroAi" className="w-full h-auto aspect-video object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 ease-out group-hover:scale-105 transform" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60"></div>
                      </div>
                      <h3 className="text-3xl sm:text-4xl font-light text-white tracking-tight mb-6 transition-colors duration-500 group-hover:text-blue-400" style={{ transform: "translateZ(20px)" }}>KuroAi</h3>
                      <p className="text-lg text-neutral-500 font-light leading-relaxed mb-12 max-w-2xl mx-auto" style={{ transform: "translateZ(10px)" }}>
                        Tingkatkan produktivitas Anda dengan kecerdasan buatan generasi berikutnya. Chat, generate konten, dan buat karya dalam satu platform yang powerful.
                      </p>
                      <div className="flex flex-wrap justify-center gap-3 mb-10">
                        {['WebGL', 'React Three Fiber', 'GLSL'].map(t => (
                          <span key={t} className="px-4 py-2 text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-400 bg-white/[0.03] rounded-full border border-white/[0.05]">{t}</span>
                        ))}
                      </div>
                      <a href="https://mysterious-teal-oxqwd9owzh.edgeone.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.05] hover:border-white/[0.1] transition-all duration-300 text-sm text-white" style={{ transform: "translateZ(15px)" }}>
                        <span>View Project</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </TiltCard>
                </StaggerItem>

                {/* Project 3 */}
                <StaggerItem yOffset={10}>
                  <TiltCard>
                    <div className="group flex flex-col items-center text-center p-8 sm:p-20 rounded-[2rem] bg-white/[0.02] border border-white/[0.04] backdrop-blur-md transition-all duration-700 hover:bg-white/[0.03] hover:border-white/[0.06] hover:shadow-[0_20px_80px_-15px_rgba(255,255,255,0.08)] cursor-pointer" style={{ transformStyle: "preserve-3d" }}>
                      <h3 className="text-3xl sm:text-4xl font-light text-white tracking-tight mb-6 transition-colors duration-500 group-hover:text-blue-400" style={{ transform: "translateZ(30px)" }}>Horizon Platform</h3>
                      <p className="text-lg text-neutral-500 font-light leading-relaxed mb-10 max-w-2xl mx-auto" style={{ transform: "translateZ(20px)" }}>
                        A fully integrated finance dashboard providing unified analytics across multiple accounts. Features real-time AI-driven insights.
                      </p>
                      <div className="flex flex-wrap justify-center gap-3" style={{ transform: "translateZ(10px)" }}>
                        {['Next.js', 'Python', 'PostgreSQL'].map(t => (
                          <span key={t} className="px-4 py-2 text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-400 bg-white/[0.03] rounded-full border border-white/[0.05]">{t}</span>
                        ))}
                      </div>
                    </div>
                  </TiltCard>
                </StaggerItem>
              </StaggerContainer>
            </section>

            {/* SEAMLESS TRANSITION AREA 3 */}
            <motion.div style={{ y: trans3Y }} className="relative w-full h-24 sm:h-48 pointer-events-none z-10 flex flex-col items-center justify-center">
               {/* Removed visual dividers for true seamless flow */}
            </motion.div>

            {/* CONTACT SECTION */}
            <section id="contact" className="py-32 sm:py-48 relative">
              <FadeUp>
                <div className="max-w-3xl mx-auto text-center relative px-6">
                  <h2 className="text-4xl sm:text-5xl md:text-6xl font-medium text-white mb-6 tracking-tight drop-shadow-xl">Contact</h2>
                  <p className="text-lg text-neutral-400 font-light mb-12 leading-relaxed max-w-xl mx-auto">
                    Mencari kolaborator untuk project inovatif? Mari diskusikan bagaimana kita bisa membangun pengalaman digital tingkat selanjutnya bersama.
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 w-full max-w-[280px] sm:max-w-none mx-auto">
                    <a 
                      href="mailto:suryaadul00@gmail.com" 
                      className="w-full sm:w-auto group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-md text-white font-medium transition-all duration-500 ease-out hover:bg-white/[0.08] hover:border-white/[0.2] hover:shadow-[0_10px_30px_rgba(255,255,255,0.08)] hover:-translate-y-1 hover:scale-105 active:scale-95"
                    >
                      <Mail className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors duration-500 ease-out" /> 
                      <span className="text-neutral-300 group-hover:text-white transition-colors duration-500 ease-out">Email</span>
                    </a>
                    <a 
                      href="https://instagram.com/" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-md text-white font-medium transition-all duration-500 ease-out hover:bg-white/[0.08] hover:border-white/[0.2] hover:shadow-[0_10px_30px_rgba(255,255,255,0.08)] hover:-translate-y-1 hover:scale-105 active:scale-95"
                    >
                      <FaInstagram className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors duration-500 ease-out" /> 
                      <span className="text-neutral-300 group-hover:text-white transition-colors duration-500 ease-out">Instagram</span>
                    </a>
                    <a 
                      href="https://github.com/suryaadul00" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-md text-white font-medium transition-all duration-500 ease-out hover:bg-white/[0.08] hover:border-white/[0.2] hover:shadow-[0_10px_30px_rgba(255,255,255,0.08)] hover:-translate-y-1 hover:scale-105 active:scale-95"
                    >
                      <Terminal className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors duration-500 ease-out" /> 
                      <span className="text-neutral-300 group-hover:text-white transition-colors duration-500 ease-out">GitHub</span>
                    </a>
                  </div>
                </div>
              </FadeUp>
            </section>

          </main>

          {/* FOOTER */}
          <footer className="relative z-10 w-full pt-20 pb-12 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
            <div className="max-w-[1200px] mx-auto px-6 sm:px-12 md:px-24 flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
              <p className="text-neutral-600 font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em]">
                © {new Date().getFullYear()} SURYA4K // All Systems Op
              </p>
              <div className="flex gap-4">
                <a href="https://www.instagram.com/louzy622" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/[0.02] text-neutral-500 rounded-full transition-all duration-500 ease-out hover:bg-white/[0.08] hover:text-white hover:-translate-y-1 hover:scale-110 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                  <FaInstagram className="w-4 h-4" />
                </a>
                <a href="https://tiktok.com/@louzy677" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/[0.02] text-neutral-500 rounded-full transition-all duration-500 ease-out hover:bg-white/[0.08] hover:text-white hover:-translate-y-1 hover:scale-110 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                  <FaTiktok className="w-4 h-4" />
                </a>
              </div>
            </div>
          </footer>
        </motion.div>
      )}

      {/* Background Audio */}
      <audio ref={audioRef} loop preload="auto" crossOrigin="anonymous">
        {/* The top4top URL has hotlinking protection and returns an error. Using a fallback working URL. */}
        <source src="https://cdn.pixabay.com/download/audio/2022/10/25/audio_108c90ea00.mp3" type="audio/mpeg" />
      </audio>

      {/* Floating Music Toggle */}
      <div className="fixed bottom-6 right-6 z-[3000]">
        <button 
          onClick={toggleMusic}
          className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-white/[0.03] backdrop-blur-md border border-white/[0.05] shadow-[0_4px_20px_rgba(0,0,0,0.3)] opacity-70 hover:opacity-100 hover:scale-105 hover:bg-white/[0.08] hover:border-white/[0.1] hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] transition-all duration-500 ease-out focus:outline-none"
          aria-label={isMusicPlaying ? "Pause music" : "Play music"}
        >
          <span className={`text-white text-lg font-serif flex items-center justify-center w-full h-full ${isMusicPlaying ? 'animate-pulse drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]' : ''}`} style={{ animationDuration: '3s' }}>
            {isMusicPlaying ? '⏸' : '♪'}
          </span>
        </button>
      </div>
    </>
  );
}
