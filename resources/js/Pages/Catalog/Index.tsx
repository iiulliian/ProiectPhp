import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import GuestLayout from '@/layouts/app-layout'; // Fallback if we want public access without login, but for now stick to AppLayout or conditional
import { type SharedData } from '@/types';

interface Product {
    id: number;
    name: string;
    slug: string;
    description: string;
    price: string;
    image_path: string;
    category: string;
}

export default function Index({ products }: { products: Product[] }) {
    const { auth } = usePage<SharedData>().props;
    const Layout = auth.user ? AppLayout : AppLayout; // Could switch to Guest layout if needed

    return (
        <Layout>
            <Head title="Catalog Corsete Bespoke" />

            {/* Hero / Header */}
            <div className="bg-zinc-950 py-16 text-center border-b border-zinc-900">
                <h1 className="text-4xl md:text-5xl font-serif text-amber-500 mb-4">Colecția Exclusivă</h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
                    Redescoperă eleganța prin modele unicate, lucrate manual.
                </p>
            </div>

            <div className="bg-zinc-950 min-h-screen py-12">
                <div className="max-w-7xl mx-auto px-6 sm:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {products.map((product) => (
                            <Link href={`/catalog/${product.slug}`} key={product.id} className="group block">
                                <div className="bg-zinc-900 overflow-hidden rounded-lg border border-zinc-800 transition duration-300 group-hover:border-amber-500/50 group-hover:shadow-[0_0_30px_-5px_theme(colors.amber.900/30)]">
                                    {/* Image Container */}
                                    <div className="relative aspect-[3/4] overflow-hidden bg-zinc-800">
                                        <img
                                            src={product.image_path || '/images/corset-modern.jpg'}
                                            alt={product.name}
                                            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />

                                        {/* Price Tag */}
                                        <div className="absolute bottom-4 right-4 bg-zinc-950/80 backdrop-blur-sm px-4 py-2 rounded-full border border-zinc-700 text-amber-500 font-bold">
                                            {Number(product.price).toFixed(2)} RON
                                        </div>
                                    </div>

                                    {/* Details */}
                                    <div className="p-6">
                                        <div className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-2">
                                            {product.category}
                                        </div>
                                        <h3 className="text-2xl font-serif text-white mb-3 group-hover:text-amber-400 transition">
                                            {product.name}
                                        </h3>
                                        <p className="text-gray-400 text-sm line-clamp-2">
                                            {product.description}
                                        </p>
                                        <div className="mt-6 flex items-center text-amber-500 text-sm font-medium">
                                            Vezi Detalii <span className="ml-2 group-hover:translate-x-1 transition">→</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </Layout>
    );
}
