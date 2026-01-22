import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

interface Product {
    id: number;
    name: string;
    slug: string;
    description: string;
    price: string;
    category: string;
    image_path: string | null;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Catalog',
        href: '/catalog',
    },
];

export default function Catalog({ products }: { products: Product[] }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Catalog - My Corset Bespoke" />

            <div className="flex h-full flex-1 flex-col gap-8 rounded-xl p-4 md:p-8 bg-zinc-950 text-gray-300">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-serif text-amber-500 mb-2">Colecția Noastră</h1>
                        <p className="text-gray-400">Descoperă piese unicat, create manual pentru silueta ta.</p>
                    </div>

                    {/* Filters Placeholder */}
                    <div className="flex gap-2">
                        <button className="px-4 py-2 text-sm border border-zinc-800 rounded bg-zinc-900 text-gray-300 hover:border-amber-900 transition">
                            Toate
                        </button>
                        <button className="px-4 py-2 text-sm border border-zinc-800 rounded bg-zinc-900 text-gray-300 hover:border-amber-900 transition">
                            Victorian
                        </button>
                        <button className="px-4 py-2 text-sm border border-zinc-800 rounded bg-zinc-900 text-gray-300 hover:border-amber-900 transition">
                            Modern
                        </button>
                        <button className="px-4 py-2 text-sm border border-zinc-800 rounded bg-zinc-900 text-gray-300 hover:border-amber-900 transition">
                            Bridal
                        </button>
                    </div>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <div key={product.id} className="group relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 hover:border-amber-900/50 transition duration-500 flex flex-col">
                            {/* Image Placeholder */}
                            <div className="aspect-[3/4] w-full overflow-hidden bg-zinc-800 relative">
                                {product.image_path ? (
                                    <img src={product.image_path} alt={product.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                                ) : (
                                    <div className="absolute inset-0 flex items-center justify-center text-zinc-700 bg-zinc-900 group-hover:scale-105 transition duration-700">
                                        <span className="font-serif italic text-lg px-4 text-center">{product.name}</span>
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition duration-500" />
                            </div>

                            {/* Details */}
                            <div className="p-4 flex flex-col gap-2">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-lg font-serif text-amber-500">{product.name}</h3>
                                        <p className="text-xs text-gray-500 uppercase tracking-wider">{product.category}</p>
                                    </div>
                                    <span className="text-sm font-medium text-gray-300">{product.price} RON</span>
                                </div>

                                <button className="mt-4 w-full py-2 text-sm text-zinc-950 bg-amber-500 hover:bg-amber-400 font-medium rounded transition">
                                    Detalii
                                </button>
                            </div>
                        </div>
                    ))}
                    {products.length === 0 && (
                        <div className="col-span-full py-12 text-center text-gray-500">
                            Nu există produse momentan.
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
