import { TypographyH2, TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useRef } from "react";

const DOCTORS = [
  {
    id: "doctor1",
    name: "Dr. Sarah Jenkins",
    role: "Chief Prosthodontist & Founder",
    bio: "With over 15 years of experience in restorative dentistry, Dr. Jenkins specializes in complex full-mouth rehabilitations and advanced cosmetic procedures. She is dedicated to combining technical precision with an aesthetic eye.",
    img: "https://images.unsplash.com/photo-1667133295308-9ef24f71952e?auto=format&w=800&q=80",
    tags: ["Veneers", "Dental Implants", "Smile Makeovers"],
    reverse: false,
  },
  {
    id: "doctor2",
    name: "Dr. Michael Chen",
    role: "Lead Endodontist",
    bio: "Dr. Chen is an expert in microscopic root canal therapy and endodontic retreatment. His gentle approach and mastery of the latest technology ensure that patients receive the highest standard of pain-free care.",
    img: "https://images.pexels.com/photos/5355860/pexels-photo-5355860.jpeg?auto=compress&cs=tinysrgb&w=800&q=80",
    tags: ["Root Canals", "Micro-Endodontics", "Pain Management"],
    reverse: true,
  },
];

export function Doctors() {
  return (
    <section id="doctors" className="section-padding bg-soft-gray">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="mb-24 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <TypographyH2 className="mb-6 md:text-7xl tracking-tighter">The Minds Behind Your Smile</TypographyH2>
            <TypographyP className="text-xl md:text-2xl text-text-muted">A multidisciplinary team of world-renowned specialists.</TypographyP>
          </motion.div>
        </div>

        <div className="space-y-32">
          {DOCTORS.map((doctor, i) => (
            <DoctorCard key={doctor.id} doctor={doctor} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DoctorCard({ doctor, index }: { doctor: typeof DOCTORS[0], index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const imgY = useTransform(smoothProgress, [0, 1], ["-10%", "10%"]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
      className={`group flex flex-col md:flex-row ${
        doctor.reverse ? "md:flex-row-reverse" : ""
      } bg-white rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden shadow-sm transition-premium hover:shadow-premium border border-gray-100/50`}
    >
      <div className="w-full md:w-[45%] h-[450px] md:h-[650px] overflow-hidden relative z-0">
        <motion.img
          style={{ y: imgY }}
          src={doctor.img}
          alt={doctor.name}
          className="w-full h-full object-cover filter grayscale-0 lg:grayscale group-hover:grayscale-0 transition-all duration-1000 transform group-hover:scale-110 scale-125"
        />
        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-1000" />
      </div>
      <div className="w-full md:w-[55%] p-10 md:p-20 flex flex-col justify-center relative z-10 bg-white">
        <div className="text-primary font-bold text-[11px] tracking-[0.2em] uppercase mb-6 flex items-center gap-3">
          <span className="w-8 h-[2px] bg-primary/30" />
          {doctor.role}
        </div>
        <TypographyH3 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">{doctor.name}</TypographyH3>
        <TypographyP className="text-xl md:text-2xl text-text-muted leading-relaxed mb-10 font-inter">
          {doctor.bio}
        </TypographyP>
        <div className="flex flex-wrap gap-3 mb-12">
          {doctor.tags.map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className="px-6 py-3 rounded-full text-xs font-bold border-gray-100 bg-gray-50/50 text-text-muted uppercase tracking-wider"
            >
              {tag}
            </Badge>
          ))}
        </div>
        <motion.a
          href="#"
          whileHover={{ x: 5 }}
          className="inline-flex items-center gap-4 text-xl font-bold text-primary group/link w-fit"
        >
          View Profile
          <div className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center group-hover/link:bg-primary group-hover/link:text-white transition-all duration-300">
            <ArrowRight size={20} />
          </div>
        </motion.a>
      </div>
    </motion.div>
  );
}
