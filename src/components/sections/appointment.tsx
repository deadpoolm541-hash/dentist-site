import { TypographyH2, TypographyP } from "@/components/ui/typography";
import { Phone, MapPin, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "motion/react";
import { toast } from "sonner";

export function Appointment() {
  return (
    <section id="contact" className="section-padding bg-white container-padding border-t border-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="grid lg:grid-cols-12 rounded-[3.5rem] overflow-hidden shadow-premium border border-gray-100 bg-white"
        >
          {/* Left Context Panel */}
          <div className="lg:col-span-5 bg-soft-gray p-10 md:p-20 flex flex-col justify-between relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="space-y-12 relative z-10">
              <div>
                <TypographyH2 className="mb-6 text-5xl md:text-6xl tracking-tight">Begin Your Journey</TypographyH2>
                <TypographyP className="text-xl md:text-2xl text-text-muted leading-relaxed max-w-sm">
                  Connect with our patient coordinator to schedule your private consultation.
                </TypographyP>
              </div>
              
              <div className="space-y-10">
                <div className="flex items-center gap-8 group cursor-pointer">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-primary group-hover:scale-110 group-hover:shadow-premium transition-premium">
                    <Phone size={28} />
                  </div>
                  <div>
                    <div className="text-[10px] text-text-muted font-bold uppercase tracking-[0.2em] mb-2">Call Us Directly</div>
                    <div className="text-2xl font-bold text-text-main tracking-tight">080897 93344</div>
                  </div>
                </div>
                <div className="flex items-center gap-8 group cursor-pointer">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-primary group-hover:scale-110 group-hover:shadow-premium transition-premium">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <div className="text-[10px] text-text-muted font-bold uppercase tracking-[0.2em] mb-2">Our Clinic</div>
                    <div className="text-base font-bold text-text-main tracking-tight leading-snug">X/530A ISHAAN'S ARCADE NEAR CHAKKANAAD TEMPLE CHULLICKAL COCHIN-5,<br/>opposite Apollo pharmacy, Kochi, Kerala 682005</div>
                  </div>
                </div>
              </div>
            </div>


          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 bg-white p-10 md:p-24">
            <form 
              className="space-y-14" 
              onSubmit={(e) => {
                e.preventDefault();
                toast.success("Appointment Request Sent!", {
                  description: "Our patient coordinator will contact you shortly to confirm your booking.",
                  duration: 5000,
                });
                (e.target as HTMLFormElement).reset();
              }}
            >
              <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
                <div className="space-y-3">
                  <label className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-400">Full Name</label>
                  <Input type="text" required placeholder="John Doe" className="hairline-input h-auto px-0 rounded-none focus-visible:ring-0 text-2xl border-gray-200" />
                </div>
                <div className="space-y-3">
                  <label className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-400">Email Address</label>
                  <Input type="email" required placeholder="john@example.com" className="hairline-input h-auto px-0 rounded-none focus-visible:ring-0 text-2xl border-gray-200" />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
                <div className="space-y-3 relative">
                  <label className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-400">Desired Service</label>
                  <div className="relative">
                    <select className="w-full py-5 hairline-input text-2xl font-medium bg-transparent appearance-none border-b border-gray-200 outline-none focus:border-primary pr-10 cursor-pointer">
                      <option>Smile Makeover</option>
                      <option>Dental Implants</option>
                      <option>Orthodontics</option>
                      <option>Consultation</option>
                    </select>
                    <ChevronDown size={20} className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-400">Phone Number</label>
                  <Input type="tel" required placeholder="080897 93344" className="hairline-input h-auto px-0 rounded-none focus-visible:ring-0 text-2xl border-gray-200" />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-400">Your Message (Optional)</label>
                <textarea 
                  placeholder="Briefly describe your goals..." 
                  rows={4} 
                  className="w-full hairline-input px-0 rounded-none focus:ring-0 resize-none text-2xl min-h-[140px] border-b border-gray-200"
                />
              </div>

              <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                <Button type="submit" size="lg" className="w-full bg-primary text-white py-10 rounded-[1.5rem] font-bold text-2xl shadow-2xl shadow-primary/25 h-auto hover:bg-blue-700 transition-colors">
                  Request Appointment
                </Button>
              </motion.div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
