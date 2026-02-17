export default function Banner() {
  return (
    <section className="h-[80vh] flex flex-col justify-center items-center bg-gray-100 text-center">
      <h2 className="text-4xl font-bold mb-4">Welcome to My Website</h2>
      <p className="text-gray-600 mb-6">Built with Next.js & Tailwind CSS</p>
      <button className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800">
        Get Started
      </button>
    </section>
  );
}