/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { 
  MapPin, 
  Navigation, 
  ShoppingBag, 
  Instagram, 
  Star, 
  Flame, 
  Leaf, 
  BadgeDollarSign, 
  Zap, 
  ChevronRight, 
  Clock, 
  Phone,
  Menu as MenuIcon,
  X
} from "lucide-react";
import { useState, useEffect } from "react";
import { BRAND_INFO, SIGNATURE_DISHES, WHY_CHOOSE_US, TESTIMONIALS } from "./constants";

const IconMap: Record<string, any> = {
  Flame,
  Leaf,
  BadgeDollarSign,
  Zap
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-brand-white selection:bg-brand-red selection:text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-brand-white/95 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-6"}`}>
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className={`text-2xl font-bold tracking-tighter transition-colors ${scrolled ? "text-brand-black" : "text-white"}`}>
              {BRAND_INFO.name}
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {["招牌推薦", "品牌特色", "門市資訊", "線上點餐"].map((item) => (
              <a 
                key={item} 
                href={`#${item}`} 
                className={`text-sm font-medium transition-colors hover:text-brand-red ${scrolled ? "text-brand-black" : "text-white"}`}
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a 
              href={BRAND_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 bg-brand-red text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-red-700 transition-all active:scale-95"
            >
              <Navigation size={16} />
              立即導航
            </a>
            <button 
              className={`md:hidden p-2 ${scrolled ? "text-brand-black" : "text-white"}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 z-40 bg-brand-white pt-24 px-6 md:hidden"
        >
          <div className="flex flex-col gap-6 text-2xl font-bold">
            {["招牌推薦", "品牌特色", "門市資訊", "線上點餐"].map((item) => (
              <a key={item} href={`#${item}`} onClick={() => setIsMenuOpen(false)}>{item}</a>
            ))}
            <hr className="border-brand-black/10" />
            <a href={BRAND_INFO.googleMapsUrl} className="flex items-center justify-between text-brand-red">
              立即導航 <Navigation />
            </a>
            <a href={BRAND_INFO.uberEatsUrl} className="flex items-center justify-between text-green-600">
              線上點餐 <ShoppingBag />
            </a>
          </div>
        </motion.div>
      )}

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-brand-black">
        {/* Cinematic Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1551782450-a2132b4ba21d?q=80&w=2000&auto=format&fit=crop" 
            alt="Delicious Donburi" 
            className="w-full h-full object-cover opacity-60 scale-105 animate-pulse-slow"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-black/60 via-transparent to-brand-black/80" />
        </div>

        <motion.div 
          style={{ opacity }}
          className="relative z-10 text-center px-4 max-w-4xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tight text-balance">
              一口上癮的<span className="text-brand-red">日式丼飯</span>
            </h1>
            <p className="text-lg md:text-2xl text-brand-white/90 mb-10 font-medium tracking-wide">
              現點現做｜高CP值｜士林人氣首選
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href={BRAND_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-brand-red text-white px-10 py-5 rounded-full text-xl font-black hover:bg-red-700 hover:scale-105 transition-all shadow-xl shadow-brand-red/20 active:scale-95 group"
              >
                <Navigation className="group-hover:animate-bounce" />
                立即導航
              </a>
              <a 
                href={BRAND_INFO.uberEatsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white text-brand-black px-10 py-5 rounded-full text-xl font-black hover:bg-brand-white hover:scale-105 transition-all shadow-xl active:scale-95"
              >
                <ShoppingBag />
                線上點餐
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Social Proof Bar */}
      <section className="bg-brand-black py-8 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center md:justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <div className="flex text-brand-gold">
              {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={20} />)}
            </div>
            <span className="text-white font-bold text-lg">Google {BRAND_INFO.rating} ★ ({BRAND_INFO.reviewCount}+ 則評論)</span>
          </div>
          <div className="flex gap-8 text-white/60 font-medium text-sm md:text-base">
            <span>“士林在地人氣丼飯”</span>
            <span>“回訪率超高”</span>
            <span className="hidden sm:inline">“份量誠意十足”</span>
          </div>
        </div>
      </section>

      {/* Signature Dishes */}
      <section id="招牌推薦" className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4">職人推薦招牌</h2>
          <p className="text-brand-black/60 text-lg">嚴選食材，每一口都是驚喜</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SIGNATURE_DISHES.map((dish, idx) => (
            <motion.div 
              key={dish.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={dish.image} 
                  alt={dish.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-brand-red text-white text-xs font-bold px-3 py-1 rounded-full">
                  {dish.tag}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold">{dish.name}</h3>
                  <span className="text-brand-red font-black text-lg">NT$ {dish.price}</span>
                </div>
                <p className="text-brand-black/60 text-sm leading-relaxed mb-6">
                  {dish.description}
                </p>
                <a 
                  href={BRAND_INFO.uberEatsUrl}
                  className="w-full flex items-center justify-center gap-2 border-2 border-brand-black py-3 rounded-xl font-bold hover:bg-brand-black hover:text-white transition-all"
                >
                  立即點餐 <ChevronRight size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="品牌特色" className="py-24 bg-brand-black text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
                為什麼大家都選<br /><span className="text-brand-red">{BRAND_INFO.name}</span>？
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {WHY_CHOOSE_US.map((item) => {
                  const Icon = IconMap[item.icon];
                  return (
                    <div key={item.title} className="flex flex-col gap-3">
                      <div className="w-12 h-12 bg-brand-red/20 rounded-2xl flex items-center justify-center text-brand-red">
                        <Icon size={24} />
                      </div>
                      <h3 className="text-xl font-bold">{item.title}</h3>
                      <p className="text-white/60 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=1000&auto=format&fit=crop" 
                  alt="Cooking process" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-brand-red p-8 rounded-3xl shadow-2xl hidden md:block">
                <p className="text-3xl font-black mb-1">100%</p>
                <p className="text-sm font-bold opacity-80">職人手作精神</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Immersive Appetite Section */}
      <section className="h-[60vh] relative flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1591814468924-cafb5d1232e1?q=80&w=2000&auto=format&fit=crop" 
          alt="Sizzling meat" 
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-brand-black/40 backdrop-blur-[2px]" />
        <div className="relative z-10 text-center px-4">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 drop-shadow-2xl">
            視覺與味覺的雙重饗宴
          </h2>
          <p className="text-xl text-white/90 font-medium mb-8">每一口炙燒，都是對美味的極致追求</p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-brand-black px-8 py-4 rounded-full font-black text-lg shadow-2xl"
          >
            觀看職人料理過程
          </motion.button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 bg-brand-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-16">顧客真實好評</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-brand-black/5">
                <div className="flex text-brand-gold mb-4">
                  {[...Array(t.stars)].map((_, j) => <Star key={j} fill="currentColor" size={16} />)}
                </div>
                <p className="text-brand-black/80 italic mb-6">“{t.comment}”</p>
                <p className="font-bold text-sm">— {t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Access */}
      <section id="門市資訊" className="py-24 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="rounded-3xl overflow-hidden h-[400px] shadow-xl border-4 border-white">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3613.0465241773!2d121.5283!3d25.1065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3442ae8494793617%3A0x7d67f967f40959f6!2zMTEw5Y-w5YyX5biC5aOr5p6X5Y2A5b636KGM5p2x6Lev!5e0!3m2!1szh-TW!2stw!4v1711700000000!5m2!1szh-TW!2stw" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          <div className="flex flex-col gap-8">
            <h2 className="text-4xl font-black">門市資訊</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-brand-red/10 p-3 rounded-xl text-brand-red">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="font-bold text-lg">地址</p>
                  <p className="text-brand-black/60">{BRAND_INFO.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-brand-red/10 p-3 rounded-xl text-brand-red">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="font-bold text-lg">營業時間</p>
                  <p className="text-brand-black/60">每日 11:30 - 14:30 | 17:00 - 21:00</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-brand-red/10 p-3 rounded-xl text-brand-red">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="font-bold text-lg">電話</p>
                  <p className="text-brand-black/60">{BRAND_INFO.phone}</p>
                </div>
              </div>
            </div>
            <a 
              href={BRAND_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-brand-black text-white py-5 rounded-2xl text-xl font-bold hover:bg-brand-red transition-all"
            >
              <Navigation /> 立即導航前往
            </a>
          </div>
        </div>
      </section>

      {/* Delivery & Social */}
      <section id="線上點餐" className="py-24 bg-brand-white border-t border-brand-black/5">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black mb-12">不想出門？外送也很好吃</h2>
          <div className="flex flex-wrap justify-center gap-8 mb-16">
            <a 
              href={BRAND_INFO.uberEatsUrl}
              className="flex items-center gap-4 bg-white px-8 py-4 rounded-2xl shadow-md hover:shadow-xl transition-all border border-green-100 group"
            >
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">U</div>
              <span className="font-bold text-lg group-hover:text-green-600">Uber Eats</span>
            </a>
            <a 
              href={BRAND_INFO.foodpandaUrl}
              className="flex items-center gap-4 bg-white px-8 py-4 rounded-2xl shadow-md hover:shadow-xl transition-all border border-pink-100 group"
            >
              <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold">P</div>
              <span className="font-bold text-lg group-hover:text-pink-600">Foodpanda</span>
            </a>
          </div>

          <div className="max-w-2xl mx-auto bg-brand-black text-white p-12 rounded-[3rem] relative overflow-hidden">
            <div className="relative z-10">
              <Instagram className="mx-auto mb-6 text-brand-red" size={48} />
              <h3 className="text-3xl font-black mb-4">追蹤我們的日常</h3>
              <p className="text-white/60 mb-8">最新優惠、限定菜單、職人日常，都在 Instagram</p>
              <a 
                href={BRAND_INFO.instagramUrl}
                className="inline-flex items-center gap-2 bg-brand-red px-8 py-4 rounded-full font-bold hover:bg-red-700 transition-all"
              >
                <Instagram size={20} /> 立即追蹤
              </a>
            </div>
            {/* Decorative circles */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-red/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-red/10 rounded-full blur-3xl" />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-brand-red text-white text-center px-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-7xl font-black mb-8">現在就來吃一碗</h2>
          <p className="text-xl md:text-2xl mb-12 opacity-90">士林區最溫暖的日式味道，等您來品嚐</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href={BRAND_INFO.googleMapsUrl}
              className="w-full sm:w-auto bg-white text-brand-red px-12 py-6 rounded-full text-2xl font-black shadow-2xl hover:scale-105 transition-all"
            >
              立即導航
            </a>
            <a 
              href={BRAND_INFO.uberEatsUrl}
              className="w-full sm:w-auto bg-brand-black text-white px-12 py-6 rounded-full text-2xl font-black shadow-2xl hover:scale-105 transition-all"
            >
              線上點餐
            </a>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-black text-white/40 py-12 px-4 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <p className="text-white font-bold text-xl mb-2">{BRAND_INFO.name}</p>
            <p className="text-sm">© 2024 {BRAND_INFO.name}. All rights reserved.</p>
          </div>
          <div className="flex gap-8 text-sm">
            <a href="#" className="hover:text-white transition-colors">隱私權政策</a>
            <a href="#" className="hover:text-white transition-colors">服務條款</a>
            <a href="#" className="hover:text-white transition-colors">合作洽談</a>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile CTA Bar */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-brand-white/95 backdrop-blur-md border-t border-brand-black/5 p-4 z-50 flex gap-3">
        <a 
          href={BRAND_INFO.googleMapsUrl}
          className="flex-1 flex items-center justify-center gap-2 bg-brand-black text-white py-4 rounded-2xl font-bold text-lg active:scale-95 transition-all"
        >
          <Navigation size={20} /> 導航
        </a>
        <a 
          href={BRAND_INFO.uberEatsUrl}
          className="flex-1 flex items-center justify-center gap-2 bg-brand-red text-white py-4 rounded-2xl font-bold text-lg active:scale-95 transition-all"
        >
          <ShoppingBag size={20} /> 點餐
        </a>
      </div>

      {/* Floating Navigation Button (Desktop) */}
      <motion.a 
        href={BRAND_INFO.googleMapsUrl}
        initial={{ x: 100 }}
        animate={{ x: scrolled ? 0 : 100 }}
        className="hidden md:flex fixed bottom-8 right-8 z-50 items-center gap-3 bg-brand-red text-white px-6 py-4 rounded-full font-black shadow-2xl hover:scale-110 transition-all group"
      >
        <Navigation className="group-hover:animate-bounce" />
        立即前往
      </motion.a>
    </div>
  );
}
