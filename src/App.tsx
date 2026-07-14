import { useLenis } from "@/hooks/use-lenis";
import { Hero } from "@/components/sections/hero";
import { QuickStats } from "@/components/sections/quick-stats";
import { Services } from "@/components/sections/services";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { Doctors } from "@/components/sections/doctors";
import { Testimonials } from "@/components/sections/testimonials";
import { Gallery } from "@/components/sections/gallery";
import { Appointment } from "@/components/sections/appointment";
import { FAQ } from "@/components/sections/faq";
import { Footer } from "@/components/sections/footer";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
import { Activity, Menu, X } from "lucide-react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "motion/react";
import { useState } from "react";

function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const navLinks = ["Services", "About", "Contact"];

  return (
    <>
      <motion.header 
        variants={{
          visible: { y: 0 },
          hidden: { y: "-150%" }
        }}
        initial="visible"
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="fixed top-0 left-0 right-0 z-50 container-padding py-6 flex items-center justify-between pointer-events-none"
      >
        <div className="bg-white/90 backdrop-blur-xl border border-gray-100 rounded-full px-4 md:px-8 py-3 flex items-center justify-between w-full shadow-premium pointer-events-auto gap-4">
          <div className="flex items-center gap-2 md:gap-3 shrink-1 min-w-0">
            <div className="w-8 h-8 shrink-0 bg-primary rounded-lg flex items-center justify-center text-white">
              <Activity size={20} />
            </div>
            <span className="font-geist font-bold text-sm sm:text-base md:text-xl tracking-tighter text-text-main truncate">BrightSmile Dental</span>
          </div>

          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-[11px] font-bold text-text-muted hover:text-primary transition-colors uppercase tracking-[0.2em] font-geist">
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-4 shrink-0">
            <Button asChild className="hidden md:inline-flex rounded-full font-bold px-8 shadow-lg shadow-primary/20 h-11 text-sm transition-all hover:scale-105 active:scale-95">
              <a href="#contact">Book Appointment</a>
            </Button>

            <button 
              onClick={() => setMenuOpen(true)}
              className="lg:hidden w-10 h-10 bg-soft-gray rounded-full flex items-center justify-center text-text-main hover:bg-gray-200 transition-colors"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-white flex flex-col p-8 pointer-events-auto"
          >
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
                  <Activity size={20} />
                </div>
                <span className="font-geist font-bold text-xl tracking-tighter text-text-main">BrightSmile Dental</span>
              </div>
              <button 
                onClick={() => setMenuOpen(false)}
                className="w-10 h-10 bg-soft-gray rounded-full flex items-center justify-center text-text-main hover:bg-gray-200 transition-colors"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="flex flex-col gap-8 text-center flex-1 justify-center">
              {navLinks.map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setMenuOpen(false)}
                  className="text-4xl font-bold text-text-main hover:text-primary transition-colors font-geist tracking-tighter"
                >
                  {item}
                </a>
              ))}
            </nav>

            <div className="mt-auto">
              <Button asChild className="w-full rounded-full font-bold shadow-lg shadow-primary/20 h-14 text-lg transition-all hover:scale-105 active:scale-95">
                <a href="#contact" onClick={() => setMenuOpen(false)}>Book Appointment</a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

import { Calendar } from "lucide-react";
import { IconBrandWhatsapp } from "@tabler/icons-react";

import { BeforeAfter } from "@/components/sections/before-after";

export function App() {
  useLenis();

  return (
    <div className="relative min-h-screen bg-white selection:bg-primary selection:text-white">
      <Navbar />
      <Hero />
      <QuickStats />
      <Services />
      <WhyChooseUs />
      <BeforeAfter />
      <Doctors />
      <Testimonials />
      <Gallery />
      <Appointment />
      <FAQ />
      <Footer />
      
      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/yourwhatsappnumber" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-24 md:bottom-8 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_8px_30px_rgba(37,211,102,0.3)] hover:scale-110 transition-transform active:scale-95 flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        <IconBrandWhatsapp size={28} />
      </a>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-md border-t border-gray-100 z-40 md:hidden flex items-center justify-center shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
        <Button asChild size="lg" className="w-full bg-primary text-white font-bold h-14 rounded-xl text-lg shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
          <a href="#contact">
            <Calendar size={20} />
            Book Appointment
          </a>
        </Button>
      </div>

      <Toaster position="bottom-right" theme="light" expand={false} richColors />
    </div>
  );
}

export default App;
