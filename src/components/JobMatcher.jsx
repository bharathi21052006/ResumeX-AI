import { useState } from "react";
import { analyzeJobMatch } from "../services/jobMatch";

function JobMatcher() {
  const [resume, setResume] = useState("");
  const [job, setJob] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!resume.trim() || !job.trim()) {
      alert("Please paste both Resume and Job Description.");
      return;
    }

    try {
      setLoading(true);

      const response = await analyzeJobMatch(resume, job);

      setResult(response);
    } catch (error) {
      console.error(error);
      alert("Failed to analyze.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-xl p-8">

        <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
          🤖 AI Job Match Analyzer
        </h1>

        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <h2 className="font-bold mb-3">Resume</h2>

            <textarea
              className="w-full h-80 border rounded-lg p-4"
              value={resume}
              onChange={(e) => setResume(e.target.value)}
              placeholder="Paste Resume..."
            />
          </div>

          <div>
            <h2 className="font-bold mb-3">Job Description</h2>

            <textarea
              className="w-full h-80 border rounded-lg p-4"
              value={job}
              onChange={(e) => setJob(e.target.value)}
              placeholder="Paste Job Description..."
            />
          </div>

        </div>

        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="mt-8 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
        >
          {loading ? "Analyzing..." : "Analyze Match"}
        </button>

        {result && (
          <div className="mt-8 bg-gray-100 rounded-lg p-6 whitespace-pre-wrap">
            <h2 className="text-2xl font-bold text-green-600 mb-4">
              Analysis Result
            </h2>

            <pre className="whitespace-pre-wrap">
              {result}
            </pre>
          </div>
        )}

      </div>

    </div>
  );
}

export default JobMatcher;