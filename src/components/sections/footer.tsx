import { Button } from "@/components/ui/button";
import { Activity } from "lucide-react";
import { IconBrandInstagram, IconBrandLinkedin, IconBrandTwitter } from "@tabler/icons-react";
import { motion } from "motion/react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-48 pb-12 container-padding relative overflow-hidden">
      {/* Background Subtle Gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-48">
          <motion.h2
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-7xl md:text-[10rem] font-bold font-geist leading-[0.9] mb-16 text-text-main tracking-tighter"
          >
            Design your <br /> perfect smile.
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.8, type: "spring", bounce: 0.4 }}
          >
            <Button asChild className="bg-primary text-white px-14 py-8 rounded-full text-2xl font-bold shadow-[0_30px_60px_-15px_rgba(37,99,235,0.4)] hover:scale-110 h-auto transition-transform duration-700 active:scale-95">
              <a href="#contact">Book Your Consult</a>
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 lg:gap-16 mb-32">
          <div className="space-y-8">
            <div className="text-3xl font-bold flex items-center gap-4">
              <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl shadow-primary/20">
                <Activity size={28} />
              </div>
              <span className="font-geist tracking-tighter text-text-main">Dr. Sajini's Dental Hospital</span>
            </div>
            <p className="text-xl text-text-muted leading-relaxed font-medium max-w-xs font-inter">
              Luxury dentistry redefined for the modern age. Precision meets passion.
            </p>
          </div>
          
          <div className="lg:pl-10">
            <h5 className="font-geist font-bold mb-10 text-text-main uppercase tracking-[0.2em] text-[10px]">Services</h5>
            <ul className="space-y-5 text-lg text-text-muted font-medium font-inter">
              <li><a href="#" className="hover:text-primary transition-colors duration-300">Smile Makeover</a></li>
              <li><a href="#" className="hover:text-primary transition-colors duration-300">Dental Implants</a></li>
              <li><a href="#" className="hover:text-primary transition-colors duration-300">Full Veneers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors duration-300">Oral Surgery</a></li>
            </ul>
          </div>

          <div className="lg:pl-10">
            <h5 className="font-geist font-bold mb-10 text-text-main uppercase tracking-[0.2em] text-[10px]">Clinic</h5>
            <ul className="space-y-5 text-lg text-text-muted font-medium font-inter">
              <li><a href="#" className="hover:text-primary transition-colors duration-300">Our Heritage</a></li>
              <li><a href="#" className="hover:text-primary transition-colors duration-300">Our Specialists</a></li>
              <li><a href="#" className="hover:text-primary transition-colors duration-300">Technology</a></li>
              <li><a href="#" className="hover:text-primary transition-colors duration-300">Gallery</a></li>
            </ul>
          </div>

          <div className="lg:pl-10">
            <h5 className="font-geist font-bold mb-10 text-text-main uppercase tracking-[0.2em] text-[10px]">Contact</h5>
            <ul className="space-y-5 text-lg text-text-muted font-medium font-inter">
              <li className="leading-tight">X/530A ISHAAN'S ARCADE NEAR CHAKKANAAD TEMPLE CHULLICKAL COCHIN-5, <br /> opposite Apollo pharmacy, Kochi, Kerala 682005</li>
              <li>080897 93344</li>
              <li><a href="mailto:info@clinicalelegance.com" className="hover:text-primary transition-colors duration-300 underline underline-offset-4 decoration-gray-200 hover:decoration-primary">info@clinicalelegance.com</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-16 border-t border-gray-100 flex flex-col md:row items-center justify-between gap-10 text-[13px] text-text-muted font-medium uppercase tracking-widest font-inter">
          <div className="order-2 md:order-1">© 2024 Dr. Sajini's Dental Hospital. All rights reserved.</div>
          
          <div className="flex gap-10 order-1 md:order-2">
            <a href="#" className="hover:text-primary transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors duration-300">Terms of Service</a>
          </div>
          
          <div className="flex gap-5 order-3">
            {[IconBrandInstagram, IconBrandLinkedin, IconBrandTwitter].map((Icon, i) => (
              <a key={i} href="#" className="w-12 h-12 bg-soft-gray rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-500 shadow-sm">
                <Icon size={22} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
