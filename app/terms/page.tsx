export default function TermsPage() {
    return (
        <div className="container mx-auto px-4 py-32 max-w-3xl">
            <h1 className="text-4xl font-display text-white mb-8">Terms of Service</h1>
            <div className="prose prose-invert">
                <p className="text-white/60 mb-4">
                    Last updated: February 10, 2026
                </p>
                <p className="text-white/80 mb-6">
                    By accessing or using the Fitjar Visuals website and services, you agree to be bound by these Terms of Service.
                </p>
                <h2 className="text-2xl font-medium text-white mt-8 mb-4">Booking & Payments</h2>
                <p className="text-white/80 mb-6">
                    A non-refundable retainer is required to secure your date. The remaining balance is due prior to the scheduled session or event as outlined in your specific contract.
                </p>
                <h2 className="text-2xl font-medium text-white mt-8 mb-4">Cancellations</h2>
                <p className="text-white/80 mb-6">
                    Cancellations must be made in writing. Retainers are non-refundable but may be transferable to a new date at the discretion of Fitjar Visuals.
                </p>
                <h2 className="text-2xl font-medium text-white mt-8 mb-4">Image Usage</h2>
                <p className="text-white/80 mb-6">
                    Fitjar Visuals retains the copyright to all images. Clients receive a print release for personal use. Commercial use requires a separate licensing agreement.
                </p>
            </div>
        </div>
    );
}
