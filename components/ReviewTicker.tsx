import { Star, CheckCircle2 } from "lucide-react"

const reviews = [
    {
        name: "Sarah M.",
        content: "Absolutely adorable! My sister loved it.",
        time: "2 days ago"
    },
    {
        name: "Jessica L.",
        content: "The packaging is so premium, felt like opening a luxury bag.",
        time: "1 week ago"
    },
    {
        name: "Emily R.",
        content: "Shipping was super fast. The fur is so soft!",
        time: "Yesterday"
    },
    {
        name: "Michelle K.",
        content: "Perfect little gift. Looks expensive but affordable.",
        time: "3 days ago"
    },
    {
        name: "Ashley T.",
        content: "Buying another one for myself!",
        time: "5 hours ago"
    }
]

export function ReviewTicker() {
    return (
        <section className="bg-slate-50 border-y border-slate-100 py-4 overflow-hidden relative">
            <div className="flex gap-8 w-max animate-marquee hover:pause">
                {/* Double the list to create seamless loop */}
                {[...reviews, ...reviews, ...reviews].map((r, i) => (
                    <div key={i} className="flex items-center gap-3 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100 shrink-0">
                        <div className="flex text-[#FFD700]">
                            {[1, 2, 3, 4, 5].map(star => (
                                <Star key={star} className="w-3 h-3 fill-current" />
                            ))}
                        </div>
                        <p className="text-xs md:text-sm text-slate-700 font-medium">"{r.content}"</p>
                        <div className="flex items-center gap-1 text-[10px] text-slate-400 border-l border-slate-100 pl-3 ml-1">
                            <CheckCircle2 className="w-3 h-3 text-green-500" />
                            <span>Verified</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Gradients for smooth fade */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-slate-50 to-transparent pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-slate-50 to-transparent pointer-events-none" />
        </section>
    )
}
