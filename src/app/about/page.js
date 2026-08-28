"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import { ScrollReveal, TextReveal } from "@/components/ScrollReveal";
import ImageWithFallback from "@/components/ImageWithFallback";
import AnimatedBackground from "@/components/AnimatedBackground";

export const dynamic = "force-dynamic";

export default function About() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <AnimatedBackground />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] lg:h-[70vh] overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=2400&q=80"
          alt="About Lumina Eyewear"
          className="h-full w-full object-cover"
          fallbackClassName="h-full w-full"
        />
        <div className="absolute inset-0 bg-stone/60" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-6">
            <AnimatedSection>
              <p className="font-mono text-xs uppercase tracking-widest text-cream/80 mb-4">Our Story</p>
              <TextReveal as="h1" className="font-serif text-4xl md:text-6xl lg:text-7xl text-cream">
                เกี่ยวกับ Lumina
              </TextReveal>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Brand Story & Philosophy */}
      <section className="py-24 lg:py-32 px-6 lg:px-24 relative">
        <div className="absolute inset-0 bg-stone/70 backdrop-blur-sm" />
        <div className="max-w-4xl mx-auto relative z-10">
          <AnimatedSection className="text-center mb-16">
            <TextReveal as="h2" className="font-serif text-3xl md:text-5xl text-cream mb-6">
              ความประณีตเพื่อการมองเห็นที่สมบูรณ์แบบ
            </TextReveal>
            <p className="text-cream/80 text-lg leading-relaxed">
              Lumina ถือกำเนิดขึ้นจากความตั้งใจที่จะรวม "แฟชั่นเหนือกาลเวลา" เข้ากับ "ศาสตร์แห่งการมองเห็น" 
              เราคัดสรรกรอบแว่นตาวัสดุพรีเมียม น้ำหนักเบา สวมใส่สบาย 
              พร้อมให้บริการตัดเลนส์สายตาที่แม่นยำเพื่อตอบโจทย์ทุกไลฟ์สไตล์อย่างลงตัว
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { num: "01", title: "Select", desc: "คัดสรรเฉพาะกรอบแว่นคุณภาพสูง จากวัสดุไทเทเนียม อะซีเตท และแบรนด์ชั้นนำระดับโลก" },
              { num: "02", title: "Craft", desc: "ตรวจวัดและประกอบเลนส์ด้วยความแม่นยำระดับไมครอน โดยนักทัศนเมตรีผู้เชี่ยวชาญ" },
              { num: "03", title: "Care", desc: "ดูแลหลังการขายอย่างต่อเนื่อง ทั้งบริการปรับดัดทรงแว่นและทำความสะอาดตลอดอายุการใช้งาน" },
            ].map((step, i) => (
              <AnimatedSection key={step.num} delay={i * 0.15}>
                <span className="font-mono text-xs text-cream/50 block mb-4">{step.num}</span>
                <h3 className="font-serif text-2xl text-cream mb-3">{step.title}</h3>
                <p className="text-cream/70 text-sm leading-relaxed">{step.desc}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 lg:py-32 px-6 lg:px-24 bg-stone text-cream">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <TextReveal as="h2" className="font-serif text-3xl md:text-5xl text-cream mb-6">
              ทีมงานผู้เชี่ยวชาญของเรา
            </TextReveal>
            <p className="text-cream/80 max-w-lg mx-auto">
              ทีมผู้เชี่ยวชาญด้านสายตาและสไตลิสต์แว่นตา พร้อมดูแลคุณอย่างใส่ใจในทุกรายละเอียด
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Dr. Elena Voss", role: "นักทัศนเมตรี (Optometrist)", img: "https://images.unsplash.com/photo-1594824813566-88855ce78961?w=600&q=80" },
              { name: "Marcus Chen", role: "Head of Frame Design", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80" },
              { name: "Sofia Reyes", role: "Eyewear Stylist", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80" },
              { name: "James Miller", role: "Master Lens Technician", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80" },
            ].map((person, i) => (
              <AnimatedSection key={person.name} delay={i * 0.1}>
                <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-4 bg-stone-200/20">
                  <ImageWithFallback
                    src={person.img}
                    alt={person.name}
                    className="h-full w-full object-cover"
                    fallbackClassName="h-full w-full"
                  />
                </div>
                <h3 className="font-medium text-cream">{person.name}</h3>
                <p className="text-sm text-cream/60">{person.role}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}