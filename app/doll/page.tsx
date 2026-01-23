
"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Check, Star, Globe, ChevronDown, ChevronUp, Plus, Minus, ShoppingBag } from "lucide-react"
import { content } from "./content"
import { cn } from "@/lib/utils"

export default function DollPage() {
  const [lang, setLang] = useState<"en" | "jp">("en")
  const [selectedColor, setSelectedColor] = useState<"black" | "silver" | "gold" | "blue" | "darkblue">("black")
  const [quantity, setQuantity] = useState(1)
  const [activeImageIndex, setActiveImageIndex] = useState(0)

  const text = content[lang] // Derived text based on language

  // Images mapping
  const images = {
    black: [
      "/doll-charm/black-front.png",
      "/doll-charm/black-closeup.png",
      "/doll-charm/black-lifestyle.png"
    ],
    silver: [
      "/doll-charm/silver-front.png",
      "/doll-charm/silver-closeup.png",
      "/doll-charm/silver-angle.png"
    ],
    gold: [
      "/doll-charm/gold-front.png",
      "/doll-charm/gold-closeup.png",
      "/doll-charm/gold-angle.png"
    ],
    blue: [
      "/doll-charm/blue-front.png",
      "/doll-charm/blue-closeup.png",
      "/doll-charm/blue-lifestyle.png"
    ],
    darkblue: [
      "/doll-charm/darkblue-front.png",
      "/doll-charm/darkblue-closeup.png",
      "/doll-charm/darkblue-angle.png"
    ]
  }

  const currentImages = images[selectedColor]

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans pb-32 md:pb-0">

      {/* Navbar / Lang Switch */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 py-3 flex justify-between items-center">
        <div className="font-bold text-xl tracking-tighter">RV</div>
        <button
          onClick={() => setLang(l => l === 'en' ? 'jp' : 'en')}
          className="flex items-center gap-2 text-sm font-medium hover:bg-gray-100 px-3 py-1.5 rounded-full transition-colors"
        >
          <Globe className="w-4 h-4" />
          {lang === 'en' ? 'JP' : 'EN'}
        </button>
      </nav>

      <main className="max-w-7xl mx-auto md:pt-10">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16">

          {/* Left: Image Gallery */}
          <div className="space-y-4 px-0 md:px-8">
            <div className="relative aspect-square bg-[#F5F5F7] overflow-hidden md:rounded-2xl">
              <Image
                src={currentImages[activeImageIndex] || currentImages[0]}
                alt="Doll Charm"
                fill
                className="object-cover object-center"
                priority
              />
              {/* Image Indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {currentImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImageIndex(i)}
                    className={cn(
                      "w-2 h-2 rounded-full transition-all",
                      i === activeImageIndex ? "bg-black w-4" : "bg-gray-300"
                    )}
                  />
                ))}
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2 px-4 md:px-0">
              {currentImages.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImageIndex(i)}
                  className={cn(
                    "relative aspect-square rounded-lg overflow-hidden border-2",
                    i === activeImageIndex ? "border-black" : "border-transparent"
                  )}
                >
                  <Image src={img} alt={`View ${i}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Details */}
          <div className="px-4 md:pr-8 py-4 space-y-6">
            <div>
              <span className="inline-block bg-black text-white text-xs px-2 py-1 mb-2 font-bold tracking-widest uppercase">
                {text.hero.eyebrow}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">{text.hero.title}</h1>
              <div className="flex items-center gap-2 text-sm text-yellow-500 mb-4">
                <div className="flex"><Star className="fill-current w-4 h-4" /><Star className="fill-current w-4 h-4" /><Star className="fill-current w-4 h-4" /><Star className="fill-current w-4 h-4" /><Star className="fill-current w-4 h-4" /></div>
                <span className="text-gray-500 underline">(128 reviews)</span>
              </div>
              <p className="text-2xl font-medium">$45.00</p>
            </div>

            <div className="bg-orange-50 border border-orange-100 p-3 rounded-lg text-orange-800 text-sm font-medium">
              🔥 {text.hero.sale}
            </div>

            <p className="text-gray-600 leading-relaxed">
              {text.hero.subtitle}
            </p>

            {/* Color Selector */}
            <div>
              <label className="text-sm font-medium text-gray-900 block mb-3">Color: <span className="text-gray-500 capitalize">{selectedColor}</span></label>
              <div className="flex gap-3">
                <button
                  onClick={() => { setSelectedColor('black'); setActiveImageIndex(0); }}
                  className={cn("w-12 h-12 rounded-full border-2 bg-black shadow-sm", selectedColor === 'black' ? "border-black ring-2 ring-black ring-offset-2" : "border-transparent")}
                  aria-label="Select Black"
                />
                <button
                  onClick={() => { setSelectedColor('silver'); setActiveImageIndex(0); }}
                  className={cn("w-12 h-12 rounded-full border-2 bg-gray-300 shadow-sm", selectedColor === 'silver' ? "border-gray-400 ring-2 ring-gray-400 ring-offset-2" : "border-transparent")}
                  aria-label="Select Silver"
                />
                <button
                  onClick={() => { setSelectedColor('gold'); setActiveImageIndex(0); }}
                  className={cn("w-12 h-12 rounded-full border-2 bg-[#D4AF37] shadow-sm", selectedColor === 'gold' ? "border-[#D4AF37] ring-2 ring-[#D4AF37] ring-offset-2" : "border-transparent")}
                  aria-label="Select Gold"
                />
                <button
                  onClick={() => { setSelectedColor('blue'); setActiveImageIndex(0); }}
                  className={cn("w-12 h-12 rounded-full border-2 bg-[#93C5FD] shadow-sm", selectedColor === 'blue' ? "border-[#93C5FD] ring-2 ring-[#93C5FD] ring-offset-2" : "border-transparent")}
                  aria-label="Select Blue"
                />
                <button
                  onClick={() => { setSelectedColor('darkblue'); setActiveImageIndex(0); }}
                  className={cn("w-12 h-12 rounded-full border-2 bg-[#1E3A8A] shadow-sm", selectedColor === 'darkblue' ? "border-[#1E3A8A] ring-2 ring-[#1E3A8A] ring-offset-2" : "border-transparent")}
                  aria-label="Select Dark Blue"
                />
              </div>
            </div>

            {/* Quantity & CTA */}
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-gray-50"><Minus className="w-4 h-4" /></button>
                  <span className="w-8 text-center">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-gray-50"><Plus className="w-4 h-4" /></button>
                </div>
                <button className="flex-1 bg-black text-white h-12 rounded-lg font-bold shadow-lg hover:bg-gray-800 transition-all flex items-center justify-center gap-2 text-lg animate-shimmer bg-[linear-gradient(110deg,#000000,45%,#333333,55%,#000000)] bg-[length:200%_100%]">
                  <ShoppingBag className="w-5 h-5" />
                  {text.hero.cta}
                </button>
              </div>
              <p className="text-xs text-center text-gray-500">
                {lang === 'jp' ? '30日間返金保証 • 送料無料' : '30-Day Money Back Guarantee • Free Shipping'}
              </p>
            </div>

            {/* Features List */}
            <div className="pt-8 space-y-4">
              {text.features.items.map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1 bg-gray-100 p-1.5 rounded-full h-fit">
                    <Check className="w-4 h-4 text-gray-900" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{item.title}</h3>
                    <p className="text-gray-600 text-sm mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Deep Dive / Content */}
        <div className="max-w-3xl mx-auto px-4 py-16 md:py-24 space-y-16">

          {/* Reviews */}
          <section>
            <h2 className="text-2xl font-bold text-center mb-8">{text.reviews.title}</h2>
            <div className="grid gap-6">
              {text.reviews.items.map((review, i) => (
                <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <div className="flex gap-1 text-yellow-500 mb-2">
                    {[...Array(review.rating)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-gray-800 font-medium mb-4">"{review.text}"</p>
                  <p className="text-gray-400 text-sm">- {review.name}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Specs */}
          <section className="bg-gray-100 rounded-2xl p-8">
            <h3 className="text-lg font-bold mb-4">{text.specs.title}</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>• {text.specs.material}</li>
              <li>• {text.specs.size}</li>
              <li>• {text.specs.weight}</li>
            </ul>
          </section>

          {/* FAQ */}
          <section>
            <h2 className="text-2xl font-bold text-center mb-8">{text.faq.title}</h2>
            <div className="space-y-4">
              {text.faq.items.map((item, i) => (
                <details key={i} className="group bg-white rounded-lg border border-gray-200">
                  <summary className="flex justify-between items-center cursor-pointer p-4 font-medium text-gray-900">
                    {item.q}
                    <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="px-4 pb-4 text-gray-600 text-sm leading-relaxed">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </section>
        </div>

      </main>

      {/* Sticky Mobile CTA */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 z-40 pb-safe">
        <button className="w-full bg-black text-white h-12 rounded-lg font-bold shadow-lg flex items-center justify-center gap-2 text-lg">
          {text.hero.cta} - $45.00
        </button>
      </div>

    </div>
  )
}
