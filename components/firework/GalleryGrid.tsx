import Image from 'next/image'
import { productData } from './data'

export function GalleryGrid() {
    const images = productData.images.slice(0, 4); // Use first 4 images

    return (
        <section className="py-20 lg:py-32 bg-[#fbfbfb]">
            <div className="container px-4 mx-auto">
                <div className="grid grid-cols-12 gap-4 lg:gap-8 auto-rows-[minmax(300px,auto)]">

                    {/* Image 1: Main Product - Large */}
                    <div className="col-span-12 lg:col-span-8 relative aspect-[4/3] group overflow-hidden">
                        <Image
                            src={images[0]}
                            alt="Product Main"
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    </div>

                    {/* Quote / Text Block */}
                    <div className="col-span-12 lg:col-span-4 flex flex-col justify-center p-8 lg:p-12 bg-white/50 backdrop-blur-sm border border-gray-100 italic">
                        <p className="font-display text-3xl lg:text-4xl leading-tight text-gray-800">
                            "Radiating wire structure mimics exploding fireworks."
                        </p>
                    </div>

                    {/* Image 2: Detail Shot - Tall */}
                    <div className="col-span-6 lg:col-span-4 relative aspect-[3/4] group overflow-hidden translate-y-8 md:translate-y-16">
                        <Image
                            src={images[3]} // Close up
                            alt="Detail Shot"
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <span className="absolute bottom-4 left-4 text-xs font-sans tracking-widest bg-white/90 px-2 py-1">DETAIL</span>
                    </div>

                    {/* Image 3: Side View - Wide */}
                    <div className="col-span-6 lg:col-span-8 relative aspect-[16/9] group overflow-hidden">
                        <Image
                            src={images[1]} // Side view
                            alt="Side View"
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
