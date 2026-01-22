import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { FormEventHandler } from 'react';
import { store } from '@/routes/orders';

export default function Create() {
    // Basic URL param parsing (client-side)
    const params = new URLSearchParams(window.location.search);
    const productSlug = params.get('product');

    // Simple mapping logic: if slug contains 'victorian', type is 'victorian', etc.
    let initialType = 'victorian';
    if (productSlug?.includes('modern')) initialType = 'modern';
    if (productSlug?.includes('bridal')) initialType = 'bridal';

    let initialDetails = '';
    if (productSlug) {
        initialDetails = `Model dorit: ${productSlug.replace('-', ' ').toUpperCase()}`;
    }

    const { data, setData, post, processing, errors } = useForm({
        corset_type: initialType,
        bust_size: '',
        waist_size: '',
        hip_size: '',
        details: initialDetails,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(store().url);
    };

    return (
        <AppLayout>
            <Head title="Creează Comandă" />

            <div className="py-12">
                <div className="max-w-2xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white dark:bg-zinc-800 overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <h2 className="text-xl font-bold mb-6 text-amber-500">Comandă Corset Nou</h2>

                            <form onSubmit={submit} className="space-y-6">
                                {/* Corset Type */}
                                <div>
                                    <label htmlFor="corset_type" className="block text-sm font-medium">
                                        Tip Corset
                                    </label>
                                    <select
                                        id="corset_type"
                                        value={data.corset_type}
                                        onChange={(e) => setData('corset_type', e.target.value)}
                                        className="mt-1 block w-full rounded-md border-zinc-700 bg-zinc-900 shadow-sm focus:border-amber-500 focus:ring-amber-500 sm:text-sm text-white p-2"
                                    >
                                        <option value="victorian">Victorian</option>
                                        <option value="modern">Modern</option>
                                        <option value="bridal">Bridal</option>
                                    </select>
                                    {errors.corset_type && <div className="text-red-500 text-sm mt-1">{errors.corset_type}</div>}
                                </div>

                                {/* Measurements */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <label htmlFor="bust_size" className="block text-sm font-medium">Bust (cm)</label>
                                        <input
                                            type="number"
                                            id="bust_size"
                                            value={data.bust_size}
                                            onChange={(e) => setData('bust_size', e.target.value)}
                                            className="mt-1 block w-full rounded-md border-zinc-700 bg-zinc-900 text-white shadow-sm focus:border-amber-500 focus:ring-amber-500 sm:text-sm p-2"
                                            required
                                        />
                                        {errors.bust_size && <div className="text-red-500 text-sm mt-1">{errors.bust_size}</div>}
                                    </div>

                                    <div>
                                        <label htmlFor="waist_size" className="block text-sm font-medium">Talie (cm)</label>
                                        <input
                                            type="number"
                                            id="waist_size"
                                            value={data.waist_size}
                                            onChange={(e) => setData('waist_size', e.target.value)}
                                            className="mt-1 block w-full rounded-md border-zinc-700 bg-zinc-900 text-white shadow-sm focus:border-amber-500 focus:ring-amber-500 sm:text-sm p-2"
                                            required
                                        />
                                        {errors.waist_size && <div className="text-red-500 text-sm mt-1">{errors.waist_size}</div>}
                                    </div>

                                    <div>
                                        <label htmlFor="hip_size" className="block text-sm font-medium">Șolduri (cm)</label>
                                        <input
                                            type="number"
                                            id="hip_size"
                                            value={data.hip_size}
                                            onChange={(e) => setData('hip_size', e.target.value)}
                                            className="mt-1 block w-full rounded-md border-zinc-700 bg-zinc-900 text-white shadow-sm focus:border-amber-500 focus:ring-amber-500 sm:text-sm p-2"
                                            required
                                        />
                                        {errors.hip_size && <div className="text-red-500 text-sm mt-1">{errors.hip_size}</div>}
                                    </div>
                                </div>

                                {/* Details */}
                                <div>
                                    <label htmlFor="details" className="block text-sm font-medium">Detalii Suplimentare</label>
                                    <textarea
                                        id="details"
                                        value={data.details}
                                        onChange={(e) => setData('details', e.target.value)}
                                        className="mt-1 block w-full rounded-md border-zinc-700 bg-zinc-900 text-white shadow-sm focus:border-amber-500 focus:ring-amber-500 sm:text-sm p-2"
                                        rows={4}
                                    />
                                    {errors.details && <div className="text-red-500 text-sm mt-1">{errors.details}</div>}
                                </div>

                                {/* Submit Button */}
                                <div className="flex justify-end">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="inline-flex items-center px-4 py-2 bg-amber-500 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-amber-600 focus:bg-amber-600 active:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition ease-in-out duration-150"
                                    >
                                        Trimite Comanda
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
