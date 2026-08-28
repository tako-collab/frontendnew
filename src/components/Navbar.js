"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ShoppingCart, Menu, X, User, LogOut } from "lucide-react";
import { cn } from "@/utils/cn";

const navLinks = [
  { href: "/", label: "หน้าแรก" },
  { href: "/service", label: "สินค้าทั้งหมด" },
  { href: "/about", label: "เกี่ยวกับเรา" },
  { href: "/contact", label: "ติดต่อเรา" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [token, setToken] = useState(null); // 1. กำหนด state สำหรับเก็บ token

  // 2. ดึง token จาก localStorage เมื่อ Component ทำงาน
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    setToken(storedToken);

    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 3. ฟังก์ชันสำหรับ Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    window.location.href = "/";
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-expo-out border-b border-stone/5",
        isScrolled ? "bg-background/90 backdrop-blur-md" : "bg-background/60"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="font-serif text-xl lg:text-2xl font-bold tracking-tight text-stone shrink-0">
            Namilu
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-stone/80 hover:text-stone transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Search & Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="ค้นหากรอบแว่น, เลนส์..."
                className="w-64 h-10 pl-10 pr-4 rounded-full bg-stone/10 border border-stone/10 text-sm text-stone placeholder:text-stone/50 focus:outline-none focus:border-stone/20 focus:bg-stone/15 transition-all"
              />
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone/50 pointer-events-none" />
            </div>

            {/* 4. สลับแสดงผล ปุ่ม Logout / Login บน Desktop */}
            {token ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut size={18} />
                Logout
              </button>
            ) : (
              <div className="flex items-center gap-3 text-sm font-medium">
                <Link href="/register" className="text-stone/70 hover:text-stone transition-colors">
                  สมัครสมาชิก
                </Link>
                <Link href="/login" className="p-2 text-stone/70 hover:text-stone transition-colors" aria-label="Account">
                  <User size={20} />
                </Link>
              </div>
            )}

            <Link href="/service" className="p-2 text-stone/70 hover:text-stone transition-colors relative" aria-label="Cart">
              <ShoppingCart size={20} />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-accent text-white text-[10px] font-bold rounded-full flex items-center justify-center">3</span>
            </Link>
          </div>

          {/* Mobile Actions & Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <Link href="/service" className="p-2 text-stone/70 hover:text-stone transition-colors relative" aria-label="Cart">
              <ShoppingCart size={20} />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-accent text-white text-[10px] font-bold rounded-full flex items-center justify-center">3</span>
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center justify-center w-10 h-10 text-stone/80 hover:text-stone"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden bg-background border-t border-stone/5 shadow-lg">
          <div className="px-4 py-4">
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="ค้นหากรอบแว่น, เลนส์..."
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-stone/10 border border-stone/10 text-sm text-stone placeholder:text-stone/50 focus:outline-none focus:border-stone/20"
              />
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone/50 pointer-events-none" />
            </div>
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-stone/80 hover:bg-stone/10 rounded-xl transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="h-px bg-stone/10 my-2" />

              {/* 5. สลับแสดงผล ปุ่ม Logout / Login บน Mobile Drawer */}
              {token ? (
                <button
                  onClick={() => {
                    setIsOpen(false);
                    handleLogout();
                  }}
                  className="w-full text-left px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors flex items-center gap-2"
                >
                  <LogOut size={16} /> ออกจากระบบ (Logout)
                </button>
              ) : (
                <>
                  <Link
                    href="/register"
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-3 text-sm font-medium text-stone/80 hover:bg-stone/10 rounded-xl transition-colors"
                  >
                    สมัครสมาชิก
                  </Link>
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-3 text-sm font-medium text-stone/80 hover:bg-stone/10 rounded-xl transition-colors flex items-center gap-2"
                  >
                    <User size={16} /> เข้าสู่ระบบ
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}