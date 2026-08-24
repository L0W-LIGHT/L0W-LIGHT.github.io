import { useEffect } from "react";
import { Hero } from "../sections/Hero";
import { Experience } from "../sections/Experience";
import { FeaturedProjects } from "../sections/FeaturedProjects";
import { CurrentlyBuildingSec } from "../sections/CurrentlyBuildingSec";
import { OtherProjects } from "../sections/OtherProjects";
import { HackathonsSec } from "../sections/HackathonsSec";
import { TechStack } from "../sections/TechStack";
import { EducationSec } from "../sections/EducationSec";
import { About } from "../sections/About";
import { Contact } from "../sections/Contact";
import { consumePendingScroll, scrollToId } from "../lib/anchor";

export function HomePage() {
  useEffect(() => {
    const id = consumePendingScroll();
    if (!id) return;
    const t = setTimeout(() => scrollToId(id), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <main>
      <Hero />
      <Experience />
      <FeaturedProjects />
      <CurrentlyBuildingSec />
      <OtherProjects />
      <HackathonsSec />
      <TechStack />
      <EducationSec />
      <About />
      <Contact />
    </main>
  );
}