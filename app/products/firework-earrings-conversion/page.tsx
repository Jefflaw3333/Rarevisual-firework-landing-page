import { ConversionHero } from '@/components/firework/ConversionHero'
import { UGCGrid } from '@/components/firework/UGCGrid'
import { ComparisonTable } from '@/components/firework/ComparisonTable'
import { StickyCheckout } from '@/components/firework/StickyCheckout'
import { ReviewTicker } from '@/components/ReviewTicker' // Reusing the ticker components
import { FeatureDetails } from '@/components/firework/FeatureDetails'

export default function HighConversionPage() {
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
