import Image from 'next/image'
import { productData } from '@/components/firework/data'

export function UGCGrid() {
    // Mocking "User Photos" by reusing product shots + some placeholders logic
    const content = [
        { name: "@sarah_style", img: productData.images[1], text: "Obsessed with these! They look so expensive." },
        { name: "@jess.fashion", img: productData.images[4], text: "Wore them to a gala and got SO many compliments." },
        { name: "@emily.daily", img: productData.images[3], text: "Love that I can bend them to change the look." },
        { name: "@michelle_k", img: productData.images[0], text: "Perfect size, not too heavy at all." }
    ]

    return (
        <section className="py-16 bg-white">
            <div className="container px-4 mx-auto max-w-7xl">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold font-sans mb-2">Spotted on You</h2>
                    <p className="text-gray-500">Join our community of trendsetters. Tag us @RareVisual to be featured.</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {content.map((item, i) => (
                        <div key={i} className="group relative aspect-[4/5] overflow-hidden rounded-lg bg-gray-100 cursor-pointer">
                            <Image
                                src={item.img}
                                alt={`User photo ${i}`}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                                <p className="text-white text-xs font-medium mb-1">{item.name}</p>
                                <p className="text-white/80 text-[10px] leading-tight line-clamp-2">"{item.text}"</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
