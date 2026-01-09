const features = [
    {
        title: 'AI Email Generator',
        description: 'Generate high-quality sales emails instantly using GPT-powered AI.'
    },
    {
        title: 'Personalization Engine',
        description: 'Tailor emails to each prospect using context and intent.'
    },
    {
        title: 'Team Collaboration',
        description: 'Share templates and collaborate with your sales team.'
    }
];


export default function Features() {
    return (
        <section id="features" className="py-24">
            <div className="max-w-7xl mx-auto px-6">
                <h3 className="text-4xl font-bold text-center">Powerful Features</h3>
                <div className="mt-16 grid md:grid-cols-3 gap-10">
                    {features.map((f, i) => (
                        <div key={i} className="p-8 border rounded-2xl hover:shadow-lg transition">
                            <h4 className="text-xl font-semibold">{f.title}</h4>
                            <p className="mt-4 text-gray-600">{f.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}