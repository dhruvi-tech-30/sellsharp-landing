export default function Hero() {
    return (
        <section className="pt-32 pb-24 bg-linear-to-br from-indigo-50 to-white">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-5xl font-extrabold leading-tight">
                        Write High-Converting Sales Emails
                        <span className="text-indigo-600"> with AI</span>
                    </h2>
                    <p className="mt-6 text-lg text-gray-600">
                        SellSharp helps sales teams craft personalized, persuasive emails in seconds using AI.
                    </p>
                    <div className="mt-8 flex gap-4">
                        <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl">
                            Start Free Trial
                        </button>
                        <button className="border px-6 py-3 rounded-xl">Live Demo</button>
                    </div>
                </div>
                <div className="bg-white shadow-xl rounded-2xl p-6">
                    <p className="text-sm text-gray-500">AI Generated Email Preview</p>
                    <div className="mt-4 bg-gray-100 rounded-xl p-4 text-sm">
                        Hi John,\n\nI noticed your team is scaling fast. SellSharp helps you close deals faster by writing emails that convert...\n\nBest,\nAlex
                    </div>
                </div>
            </div>
        </section>
    );
}