import Hero from "@/app/src/components/Hero";
import Problem from "@/app/src/components/Problem";
import Solution from "@/app/src/components/Solution";
import Services from "@/app/src/components/Services";
import Contact from "@/app/src/components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Problem />
      <Solution />
      <Services />
      <Contact />
    </main>
  );
}
