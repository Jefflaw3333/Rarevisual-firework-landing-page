import Link from 'next/link'
import { Separator } from '@/components/ui/separator'

export function Footer() {
    return (
        <footer className="bg-slate-50 py-12 border-t">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="grid gap-8 md:grid-cols-4">
                    <div className="space-y-4">
                        <h3 className="font-bold text-lg">Rare Visual</h3>
                        <p className="text-sm text-gray-500">
                            Handcrafted accessories that tell a story. Premium quality, unique designs.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-semibold text-sm uppercase tracking-wider">Shop</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><Link href="#" className="hover:text-black">All Products</Link></li>
                            <li><Link href="#" className="hover:text-black">New Arrivals</Link></li>
                            <li><Link href="#" className="hover:text-black">Best Sellers</Link></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-semibold text-sm uppercase tracking-wider">Help</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><Link href="#" className="hover:text-black">Shipping Policy</Link></li>
                            <li><Link href="#" className="hover:text-black">Returns & Exchanges</Link></li>
                            <li><Link href="#" className="hover:text-black">Contact Us</Link></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-semibold text-sm uppercase tracking-wider">Connect</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><Link href="https://www.instagram.com/rarevisual_jewelry" className="hover:text-black">Instagram</Link></li>
                            <li><Link href="https://www.facebook.com/rarevisual/" className="hover:text-black">Facebook</Link></li>
                            <li><Link href="https://www.tiktok.com/@rarevisual01" className="hover:text-black">TikTok</Link></li>
                        </ul>
                    </div>
                </div>
                <Separator className="my-8" />
                <div className="text-center text-sm text-gray-500">
                    © {new Date().getFullYear()} Rare Visual. All rights reserved.
                </div>
            </div>
        </footer>
    )
}
