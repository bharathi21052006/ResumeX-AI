function Stats() {
  return (
    <section className="bg-blue-600 py-16">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">

        <div>
          <h2 className="text-5xl font-bold">10K+</h2>
          <p className="mt-2">Happy Users</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold">50+</h2>
          <p className="mt-2">Templates</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold">98%</h2>
          <p className="mt-2">ATS Score</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold">100K+</h2>
          <p className="mt-2">Resumes Created</p>
        </div>

      </div>
    </section>
  );
}

export default Stats;