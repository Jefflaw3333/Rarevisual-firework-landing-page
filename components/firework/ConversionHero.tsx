"use client"
import { useState } from 'react'
import Image from 'next/image'
import { productData } from '@/components/firework/data'
import { Star, Truck, ShieldCheck, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function ConversionHero() {
    const [activeImage, setActiveImage] = useState(productData.images[0])

    return (
        <section className="bg-white pb-12 pt-4 lg:pt-12 border-b border-gray-100">
            <div className="container px-4 mx-auto max-w-7xl">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">

                    {/* LEFT: Product Gallery (DTC Style - Big Image + Thumbnails) */}
                    <div className="space-y-4">
                        <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-gray-50 border border-gray-100">
                            <span className="absolute top-4 left-4 z-10 bg-black text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">
                                Best Seller
                            </span>
                            <Image
                                src={activeImage}
                                alt="Firework Pearl Adjustable Earrings - 3D Design"
                                fill
                                className="object-cover transition-opacity duration-300"
                                priority // Important for LCP
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                            {productData.images.slice(0, 4).map((img, i) => (
                                <div
                                    key={i}
                                    onClick={() => setActiveImage(img)}
                                    className={`relative aspect-square rounded-lg overflow-hidden border cursor-pointer transition-all hover:opacity-80 ${activeImage === img ? 'border-black ring-1 ring-black' : 'border-gray-200'}`}
                                >
                                    <Image
                                        src={img}
                                        alt={`View angle ${i + 1}`}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 1024px) 25vw, 15vw"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT: The "Buy Box" */}
                    <div className="flex flex-col pt-2 lg:pt-8">

                        {/* 1. Trusted Header */}
                        <div className="flex items-center gap-2 mb-4">
                            <div className="flex text-[#FFD700]">
                                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                            </div>
                            <span className="text-sm font-medium text-gray-600 underline">42 Verified Reviews</span>
                        </div>

                        {/* 2. Title & Price */}
                        <h1 className="font-sans font-bold text-3xl lg:text-4xl text-gray-900 mb-2">
                            Firework Pearl Adjustable Earrings
                        </h1>
                        <div className="flex items-baseline gap-3 mb-6">
                            <span className="text-2xl font-bold text-gray-900">$37.00</span>
                            <span className="text-lg text-gray-400 line-through">$55.00</span>
                            <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded">Save 32%</span>
                        </div>

                        {/* 3. Description (Bullet Points = Clarity) */}
                        <div className="prose prose-sm text-gray-600 mb-8">
                            <p className="mb-4">Ignite your look with a 3D wire structure that mimics exploding fireworks. Fully adjustable design allows you to customize the spread.</p>
                            <ul className="space-y-2 list-none pl-0">
                                <li className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 text-orange-500" />
                                    <span><strong>Adjustable Shape:</strong> Bend to fit your unique style.</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <ShieldCheck className="w-4 h-4 text-green-600" />
                                    <span><strong>Hypoallergenic:</strong> Premium alloy, safe for sensitive ears.</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <Truck className="w-4 h-4 text-blue-600" />
                                    <span><strong>Lightweight:</strong> Only 8g, wear comfortably all day.</span>
                                </li>
                            </ul>
                        </div>

                        {/* 4. Scarcity Banner */}
                        <div className="bg-orange-50 border border-orange-100 rounded-lg p-3 flex items-center gap-3 mb-6">
                            <div className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
                            </div>
                            <span className="text-sm font-medium text-orange-800">
                                Low Stock: Only 4 pairs left at this price.
                            </span>
                        </div>

                        {/* 5. Primary CTA */}
                        <div className="space-y-3 mb-8">
                            <Button asChild size="lg" className="w-full h-16 text-xl font-bold font-sans bg-black text-white hover:bg-gray-800 rounded-none uppercase tracking-[0.2em] shadow-xl transition-all hover:scale-[1.01]">
                                <Link href="https://rarevisual.com/cart/43976520794252:1">
                                    BUY NOW
                                </Link>
                            </Button>
                            <p className="text-center text-xs text-gray-400 mt-3">
                                Free Shipping & 30-Day Returns
                            </p>
                        </div>

                        {/* 6. Trust Badges */}
                        <div className="grid grid-cols-3 gap-6 py-8 border-t border-gray-100">
                            <div className="flex flex-col items-center text-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mb-1">
                                    <Truck className="w-6 h-6 text-black" />
                                </div>
                                <span className="text-sm font-medium text-gray-900">Fast Shipping</span>
                            </div>
                            <div className="flex flex-col items-center text-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mb-1">
                                    <ShieldCheck className="w-6 h-6 text-black" />
                                </div>
                                <span className="text-sm font-medium text-gray-900">Lifetime Quality</span>
                            </div>
                            <div className="flex flex-col items-center text-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mb-1">
                                    <Star className="w-6 h-6 text-black" />
                                </div>
                                <span className="text-sm font-medium text-gray-900">Top Rated</span>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}
