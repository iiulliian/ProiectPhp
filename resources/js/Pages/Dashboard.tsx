import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { create } from '@/routes/orders';
import { PlusCircle, ShoppingBag, List, User } from 'lucide-react';
import { type SharedData } from '@/types';

export default function Dashboard() {
    const { auth } = usePage<SharedData>().props;

    return (
        <AppLayout>
            <Head title="Dashboard" />

            <div className="py-12 bg-zinc-950 min-h-screen text-gray-100">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {/* Welcome Section */}
                    <div className="bg-zinc-900 overflow-hidden shadow-xl sm:rounded-lg border border-zinc-800 mb-8 relative">
                        {/* Admin Button */}
                        {Number(auth.user.is_admin) === 1 && (
                            <div className="absolute top-4 right-4">
                                <Link
                                    href="/admin"
                                    className="inline-flex items-center px-4 py-2 bg-red-600 border border-transparent rounded-md font-bold text-xs text-white uppercase tracking-widest hover:bg-red-500 transition shadow-lg"
                                >
                                    <User className="mr-2 h-4 w-4" />
                                    Panou Admin
                                </Link>
                            </div>
                        )}

                        <div className="p-8">
                            <h3 className="text-3xl font-serif text-amber-500 mb-2">
                                Bine ai venit, {auth.user.name}!
                            </h3>
                            <p className="text-gray-400">
                                Gestionează comenzile tale de corsete bespoke și explorează noile colecții.
                            </p>
                        </div>
                    </div>

                    {/* Quick Actions Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        {/* Create Order Card */}
                        <div className="bg-zinc-900 p-6 rounded-lg border border-zinc-800 hover:border-amber-500/50 transition duration-300 group">
                            <div className="flex items-center justify-between mb-4">
                                <h4 className="text-lg font-medium text-white group-hover:text-amber-500 transition">Comandă Nouă</h4>
                                <PlusCircle className="text-amber-500 h-6 w-6" />
                            </div>
                            <p className="text-sm text-gray-400 mb-6">
                                Creează o comandă personalizată pentru un corset unicat.
                            </p>
                            <Link
                                href={create().url}
                                className="inline-flex items-center px-4 py-2 bg-amber-500 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-amber-600 transition"
                            >
                                Începe Acum
                            </Link>
                        </div>

                        {/* Order History Card (Placeholder Link for now) */}
                        <div className="bg-zinc-900 p-6 rounded-lg border border-zinc-800 hover:border-amber-500/50 transition duration-300 group">
                            <div className="flex items-center justify-between mb-4">
                                <h4 className="text-lg font-medium text-white group-hover:text-amber-500 transition">Comenzile Mele</h4>
                                <List className="text-amber-500 h-6 w-6" />
                            </div>
                            <p className="text-sm text-gray-400 mb-6">
                                Vezi statusul comenzilor tale anterioare.
                            </p>
                            <Link
                                href="/orders" // Will be replaced by type-safe route later
                                className="inline-flex items-center px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-md font-semibold text-xs text-gray-300 uppercase tracking-widest hover:bg-zinc-700 transition"
                            >
                                Vezi Lista
                            </Link>
                        </div>

                        {/* Catalog Card */}
                        <div className="bg-zinc-900 p-6 rounded-lg border border-zinc-800 hover:border-amber-500/50 transition duration-300 group">
                            <div className="flex items-center justify-between mb-4">
                                <h4 className="text-lg font-medium text-white group-hover:text-amber-500 transition">Catalog</h4>
                                <ShoppingBag className="text-amber-500 h-6 w-6" />
                            </div>
                            <p className="text-sm text-gray-400 mb-6">
                                Inspiră-te din modelele noastre Victorian, Modern și Bridal.
                            </p>
                            <Link
                                href="/catalog"
                                className="inline-flex items-center px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-md font-semibold text-xs text-gray-300 uppercase tracking-widest hover:bg-zinc-700 transition"
                            >
                                Răsfoiește
                            </Link>
                        </div>
                    </div>

                    {/* Stats/Mock Data 'Boxes' (simulating what user saw) */}
                    <h4 className="text-xl font-serif text-white mb-4 px-1">Statistici & Modele</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { label: 'Comenzi Active', value: '0' },
                            { label: 'Comenzi Finalizate', value: '0' },
                            { label: 'Modele Disponibile', value: '3' },
                            { label: 'Mesaje Noi', value: '0' },
                        ].map((stat, i) => (
                            <div key={i} className="bg-zinc-900 p-4 rounded-lg border border-zinc-800 text-center">
                                <div className="text-2xl font-bold text-amber-500">{stat.value}</div>
                                <div className="text-xs text-gray-500 uppercase tracking-wide mt-1">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}