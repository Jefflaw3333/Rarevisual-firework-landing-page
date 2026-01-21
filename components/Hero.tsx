"use client"

import Image from 'next/image'
import Link from 'next/link'
import * as React from "react"
import { Button } from '@/components/ui/button'
import { BUY_LINK } from '@/lib/shopify'
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

// 模拟多张图/视频数据
const slides = [
    {
        type: 'image',
        src: '/images/hero-bag.jpg',
        alt: 'Doll Charm on Designer Bag'
    },
    {
        type: 'video',
        // 这里暂时用一个图片占位，实际换成你的 mp4 路径即可
        src: '/images/hero-bag.jpg',
        alt: 'Product Details Video'
    },
    {
        type: 'image',
        src: '/images/hero-doll.png',
        alt: 'Close up details'
    }
]

export function Hero() {
    // 自动播放插件
    const plugin = React.useRef(
        Autoplay({ delay: 4000, stopOnInteraction: true })
    )

    return (
        <section className="relative min-h-[90vh] flex items-center bg-[#F5F5F0] overflow-hidden">
            <div className="container px-4 md:px-6 mx-auto pt-20 md:pt-0">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">

                    {/* Carousel Side (Mobile: Order 1) */}
                    <div className="order-1 lg:order-2 w-full max-w-md mx-auto relative group">
                        {/* 装饰边框 */}
                        <div className="absolute inset-4 border border-black/5 z-0 translate-x-4 translate-y-4 hidden md:block" />

                        <Carousel
                            plugins={[plugin.current]}
                            className="w-full relative z-10 bg-white shadow-xl"
                            onMouseEnter={plugin.current.stop}
                            onMouseLeave={plugin.current.reset}
                        >
                            <CarouselContent>
                                {slides.map((slide, index) => (
                                    <CarouselItem key={index}>
                                        <div className="aspect-[4/5] relative w-full overflow-hidden">
                                            {slide.type === 'video' ? (
                                                // 视频播放器占位
                                                <div className="w-full h-full bg-slate-100 flex items-center justify-center relative">
                                                    <Image
                                                        src={slide.src}
                                                        alt={slide.alt}
                                                        fill
                                                        className="object-cover opacity-90 blur-sm"
                                                    />
                                                    <div className="absolute inset-0 flex items-center justify-center">
                                                        <div className="w-16 h-16 bg-white/30 backdrop-blur rounded-full flex items-center justify-center">
                                                            <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1"></div>
                                                        </div>
                                                    </div>
                                                    <span className="absolute bottom-4 left-4 text-white text-xs font-bold tracking-widest uppercase bg-black/20 px-2 py-1 backdrop-blur-md">
                                                        Video Preview
                                                    </span>
                                                </div>
                                            ) : (
                                                <Image
                                                    src={slide.src}
                                                    alt={slide.alt}
                                                    fill
                                                    className="object-cover"
                                                    priority={index === 0}
                                                />
                                            )}
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                            <CarouselPrevious className="left-4 bg-white/80 border-none hover:bg-white hidden md:flex" />
                            <CarouselNext className="right-4 bg-white/80 border-none hover:bg-white hidden md:flex" />
                        </Carousel>

                        <div className="absolute top-8 right-8 bg-white px-3 py-1 text-xs font-bold tracking-widest uppercase z-20 shadow-sm hidden md:block">
                            Gift Ready
                        </div>
                    </div>

                    {/* Text Side (Mobile: Order 2) */}
                    <div className="order-2 lg:order-1 space-y-6 md:space-y-8 text-center lg:text-left max-w-xl mx-auto lg:mx-0 pb-12 lg:pb-0">
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif leading-[1.1] text-slate-900">
                            A small gift that feels <span className="italic text-slate-600">personal</span>.
                        </h1>
                        <p className="text-base md:text-lg text-slate-600 leading-relaxed font-light">
                            Handcrafted with mink fur & leather. The perfect "little something" that adds personality to her everyday carry.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
                            <Button asChild size="lg" className="bg-slate-900 text-white rounded-none w-full sm:w-auto px-8 py-6 text-lg tracking-wide hover:bg-slate-800">
                                <Link href={BUY_LINK}>
                                    🎁 Send a Gift
                                </Link>
                            </Button>
                        </div>

                        <div className="flex items-center justify-center lg:justify-start gap-6 text-[10px] md:text-xs uppercase tracking-widest text-slate-500">
                            <span className="flex items-center gap-2">✓ Handmade</span>
                            <span className="flex items-center gap-2">✓ Premium Box</span>
                            <span className="flex items-center gap-2">✓ Fast Ship</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
