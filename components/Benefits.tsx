import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Hand, Diamond, Lock } from "lucide-react" // Changed HandMetal to Hand for better semantics

const benefits = [
    {
        title: "Artisan Craftsmanship",
        description: "Each piece is a limited-edition masterpiece requiring 3+ hours of dedicated handiwork. True luxury takes time and patience.",
        icon: Hand
    },
    {
        title: "Statement Aesthetics",
        description: "An instant visual upgrade for your favorite tote. Add a pop of exclusive personality to your daily look with mink fur textures.",
        icon: Diamond
    },
    {
        title: "Secure Functionality",
        description: "Features a heavy-duty horseshoe clasp that stays put. Designed to be both beautiful and practical for daily use.",
        icon: Lock
    }
]

export function Benefits() {
    return (
        <section id="features" className="py-24 bg-white">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-slate-900">Why You'll Love It</h2>
                    <p className="text-gray-500 md:text-lg">
                        More than just a keychain, it's a statement piece designed with care and precision.
                    </p>
                </div>
                <div className="grid gap-8 md:grid-cols-3">
                    {benefits.map((benefit, index) => (
                        <Card key={index} className="border-none shadow-lg bg-slate-50/50 hover:bg-white hover:shadow-xl transition-all duration-300">
                            <CardHeader className="space-y-4">
                                <div className="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center text-orange-600">
                                    <benefit.icon className="w-6 h-6" />
                                </div>
                                <CardTitle className="text-xl">{benefit.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-500 leading-relaxed">
                                    {benefit.description}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
