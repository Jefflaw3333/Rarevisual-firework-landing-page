import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export function Hero() {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-b from-slate-50 to-white">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="grid gap-12 lg:grid-cols-2 items-center">
                    <div className="flex flex-col justify-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        <div className="space-y-4">
                            <Badge variant="secondary" className="w-fit text-sm py-1 px-4 bg-orange-100 text-orange-800 hover:bg-orange-200 border-none">
                                Limited Edition Craftsmanship
                            </Badge>
                            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-slate-900">
                                Handcrafted <span className="text-orange-600">Luxury</span> for Your Handbag
                            </h1>
                            <p className="max-w-[600px] text-gray-600 md:text-xl leading-relaxed">
                                Elevate your daily style with our Curly Collection Doll Charm.
                                A masterpiece requiring 3+ hours of meticulous handiwork, featuring real mink fur
                                and eternal flower accents.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button asChild size="lg" className="px-8 rounded-full text-lg h-14 shadow-lg hover:shadow-xl transition-all bg-black hover:bg-slate-800">
                                <Link href="https://rarevisual.com/products/doll-bag-charm-keychain-handcrafted">
                                    Shop Now
                                </Link>
                            </Button>
                            <Button variant="outline" size="lg" asChild className="px-8 rounded-full text-lg h-14">
                                <Link href="#gallery">
                                    View Gallery
                                </Link>
                            </Button>
                        </div>

                        <div className="flex items-center gap-4 pt-4">
                            <div className="flex -space-x-3">
                                {['A', 'J', 'M', 'S'].map((initial, i) => (
                                    <Avatar key={i} className="border-2 border-white w-10 h-10">
                                        <AvatarFallback className="bg-slate-200 text-xs text-slate-600 font-bold">{initial}</AvatarFallback>
                                    </Avatar>
                                ))}
                            </div>
                            <div className="flex flex-col">
                                <div className="flex text-orange-500 text-sm tracking-wide">★★★★★</div>
                                <div className="text-sm text-gray-600 font-medium">Loved by 500+ customers</div>
                            </div>
                        </div>
                    </div>

                    <div className="relative mx-auto w-full max-w-[500px] aspect-square lg:order-last">
                        <div className="absolute inset-0 bg-orange-100 rounded-[3rem] rotate-3 transform scale-95 opacity-50 blur-3xl" />
                        <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white h-full w-full transform hover:scale-[1.02] transition-transform duration-500">
                            <Image
                                src="/images/hero-doll.png"
                                alt="Handcrafted Doll Bag Charm"
                                fill
                                className="object-cover"
                                priority
                                sizes="(max-width: 768px) 100vw, 500px"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
