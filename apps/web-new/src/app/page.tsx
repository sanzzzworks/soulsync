import Link from "next/link";

export default function HomePage() {
  return (
    <section className="flex flex-col items-center justify-center h-[80vh] text-center">
      <h2 className="text-5xl md:text-6xl font-extrabold text-blue-600 mb-6">
        Welcome to SoulSync 🌱
      </h2>
      <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-8">
        
Your trusted companion for mental wellness. Reflect on your emotions, build healthier habits, and discover balance in everyday life.
      </p>
      <Link
        href="/prompt"
        className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 transition"
      >
        Get Started
      </Link>
    </section>
  );
}


