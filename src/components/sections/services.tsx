import { TypographyH3, TypographyH4, TypographyP } from "@/components/ui/typography";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const SERVICES = [
  {
    id: "smile",
    title: "Smile Makeover",
    desc: "Complete aesthetic transformation using porcelain veneers and advanced whitening.",
    img: "https://images.unsplash.com/photo-1769559893692-c6d0623bf8e4?auto=format&w=800&q=80",
  },
  {
    id: "implant",
    title: "Dental Implants",
    desc: "Permanent, natural-looking tooth replacement using the highest grade titanium.",
    img: "https://images.unsplash.com/photo-1593022356769-11f762e25ed9?auto=format&w=800&q=80",
  },
  {
    id: "veneers",
    title: "Veneers",
    desc: "Ultra-thin porcelain shells custom-crafted for a flawless, natural appearance.",
    img: "https://images.pexels.com/photos/6627571/pexels-photo-6627571.jpeg?auto=compress&cs=tinysrgb&w=800&q=80",
  },
  {
    id: "surgery",
    title: "Oral Surgery",
    desc: "Advanced surgical procedures with precise digital mapping for comfort.",
    img: "https://images.pexels.com/photos/6812461/pexels-photo-6812461.jpeg?auto=compress&cs=tinysrgb&w=800&q=80",
  },
];

export function Services() {
  const [activeService, setActiveService] = useState(SERVICES[0]);
  const [isHovering, setIsHovering] = useState(false);

  return (
    <section id="services" className="section-padding bg-white container-padding border-t border-gray-50">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="space-y-4" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
          {SERVICES.map((service) => (
            <motion.div
              key={service.id}
              className="group py-8 border-b border-gray-100 cursor-pointer"
              onMouseEnter={() => setActiveService(service)}
              whileHover={{ x: 10 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            >
              <div className="flex items-center justify-between">
                <TypographyH3
                  className={`text-4xl md:text-5xl font-medium transition-colors duration-500 ${
                    activeService.id === service.id ? "text-text-main" : "text-gray-300"
                  }`}
                >
                  {service.title}
                </TypographyH3>
                <ArrowRight
                  size={32}
                  className={`transition-all duration-500 ${
                    activeService.id === service.id ? "opacity-100 text-primary translate-x-0" : "opacity-0 -translate-x-4"
                  }`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-premium bg-soft-gray">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, filter: "blur(10px)", scale: 1.1 }}
              animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
              exit={{ opacity: 0, filter: "blur(5px)", scale: 1.05 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 w-full h-full"
            >
              <motion.img
                animate={{ scale: isHovering ? 1.05 : 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                src={activeService.img}
                alt={activeService.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-12 left-12 right-12 text-white">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  <TypographyH4 className="text-3xl font-bold mb-4 text-white">
                    {activeService.title}
                  </TypographyH4>
                  <TypographyP className="text-lg opacity-80 text-white/80">
                    {activeService.desc}
                  </TypographyP>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
