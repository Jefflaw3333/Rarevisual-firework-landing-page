import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function StickyCheckout() {
    return (
        <div className="fixed bottom-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md border-t border-gray-100 py-4 px-6 md:px-8 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
            <div className="container mx-auto flex justify-between items-center max-w-6xl">
                <div className="hidden md:block">
                    <h3 className="font-display text-xl hidden lg:block">Firework Pearl Adjustable Earrings</h3>
                    <span className="font-sans text-sm text-gray-500">$37.00 USD</span>
                </div>

                <Button asChild className="w-full md:w-auto rounded-none bg-black text-white hover:bg-gray-800 h-14 px-12 text-sm font-bold font-sans uppercase tracking-[0.25em] transition-all shadow-lg hover:scale-[1.02]">
                    <Link href="https://rarevisual.com/cart/43976520794252:1">
                        BUY NOW
                    </Link>
                </Button>
            </div>
        </div>
    )
}
