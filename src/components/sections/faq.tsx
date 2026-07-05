import { TypographyH2, TypographyP } from "@/components/ui/typography";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Plus } from "lucide-react";
import { motion } from "motion/react";

const FAQS = [
  {
    id: "faq-1",
    question: "How long does a Smile Makeover take?",
    answer: "Most transformations are completed within 2 to 3 visits over a period of 14 days. We use on-site digital labs to minimize your waiting time while ensuring precision.",
  },
  {
    id: "faq-2",
    question: "Is travel assistance provided for international patients?",
    answer: "Yes, our concierge team handles airport transfers, luxury hotel bookings near the clinic, and provides a dedicated patient liaison for your entire stay.",
  },
  {
    id: "faq-3",
    question: "What is Digital Smile Design?",
    answer: "DSD is a planning tool that allows us to create a digital simulation of your new smile based on facial proportions. You can see your predicted result before any clinical work begins.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="section-padding bg-soft-gray border-t border-gray-100">
      <div className="max-w-4xl mx-auto container-padding">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <TypographyH2 className="mb-6 md:text-7xl tracking-tighter">Common Questions</TypographyH2>
            <TypographyP className="text-xl md:text-2xl text-text-muted">Everything you need to know about our elite practice.</TypographyP>
          </motion.div>
        </div>

        <Accordion type="single" collapsible className="space-y-6">
          {FAQS.map((faq, i) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <AccordionItem
                value={faq.id}
                className="bg-white rounded-[2rem] md:rounded-[2.5rem] border border-gray-100 overflow-hidden shadow-sm hover:shadow-premium hover:border-primary/10 transition-premium px-10 md:px-14"
              >
                <AccordionTrigger className="py-10 text-left hover:no-underline group border-none">
                  <span className="text-2xl md:text-3xl font-bold font-geist text-text-main group-hover:text-primary transition-colors tracking-tight pr-8">
                    {faq.question}
                  </span>
                  <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-primary transition-all duration-500 group-data-[state=open]:rotate-45 group-data-[state=open]:bg-primary group-data-[state=open]:text-white">
                    <Plus size={24} />
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-12 border-none">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <TypographyP className="text-xl md:text-2xl text-text-muted leading-relaxed max-w-3xl font-inter">
                      {faq.answer}
                    </TypographyP>
                  </motion.div>
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
