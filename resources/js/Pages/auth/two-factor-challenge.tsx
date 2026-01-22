import { Head, Link } from '@inertiajs/react';
import AuthLayout from '@/layouts/auth-layout';

export default function TwoFactorChallenge() {
    return (
        <AuthLayout
            title="Two-Factor Authentication"
            description="Two-factor authentication is currently unavailable."
        >
            <Head title="Two-Factor Authentication" />

            <div className="space-y-6 text-center">
                <p className="text-sm text-muted-foreground">
                    Please contact support or try again later.
                </p>
                <Link href="/login" className="underline text-sm">
                    Back to Login
                </Link>
            </div>
        </AuthLayout>
    );
}
