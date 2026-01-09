export default function Pricing() {
    return (
        <section id="pricing" className="py-24">
            <div className="max-w-5xl mx-auto px-6 text-center">
                <h3 className="text-4xl font-bold">Simple Pricing</h3>
                <div className="mt-12 grid md:grid-cols-2 gap-8">
                    <div className="border p-8 rounded-xl">
                        <h4 className="text-xl font-semibold">Starter</h4>
                        <p className="text-3xl font-bold mt-4">$19/mo</p>
                        <p className="mt-4 text-gray-600">For individuals & freelancers</p>
                    </div>
                    <div className="border p-8 rounded-xl bg-indigo-600 text-white">
                        <h4 className="text-xl font-semibold">Pro</h4>
                        <p className="text-3xl font-bold mt-4">$49/mo</p>
                        <p className="mt-4">For growing sales teams</p>
                    </div>
                </div>
            </div>
        </section>
    );
}