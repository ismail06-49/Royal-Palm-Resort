import Link from "next/link"

function Hero() {
    return (
        <div className="absolute z-10 top-1/2 left-1/2 -translate-1/2 mx-auto px-4">
            <div className="bg-primary/15 rounded-2xl p-8 max-w-3xl mx-auto text-center">
                <h1 className="heading-1 text-secondary/75 mb-4">
                    Welcome to Royal Palm Resort
                </h1>
                <p className="text-lg font-bold uppercase text-accent mb-6">
                    Luxury & Comfort in the Heart of Marrakech
                </p>
                <Link href="/rooms" className="btn btn-primary px-6 py-3">
                    Explore Our Rooms
                </Link>
            </div>
        </div>
    )
}

export default Hero
