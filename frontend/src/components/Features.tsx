export default function Features() {
  return (
    <section className="py-16 px-8 grid md:grid-cols-3 gap-8">
      <div className="p-6 shadow-lg rounded-xl">
        <h3 className="text-xl font-semibold mb-2">Fast</h3>
        <p>Next.js makes your app super fast.</p>
      </div>

      <div className="p-6 shadow-lg rounded-xl">
        <h3 className="text-xl font-semibold mb-2">Modern</h3>
        <p>Built with latest React features.</p>
      </div>

      <div className="p-6 shadow-lg rounded-xl">
        <h3 className="text-xl font-semibold mb-2">Scalable</h3>
        <p>Ready for production deployment.</p>
      </div>
    </section>
  );
}
