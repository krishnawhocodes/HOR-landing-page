import Contact from "@/components/Contact";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Products from "@/components/Products";
import Services from "@/components/Services";

// Five sections: who we are, what we do, what we make, how it works, contact.
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Products />
        <Process />
        <Contact />
      </main>
    </>
  );
}
