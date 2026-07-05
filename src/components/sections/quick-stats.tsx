import { TypographyH2 } from "@/components/ui/typography";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";


export function QuickStats() {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
        },
      });

      tl.from(textRef.current, {
        y: 50,
        autoAlpha: 0,
        duration: 1.2,
        ease: "power3.out",
      })
      .from(textRef.current!.querySelectorAll(".stat-highlight"), {
        color: "#9CA3AF", // text-gray-400
        duration: 1,
        stagger: 0.2,
        ease: "power2.inOut"
      }, "-=0.5");
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="section-padding bg-white container-padding hidden md:block">
      <div className="max-w-6xl mx-auto">
        <TypographyH2
          ref={textRef}
          className="text-gray-400 font-medium leading-[1.3] text-4xl md:text-6xl"
        >
          For over <span className="stat-highlight text-primary font-bold transition-colors duration-500">15 years</span>, our team of <span className="stat-highlight text-primary font-bold transition-colors duration-500">12 specialists</span> has restored smiles for over <span className="stat-highlight text-primary font-bold transition-colors duration-500">10,000</span> patients, earning a consistent <span className="stat-highlight text-primary font-bold transition-colors duration-500">4.9/5</span> clinical excellence rating.
        </TypographyH2>
      </div>
    </section>
  );
}
