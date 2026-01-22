import { Head, Link, usePage } from '@inertiajs/react';
import { type SharedData } from '@/types';
import { dashboard, login, register } from '@/routes';

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Artă și Eleganță - Corsete Bespoke">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=playfair-display:400,600|source-sans-pro:300,400"
                    rel="stylesheet"
                />
            </Head>

            <div className="relative min-h-screen bg-zinc-950 text-gray-300 font-sans selection:bg-amber-500 selection:text-white">
                {/* Background Pattern / Texture (Optional subtle gradient) */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-zinc-950 pointer-events-none" />

                <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
                    {/* Header / Navigation */}
                    <header className="flex justify-between items-center py-6">
                        {/* Empty left side to balance right absolute positioning if needed, or just let it flow */}
                        <div className="flex-1"></div>

                        {/* Top Right Navigation */}
                        <nav className="flex gap-4">
                            {auth.user ? (
                                <Link
                                    href={dashboard()}
                                    className="text-sm font-medium text-amber-500 hover:text-amber-400 transition"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={login()}
                                        className="text-sm font-medium text-amber-500 hover:text-amber-400 transition"
                                    >
                                        Log in
                                    </Link>
                                    {canRegister && (
                                        <Link
                                            href={register()}
                                            className="text-sm font-medium text-amber-500 hover:text-amber-400 transition"
                                        >
                                            Register
                                        </Link>
                                    )}
                                </>
                            )}
                        </nav>
                    </header>

                    {/* Main Content */}
                    <main className="flex flex-col items-center mt-12 lg:mt-20 text-center">
                        {/* Logo */}
                        <img
                            src="/logo1.png"
                            alt="My Corset Bespoke Logo"
                            className="h-32 w-auto mx-auto mb-8 opacity-90 hover:opacity-100 transition duration-700"
                        />

                        {/* Hero Section */}
                        <h1 className="text-5xl md:text-6xl font-serif text-amber-500 mb-6 tracking-wide">
                            Artă și Eleganță - Corsete Bespoke
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-10 font-light">
                            Creații unicat, modelate perfect după formele tale
                        </p>

                        {/* CTA Button */}
                        <Link
                            href="/catalog"
                            className="group relative inline-flex items-center justify-center px-8 py-3 overflow-hidden font-medium tracking-tighter text-amber-500 border border-amber-500 rounded-sm transition-all duration-300 hover:bg-amber-500 hover:text-zinc-950 focus:outline-none"
                        >
                            <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-amber-500 rounded-full group-hover:w-56 group-hover:h-56 opacity-10"></span>
                            <span className="relative">Descoperă Colecția</span>
                        </Link>
                    </main>

                    {/* Showcase Section */}
                    <section className="mt-24 pb-20">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {/* Card 1: Royal Blue */}
                            <div className="group relative overflow-hidden rounded-lg border border-zinc-900 bg-zinc-900/50 hover:border-amber-900/50 transition duration-500">
                                <div className="aspect-[3/4] w-full overflow-hidden bg-zinc-800 relative">
                                    <img
                                        src="/images/corset-albastru.jpg"
                                        alt="Royal Blue Velvet"
                                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition duration-500" />
                                </div>
                                <div className="p-6 text-center">
                                    <h3 className="text-xl font-serif text-amber-500 mb-2">Royal Blue Velvet</h3>
                                    <p className="text-sm text-gray-500">Catifea regală și detalii manuale</p>
                                </div>
                            </div>

                            {/* Card 2: Ivory Silk */}
                            <div className="group relative overflow-hidden rounded-lg border border-zinc-900 bg-zinc-900/50 hover:border-amber-900/50 transition duration-500">
                                <div className="aspect-[3/4] w-full overflow-hidden bg-zinc-800 relative">
                                    <img
                                        src="/images/corset-alb.jpg"
                                        alt="Ivory Silk Whisper"
                                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition duration-500" />
                                </div>
                                <div className="p-6 text-center">
                                    <h3 className="text-xl font-serif text-amber-500 mb-2">Ivory Silk Whisper</h3>
                                    <p className="text-sm text-gray-500">Rafinament absolut în mătase naturală</p>
                                </div>
                            </div>

                            {/* Card 3: Pearl Essence */}
                            <div className="group relative overflow-hidden rounded-lg border border-zinc-900 bg-zinc-900/50 hover:border-amber-900/50 transition duration-500">
                                <div className="aspect-[3/4] w-full overflow-hidden bg-zinc-800 relative">
                                    <img
                                        src="/images/corset-bridal.jpg"
                                        alt="Pearl Essence"
                                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition duration-500" />
                                </div>
                                <div className="p-6 text-center">
                                    <h3 className="text-xl font-serif text-amber-500 mb-2">Pearl Essence</h3>
                                    <p className="text-sm text-gray-500">O bijuterie vestimentară strălucitoare</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
}
