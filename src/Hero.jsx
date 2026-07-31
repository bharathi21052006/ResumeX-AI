import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-900 to-cyan-500 flex items-center">

      <div className="max-w-7xl mx-auto px-8 py-20 grid lg:grid-cols-2 gap-14 items-center">

        {/* Left Content */}
        <div>

          <span className="inline-block bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-semibold shadow">
            🚀 AI Powered Resume Builder
          </span>

          <h1 className="text-5xl lg:text-7xl font-black text-white leading-tight mt-8">
            Build Your
            <br />
            Dream Resume
            <br />
            with AI
          </h1>

          <p className="text-blue-100 text-lg lg:text-xl mt-8 leading-8 max-w-xl">
            Create professional ATS-friendly resumes in minutes using AI.
            Analyze your resume, improve your ATS score, generate cover letters,
            and download beautiful resumes instantly.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-5 mt-10">

            <button
              onClick={() => navigate("/resume-builder")}
              className="bg-white text-blue-700 px-8 py-4 rounded-2xl font-bold hover:scale-105 transition duration-300 shadow-lg"
            >
              🚀 Build Resume
            </button>

            <button
              onClick={() => navigate("/templates")}
              className="border-2 border-white text-white px-8 py-4 rounded-2xl hover:bg-white hover:text-blue-700 transition duration-300"
            >
              📄 View Templates
            </button>

          </div>

          {/* Statistics */}
          <div className="grid grid-cols-3 gap-6 mt-16 text-white">

            <div>
              <h2 className="text-4xl font-bold">10K+</h2>
              <p className="text-blue-100 mt-2">Users</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold">3+</h2>
              <p className="text-blue-100 mt-2">Templates</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold">98%</h2>
              <p className="text-blue-100 mt-2">ATS Score</p>
            </div>

          </div>

        </div>

        {/* Right Side */}
        <div>

          <div className="bg-white rounded-3xl p-8 shadow-2xl hover:scale-105 transition duration-500">

            <h2 className="text-2xl font-bold text-gray-800">
              📄 Resume Preview
            </h2>

            <div className="mt-8 space-y-5">

              <div className="h-4 rounded bg-slate-300"></div>
              <div className="h-4 rounded bg-slate-200 w-2/3"></div>
              <div className="h-4 rounded bg-slate-300"></div>
              <div className="h-4 rounded bg-slate-300 w-5/6"></div>
              <div className="h-4 rounded bg-slate-200 w-1/2"></div>

            </div>

            <div className="bg-green-100 rounded-2xl mt-10 p-6">

              <p className="text-green-700 font-bold">
                ATS SCORE
              </p>

              <h1 className="text-6xl font-black text-green-600 mt-2">
                98%
              </h1>

              <p className="text-slate-600 mt-2">
                Excellent Resume Quality
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;