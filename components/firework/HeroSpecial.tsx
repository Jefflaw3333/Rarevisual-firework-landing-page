import Image from 'next/image'
import { productData } from './data'

export function HeroSpecial() {
    return (
        <section className="relative min-h-[95vh] w-full bg-[#fbfbfb] overflow-hidden flex flex-col lg:flex-row">
            {/* Editorial Text - Overlapping */}
            <div className="lg:absolute left-0 top-0 w-full h-full pointer-events-none z-10 flex flex-col justify-center px-6 md:px-20 lg:px-32">
                <h1 className="font-display italic font-light text-[15vw] lg:text-[12vw] leading-[0.8] tracking-tighter text-[#1a1a1a] mix-blend-exclusion opacity-90">
                    Ignite <br />
                    <span className="ml-[20%] not-italic font-normal block">Your Look</span>
                </h1>
                <div className="mt-8 ml-[5%] max-w-sm pointer-events-auto mix-blend-multiply">
                    <p className="font-sans text-sm md:text-base tracking-wide text-gray-600 leading-relaxed">
                        {productData.description}
                    </p>
                </div>
            </div>

            {/* Main Visual */}
            <div className="relative w-full lg:w-[60%] lg:ml-auto h-[60vh] lg:h-screen bg-gray-100">
                <Image
                    src={productData.images[2]} // Using the Model Front view for impact
                    alt="Firework Earrings Model View"
                    fill
                    className="object-cover object-top"
                    priority
                />
                <div className="absolute inset-0 bg-black/10" />
            </div>

            {/* Decorative Elements */}
            <div className="absolute bottom-10 left-10 md:left-32 z-20 pointer-events-auto">
                <div className="animate-pulse">
                    <div className="h-[1px] w-24 bg-black mb-4"></div>
                    <span className="font-sans text-xs uppercase tracking-[0.3em] text-black">
                        New Collection
                    </span>
                </div>
            </div>
        </section>
    )
}
