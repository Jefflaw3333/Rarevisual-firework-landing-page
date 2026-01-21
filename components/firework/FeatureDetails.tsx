import { productData } from './data'

export function FeatureDetails() {
    return (
        <section className="py-24 bg-white text-black">
            <div className="container px-4 mx-auto max-w-4xl">
                <div className="grid md:grid-cols-2 gap-16">
                    <div>
                        <h2 className="font-display text-4xl md:text-5xl mb-6">Calculated<br />Chaos</h2>
                        <p className="font-sans text-gray-500 leading-relaxed">
                            The chaotic beauty of a firework explosion, frozen in time.
                            Crafted from bendable alloy, creating a piece that is as versatile as it is dramatic.
                            Adjust the spread to match your mood—tight and elegant, or wide and explosive.
                        </p>
                    </div>

                    <div className="space-y-6 pt-4 border-t border-black/10 md:border-t-0">
                        {productData.details.map((detail, idx) => (
                            <div key={idx} className="flex justify-between items-end border-b border-black/10 pb-2">
                                <span className="font-sans text-xs uppercase tracking-widest text-gray-400">{detail.label}</span>
                                <span className="font-display italic text-xl">{detail.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
