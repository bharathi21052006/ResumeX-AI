function ResumeAnalytics({ resumeData }) {

  const sections = [

    {
      name: "Personal Info",
      completed:
        resumeData.fullName &&
        resumeData.email &&
        resumeData.phone &&
        resumeData.location,
    },


    {
      name: "Education",
      completed:
        resumeData.education &&
        resumeData.education.degree &&
        resumeData.education.college &&
        resumeData.education.university,
    },


    {
      name: "Skills",
      completed:
        resumeData.skills &&
        resumeData.skills.length > 0,
    },


    {
      name: "Experience",
      completed:
        resumeData.experience &&
        (
          resumeData.experience.company ||
          resumeData.experience.role ||
          resumeData.experience.description
        ),
    },


    {
      name: "Projects",
      completed:
        resumeData.project &&
        resumeData.project.title &&
        resumeData.project.description,
    },


    {
      name: "Certifications",
      completed:
        resumeData.certifications &&
        resumeData.certifications.length > 0,
    },


    {
      name: "Languages",
      completed:
        resumeData.languages &&
        resumeData.languages.length > 0,
    },

  ];


  const completedCount = sections.filter(
    (section) => section.completed
  ).length;


  const percentage = Math.round(
    (completedCount / sections.length) * 100
  );


  let rating = "";
  let badge = "";


  if (percentage >= 90) {

    rating = "Excellent";
    badge = "🏆 Gold";

  } 
  
  else if (percentage >= 75) {

    rating = "Very Good";
    badge = "🥈 Silver";

  } 
  
  else if (percentage >= 60) {

    rating = "Good";
    badge = "🥉 Bronze";

  } 
  
  else {

    rating = "Needs Improvement";
    badge = "📄 Beginner";

  }



  return (

    <div className="bg-white rounded-3xl shadow-xl p-8 mt-10">


      {/* Header */}

      <h2 className="text-3xl font-bold text-blue-700 mb-6">

        📊 Resume Analytics

      </h2>



      {/* Progress */}

      <div className="mb-8">


        <div className="flex justify-between mb-2">


          <span className="font-semibold">

            Resume Completion

          </span>


          <span className="font-bold">

            {percentage}%

          </span>


        </div>



        <div className="w-full h-5 bg-gray-200 rounded-full">


          <div

            className="h-5 bg-blue-600 rounded-full transition-all duration-700"

            style={{
              width:`${percentage}%`
            }}

          ></div>


        </div>


      </div>




      {/* Dashboard Cards */}


      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">



        <div className="bg-blue-100 rounded-xl p-6 shadow">


          <h3 className="text-lg font-bold">

            📊 Completion

          </h3>


          <p className="text-4xl font-bold mt-3">

            {percentage}%

          </p>


        </div>




        <div className="bg-green-100 rounded-xl p-6 shadow">


          <h3 className="text-lg font-bold">

            ⭐ Rating

          </h3>


          <p className="text-3xl font-bold mt-3">

            {rating}

          </p>


        </div>





        <div className="bg-yellow-100 rounded-xl p-6 shadow">


          <h3 className="text-lg font-bold">

            🏆 Badge

          </h3>


          <p className="text-3xl font-bold mt-3">

            {badge}

          </p>


        </div>



      </div>






      {/* Section Status */}


      <h3 className="text-2xl font-bold mb-4">

        📋 Resume Sections

      </h3>




      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">



        {
          sections.map((section,index)=>(


            <div

              key={index}

              className={`rounded-xl p-4 shadow flex justify-between items-center ${
                
                section.completed
                ? "bg-green-100"
                : "bg-red-100"

              }`}

            >


              <span className="font-semibold">

                {section.name}

              </span>



              <span className="text-2xl">

                {
                  section.completed
                  ? "✅"
                  : "❌"
                }

              </span>



            </div>


          ))
        }



      </div>






      {/* Missing Sections */}



      <div className="mt-10">


        <h3 className="text-2xl font-bold mb-4 text-red-600">

          🚨 Missing Sections

        </h3>



        {
          sections.filter(
            (s)=>!s.completed
          ).length === 0 ? (



            <div className="bg-green-100 p-4 rounded-xl shadow">

              🎉 Excellent! Your resume is complete.

            </div>



          ) : (



            <div className="space-y-3">


              {
                sections
                .filter(
                  (s)=>!s.completed
                )
                .map((section,index)=>(


                  <div

                    key={index}

                    className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg"

                  >

                    ➜ Please complete the{" "}

                    <b>

                      {section.name}

                    </b>

                    {" "}section.


                  </div>


                ))
              }


            </div>


          )
        }


      </div>






      {/* Resume Tips */}



      <div className="mt-10 bg-yellow-50 border border-yellow-300 rounded-xl p-5">


        <h3 className="text-2xl font-bold mb-4">

          💡 Resume Tips

        </h3>



        <ul className="list-disc ml-6 space-y-2">


          <li>
            Add measurable achievements.
          </li>


          <li>
            Use ATS-friendly keywords.
          </li>


          <li>
            Keep your resume within one page.
          </li>


          <li>
            Add internships if available.
          </li>


          <li>
            Add certifications to improve ATS score.
          </li>


          <li>
            Include strong projects with descriptions.
          </li>


        </ul>



      </div>




    </div>

  );

}


export default ResumeAnalytics;