import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Activities } from "@/components/sections/activities";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <main>
        {/* <Hero /> */}
        <About />
        <Projects />
        <Activities />
        <Contact />
      </main>
    </>
  );
}