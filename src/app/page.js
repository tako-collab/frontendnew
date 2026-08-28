import AnimatedBackground from "@/components/AnimatedBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { ProductGrid } from "@/components/ProductCard";
import AnimatedSection from "@/components/AnimatedSection";
import StickyStackSection from "@/components/StickyStackSection";
import { ScrollReveal, TextReveal } from "@/components/ScrollReveal";
import { ArrowRight, Truck, Shield, Sparkles, Flame, TrendingUp } from "lucide-react";
import Link from "next/link";

const flashSaleProducts = [
  {
    id: 101,
    name: "Classic Acetate Frame",
    price: 1890,
    originalPrice: 2890,
    discount: 34,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80",
    sold: 78,
    total: 100,
    rating: 4.8,
  },
  {
    id: 102,
    name: "Aviator Gold Sunglasses",
    price: 2490,
    originalPrice: 3200,
    discount: 22,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80",
    sold: 45,
    total: 60,
    rating: 4.9,
  },
  {
    id: 103,
    name: "Minimalist Titanium Glasses",
    price: 3190,
    originalPrice: 4490,
    discount: 29,
    image: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=600&q=80",
    sold: 92,
    total: 120,
    rating: 4.7,
  },
  {
    id: 104,
    name: "Retro Round Blue-Light Block",
    price: 1290,
    originalPrice: 1990,
    discount: 35,
    image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=600&q=80",
    sold: 156,
    total: 200,
    rating: 4.6,
  },
];

