import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function StickyCheckout() {
    return (
        <div className="fixed bottom-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md border-t border-gray-100 py-4 px-6 md:px-8">
            <div className="container mx-auto flex justify-between items-center max-w-6xl">
                <div className="hidden md:block">
                    <h3 className="font-display text-xl hidden lg:block">Firework Pearl Adjustable Earrings</h3>
                    <span className="font-sans text-sm text-gray-500">$37.00 USD</span>
                </div>

                <Button asChild className="w-full md:w-auto rounded-none bg-black text-white hover:bg-gray-800 h-12 px-10 text-xs font-sans uppercase tracking-[0.2em] transition-all">
                    <Link href="https://rarevisual.com/cart/43976520794252:1">
                        Add to Cart
                    </Link>
                </Button>
            </div>
        </div>
    )
}
