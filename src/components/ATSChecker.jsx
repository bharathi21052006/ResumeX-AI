import { useState } from "react";
import { generateATSScore } from "../services/ATSScore";

function ATSChecker({ resumeData }) {

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);


  const handleCheckATS = async () => {

    setLoading(true);

    try {

      const response = await generateATSScore(resumeData || {});
      setResult(response);

    } catch (error) {

      console.error("ATS Error:", error);
      alert(error.message || "Failed to generate ATS Score");

    }

    setLoading(false);
  };


  const getBadge = () => {

    if (!result) return "";

    if (result.score >= 90) return "🏆 Gold";
    if (result.score >= 75) return "🥈 Silver";
    if (result.score >= 60) return "🥉 Bronze";

    return "📄 Beginner";
  };


  return (

    <div className="bg-white rounded-3xl shadow-2xl p-8 mt-10 border">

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

          className="bg-purple-600 text-white px-8 py-3 rounded-xl font-semibold"

        >

          {loading ? "Analyzing..." : "Check ATS Score"}

        </button>


      </div>



      {result && (

        <div className="mt-10">


          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white text-center">


            <h2 className="text-3xl font-bold">
              Resume Analysis
            </h2>


            <div className="text-7xl font-bold mt-6">

              {result.score}

            </div>


            <p className="text-xl mt-3">
              ATS Score / 100
            </p>


            <div className="mt-4 bg-white text-gray-800 inline-block px-5 py-2 rounded-full font-bold">

              {getBadge()}

            </div>


          </div>




          <div className="grid md:grid-cols-3 gap-6 mt-10">


            <div className="bg-green-100 p-6 rounded-2xl">

              <h3 className="text-xl font-bold">
                ✅ Strengths
              </h3>

              <p className="text-5xl font-bold mt-4">
                {result.strengths.length}
              </p>

            </div>



            <div className="bg-red-100 p-6 rounded-2xl">

              <h3 className="text-xl font-bold">
                ⚠ Improvements
              </h3>

              <p className="text-5xl font-bold mt-4">
                {result.improvements.length}
              </p>

            </div>



            <div className="bg-blue-100 p-6 rounded-2xl">

              <h3 className="text-xl font-bold">
                ⭐ Rating
              </h3>

              <p className="text-2xl mt-5">
                {getBadge()}
              </p>

            </div>


          </div>




          <div className="mt-10 bg-green-50 p-6 rounded-2xl">

            <h2 className="text-2xl font-bold text-green-700">
              ✅ Resume Strengths
            </h2>


            {result.strengths.map((item,index)=>(

              <div
                key={index}
                className="bg-white p-3 mt-3 rounded-xl"
              >

                ✔ {item}

              </div>

            ))}


          </div>





          <div className="mt-10 bg-red-50 p-6 rounded-2xl">


            <h2 className="text-2xl font-bold text-red-600">

              ⚠ Improvements

            </h2>



            {result.improvements.map((item,index)=>(

              <div

                key={index}

                className="bg-white p-3 mt-3 rounded-xl"

              >

                • {item}

              </div>


            ))}


          </div>




          <div className="mt-10 bg-indigo-50 p-6 rounded-2xl">


            <h2 className="text-2xl font-bold text-indigo-700">

              💡 ATS Recommendation

            </h2>


            <p className="mt-3">

              {result.score >= 90 &&
              "Excellent! Your resume is highly ATS-friendly."}


              {result.score >= 75 &&
              result.score < 90 &&
              "Good resume. Add more details to improve."}


              {result.score >= 60 &&
              result.score < 75 &&
              "Complete missing sections to increase score."}


              {result.score < 60 &&
              "Add more resume information."}


            </p>


          </div>



        </div>

      )}



    </div>

  );

}


export default ATSChecker;