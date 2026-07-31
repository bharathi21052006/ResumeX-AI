import { useState } from "react";
import { generateATSScore } from "../services/ATSScore";

function ATSChecker({ resumeData }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleCheckATS = async () => {
    setLoading(true);

    try {
      const response = await generateATSScore(resumeData);
      setResult(response);
    } catch (error) {
      console.log(error);
      alert("Failed to generate ATS Score");
    }

    setLoading(false);
  };

  const getScoreColor = () => {
    if (!result) return "text-gray-600";

    if (result.score >= 80) return "text-green-600";
    if (result.score >= 60) return "text-yellow-500";

    return "text-red-600";
  };

  const getProgressColor = () => {
    if (!result) return "bg-gray-500";

    if (result.score >= 80) return "bg-green-500";
    if (result.score >= 60) return "bg-yellow-500";

    return "bg-red-500";
  };

  const getBadge = () => {
    if (!result) return "";

    if (result.score >= 90) return "🏆 Gold";
    if (result.score >= 75) return "🥈 Silver";
    if (result.score >= 60) return "🥉 Bronze";

    return "📄 Beginner";
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 mt-10 border border-gray-200">

      {/* Header */}

      <div className="flex flex-col md:flex-row justify-between items-center gap-5">

        <div>
          <h2 className="text-4xl font-bold text-gray-800">
            🎯 ATS Resume Checker
          </h2>

          <p className="text-gray-500 mt-2">
            Analyze your resume and improve ATS compatibility.
          </p>
        </div>

        <button
          onClick={handleCheckATS}
          disabled={loading}
          className="bg-purple-600 hover:bg-purple-700 transition text-white px-8 py-3 rounded-xl font-semibold shadow-lg"
        >
          {loading ? "Analyzing..." : "Check ATS Score"}
        </button>

      </div>

      {result && (
        <div className="mt-10">

          {/* Score */}

          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl text-white p-8 shadow-xl">

            <div className="flex flex-col lg:flex-row justify-between items-center gap-8">

              <div>

                <h2 className="text-3xl font-bold">
                  Resume Analysis
                </h2>

                <p className="mt-2 opacity-90">
                  AI-inspired ATS Evaluation
                </p>

              </div>

              <div className="text-center">

                <div className={`text-7xl font-extrabold ${getScoreColor()} bg-white rounded-full w-40 h-40 flex items-center justify-center mx-auto`}>
                  {result.score}
                </div>

                <p className="mt-4 text-xl font-semibold">
                  ATS Score / 100
                </p>

                <span className="inline-block mt-3 bg-white text-gray-800 px-5 py-2 rounded-full font-bold">
                  {getBadge()}
                </span>

              </div>

            </div>

          </div>

          {/* Progress */}

          <div className="mt-10 bg-gray-50 rounded-2xl p-6 shadow">

            <div className="flex justify-between mb-3">

              <span className="font-bold">
                Resume Completion
              </span>

              <span className="font-bold">
                {result.score}%
              </span>

            </div>

            <div className="w-full bg-gray-300 rounded-full h-6">

              <div
                className={`${getProgressColor()} h-6 rounded-full transition-all duration-1000`}
                style={{ width: `${result.score}%` }}
              />

            </div>

          </div>

          {/* Statistics */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

            <div className="bg-green-100 rounded-2xl p-6 shadow">

              <h3 className="text-xl font-bold text-green-700">
                ✅ Strengths
              </h3>

              <p className="text-5xl font-bold mt-4">
                {result.strengths.length}
              </p>

            </div>

            <div className="bg-red-100 rounded-2xl p-6 shadow">

              <h3 className="text-xl font-bold text-red-700">
                ⚠ Improvements
              </h3>

              <p className="text-5xl font-bold mt-4">
                {result.improvements.length}
              </p>

            </div>

            <div className="bg-blue-100 rounded-2xl p-6 shadow">

              <h3 className="text-xl font-bold text-blue-700">
                ⭐ Rating
              </h3>

              <p className="text-3xl font-bold mt-6">
                {getBadge()}
              </p>

            </div>

          </div>

          {/* Strengths */}

          <div className="mt-10 bg-green-50 rounded-2xl p-6 border border-green-300">

            <h2 className="text-2xl font-bold text-green-700 mb-5">
              ✅ Resume Strengths
            </h2>

            <div className="space-y-3">

              {result.strengths.map((item, index) => (

                <div
                  key={index}
                  className="bg-white p-4 rounded-xl shadow"
                >
                  ✔ {item}
                </div>

              ))}

            </div>

          </div>

          {/* Improvements */}

          <div className="mt-10 bg-red-50 rounded-2xl p-6 border border-red-300">

            <h2 className="text-2xl font-bold text-red-600 mb-5">
              ⚠ Improvements
            </h2>

            <div className="space-y-3">

              {result.improvements.map((item, index) => (

                <div
                  key={index}
                  className="bg-white p-4 rounded-xl shadow"
                >
                  • {item}
                </div>

              ))}

            </div>

          </div>

          {/* Recommendation */}

          <div className="mt-10 bg-indigo-50 border border-indigo-300 rounded-2xl p-6">

            <h2 className="text-2xl font-bold text-indigo-700">
              💡 ATS Recommendation
            </h2>

            <p className="mt-3 text-gray-700 leading-7">

              {result.score >= 90 &&
                "Excellent! Your resume is highly ATS-friendly and ready for professional job applications."}

              {result.score >= 75 &&
                result.score < 90 &&
                "Your resume is strong. Adding certifications and experience can improve it further."}

              {result.score >= 60 &&
                result.score < 75 &&
                "Your resume is good, but completing missing sections will increase your ATS score."}

              {result.score < 60 &&
                "Your resume needs more information. Complete all sections to make it ATS-friendly."}

            </p>

          </div>

        </div>
      )}

    </div>
  );
}

export default ATSChecker;