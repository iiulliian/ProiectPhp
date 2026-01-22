import { Link } from '@inertiajs/react';
import { type PropsWithChildren } from 'react';

import AppLogoIcon from '@/components/app-logo-icon';

interface AuthLayoutProps {
    name?: string;
    title?: string;
    description?: string;
}

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: PropsWithChildren<AuthLayoutProps>) {
    return (
        <div className="dark flex min-h-svh flex-col items-center justify-center gap-6 bg-zinc-950 p-6 md:p-10 font-sans text-gray-200">
            <div className="w-full max-w-sm">
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col items-center gap-4">
                        <Link
                            href="/"
                            className="flex flex-col items-center gap-2 font-medium"
                        >
                            <div className="mb-1 flex h-16 w-16 items-center justify-center rounded-md">
                                {/* Using Image or Icon tailored for theme */}
                                <AppLogoIcon className="size-16 fill-current text-amber-500" />
                            </div>
                            <span className="sr-only">{title}</span>
                        </Link>

                        <div className="space-y-2 text-center">
                            <h1 className="text-2xl font-serif text-amber-500 tracking-wide">{title}</h1>
                            <p className="text-center text-sm text-gray-400">
                                {description}
                            </p>
                        </div>
                    </div>
                    {/* Form Container with Premium Border/Glow */}
                    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 shadow-xl hover:border-amber-900/40 transition duration-500">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
