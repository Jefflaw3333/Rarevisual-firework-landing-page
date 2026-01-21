"use client"

import * as React from "react"
import { Star } from "lucide-react"

// 这里模拟一些 Judge.me 风格的评价数据
const reviews = [
    {
        id: 1,
        author: "Sarah M.",
        date: "10/12/2025",
        title: "Absolutely adorable!",
        body: "Purchased this for my sister's birthday and she hasn't taken it off her bag since. The packaging was stunning too.",
        images: []
    },
    {
        id: 2,
        author: "Jennifer L.",
        date: "09/05/2025",
        title: "High quality",
        body: "I was worried the fur might look cheap but it's very soft and premium. Matches my LV bag perfectly.",
        images: [] // 在这里可以放 buyer show 图片
    },
    {
        id: 3,
        author: "Amanda K.",
        date: "08/22/2025",
        title: "Worth the wait",
        body: "Handmade takes time but totally worth it. The details on the doll are incredible.",
        images: []
    }
]

export function Testimonials() {
    return (
        <section className="py-16 bg-white border-t border-slate-100">
            <div className="container px-4 mx-auto max-w-3xl">
                {/* Header mimicking Judge.me */}
                <div className="text-center space-y-2 mb-10">
                    <h2 className="text-2xl font-serif text-slate-900">Customer Reviews</h2>
                    <div className="flex items-center justify-center gap-2">
                        <div className="flex text-[#FFD700]">
                            {[1, 2, 3, 4, 5].map(i => (
                                <Star key={i} className="w-5 h-5 fill-current" />
                            ))}
                        </div>
                        <span className="text-sm text-slate-500">Based on 45 reviews</span>
                    </div>
                    {/* If you have the Judge.me widget code, you would insert it here using <div dangerouslySetInnerHTML /> */}
                </div>

                {/* Review List */}
                <div className="space-y-8">
                    {reviews.map((review) => (
                        <div key={review.id} className="border-b border-slate-100 pb-8 last:border-0">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-xs font-bold text-slate-500">
                                        {review.author[0]}
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold text-slate-900">{review.author}</div>
                                        <div className="flex text-[#FFD700] text-xs">
                                            {[1, 2, 3, 4, 5].map(i => (
                                                <Star key={i} className="w-3 h-3 fill-current" />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <span className="text-xs text-slate-400">{review.date}</span>
                            </div>

                            <h3 className="font-bold text-sm text-slate-900 mb-1">{review.title}</h3>
                            <p className="text-sm text-slate-600 leading-relaxed">
                                {review.body}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-8">
                    <button className="text-sm text-slate-500 underline hover:text-slate-900 transition-colors">
                        Load More Reviews
                    </button>
                </div>
            </div>
        </section>
    )
}
