import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { ExperienceSection } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { LeadershipSection } from "@/components/sections/leadership";
import { PublicationSection } from "@/components/sections/publication";
import { SelectedWork } from "@/components/sections/selected-work";
import { Toolkit } from "@/components/sections/toolkit";

export default function Home() {
  return (
    <>
      <Hero />
      <ExperienceSection />
      <SelectedWork />
      <About />
      <Toolkit />
      <PublicationSection />
      <LeadershipSection />
      <Contact />
    </>
  );
}
