import { TypographyH2, TypographyH3, TypographyP } from "@/components/ui/typography";
import { Microscope, Feather, HandHeart } from "lucide-react";
import { motion } from "motion/react";

const FEATURES = [
  {
    id: "tech",
    title: "Advanced Diagnostics",
    desc: "Precision digital imaging and 3D modeling for accurate, predictable clinical outcomes.",
    icon: <Microscope size={28} strokeWidth={1.5} />,
  },
  {
    id: "pain-free",
    title: "Painless Care",
    desc: "A calm, anxiety-free environment utilizing modern sedation and gentle clinical techniques.",
    icon: <Feather size={28} strokeWidth={1.5} />,
  },
  {
    id: "bespoke",
    title: "Tailored Aesthetics",
    desc: "Customized treatment plans designed specifically for your facial structure and aesthetic goals.",
    icon: <HandHeart size={28} strokeWidth={1.5} />,
  },
];

export function WhyChooseUs() {
  return (
    <section id="about" className="section-padding bg-white relative">
      <div className="max-w-7xl mx-auto container-padding relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-24"
        >
          <TypographyH2 className="mb-6 text-5xl md:text-6xl tracking-tight">Why Patients Choose Us</TypographyH2>
          <TypographyP className="max-w-2xl mx-auto text-xl text-text-muted">
            Uncompromising quality and precision at every step of your care.
          </TypographyP>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: "easeOut" }}
              className="bg-soft-gray p-10 lg:p-12 rounded-[2.5rem] border border-gray-100 hover:shadow-premium hover:-translate-y-2 transition-all duration-500 group"
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-primary mb-10 shadow-sm group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                {feature.icon}
              </div>
              <TypographyH3 className="text-2xl font-bold mb-4 tracking-tight">{feature.title}</TypographyH3>
              <TypographyP className="text-text-muted leading-relaxed font-medium">{feature.desc}</TypographyP>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
