import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { BUSINESS } from "@/lib/seo";

const faqs = [
  {
    question: "Sind Hunde in den Ferienhäusern erlaubt?",
    answer: "Ja! Beide Häuser sind hundefreundlich. Hunde sind herzlich willkommen. Der eingezäunte Garten bietet sicheren Auslauf. Pro Hund berechnen wir 9,00 € pro Nacht.",
  },
  {
    question: "Wie weit ist es zum Strand?",
    answer: "Der Strand, die Promenade und die Geschäfte von Schaboiz sind zu Fuß erreichbar – ebenso der Wald direkt hinter den Häusern.",
  },
  {
    question: "Wie läuft die Buchung ab?",
    answer: `Senden Sie uns eine Buchungsanfrage über das Kontaktformular, per E-Mail an ${BUSINESS.email} oder rufen Sie uns an unter ${BUSINESS.phoneDisplay}. Wir melden uns schnellstmöglich.`,
  },
  {
    question: "Was ist im Preis enthalten?",
    answer: "Im Mietpreis enthalten sind die Nutzung des gesamten Hauses inkl. Garten und Terrasse. Die Endreinigung kostet einmalig 150 €. Sauna, Waschmaschine und Trockner sind gegen Gebühr nutzbar.",
  },
  {
    question: "Für wie viele Personen sind die Häuser geeignet?",
    answer: "Jedes Haus bietet auf gut 100 m² Platz für bis zu 8 Personen in 3 Schlafzimmern plus Schlafkoje. Auch für Paare, die es großzügig mögen, sind die Häuser ideal.",
  },
];

const FAQTeaser = () => {
  return (
    <section className="section-padding bg-sand-gradient" aria-labelledby="faq-heading">
      <div className="container-narrow max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 id="faq-heading" className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-4">
            Häufige Fragen
          </h2>
          <p className="text-muted-foreground font-body text-lg">
            Die wichtigsten Antworten auf einen Blick.
          </p>
        </motion.div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-background rounded-xl border border-border px-6 shadow-soft"
            >
              <AccordionTrigger className="font-display text-base md:text-lg font-medium text-foreground hover:no-underline py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground font-body text-sm leading-relaxed pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center mt-10">
          <Link to="/faq">
            <Button variant="outline" size="lg">
              Alle FAQ ansehen
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FAQTeaser;