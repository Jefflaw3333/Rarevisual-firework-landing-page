import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function FinalCTA() {
    return (
        <section className="py-24 bg-slate-900 text-white text-center">
            <div className="container px-4 md:px-6 mx-auto space-y-8">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Ready to Upgrade Your Handbag?
                </h2>
                <p className="mx-auto max-w-[600px] text-gray-400 md:text-xl">
                    Join hundreds of happy customers showcasing their unique style. Limited stock available due to the handmade nature of our products.
                </p>
                <Button asChild size="lg" className="px-8 rounded-full text-lg h-14 bg-white text-black hover:bg-gray-200">
                    <Link href="https://rarevisual.com/products/doll-bag-charm-keychain-handcrafted">
                        Get Yours Now
                    </Link>
                </Button>
            </div>
        </section>
    )
}
