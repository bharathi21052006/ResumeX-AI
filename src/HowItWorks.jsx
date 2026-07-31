function HowItWorks() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center">
          How It Works
        </h2>

        <p className="text-center text-gray-500 mt-4 mb-16">
          Build your resume in just 3 easy steps.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-slate-50 rounded-3xl p-8 shadow-lg text-center">
            <div className="text-6xl mb-5">📝</div>
            <h3 className="text-2xl font-bold mb-4">
              Step 1
            </h3>
            <p className="text-gray-600">
              Enter your personal details, education, skills and experience.
            </p>
          </div>

          <div className="bg-slate-50 rounded-3xl p-8 shadow-lg text-center">
            <div className="text-6xl mb-5">🤖</div>
            <h3 className="text-2xl font-bold mb-4">
              Step 2
            </h3>
            <p className="text-gray-600">
              AI generates a professional ATS-friendly resume instantly.
            </p>
          </div>

          <div className="bg-slate-50 rounded-3xl p-8 shadow-lg text-center">
            <div className="text-6xl mb-5">📄</div>
            <h3 className="text-2xl font-bold mb-4">
              Step 3
            </h3>
            <p className="text-gray-600">
              Preview your resume and download it as a high-quality PDF.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;