import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function FinalCTA() {
    return (
        <section className="py-32 bg-white text-center border-t border-slate-100">
            <div className="container px-4 md:px-6 mx-auto space-y-8 max-w-3xl">
                <h2 className="text-4xl md:text-6xl font-serif text-slate-900">
                    A small gift that makes a <br />
                    <span className="italic relative inline-block">
                        lasting impression.
                        <svg className="absolute w-full h-3 -bottom-1 left-0 text-[#D2B48C] opacity-40" viewBox="0 0 100 10" preserveAspectRatio="none">
                            <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                        </svg>
                    </span>
                </h2>

                <div className="pt-8">
                    <Button asChild size="lg" className="bg-slate-900 text-white rounded-full px-12 py-8 text-xl tracking-wide hover:bg-slate-800 shadow-2xl hover:shadow-slate-900/20 transition-all hover:-translate-y-1">
                        <Link href="https://rarevisual.com/products/doll-bag-charm-keychain-handcrafted">
                            🎁 Buy Now - $45.00
                        </Link>
                    </Button>
                    <p className="mt-4 text-xs text-slate-400 tracking-widest uppercase">Free Shipping on all gift orders today</p>
                </div>
            </div>
        </section>
    )
}
