import { redirect } from 'next/navigation'

export default function Home() {
    // Strategy: Redirect root domain to the current "Best Seller" or "Active Campaign"
    // This allows you to effectively "switch" the homepage just by changing this line,
    // while keeping the actual page code in its own dedicated folder.
    redirect('/firework')
}
