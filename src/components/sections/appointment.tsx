import { TypographyH2, TypographyP } from "@/components/ui/typography";
import { Phone, MapPin, ChevronDown, Clock } from "lucide-react";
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
          <div className="lg:col-span-5 bg-soft-gray p-8 md:p-16 flex flex-col justify-between relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="space-y-10 relative z-10">
              <div>
                <TypographyH2 className="mb-4 text-4xl md:text-5xl tracking-tight">Begin Your Journey</TypographyH2>
                <TypographyP className="text-lg text-text-muted leading-relaxed max-w-sm">
                  Connect with our patient coordinator to schedule your private consultation.
                </TypographyP>
              </div>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6 group cursor-pointer">
                  <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-primary group-hover:scale-110 group-hover:shadow-premium transition-premium shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <div className="text-[10px] text-text-muted font-bold uppercase tracking-[0.2em] mb-1">Call Us Directly</div>
                    <div className="text-xl font-bold text-text-main tracking-tight">(555) 123-4567</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-6 group cursor-pointer">
                  <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-primary group-hover:scale-110 group-hover:shadow-premium transition-premium shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <div className="text-[10px] text-text-muted font-bold uppercase tracking-[0.2em] mb-1">Business Hours</div>
                    <div className="text-sm font-bold text-text-main tracking-tight leading-snug">
                      Mon - Sat: 9:00 AM - 7:00 PM<br/>
                      Sunday: Closed
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-6 group cursor-pointer">
                  <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-primary group-hover:scale-110 group-hover:shadow-premium transition-premium shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <div className="text-[10px] text-text-muted font-bold uppercase tracking-[0.2em] mb-1">Our Clinic</div>
                    <div className="text-sm font-bold text-text-main tracking-tight leading-snug">X/530A ISHAAN'S ARCADE NEAR CHAKKANAAD TEMPLE CHULLICKAL COCHIN-5,<br/>opposite Apollo pharmacy, Kochi, Kerala 682005</div>
                  </div>
                </div>

                {/* Google Map Embedded */}
                <div className="mt-6 rounded-2xl overflow-hidden shadow-sm border border-gray-200 h-48 relative group">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15715.11195655325!2d76.2415951!3d10.0352528!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080c5417937d11%3A0xc3c544e3f3b43fa8!2sKoonamavu%2C%20Kerala!5e0!3m2!1sen!2sin!4v1715000000000!5m2!1sen!2sin" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={false} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    className="group-hover:scale-105 transition-transform duration-700"
                  ></iframe>
                </div>

              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 bg-white p-10 md:p-24">
            <form 
              className="space-y-8" 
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
                  <Input type="tel" required placeholder="(555) 123-4567" className="hairline-input h-auto px-0 rounded-none focus-visible:ring-0 text-2xl border-gray-200" />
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
                <Button type="submit" size="lg" className="w-full bg-primary text-white py-6 rounded-xl font-bold text-lg shadow-xl shadow-primary/25 h-auto hover:bg-blue-700 transition-colors">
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
