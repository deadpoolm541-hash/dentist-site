import { TypographyH2, TypographyP } from "@/components/ui/typography";
import { Star } from "lucide-react";
import { motion } from "motion/react";

const TESTIMONIALS = [
  {
    id: 1,
    name: "James Harrington",
    role: "Smile Makeover Patient",
    text: "The level of care here is unprecedented. I flew in from London for a full smile makeover and it was the best decision I've ever made. Truly life-changing.",
    avatar: "https://i.pravatar.cc/150?u=james",
    rating: 5,
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    role: "Implant Patient",
    text: "I've always had severe dental anxiety, but the team here made me feel completely at ease. The sedation dentistry was flawless.",
    avatar: "https://i.pravatar.cc/150?u=sarah",
    rating: 5,
  },
  {
    id: 3,
    name: "Marcus Thorne",
    role: "Google Review",
    text: "Clinical excellence meets luxury hospitality. The facilities are stunning, but it's the expertise of Dr. Filip that truly sets them apart.",
    avatar: "https://i.pravatar.cc/150?u=marcus",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-white container-padding border-t border-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <TypographyH2 className="mb-6 md:text-7xl tracking-tighter">Patient Stories</TypographyH2>
            <TypographyP className="text-xl md:text-2xl text-text-muted">Real experiences from our global community.</TypographyP>
          </motion.div>
        </div>

        <div className="masonry gap-8 space-y-8">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.id} t={t} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ t, i }: { t: typeof TESTIMONIALS[0], i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="break-inside-avoid p-10 md:p-12 rounded-3xl bg-soft-gray border border-gray-100 hover:shadow-premium hover:bg-white hover:border-primary/10 transition-premium group"
    >
      <div className="flex gap-1 text-yellow-400 mb-8">
        {[...Array(t.rating)].map((_, idx) => (
          <Star key={idx} size={20} fill="currentColor" />
        ))}
      </div>

      <TypographyP className="text-xl md:text-2xl text-text-main mb-10 leading-relaxed font-medium italic tracking-tight">
        "{t.text}"
      </TypographyP>

      <div className="flex items-center gap-5 pt-8 border-t border-gray-200/50">
        <div className="w-14 h-14 rounded-full overflow-hidden border-4 border-white shadow-sm group-hover:border-primary/10 transition-premium">
          <img src={t.avatar} alt={t.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
        </div>
        <div>
          <div className="font-bold text-text-main text-lg tracking-tight">{t.name}</div>
          <div className="text-sm font-bold text-primary uppercase tracking-widest text-[10px] mt-1">{t.role}</div>
        </div>
      </div>
    </motion.div>
  );
}
