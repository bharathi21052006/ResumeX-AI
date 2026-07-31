import { useState } from "react";
import { analyzeJobMatch } from "../services/jobMatcher";


function JobMatchAnalyzer({ resumeData }) {

  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);


  const handleAnalyze = async () => {

    if (!jobDescription.trim()) {
      alert("Please enter the Job Description");
      return;
    }


    try {

      setLoading(true);


      const response = await analyzeJobMatch(
        resumeData,
        jobDescription
      );


      setResult({

        matchScore: response?.matchScore || 0,

        atsScore: response?.atsScore || 0,

        matchedSkills: response?.matchedSkills || [],

        missingSkills: response?.missingSkills || [],

        suggestions: response?.suggestions || []

      });


    } catch (error) {

      console.error(error);

      alert("Analysis Failed");

    } finally {

      setLoading(false);

    }

  };


  return (

    <div className="bg-white rounded-3xl shadow-xl p-8 mt-10">


      <h2 className="text-3xl font-bold text-purple-700">
        🎯 AI Job Match Analyzer
      </h2>


      <p className="text-gray-500 mt-2 mb-6">
        Paste a Job Description and compare it with your resume.
      </p>



      <textarea

        value={jobDescription}

        onChange={(e)=>setJobDescription(e.target.value)}

        placeholder="Paste Job Description..."

        className="w-full h-48 border-2 border-purple-200 rounded-xl p-4 focus:outline-none focus:border-purple-500"

      />



      <button

        onClick={handleAnalyze}

        disabled={loading}

        className={`mt-6 w-full py-3 rounded-xl font-bold text-lg ${
          loading
          ? "bg-gray-400 cursor-not-allowed"
          : "bg-purple-600 hover:bg-purple-700 text-white"
        }`}

      >

        {loading ? "Analyzing..." : "🚀 Analyze Job Match"}

      </button>




      {result && (

        <div className="mt-8">



          <div className="grid md:grid-cols-2 gap-5">


            <div className="bg-green-100 rounded-2xl p-6 text-center shadow">

              <h3 className="text-xl font-bold text-green-700">
                🎯 Job Match
              </h3>


              <p className="text-5xl font-extrabold mt-3">
                {result.matchScore}%
              </p>

            </div>




            <div className="bg-blue-100 rounded-2xl p-6 text-center shadow">

              <h3 className="text-xl font-bold text-blue-700">
                📊 ATS Score
              </h3>


              <p className="text-5xl font-extrabold mt-3">
                {result.atsScore}/100
              </p>

            </div>


          </div>




          <div className="mt-8">

            <h3 className="text-xl font-bold text-green-700 mb-3">
              ✅ Matching Skills
            </h3>


            <div className="flex flex-wrap gap-3">


              {result.matchedSkills.length > 0 ? (

                result.matchedSkills.map((skill)=> (

                  <span

                    key={skill}

                    className="bg-green-500 text-white px-4 py-2 rounded-full"

                  >

                    {skill}

                  </span>

                ))

              ) : (

                <p>No matching skills found.</p>

              )}


            </div>

          </div>





          <div className="mt-8">


            <h3 className="text-xl font-bold text-red-600 mb-3">
              ❌ Missing Skills
            </h3>



            <div className="flex flex-wrap gap-3">


              {result.missingSkills.length > 0 ? (

                result.missingSkills.map((skill)=> (

                  <span

                    key={skill}

                    className="bg-red-500 text-white px-4 py-2 rounded-full"

                  >

                    {skill}

                  </span>

                ))

              ) : (

                <p>No missing skills.</p>

              )}


            </div>


          </div>





          <div className="mt-8">


            <h3 className="text-xl font-bold text-purple-700 mb-3">
              💡 Suggestions
            </h3>



            <ul className="space-y-2">


              {result.suggestions.length > 0 ? (

                result.suggestions.map((item,index)=>(

                  <li

                    key={index}

                    className="bg-purple-50 border-l-4 border-purple-500 p-3 rounded"

                  >

                    {item}

                  </li>


                ))

              ) : (

                <li>No suggestions available.</li>

              )}


            </ul>


          </div>



        </div>

      )}


    </div>

  );

}


export default JobMatchAnalyzer;