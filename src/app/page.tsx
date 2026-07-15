import { Navbar, Footer } from "@/components/layout";
import { Hero, HowItWorks } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
      </main>
      <Footer />
    </>
  );
}
