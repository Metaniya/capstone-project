export default function Home() {
  return (
    <div className="space-y-6">
      <h2 className="text-4xl font-extrabold text-gray-900">Welcome to my project.</h2>
      <p className="text-lg text-gray-600 max-w-2xl">
        This is a clean, responsive layout built with Next.js and Tailwind. 
        It is ready for our blog content and dashboard features.
      </p>
      <div className="pt-4">
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
          View Blog
        </button>
      </div>
    </div>
  );
}