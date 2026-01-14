import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const testimonials = [
    {
        name: "Sarah M.",
        role: "Verified Buyer",
        content: "The keychain looks exactly like the picture. The material is soft and the plushie is cute too! Good product and the delivery was great too.",
        rating: 5
    },
    {
        name: "Jessica K.",
        role: "Verified Buyer",
        content: "Super cute and well made! Stronger than I was anticipating. It holds my keys securely while looking amazing on my bag.",
        rating: 5
    },
    {
        name: "Emily R.",
        role: "Verified Buyer",
        content: "Such a charming handmade piece 💕 The stitching is neat, and it has that cozy crochet texture. I’ve bought many charms before but this one feels truly special.",
        rating: 5
    },
    {
        name: "Chloe D.",
        role: "Verified Buyer",
        content: "Chic, well-made, and the color palette is perfect. The black bunny is my favorite detail. Highly recommend!",
        rating: 5
    }
]

export function Testimonials() {
    return (
        <section id="reviews" className="py-24 bg-slate-50">
            <div className="container px-4 md:px-6 mx-auto">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-center mb-16 text-slate-900">What Our Customers Say</h2>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {testimonials.map((t, i) => (
                        <Card key={i} className="bg-white border-none shadow-sm hover:shadow-md transition-shadow">
                            <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                                <Avatar>
                                    <AvatarFallback className="bg-orange-100 text-orange-700 font-medium">
                                        {t.name.split(' ').map(n => n[0]).join('')}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <div className="font-semibold text-sm">{t.name}</div>
                                    <Badge variant="secondary" className="text-[10px] px-1 py-0 h-5 bg-green-100 text-green-700 hover:bg-green-100">
                                        {t.role}
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <div className="flex text-orange-400 text-xs">
                                    {Array(t.rating).fill(null).map((_, i) => (
                                        <span key={i}>★</span>
                                    ))}
                                </div>
                                <p className="text-sm text-gray-600 leading-relaxed">"{t.content}"</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
