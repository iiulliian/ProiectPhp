import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type SharedData } from '@/types';
import { ArrowLeft, Check, ShoppingBag } from 'lucide-react';

interface Product {
    id: number;
    name: string;
    slug: string;
    description: string;
    price: string;
    image_path: string;
    category: string;
    created_at: string;
}

export default function Show({ product }: { product: Product }) {
    const { auth } = usePage<SharedData>().props;
    const Layout = auth.user ? AppLayout : AppLayout;
    // We navigate to Create Order with Query Param
    // Since we don't have typed generation for this query param yet, we can construct URL manually or safely.
    // The previous fix for Dashboard used create().url. We can append `?product=${product.slug}`.

    // Note: We need to import 'create' from routes to get the base URL.
    // For now, I'll assume the URL is /orders/create. Ideally I should import { create } from '@/routes/orders'.

    return (
        <Layout>
            <Head title={product.name} />

            <div className="bg-zinc-950 min-h-screen text-gray-100 pb-20">
                {/* Breadcrumb / Back */}
                <div className="max-w-7xl mx-auto px-6 py-6">
                    <Link href="/catalog" className="inline-flex items-center text-gray-400 hover:text-amber-500 transition">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Înapoi la Catalog
                    </Link>
                </div>

                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                    {/* Image Column */}
                    <div className="relative">
                        <div className="aspect-[3/4] overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900 sticky top-24">
                            <img
                                src={product.image_path || '/images/corset-modern.jpg'}
                                alt={product.name}
                                className="h-full w-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Details Column */}
                    <div className="flex flex-col justify-center">
                        <div className="mb-4">
                            <span className="inline-block px-3 py-1 bg-zinc-900 border border-zinc-700 rounded-full text-xs font-bold text-amber-500 uppercase tracking-widest">
                                {product.category} Collection
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-5xl font-serif text-white mb-6 leading-tight">
                            {product.name}
                        </h1>

                        <div className="text-3xl font-bold text-amber-500 mb-8">
                            {Number(product.price).toFixed(2)} RON
                        </div>

                        <div className="prose prose-invert prose-lg text-gray-400 mb-10 leading-relaxed">
                            <p>{product.description}</p>
                        </div>

                        {/* Features / Highlights (Static for now) */}
                        <div className="space-y-4 mb-10 border-t border-b border-zinc-800 py-8">
                            <div className="flex items-center text-gray-300">
                                <Check className="h-5 w-5 text-amber-500 mr-3" />
                                <span>Realizat manual pe măsurile tale</span>
                            </div>
                            <div className="flex items-center text-gray-300">
                                <Check className="h-5 w-5 text-amber-500 mr-3" />
                                <span>Materiale premium importate</span>
                            </div>
                            <div className="flex items-center text-gray-300">
                                <Check className="h-5 w-5 text-amber-500 mr-3" />
                                <span>Livrare gratuită și ambalaj de lux</span>
                            </div>
                        </div>

                        {/* CTA Actions */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                href={`/orders/create?product=${product.slug}`}
                                className="flex-1 inline-flex justify-center items-center px-8 py-4 bg-amber-500 border border-transparent rounded-md font-bold text-white uppercase tracking-widest hover:bg-amber-600 transition duration-300 shadow-[0_0_20px_theme(colors.amber.500/30)]"
                            >
                                <ShoppingBag className="mr-2 h-5 w-5" />
                                Comandă Modelul
                            </Link>
                        </div>
                        <p className="mt-4 text-xs text-gray-500 text-center sm:text-left">
                            * Fiecare comandă include o ședință de consultanță pentru măsurători.
                        </p>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
