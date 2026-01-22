import { ConversionHero } from '@/components/firework/ConversionHero'
import { UGCGrid } from '@/components/firework/UGCGrid'
import { ComparisonTable } from '@/components/firework/ComparisonTable'
import { StickyCheckout } from '@/components/firework/StickyCheckout'
import { ReviewTicker } from '@/components/ReviewTicker' // Reusing the ticker components
import { FeatureDetails } from '@/components/firework/FeatureDetails'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Firework Pearl Adjustable Earrings | Rare Visual',
    description: 'Ignite your style with our best-selling Firework Pearl Earrings. 3D adjustable wire structure, hypoallergenic, and lightweight. Shop the original design.',
    openGraph: {
        title: 'Firework Pearl Adjustable Earrings - Rare Visual',
        description: 'The viral 3D adjustable earrings that ignite your look. Shop now.',
        images: ['https://cdn.shopify.com/s/files/1/0664/6366/2284/files/IMG_4413.jpg?v=1733246815'],
    },
}

export default function Home() {
    return (
        <main className="min-h-screen bg-white pb-32">
            {/* 1. Scarcity/Offer Banner */}
            <div className="bg-black text-white text-center text-xs font-bold py-2 tracking-wide">
                FLASH SALE: GET 32% OFF TODAY ONLY. FREE SHIPPING.
            </div>

            <ConversionHero />

            <ReviewTicker />

            <ComparisonTable />

            <UGCGrid />

            {/* Reusing Feature Details but maybe wrapped for better flow? We'll leave it clean */}
            <div className="py-8 text-center text-sm text-gray-400 uppercase tracking-widest">
                Technical Specifications
            </div>
            <FeatureDetails />

            <StickyCheckout />
        </main>
    )
}
