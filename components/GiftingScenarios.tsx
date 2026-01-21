import { Card, CardContent } from "@/components/ui/card"
import { Cake, Heart, Gift } from "lucide-react"

const scenarios = [
    {
        icon: Cake,
        title: "The Birthday Save",
        content: "A distinctive gift that feels considered, even if you're short on time."
    },
    {
        icon: Heart,
        title: "Better Than Flowers",
        content: "Lasts forever. Just as pretty. Something she'll actually use."
    },
    {
        icon: Gift,
        title: "Just Because",
        content: "For moments where you don't need a reason, just a smile."
    }
]

export function GiftingScenarios() {
    return (
        <section className="py-12 md:py-20 bg-[#F5F5F0]">
            <div className="container px-4 mx-auto">
                <h2 className="text-2xl md:text-4xl font-serif text-center mb-8 md:mb-16 text-slate-900">
                    Perfect for gifting, without overthinking.
                </h2>

                {/* Mobile: Horizontal Scroll Snap */}
                <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-8 overflow-x-auto snap-x snap-mandatory pb-6 md:pb-0 -mx-4 px-4 scrollbar-hide">
                    {scenarios.map((item, i) => (
                        <Card key={i} className="min-w-[85vw] md:min-w-0 snap-center bg-white border-none shadow-sm rounded-none h-full">
                            <CardContent className="flex flex-col items-center text-center pt-8 pb-6 px-4 md:pt-12 md:pb-8 md:px-6 space-y-4 md:space-y-6">
                                <div className="w-10 h-10 md:w-12 md:h-12 bg-slate-50 flex items-center justify-center rounded-full text-slate-400">
                                    <item.icon className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-serif text-lg md:text-xl mb-2 text-slate-800">{item.title}</h3>
                                    <p className="text-sm text-slate-500 leading-relaxed max-w-[200px] md:max-w-xs mx-auto">
                                        {item.content}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
