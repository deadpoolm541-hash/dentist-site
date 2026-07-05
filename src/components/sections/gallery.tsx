import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useRef } from "react";

const IMAGES = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1762625570087-6d98fca29531?auto=format&w=1200&q=80",
    alt: "Waiting Room",
    className: "md:col-span-2 md:row-span-2",
    speed: 0.1,
  },
  {
    id: 2,
    url: "https://images.pexels.com/photos/6812461/pexels-photo-6812461.jpeg?auto=compress&cs=tinysrgb&w=800&q=80",
    alt: "Surgery",
    className: "",
    speed: 0.05,
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1704455306925-1401c3012117?auto=format&w=800&q=80",
    alt: "Dental Suite",
    className: "",
    speed: 0.15,
  },
  {
    id: 4,
    url: "https://images.pexels.com/photos/17640381/pexels-photo-17640381.jpeg?auto=compress&cs=tinysrgb&w=1200&q=80",
    alt: "Spa Waiting Area",
    className: "md:col-span-2",
    speed: 0.08,
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 lg:gap-8 auto-rows-[300px] lg:auto-rows-[450px]">
          {IMAGES.map((img) => (
            <GalleryImage key={img.id} img={img} />
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryImage({ img }: { img: typeof IMAGES[0] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const y = useTransform(smoothProgress, [0, 1], ["0%", `${img.speed * 100}%`]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={`rounded-[2.5rem] overflow-hidden group shadow-premium border border-gray-100/50 relative z-0 ${img.className}`}
    >
      <motion.img
        style={{ y }}
        src={img.url}
        alt={img.alt}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-out scale-125"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-700 pointer-events-none" />
      
      {/* Subtle Frame Shadow */}
      <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.05)] pointer-events-none" />
    </motion.div>
  );
}
