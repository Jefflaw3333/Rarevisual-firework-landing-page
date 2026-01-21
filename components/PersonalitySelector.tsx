"use client"

import { useState } from "react"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

const options = [
    {
        id: "soft",
        label: "Soft / Light Tones",
        desc: "Sweet, romantic, thoughtful. The \"Girl Next Door\" vibe.",
        colors: ["bg-[#FFE4E1]", "bg-[#FFF0F5]"]
    },
    {
        id: "neutral",
        label: "Neutral Tones",
        desc: "Safe choice for anyone. Minimalist and clean.",
        colors: ["bg-[#D2B48C]", "bg-[#F5DEB3]"]
    },
    {
        id: "dark",
        label: "Dark / Gold Tones",
        desc: "Minimal, textured, understated. For the cool girl.",
        colors: ["bg-[#2F4F4F]", "bg-[#8B4513]"]
    }
]

export function PersonalitySelector() {
    const [selected, setSelected] = useState<string | null>(null)

    return (
        <section className="py-24 bg-white border-t border-slate-100">
            <div className="container px-4 mx-auto max-w-2xl">
                <div className="text-center mb-12 space-y-2">
                    <h2 className="text-3xl md:text-4xl font-serif text-slate-900">
                        Choose by personality, not color.
                    </h2>
                    <p className="text-slate-500">Which one sounds like her?</p>
                </div>

                <div className="space-y-4">
                    {options.map((opt) => (
                        <div
                            key={opt.id}
                            onClick={() => setSelected(opt.id)}
                            className={cn(
                                "relative group cursor-pointer border rounded-xl p-6 transition-all duration-300 flex items-center gap-6",
                                selected === opt.id
                                    ? "border-slate-900 bg-slate-50 ring-1 ring-slate-900"
                                    : "border-slate-200 hover:border-slate-400 bg-white"
                            )}
                        >
                            {/* Checkbox UI */}
                            <div className={cn(
                                "w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition-colors",
                                selected === opt.id ? "bg-slate-900 border-slate-900" : "border-slate-300"
                            )}>
                                {selected === opt.id && <Check className="w-4 h-4 text-white" />}
                            </div>

                            {/* Content */}
                            <div className="flex-1">
                                <h3 className="font-serif text-lg font-medium text-slate-900">{opt.label}</h3>
                                <p className="text-sm text-slate-500">{opt.desc}</p>
                            </div>

                            {/* Color Swatches */}
                            <div className="flex -space-x-2">
                                {opt.colors.map((c, i) => (
                                    <div key={i} className={`w-8 h-8 rounded-full border-2 border-white ${c}`} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
