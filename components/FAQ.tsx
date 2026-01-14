import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

export function FAQ() {
    return (
        <section id="faq" className="py-24 bg-white">
            <div className="container px-4 md:px-6 mx-auto max-w-3xl">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-center mb-12 text-slate-900">Frequently Asked Questions</h2>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>Is each doll really handmade?</AccordionTrigger>
                        <AccordionContent className="text-gray-600">
                            Yes, absolutely. Each Curly Collection Doll Charm is a limited-edition masterpiece requiring 3+ hours of dedicated handiwork by our artisans.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>What are the dimensions?</AccordionTrigger>
                        <AccordionContent className="text-gray-600">
                            The doll height is approximately 12 cm. The Eternal Flower Ball diameter is 4 cm. The Pearl Chain Pendant version is 26 cm overall, and the Metal Clasp version is 20 cm overall.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>What materials are used?</AccordionTrigger>
                        <AccordionContent className="text-gray-600">
                            We use premium materials including real mink fur for texture, a preserved "eternal" flower, and high-quality leather/metals for the structure and clasp.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger>What is your return policy?</AccordionTrigger>
                        <AccordionContent className="text-gray-600">
                            We offer a 30-Day Return policy. If you are not completely satisfied with your handcrafted charm, you can return it within 30 days of purchase.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </section>
    )
}
