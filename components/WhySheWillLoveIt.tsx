import { Badge } from "@/components/ui/badge"

const reasons = [
    {
        title: "It feels personal, not generic",
        desc: "Looks like you put thought into it."
    },
    {
        title: "Easy to use, easy to match",
        desc: "Adds charm to any bag without trying too hard."
    },
    {
        title: "\"It doesn't feel like a last minute gift.\"",
        desc: "Even if you bought it yesterday, the luxury box says otherwise."
    }
]

export function WhySheWillLoveIt() {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container px-4 mx-auto">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left: Text */}
                    <div className="space-y-12">
                        <h2 className="text-4xl md:text-5xl font-serif text-slate-900">
                            Why she'll love it
                        </h2>

                        <div className="space-y-10">
                            {reasons.map((r, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-serif shrink-0 mt-1">
                                        {i + 1}
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="text-lg font-bold text-slate-900">{r.title}</h3>
                                        <p className="text-slate-500">{r.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Social Proof Card */}
                    <div className="relative">
                        <div className="bg-[#F9F9F9] p-12 text-center space-y-6 border border-slate-100 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)]">
                            <div className="w-16 h-16 bg-yellow-400 mx-auto mask-star flex items-center justify-center text-white text-2xl">
                                ★
                            </div>
                            <p className="font-serif text-2xl leading-relaxed italic text-slate-800">
                                "She literally squealed when she opened it. Best anniversary gift I've bought in years."
                            </p>
                            <div className="pt-4 border-t border-slate-200 inline-block w-full">
                                <p className="text-sm font-bold uppercase tracking-widest text-slate-400">Jason T. / Verified Buyer</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
