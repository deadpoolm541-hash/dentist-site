import { useState, useRef } from "react";
import { TypographyH2, TypographyP } from "@/components/ui/typography";
import { MoveHorizontal } from "lucide-react";
import { motion } from "motion/react";

export function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (event: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    
    const { left, width } = containerRef.current.getBoundingClientRect();
    let clientX = 0;
    
    if ('touches' in event) {
      clientX = event.touches[0].clientX;
    } else {
      clientX = (event as React.MouseEvent).clientX;
    }
    
    const position = ((clientX - left) / width) * 100;
    setSliderPosition(Math.min(Math.max(position, 0), 100));
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <section className="section-padding bg-soft-gray border-t border-gray-100">
      <div className="max-w-5xl mx-auto container-padding">
        
        <div className="text-center mb-16">
          <div className="text-xs font-bold text-primary uppercase tracking-widest mb-3">Real Transformations</div>
          <TypographyH2 className="text-gray-900 mb-4">See The Difference</TypographyH2>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full aspect-[4/3] md:aspect-[21/9] rounded-[2.5rem] overflow-hidden shadow-premium group select-none bg-white"
          ref={containerRef}
          onMouseMove={handleMove}
          onTouchMove={handleMove}
        >
          {/* After Image (Background - white teeth) */}
          <div className="absolute inset-0">
            <img 
              src="/teeth-after.png" 
              alt="After treatment - bright white teeth" 
              className="w-full h-full object-cover"
              draggable="false"
            />
          </div>

          {/* Before Image (Foreground - stained, clipped from right) */}
          <div 
            className="absolute inset-0 z-10"
            style={{ clipPath: `inset(0 ${sliderPosition}% 0 0)` }}
          >
            <img 
              src="/teeth-before.png" 
              alt="Before treatment - stained teeth" 
              className="w-full h-full object-cover"
              draggable="false"
            />
            {/* Before Badge */}
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-gray-800 shadow-sm">
              Before
            </div>
          </div>

          {/* After Badge */}
          <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-white shadow-sm z-0">
            After
          </div>

          {/* Slider Line & Handle */}
          <div 
            className="absolute top-0 bottom-0 z-20 w-1 bg-white cursor-ew-resize flex items-center justify-center shadow-[0_0_10px_rgba(0,0,0,0.3)] transition-all duration-75"
            style={{ left: `calc(${sliderPosition}% - 2px)` }}
          >
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg text-gray-700 pointer-events-none hover:scale-110 transition-transform">
              <MoveHorizontal size={20} />
            </div>
          </div>
          
          {/* Invisible Range Input for accessibility and easier dragging */}
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={sliderPosition}
            onChange={handleSliderChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30 m-0"
            aria-label="Image comparison slider"
          />
        </motion.div>
      </div>
    </section>
  );
}
