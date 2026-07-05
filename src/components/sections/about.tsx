import { TypographyH2, TypographyP } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useRef } from "react";

export function About() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Smoother parallax using spring
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const imgY = useTransform(smoothProgress, [0, 1], ["-10%", "10%"]);
  const cardY = useTransform(smoothProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section ref={containerRef} id="about" className="section-padding bg-soft-gray overflow-hidden">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          <div className="lg:col-span-5 relative">
            <div className="rounded-3xl overflow-hidden shadow-premium h-[500px] md:h-[650px] relative z-0">
              <motion.img
                style={{ y: imgY }}
                src="https://images.unsplash.com/photo-1667133295308-9ef24f71952e?auto=format&w=800&q=80"
                alt="[Dr. Name Here]"
                className="w-full h-full object-cover scale-125"
              />
            </div>
            
            <motion.div
              style={{ y: cardY }}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-10 -right-4 md:-right-16 bg-white p-10 rounded-2xl shadow-premium max-w-[280px] md:max-w-xs border border-gray-100 z-10"
            >
              <h4 className="font-geist font-bold text-2xl mb-2 text-text-main">[Dr. Name Here]</h4>
              <p className="text-sm text-text-muted mb-6 font-medium tracking-tight">[Role & Specialty Here]</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-primary/5 text-primary border-none font-bold uppercase tracking-widest text-[10px] py-1.5 px-3">
                  [Degree/Tag]
                </Badge>
                <Badge variant="secondary" className="bg-primary/5 text-primary border-none font-bold uppercase tracking-widest text-[10px] py-1.5 px-3">
                  [Award/Tag]
                </Badge>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7 space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block px-4 py-2 bg-primary/5 text-primary rounded-full font-bold text-[11px] uppercase tracking-[0.2em] mb-6">
                Our Heritage
              </div>
              <TypographyH2 className="mb-8 leading-[1.1] md:text-7xl">
                Elevating Dentistry <br /> to an Art Form
              </TypographyH2>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              <TypographyP className="text-xl md:text-2xl text-text-muted leading-relaxed">
                Founded on the principle of clinical excellence, we believe that dental care should be as comfortable as it is transformative.
              </TypographyP>
              
              <blockquote className="italic border-l-[3px] border-primary pl-8 py-2 text-text-main text-2xl md:text-3xl font-medium leading-snug tracking-tight">
                "My mission is to marry the precision of modern medicine with the aesthetic eye of a craftsman. Every smile we create is a bespoke masterpiece."
              </blockquote>
              
              <TypographyP className="text-xl md:text-2xl text-text-muted leading-relaxed">
                Our facility is more than just a clinic; it's a sanctuary designed to provide a tranquil experience, powered by the world's most advanced dental technologies.
              </TypographyP>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
