import { Button } from "@/components/ui/button";
import { TypographyH1, TypographyP } from "@/components/ui/typography";
import { Star, CheckCircle2 } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.from(panelRef.current, {
        y: 100,
        autoAlpha: 0,
        duration: 1.5,
      }, 0.5)
      .from(".trust-marker", {
        x: 100,
        autoAlpha: 0,
        stagger: 0.2,
        duration: 1.2,
      }, 0.8);
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="hero" className="relative h-screen min-h-[800px] w-full overflow-hidden">
      <motion.img
        style={{ y }}
        src="https://images.unsplash.com/photo-1704455306251-b4634215d98f?auto=format&w=1440&q=80"
        alt="Luxury Dental Clinic Interior"
        className="absolute inset-0 w-full h-full object-cover scale-110"
        loading="eager"
      />
      
      <div className="absolute inset-0 bg-black/10" />

      {/* Hero Panel */}
      <div
        ref={panelRef}
        className="absolute top-32 left-4 right-4 sm:left-12 sm:right-auto md:top-auto md:bottom-24 md:left-24 max-w-xl frosted-glass p-8 md:p-16 rounded-3xl shadow-2xl z-10"
      >
        <TypographyH1 className="mb-8 text-white">Healthy Smile, Confident You.</TypographyH1>
        <TypographyP className="text-gray-700 mb-10 max-w-md font-bold tracking-widest text-sm leading-relaxed uppercase">
          Compassionate Care. Advanced Dentistry. Beautiful Smiles.
        </TypographyP>
        <div className="flex flex-col sm:flex-row gap-5">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button asChild size="lg" className="bg-primary text-white px-10 py-8 rounded-xl font-bold shadow-xl shadow-primary/30 h-auto text-lg transition-colors hover:bg-blue-700">
              <a href="#contact">Book Appointment</a>
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button asChild variant="outline" size="lg" className="bg-white/40 text-gray-900 px-10 py-8 rounded-xl font-bold border-white/50 h-auto text-lg backdrop-blur-sm transition-all hover:bg-white/60">
              <a href="#services">Explore Services</a>
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Trust Markers */}
      <div className="absolute bottom-12 right-12 md:bottom-24 md:right-24 hidden lg:flex flex-col gap-6 z-10">
        <motion.div 
          whileHover={{ y: -5, transition: { type: "spring", stiffness: 400 } }}
          className="trust-marker frosted-glass p-5 rounded-2xl flex items-center gap-4 shadow-lg border-white/50 w-64"
        >
          <div className="bg-yellow-400 p-3 rounded-xl text-white">
            <Star size={24} fill="currentColor" />
          </div>
          <div>
            <div className="text-xl font-bold">4.9/5</div>
            <TypographySmall>Google Patient Rating</TypographySmall>
          </div>
        </motion.div>
        <motion.div 
          whileHover={{ y: -5, transition: { type: "spring", stiffness: 400 } }}
          className="trust-marker frosted-glass p-5 rounded-2xl flex items-center gap-4 shadow-lg border-white/50 w-64"
        >
          <div className="bg-primary p-3 rounded-xl text-white">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <div className="text-xl font-bold">15+ Years</div>
            <TypographySmall>Specialized Experience</TypographySmall>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TypographySmall({ children }: { children: React.ReactNode }) {
  return <div className="text-xs text-text-muted font-medium">{children}</div>;
}
