import Homee from "@/public/hero.png";
import Navbar from '@/components/Navbar';
import Hero from "@/components/Hero";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300 space-y-10">
      <Navbar />
      <section
        id='home'
        className="w-full min-h-[900px] bg-[var(--home-gradient-start)] rounded-xl overflow-hidden shadow-lg animate-slide-in-right"
        style={{
          backgroundImage: `linear-gradient(to right, var(--home-gradient-start), var(--home-gradient-end)), url('${Homee.src}')`
        }}
      >
        <div className="relative min-h-screen">
          <Image
            src={Homee}
            alt="Royal Palm Resort Background"
            fill
            priority
            className="object-cover z-0"
            quality={100}
          />
          <Hero />
        </div>
      </section>
    </main>
    
  );
}