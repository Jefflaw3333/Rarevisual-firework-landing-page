import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function Header() {
    return (
        <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="text-xl font-bold tracking-tight uppercase">
                    Rare Visual
                </Link>
                <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
                    <Link href="#features" className="hover:text-black transition-colors">Features</Link>
                    <Link href="#reviews" className="hover:text-black transition-colors">Reviews</Link>
                    <Link href="#gallery" className="hover:text-black transition-colors">Gallery</Link>
                    <Link href="#faq" className="hover:text-black transition-colors">FAQ</Link>
                </nav>
                <Button asChild className="rounded-full px-6">
                    <Link href="https://rarevisual.com/products/doll-bag-charm-keychain-handcrafted">
                        Shop Now
                    </Link>
                </Button>
            </div>
        </header>
    )
}
