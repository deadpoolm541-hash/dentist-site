import { Button } from "@/components/ui/button";
import { TypographyH1, TypographyH2, TypographyP } from "@/components/ui/typography";
import { Calendar, Star, Users, ShieldCheck, Activity, Smile, Sparkles, Stethoscope } from "lucide-react";
import { IconBrandWhatsapp } from "@tabler/icons-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section ref={containerRef} id="hero" className="relative w-full pt-32 pb-20 overflow-hidden bg-gray-900">
      {/* Background Image */}
      <motion.img
        style={{ y }}
        src="https://images.unsplash.com/photo-1667133295308-9ef24f71952e?auto=format&w=1440&q=80"
        alt="Dr. Founder"
        className="absolute inset-0 w-full h-full object-cover scale-110 object-[20%_20%]"
        loading="eager"
      />
      <div className="absolute inset-0 bg-black/50 md:bg-gradient-to-r from-black/80 via-black/50 to-transparent z-0" />

      <motion.div 
        className="container-padding max-w-7xl mx-auto flex flex-col items-start text-left relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {/* Headline */}
        <motion.div variants={itemVariants}>
          <TypographyH1 className="mb-6 text-white max-w-2xl leading-tight drop-shadow-md">
            Healthy <br /> Smiles,<br /> <span className="text-blue-400 block sm:inline">Confident</span> You.
          </TypographyH1>
        </motion.div>

        {/* Subtitle */}
        <motion.div variants={itemVariants}>
          <TypographyP className="text-gray-200 mb-10 max-w-md text-lg drop-shadow">
            Experience world-class dental care with advanced technology and a compassionate touch.
          </TypographyP>
        </motion.div>

        {/* Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mb-16 w-full sm:w-auto max-w-md sm:max-w-none">
          <Button asChild size="lg" className="bg-primary text-white px-8 py-6 rounded-xl font-bold shadow-lg shadow-primary/20 h-auto text-lg transition-all hover:bg-blue-700 w-full sm:w-auto flex items-center justify-center gap-3">
            <a href="#contact">
              <Calendar size={20} />
              Book Appointment
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="bg-white text-primary px-8 py-6 rounded-xl font-bold border border-primary/20 h-auto text-lg transition-all hover:bg-blue-50 w-full sm:w-auto flex items-center justify-center gap-3">
            <a href="https://wa.me/yourwhatsappnumber" target="_blank" rel="noreferrer">
              <IconBrandWhatsapp size={20} />
              WhatsApp Us
            </a>
          </Button>
        </motion.div>

        {/* Stats Card */}
        <motion.div variants={itemVariants} className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 flex flex-row items-center justify-between gap-4 sm:gap-8 w-full max-w-4xl mb-8 sm:mb-12 divide-x divide-gray-100">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 flex-1 justify-center text-center sm:text-left">
            <div className="text-primary"><Star size={28} className="sm:w-8 sm:h-8" /></div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-gray-900 flex flex-col sm:flex-row items-center sm:gap-2">
                4.9 
                <div className="flex gap-0.5 mt-1 sm:mt-0">
                  <Star size={12} className="fill-yellow-400 text-yellow-400"/>
                  <Star size={12} className="fill-yellow-400 text-yellow-400"/>
                  <Star size={12} className="fill-yellow-400 text-yellow-400"/>
                  <Star size={12} className="fill-yellow-400 text-yellow-400"/>
                  <Star size={12} className="fill-yellow-400 text-yellow-400"/>
                </div>
              </div>
              <div className="text-xs sm:text-sm text-gray-500 font-medium mt-1">Google Rating</div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 flex-1 justify-center text-center sm:text-left">
            <div className="text-primary"><Users size={28} className="sm:w-8 sm:h-8" /></div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-gray-900">5,000+</div>
              <div className="text-xs sm:text-sm text-gray-500 font-medium mt-1">Happy Patients</div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 flex-1 justify-center text-center sm:text-left">
            <div className="text-primary"><ShieldCheck size={28} className="sm:w-8 sm:h-8" /></div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-gray-900">10+</div>
              <div className="text-xs sm:text-sm text-gray-500 font-medium mt-1">Years of Trust</div>
            </div>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}