const howItWorksSteps = [
  {
    title: "เลือกรอบแว่นที่คุณชอบ",
    description: "ค้นหากรอบแว่นตาแฟชั่น และแว่นกันแดดที่เข้ากับรูปหน้าและสไตล์ของคุณ",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=1200&q=80",
  },
  {
    title: "เลือกเลนส์ที่ต้องการ",
    description: "รองรับทั้งเลนส์สายตา, เลนส์กรองแสงสีฟ้า (Blue Cut) และเลนส์ปรับแสงอัตโนมัติ (Auto)",
    image: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=1200&q=80",
  },
  {
    title: "จัดส่งเร็ว รับประกันอุ่นใจ",
    description: "ส่งฟรีทั่วประเทศ พร้อมรับประกันสินค้าและการดูแลตลอดการใช้งาน 1 ปีเต็ม",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1200&q=80",
    cta: { label: "ช้อปเลยตอนนี้", href: "/service" },
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <AnimatedBackground />
      <Navbar />
      <Hero />

      {/* Categories Section */}
      <section className="py-6 lg:py-8 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-stone/70 backdrop-blur-sm" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { name: "แว่นสายตา", count: 48, image: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=600&q=80" },
              { name: "แว่นกันแดด", count: 32, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80" },
              { name: "แว่นกรองแสง", count: 24, image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=600&q=80" },
              { name: "อุปกรณ์ & กล่องแว่น", count: 16, image: "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&q=80" },
            ].map((cat, i) => (
              <AnimatedSection key={cat.name} delay={i * 0.1}>
                <Link href="/service" className="group block relative aspect-[4/3] rounded-2xl overflow-hidden">
                  <img src={cat.image} alt={cat.name} className="h-full w-full object-cover transition-transform duration-700 ease-expo-out group-hover:scale-105" />
                  <div className="absolute inset-0 bg-stone/30 group-hover:bg-stone/40 transition-colors duration-300" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                    <h3 className="font-serif text-lg sm:text-xl text-cream mb-1">{cat.name}</h3>
                    <p className="text-xs text-cream/70">{cat.count} รายการ</p>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Flash Sale Section */}
      <section className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="bg-gradient-to-r from-stone to-stone-light rounded-3xl p-8 sm:p-12 lg:p-16 text-cream relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
                <img src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=1200&q=80" alt="" className="h-full w-full object-cover" />
              </div>
              <div className="relative z-10 max-w-2xl">
                <div className="inline-flex items-center gap-2 bg-accent/20 text-accent text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-6">
                  <Flame size={14} />
                  Flash Sale ข้อเสนอพิเศษ
                </div>
                <TextReveal as="h2" className="font-serif text-3xl md:text-5xl text-cream mb-4">
                  ลดสูงสุดถึง 40%
                </TextReveal>
                <p className="text-cream/80 mb-8 max-w-lg">
                  สินค้าราคาพิเศษเฉพาะช่วงเวลานี้เท่านั้น กรอบแว่นแบรนด์ดังและแว่นกันแดดทรงยอดฮิต มีจำนวนจำกัด
                </p>
                <Link href="/service" className="btn-white pill-btn">
                  <span>ดูสินค้า Flash Sale <ArrowRight size={16} /></span>
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8 bg-stone/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-cream/60 mb-3">Featured Collection</p>
                <TextReveal as="h2" className="font-serif text-3xl md:text-4xl text-cream">
                  สินค้ามาใหม่ล่าสุด
                </TextReveal>
              </div>
              <Link href="/service" className="inline-flex items-center gap-2 text-sm font-medium text-cream/80 hover:text-cream transition-colors">
                ดูทั้งหมด <ArrowRight size={16} />
              </Link>
            </div>
          </AnimatedSection>

          <ProductGrid />
        </div>
      </section>

      {/* Trending / Popular Section */}
      <section className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-stone/90 backdrop-blur-sm" />
        <div className="max-w-7xl mx-auto relative z-10">
          <AnimatedSection className="mb-10">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={18} className="text-accent" />
              <p className="font-mono text-xs uppercase tracking-widest text-cream/60">Trending Now</p>
            </div>
            <TextReveal as="h2" className="font-serif text-3xl md:text-4xl text-cream">
              แว่นตายอดนิยม
            </TextReveal>
          </AnimatedSection>
          <div className="rounded-3xl border border-accent/20 bg-gradient-to-br from-beige/10 via-stone/40 to-stone/60 p-4 sm:p-6 shadow-xl shadow-black/20">
            <ProductGrid
              products={[
                { id: 201, name: "Classic Acetate Pro", category: "แว่นสายตา", price: 2490, originalPrice: 2990, discount: 17, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80", tag: "Hot", rating: 4.8, sold: 520 },
                { id: 202, name: "Aviator Gold Sunglasses", category: "แว่นกันแดด", price: 3200, originalPrice: null, discount: null, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80", tag: "Best Seller", rating: 4.9, sold: 389 },
                { id: 203, name: "Titanium Round Light", category: "แว่นกรองแสง", price: 1890, originalPrice: 2290, discount: 17, image: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=800&q=80", tag: null, rating: 4.7, sold: 156 },
                { id: 204, name: "Modern Square Matte", category: "แว่นสายตา", price: 2990, originalPrice: 3490, discount: 14, image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&q=80", tag: "Sale", rating: 4.6, sold: 234 },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Sticky Stack How-It-Works */}
      <StickyStackSection steps={howItWorksSteps} />

      {/* Features Showcase */}
      <section className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8 bg-stone/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Truck, title: "จัดส่งฟรีทั่วไทย", desc: "เมื่อซื้อสินค้าครบ 1,000 บาทขึ้นไป" },
              { icon: Shield, title: "รับประกันสินค้า 1 ปี", desc: "รับประกันกรอบและเลนส์คุณภาพมาตรฐาน" },
              { icon: Sparkles, title: "วัดสายตาโดยผู้เชี่ยวชาญ", desc: "ให้คำปรึกษาและตัดเลนส์ตรงตามค่าสายตา" },
            ].map((feature, i) => (
              <AnimatedSection key={feature.title} delay={i * 0.15} className="text-center p-8 rounded-2xl bg-cream/5 border border-cream/10">
                <feature.icon size={32} className="text-accent mx-auto mb-4" strokeWidth={1.5} />
                <h3 className="font-serif text-lg text-cream mb-2">{feature.title}</h3>
                <p className="text-sm text-cream/60">{feature.desc}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer Section */}
      <section className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8 bg-stone text-cream">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <TextReveal as="h2" className="font-serif text-3xl md:text-5xl text-cream mb-6">
              ค้นพบแว่นตาที่ใช่สำหรับคุณ
            </TextReveal>
            <p className="text-cream/80 mb-10 max-w-lg mx-auto">
              เสริมบุคลิกและปกป้องสายตาของคุณด้วยแว่นตาคุณภาพสูง สวมใส่สบาย ออกแบบมาเพื่อทุกไลฟ์สไตล์
            </p>
            <Link href="/register" className="btn-white pill-btn">
              <span>เริ่มต้นใช้งาน</span>
            </Link>
          </AnimatedSection>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}