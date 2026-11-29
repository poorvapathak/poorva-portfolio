import { ExperienceList } from "@/components/experience/experience-list";
import { Section } from "@/components/ui/section";
import { experience } from "@/lib/content";

export function ExperienceSection() {
  return (
    <Section
      id="experience"
      label="Experience"
      title="Where I've worked."
      intro="Four roles across pricing analytics, product analytics, full-stack AI and data operations. Open a role to see the numbers behind it."
    >
      <ExperienceList jobs={experience} />
    </Section>
  );
}
