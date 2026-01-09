export default function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur border-b">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-indigo-600">SellSharp</h1>
                <div className="hidden md:flex gap-8 text-sm font-medium">
                    <a href="#features">Features</a>
                    <a href="#usecases">Use Cases</a>
                    <a href="#pricing">Pricing</a>
                </div>
                <button className="bg-indigo-600 text-white px-5 py-2 rounded-lg">
                    Get Started
                </button>
            </div>
        </nav>
    );
}