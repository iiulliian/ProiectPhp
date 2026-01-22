import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { PlusCircle } from 'lucide-react';
import { create } from '@/routes/orders';

interface Order {
    id: number;
    corset_type: string;
    bust_size: number;
    waist_size: number;
    hip_size: number;
    status: string;
    created_at: string;
}

export default function Index({ orders }: { orders: Order[] }) {
    return (
        <AppLayout>
            <Head title="Comenzile Mele" />

            <div className="py-12 bg-zinc-950 min-h-screen text-gray-100">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-2xl font-serif text-amber-500">Istoric Comenzi</h2>
                        <Link
                            href={create().url}
                            className="inline-flex items-center px-4 py-2 bg-amber-500 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-amber-600 transition"
                        >
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Comandă Nouă
                        </Link>
                    </div>

                    <div className="bg-zinc-900 overflow-hidden shadow-xl sm:rounded-lg border border-zinc-800">
                        {orders.length === 0 ? (
                            <div className="p-12 text-center text-gray-400">
                                <p className="mb-4">Nu ai plasat nicio comandă încă.</p>
                                <Link
                                    href={create().url}
                                    className="text-amber-500 hover:text-amber-400 underline"
                                >
                                    Creează prima ta comandă bespoke
                                </Link>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm text-gray-400">
                                    <thead className="bg-zinc-950 text-gray-200 uppercase font-medium">
                                        <tr>
                                            <th className="px-6 py-4">ID</th>
                                            <th className="px-6 py-4">Tip Corset</th>
                                            <th className="px-6 py-4">Dimensiuni (B/T/Ș)</th>
                                            <th className="px-6 py-4">Status</th>
                                            <th className="px-6 py-4">Data</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-zinc-800">
                                        {orders.map((order) => (
                                            <tr key={order.id} className="hover:bg-zinc-800/50 transition">
                                                <td className="px-6 py-4 font-mono text-amber-500">#{order.id}</td>
                                                <td className="px-6 py-4 capitalize">{order.corset_type}</td>
                                                <td className="px-6 py-4">
                                                    {order.bust_size} / {order.waist_size} / {order.hip_size}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${order.status === 'pending'
                                                            ? 'bg-yellow-900/30 text-yellow-500 border-yellow-800'
                                                            : order.status === 'completed'
                                                                ? 'bg-green-900/30 text-green-500 border-green-800'
                                                                : 'bg-zinc-800 text-gray-400 border-zinc-700'
                                                        }`}>
                                                        {order.status === 'pending' ? 'În așteptare' : order.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    {new Date(order.created_at).toLocaleDateString('ro-RO')}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
