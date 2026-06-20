import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FAQAccordion from "@/components/ui/FAQAccordion";
import { FAQS } from "@/data/content";

export default function FAQ() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Got Questions?"
        title="Frequently Asked Questions"
        description="Everything you need to know before booking your shoot."
      />
      <FAQAccordion items={FAQS} />
    </Section>
  );
}
