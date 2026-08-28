"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import { ScrollReveal, TextReveal } from "@/components/ScrollReveal";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import ImageWithFallback from "@/components/ImageWithFallback";
import AnimatedBackground from "@/components/AnimatedBackground";

export const dynamic = "force-dynamic";

const services = [
  {
    title: "ตรวจวัดสายตาอย่างละเอียด",
    description: "บริการตรวจวัดสายตาด้วยเครื่องมือทันสมัย โดยผู้เชี่ยวชาญด้านสายตา พร้อมวิเคราะห์พฤติกรรมการใช้สายตาประจำวัน",
    price: "เริ่มต้น ฿0 (ฟรีเมื่อตัดเลนส์)",
    image: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=800&q=80",
    features: ["วัดสายตาด้วยระบบดิจิทัล 3D", "ประเมินสุขภาพตาเบื้องต้น", "คำแนะนำในการเลือกเลนส์เฉพาะบุคคล"],
  },
  {
    title: "ตัดประกอบเลนส์เฉพาะบุคคล",
    description: "บริการประกอบเลนส์สายตา เลนส์กรองแสง และเลนส์โปรเกรสซีฟคุณภาพสูง พอดีกับกรอบแว่นที่คุณเลือกอย่างแม่นยำ",
    price: "เริ่มต้น ฿1,200",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80",
    features: ["รองรับเลนส์ทุกชนิด (Blue Cut, Auto, Progressive)", "ประกอบด้วยเครื่องมือความละเอียดสูง", "รับประกันความคมชัด 100%"],
  },
  {
    title: "ซ่อมบำรุง & ดัดปรับทรงแว่น",
    description: "บริการซ่อมแซมแว่นตา เปลี่ยนน็อต อะไหล่ แป้นจมูก และดัดทรงแว่นให้กระชับเข้ากับใบหน้าเพื่อความสบายสูงสุด",
    price: "เริ่มต้น ฿150 (ฟรีบริการหลังการขาย)",
    image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&q=80",
    features: ["บริการดัดปรับทรงให้เข้ากับรูปหน้า", "เปลี่ยนอะไหล่และแป้นจมูกฟรี 1 ปี", "ทำความสะอาดด้วยระบบอัลตราโซนิก"],
  },
];

export default function Service() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <AnimatedBackground />
      <Navbar />

      {/* Hero Header Section */}
      <section className="relative h-[60vh] lg:h-[70vh] overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=2400&q=80"
          alt="Eyewear Services"
          className="h-full w-full object-cover"
          fallbackClassName="h-full w-full"
        />
        <div className="absolute inset-0 bg-stone/60" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-6">
            <AnimatedSection>
              <p className="font-mono text-xs uppercase tracking-widest text-cream/80 mb-4">What We Offer</p>
              <TextReveal as="h1" className="font-serif text-4xl md:text-6xl lg:text-7xl text-cream">
                บริการของเรา
              </TextReveal>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Main Services List */}
      <section className="py-24 lg:py-32 px-6 lg:px-24 relative">
        <div className="absolute inset-0 bg-stone/70 backdrop-blur-sm" />
        <div className="max-w-7xl mx-auto relative z-10">
          <AnimatedSection className="text-center mb-16">
            <TextReveal as="h2" className="font-serif text-3xl md:text-5xl text-cream mb-6">
              ดูแลทุกรายละเอียดเพื่อการมองเห็นที่ดีที่สุดของคุณ
            </TextReveal>
            <p className="text-cream/80 max-w-2xl mx-auto">
              ตั้งแต่การตรวจวัดสายตา เลือกเลนส์ จนถึงการดูแลหลังการขายโดยผู้เชี่ยวชาญด้านแว่นตาโดยเฉพาะ
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <AnimatedSection key={service.title} delay={i * 0.15}>
                <div className="group h-full flex flex-col rounded-3xl overflow-hidden border border-stone-200 bg-white hover:shadow-xl transition-shadow duration-500">
                  <div className="aspect-[4/3] overflow-hidden">
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-expo-out group-hover:scale-105"
                      fallbackClassName="h-full w-full"
                    />
                  </div>
                  <div className="flex-1 p-8 flex flex-col">
                    <h3 className="font-serif text-2xl text-stone mb-2">{service.title}</h3>
                    <p className="text-stone/70 text-sm leading-relaxed mb-4">{service.description}</p>
                    <p className="font-mono text-xs text-grey mb-6">{service.price}</p>
                    <ul className="space-y-2 mb-8 flex-1">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-stone/80">
                          <CheckCircle2 size={16} className="text-accent flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-medium text-stone hover:gap-3 transition-all">
                      สอบถามเพิ่มเติม / จองคิว <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32 px-6 lg:px-24 bg-stone/80 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection className="text-center">
            <TextReveal as="h2" className="font-serif text-3xl md:text-5xl text-cream mb-6">
              พร้อมที่จะเลือกแว่นตาคู่ใหม่ของคุณหรือยัง?
            </TextReveal>
            <p className="text-cream/80 mb-10 max-w-lg mx-auto">
              รับคำปรึกษาและนัดหมายตรวจวัดสายตากับผู้เชี่ยวชาญได้ฟรี โดยไม่มีค่าใช้จ่ายแอบแฝง
            </p>
            <Link href="/contact" className="btn-white pill-btn">
              <span>นัดหมายตรวจวัดสายตา</span>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </main>
  );
}