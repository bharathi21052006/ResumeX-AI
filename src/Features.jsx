function Features() {
  const features = [
    {
      icon: "🤖",
      title: "AI Resume Builder",
      desc: "Generate professional and ATS-friendly resumes using Artificial Intelligence within minutes.",
    },
    {
      icon: "📊",
      title: "ATS Score Checker",
      desc: "Analyze your resume and receive an ATS score with smart suggestions to improve it.",
    },
    {
      icon: "💼",
      title: "AI Job Match",
      desc: "Compare your resume with job descriptions and identify missing skills instantly.",
    },
    {
      icon: "✉️",
      title: "AI Cover Letter",
      desc: "Create personalized and professional cover letters for every job application.",
    },
    {
      icon: "📄",
      title: "Multiple Templates",
      desc: "Choose from modern, professional, and ATS-optimized resume templates.",
    },
    {
      icon: "📥",
      title: "One Click PDF",
      desc: "Download your resume instantly as a high-quality PDF ready for interviews.",
    },
    {
      icon: "📈",
      title: "Resume Analytics",
      desc: "Track resume completion, strengths, missing sections, and overall quality.",
    },
    {
      icon: "🌐",
      title: "Public Resume Sharing",
      desc: "Share your resume with recruiters using a public link for quick access.",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-100">
      <div className="max-w-7xl mx-auto px-8">

        {/* Heading */}

        <h2 className="text-5xl font-extrabold text-center text-slate-800">
          Why Choose ResumeX AI?
        </h2>

        <p className="text-center text-gray-600 text-lg mt-5 max-w-3xl mx-auto">
          ResumeX AI combines Artificial Intelligence with modern resume
          building tools to help students and professionals create
          ATS-friendly resumes, improve job matching, and increase interview
          opportunities.
        </p>

        {/* Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {features.map((feature, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-300 border border-gray-100"
            >

              <div className="text-5xl mb-5">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold text-slate-800">
                {feature.title}
              </h3>

              <p className="text-gray-600 mt-4 leading-7">
                {feature.desc}
              </p>

            </div>

          ))}

        </div>

        {/* Bottom Section */}

        <div className="mt-20 bg-blue-600 rounded-3xl p-10 text-center text-white shadow-xl">

          <h3 className="text-3xl font-bold">
            🚀 Ready to Build Your Dream Resume?
          </h3>

          <p className="mt-4 text-blue-100 text-lg">
            Create a professional resume with AI, improve your ATS score,
            generate cover letters, and land your dream job faster.
          </p>

          <button
            onClick={() => (window.location.href = "/resume-builder")}
            className="mt-8 bg-white text-blue-700 px-8 py-4 rounded-2xl font-bold hover:bg-gray-100 transition"
          >
            Build Resume Now
          </button>

        </div>

      </div>
    </section>
  );
}

export default Features;