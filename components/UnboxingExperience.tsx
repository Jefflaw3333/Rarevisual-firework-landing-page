import { Package, Truck, RotateCcw } from "lucide-react"

export function UnboxingExperience() {
    return (
        <section className="py-24 bg-slate-900 text-white">
            <div className="container px-4 mx-auto grid lg:grid-cols-2 gap-16 items-center">
                {/* Placeholder for Unboxing Image/Video */}
                <div className="aspect-square bg-slate-800 rounded-lg flex items-center justify-center border border-white/10 relative overflow-hidden group">
                    <div className="text-center space-y-4 z-10">
                        <Package className="w-16 h-16 text-white/20 mx-auto" />
                        <p className="text-white/40 text-sm tracking-widest uppercase">Unboxing Shot Required</p>
                    </div>
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 to-transparent opacity-80" />
                </div>

                <div className="space-y-12">
                    <div className="space-y-6">
                        <h2 className="text-4xl md:text-5xl font-serif">
                            Ready to gift, straight out of the box.
                        </h2>
                        <p className="text-slate-400 text-lg leading-relaxed">
                            We handled the presentation so you don't have to. Every charm comes nestled in a premium rigid box with ribbon, ready to hand over.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-8">
                        <div className="space-y-2">
                            <Package className="w-6 h-6 text-[#D2B48C]" />
                            <h4 className="font-bold">Premium Packaging</h4>
                            <p className="text-sm text-slate-400">Comes in a gift-ready box.</p>
                        </div>
                        <div className="space-y-2">
                            <RotateCcw className="w-6 h-6 text-[#D2B48C]" />
                            <h4 className="font-bold">No Wrapping Needed</h4>
                            <p className="text-sm text-slate-400">Save time and tape.</p>
                        </div>
                        <div className="space-y-2">
                            <Truck className="w-6 h-6 text-[#D2B48C]" />
                            <h4 className="font-bold">Fast Shipping</h4>
                            <p className="text-sm text-slate-400">Orders ship within 24 hours.</p>
                        </div>
                    </div>

                    <div className="pt-8">
                        <div className="bg-white text-slate-900 py-4 px-6 rounded-lg font-bold text-center w-full shadow-lg">
                            Get it delivered by {new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
