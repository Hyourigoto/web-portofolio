export default function Home() {
  return (
    <section className="py-16">
      <div className="text-center">
        <img
          src="/Profile.jpg"
          alt="Profile"
          className="w-32 h-32 rounded-full mx-auto mb-4"
        />
        <h1 className="text-4xl font-bold">Muhammad Rafa sapriansyah</h1>
        <p className="text-lg text-gray-600">
          Frontend developer | UI/UX Designer
        </p>
        <a
          href="/cv.pdf"
          className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
        >
          Lihat CV
        </a>
      </div>
    </section>
  );
}
