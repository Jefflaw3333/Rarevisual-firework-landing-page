import { HeroSpecial } from '@/components/firework/HeroSpecial'
import { GalleryGrid } from '@/components/firework/GalleryGrid'
import { FeatureDetails } from '@/components/firework/FeatureDetails'
import { StickyCheckout } from '@/components/firework/StickyCheckout'

export default function FireworkEarringsPage() {
    return (
        <main className="min-h-screen bg-[#fbfbfb] pb-32">
            <HeroSpecial />
            <FeatureDetails />
            <GalleryGrid />
            <StickyCheckout />
        </main>
    )
}
