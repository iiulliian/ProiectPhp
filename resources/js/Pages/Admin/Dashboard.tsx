import { Head, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

interface Order {
    id: number;
    corset_type: string;
    bust_size: number;
    waist_size: number;
    hip_size: number;
    status: string;
    created_at: string;
    user: {
        name: string;
        email: string;
    };
    details: string;
}

export default function Dashboard({ orders }: { orders: Order[] }) {

    // Function to update status
    const updateStatus = (orderId: number, newStatus: string) => {
        if (confirm(`Ești sigur că vrei să schimbi statusul în "${newStatus}"?`)) {
            // Basic inertia visit to update standard Laravel route
            // Ideally we'd use a typed route if available, but for now manual or global route() if configured.
            // Since global route() had issues earlier, I'll use manual URL construction based on standard resource pattern
            // or I can check if I can import `updateStatus` from routes.
            // Given the complexity of types, I'll construct the URL: /admin/orders/{id}/status

            router.patch(`/admin/orders/${orderId}/status`, {
                status: newStatus
            });
        }
    };

    return (
        <AppLayout>
            <Head title="Admin Dashboard" />

            <div className="py-12 bg-zinc-950 min-h-screen text-gray-100">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="mb-8 flex justify-between items-center">
                        <h2 className="text-2xl font-serif text-red-500 font-bold">Panou Administrare</h2>
                        <span className="bg-red-900/30 text-red-400 px-3 py-1 rounded-full text-xs uppercase tracking-widest border border-red-800">
                            Acces Restricționat
                        </span>
                    </div>

                    <div className="bg-zinc-900 overflow-hidden shadow-xl sm:rounded-lg border border-zinc-800">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-gray-400">
                                <thead className="bg-zinc-950 text-gray-200 uppercase font-medium">
                                    <tr>
                                        <th className="px-6 py-4">ID</th>
                                        <th className="px-6 py-4">Client</th>
                                        <th className="px-6 py-4">Detalii Corset</th>
                                        <th className="px-6 py-4">Măsuri</th>
                                        <th className="px-6 py-4">Status Curent</th>
                                        <th className="px-6 py-4">Acțiuni</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-zinc-800">
                                    {orders.map((order) => (
                                        <tr key={order.id} className="hover:bg-zinc-800/50 transition">
                                            <td className="px-6 py-4 font-mono text-amber-500">#{order.id}</td>
                                            <td className="px-6 py-4">
                                                <div className="text-white font-medium">{order.user.name}</div>
                                                <div className="text-xs text-gray-500">{order.user.email}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="capitalize text-white">{order.corset_type}</span>
                                                {order.details && (
                                                    <div className="text-xs text-gray-500 mt-1 max-w-xs">{order.details}</div>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 font-mono text-xs">
                                                B: {order.bust_size}<br />
                                                W: {order.waist_size}<br />
                                                H: {order.hip_size}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide border ${order.status === 'pending'
                                                        ? 'bg-yellow-900/30 text-yellow-500 border-yellow-800'
                                                        : order.status === 'processing'
                                                            ? 'bg-blue-900/30 text-blue-500 border-blue-800'
                                                            : order.status === 'completed'
                                                                ? 'bg-green-900/30 text-green-500 border-green-800'
                                                                : 'bg-zinc-800 text-gray-400 border-zinc-700'
                                                    }`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 space-x-2">
                                                {order.status !== 'processing' && order.status !== 'completed' && (
                                                    <button
                                                        onClick={() => updateStatus(order.id, 'processing')}
                                                        className="text-xs bg-blue-600 hover:bg-blue-500 text-white px-3 py-1 rounded transition"
                                                    >
                                                        Start Lucru
                                                    </button>
                                                )}
                                                {order.status !== 'completed' && (
                                                    <button
                                                        onClick={() => updateStatus(order.id, 'completed')}
                                                        className="text-xs bg-green-600 hover:bg-green-500 text-white px-3 py-1 rounded transition"
                                                    >
                                                        Finalizează
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
