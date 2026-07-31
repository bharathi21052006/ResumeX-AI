function ResumeTemplate5({ resumeData, theme }) {

  const colors = {
    blue: {
      sidebar: "bg-blue-700",
      title: "text-blue-700",
      border: "border-blue-700",
    },
    green: {
      sidebar: "bg-green-700",
      title: "text-green-700",
      border: "border-green-700",
    },
    purple: {
      sidebar: "bg-purple-700",
      title: "text-purple-700",
      border: "border-purple-700",
    },
    red: {
      sidebar: "bg-red-700",
      title: "text-red-700",
      border: "border-red-700",
    },
    black: {
      sidebar: "bg-black",
      title: "text-black",
      border: "border-black",
    },
  };

  const currentTheme = colors[theme] || colors.blue;

  return (

    <div className="max-w-6xl mx-auto bg-white shadow-2xl">

      <div className="grid grid-cols-3">

        {/* ================= LEFT SIDEBAR ================= */}

        <div className={`${currentTheme.sidebar} text-white p-8`}>

          <div className="flex justify-center">

            {
              resumeData.photo ?

              <img
                src={resumeData.photo}
                alt="Profile"
                className="w-36 h-36 rounded-full object-cover border-4 border-white"
              />

              :

              <div className="w-36 h-36 rounded-full bg-white text-gray-500 flex items-center justify-center font-bold">

                PHOTO

              </div>

            }

          </div>

          <h1 className="text-3xl font-bold mt-6 text-center">

            {resumeData.fullName || "Your Name"}

          </h1>

          <p className="text-center mt-2 text-sm">

            {resumeData.objective || "Career Objective"}

          </p>

          {/* CONTACT */}

          <div className="mt-10">

            <h2 className="text-xl font-bold border-b pb-2">

              Contact

            </h2>

            <div className="mt-4 space-y-3 text-sm">

              <p>📧 {resumeData.email || "-"}</p>

              <p>📱 {resumeData.phone || "-"}</p>

              <p>📍 {resumeData.location || "-"}</p>

            </div>

          </div>

          {/* SKILLS */}

          <div className="mt-10">

            <h2 className="text-xl font-bold border-b pb-2">

              Skills

            </h2>

            <div className="mt-4 flex flex-wrap gap-2">

              {
                Array.isArray(resumeData.skills)

                ?

                resumeData.skills.map((skill,index)=>(

                  <span
                    key={index}
                    className="bg-white text-black px-3 py-1 rounded-full text-sm"
                  >

                    {skill}

                  </span>

                ))

                :

                <p>No Skills</p>

              }

            </div>

          </div>

          {/* LANGUAGES */}

          <div className="mt-10">

            <h2 className="text-xl font-bold border-b pb-2">

              Languages

            </h2>

            <div className="mt-4 space-y-2">

              {

                resumeData.languages?.map((lang,index)=>(

                  <p key={index}>

                    • {lang}

                  </p>

                ))

              }

            </div>

          </div>

        </div>

        {/* ================= RIGHT SIDE START ================= */}

        <div className="col-span-2 p-10">
                      {/* EDUCATION */}

          <section className="mb-8">

            <h2
              className={`text-2xl font-bold ${currentTheme.title} border-b-2 ${currentTheme.border} pb-2`}
            >
              Education
            </h2>

            <div className="mt-4">

              <h3 className="font-bold text-lg">
                {resumeData.education?.degree || "-"}
              </h3>

              <p>{resumeData.education?.college || "-"}</p>

              <p>{resumeData.education?.university || "-"}</p>

              <p>
                {resumeData.education?.startYear || "-"} -
                {" "}
                {resumeData.education?.endYear || "-"}
              </p>

              <p>
                CGPA : {resumeData.education?.cgpa || "-"}
              </p>

            </div>

          </section>

          {/* EXPERIENCE */}

          <section className="mb-8">

            <h2
              className={`text-2xl font-bold ${currentTheme.title} border-b-2 ${currentTheme.border} pb-2`}
            >
              Experience
            </h2>

            <div className="mt-4">

              <h3 className="font-bold text-lg">
                {resumeData.experience?.role || "-"}
              </h3>

              <p>{resumeData.experience?.company || "-"}</p>

              <p>{resumeData.experience?.duration || "-"}</p>

              <p className="mt-2">
                {resumeData.experience?.description || "-"}
              </p>

            </div>

          </section>

          {/* PROJECT */}

          <section className="mb-8">

            <h2
              className={`text-2xl font-bold ${currentTheme.title} border-b-2 ${currentTheme.border} pb-2`}
            >
              Projects
            </h2>

            <div className="mt-4">

              <h3 className="font-bold text-lg">
                {resumeData.project?.title || "-"}
              </h3>

              <p className="mt-2">
                {resumeData.project?.description || "-"}
              </p>

              <p className="mt-2">
                <strong>Technologies :</strong>{" "}
                {resumeData.project?.technologies || "-"}
              </p>

              {resumeData.project?.github && (

                <p className="mt-2 break-all">

                  <strong>GitHub :</strong>

                  <br />

                  <a
                    href={resumeData.project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 underline"
                  >
                    {resumeData.project.github}
                  </a>

                </p>

              )}

            </div>

          </section>

          {/* CERTIFICATIONS */}

          <section className="mb-8">

            <h2
              className={`text-2xl font-bold ${currentTheme.title} border-b-2 ${currentTheme.border} pb-2`}
            >
              Certifications
            </h2>

            <div className="mt-4">

              {

                resumeData.certifications?.length

                ?

                resumeData.certifications.map((cert,index)=>(

                  <p key={index}>

                    • {cert}

                  </p>

                ))

                :

                <p>No Certifications</p>

              }

            </div>

          </section>

        </div>

      </div>

    </div>

  );

}

export default ResumeTemplate5;