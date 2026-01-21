import { Check, X } from 'lucide-react'

export function ComparisonTable() {
    return (
        <section className="py-16 bg-slate-50/50">
            <div className="container px-4 mx-auto max-w-3xl">
                <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">Why Rare Visual?</h2>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="grid grid-cols-3 divide-x divide-gray-100">
                        {/* Headers */}
                        <div className="p-4 bg-gray-50/50"></div>
                        <div className="p-4 bg-black text-white text-center font-bold text-sm md:text-base">Rare Visual</div>
                        <div className="p-4 bg-gray-50 text-gray-500 text-center font-medium text-sm md:text-base">Others</div>

                        {/* Row 1 */}
                        <div className="p-4 flex items-center font-medium text-sm text-gray-700 border-t border-gray-100">Adjustable Shape</div>
                        <div className="p-4 flex justify-center items-center border-t border-gray-100 bg-orange-50/10">
                            <Check className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="p-4 flex justify-center items-center border-t border-gray-100 text-gray-400">
                            <X className="w-5 h-5" />
                        </div>

                        {/* Row 2 */}
                        <div className="p-4 flex items-center font-medium text-sm text-gray-700 border-t border-gray-100">Hypoallergenic Material</div>
                        <div className="p-4 flex justify-center items-center border-t border-gray-100 bg-orange-50/10">
                            <Check className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="p-4 flex justify-center items-center border-t border-gray-100 text-gray-400">
                            <span className="text-xs">Unknown</span>
                        </div>

                        {/* Row 3 */}
                        <div className="p-4 flex items-center font-medium text-sm text-gray-700 border-t border-gray-100">3D Design Depth</div>
                        <div className="p-4 flex justify-center items-center border-t border-gray-100 bg-orange-50/10">
                            <Check className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="p-4 flex justify-center items-center border-t border-gray-100 text-gray-400">
                            <span className="text-xs">Flat</span>
                        </div>

                        {/* Row 4 */}
                        <div className="p-4 flex items-center font-medium text-sm text-gray-700 border-t border-gray-100">Ready to Gift</div>
                        <div className="p-4 flex justify-center items-center border-t border-gray-100 bg-orange-50/10">
                            <Check className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="p-4 flex justify-center items-center border-t border-gray-100 text-gray-400">
                            <X className="w-5 h-5" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
