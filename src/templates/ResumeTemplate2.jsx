function ResumeTemplate2({ resumeData, theme }) {

  const colors = {

    blue: {
      bg: "bg-blue-700",
      text: "text-blue-700",
      badge: "text-blue-700",
      border: "border-blue-700"
    },

    green: {
      bg: "bg-green-700",
      text: "text-green-700",
      badge: "text-green-700",
      border: "border-green-700"
    },

    purple: {
      bg: "bg-purple-700",
      text: "text-purple-700",
      badge: "text-purple-700",
      border: "border-purple-700"
    },

    red: {
      bg: "bg-red-700",
      text: "text-red-700",
      badge: "text-red-700",
      border: "border-red-700"
    },

    black: {
      bg: "bg-black",
      text: "text-black",
      badge: "text-black",
      border: "border-black"
    }

  };


  const color = colors[theme] || colors.blue;


  const education = resumeData.education || {};
  const experience = resumeData.experience || {};
  const project = resumeData.project || {};


  const skills = Array.isArray(resumeData.skills)
    ? resumeData.skills
    : resumeData.skills?.split(",") || [];


  const languages = Array.isArray(resumeData.languages)
    ? resumeData.languages
    : resumeData.languages?.split(",") || [];


  const certifications = Array.isArray(resumeData.certifications)
    ? resumeData.certifications
    : resumeData.certifications?.split(",") || [];


  return (

    <div className="
      bg-white
      shadow-xl
      max-w-5xl
      mx-auto
      flex
      min-h-[1100px]
    ">


      {/* LEFT SIDE */}

      <aside className={`
        w-1/3
        ${color.bg}
        text-white
        p-6
      `}>


        {/* PHOTO */}

        <div className="
          flex
          justify-center
          mb-6
        ">

          {resumeData.photo ? (

            <img
              src={resumeData.photo}
              alt="profile"
              className="
                w-36
                h-36
                rounded-full
                border-4
                border-white
                object-cover
              "
            />

          ) : (

            <div className="
              w-36
              h-36
              rounded-full
              bg-white
              text-gray-700
              flex
              items-center
              justify-center
            ">
              Photo
            </div>

          )}

        </div>


        {/* NAME */}

        <h1 className="
          text-3xl
          font-bold
          text-center
        ">

          {resumeData.fullName || "Your Name"}

        </h1>


        {/* CONTACT */}

        <div className="
          mt-8
          space-y-3
          text-sm
        ">

          <p>
            📧 {resumeData.email || "-"}
          </p>

          <p>
            📱 {resumeData.phone || "-"}
          </p>

          <p>
            📍 {resumeData.location || "-"}
          </p>


          {resumeData.linkedin && (

            <p>
              🔗 {resumeData.linkedin}
            </p>

          )}


          {resumeData.github && (

            <p>
              💻 {resumeData.github}
            </p>

          )}

        </div>


        {/* SKILLS */}

        <div className="mt-10">

          <h2 className="
            text-xl
            font-bold
            border-b
            pb-2
          ">
            Skills
          </h2>


          <div className="
            flex
            flex-wrap
            gap-2
            mt-4
          ">

            {skills.length ? (

              skills.map((skill, index) => (

                <span
                  key={index}
                  className={`
                    bg-white
                    ${color.badge}
                    px-3
                    py-1
                    rounded-full
                    text-sm
                    font-semibold
                  `}
                >
                  {skill.trim()}
                </span>

              ))

            ) : (

              <p>
                No Skills
              </p>

            )}

          </div>

        </div>


        {/* LANGUAGES */}

        <div className="mt-10">

          <h2 className="
            text-xl
            font-bold
            border-b
            pb-2
          ">
            Languages
          </h2>


          <ul className="
            mt-3
            list-disc
            ml-5
          ">

            {languages.map((lang, index) => (

              <li key={index}>
                {lang}
              </li>

            ))}

          </ul>

        </div>


        {/* CERTIFICATIONS */}

        <div className="mt-10">

          <h2 className="
            text-xl
            font-bold
            border-b
            pb-2
          ">
            Certifications
          </h2>


          <ul className="
            mt-3
            list-disc
            ml-5
          ">

            {certifications.map((cert, index) => (

              <li key={index}>
                {cert}
              </li>

            ))}

          </ul>

        </div>


      </aside>


      {/* RIGHT SIDE */}

      <main className="
        w-2/3
        p-8
      ">


        {/* CAREER OBJECTIVE */}

        <ResumeSection
          title="Career Objective"
          color={color}
        >

          <p>
            {resumeData.objective || "-"}
          </p>

        </ResumeSection>


        {/* EDUCATION */}

        <ResumeSection
          title="Education"
          color={color}
        >

          <h3 className="
            font-bold
            text-lg
          ">

            {education.degree || "-"}

          </h3>


          <p>
            {education.college || "-"}
          </p>


          <p>
            {education.university || "-"}
          </p>


          <p>

            {education.startYear || "-"}
            -
            {education.endYear || "-"}

          </p>


          <p>

            CGPA :
            {education.cgpa || "-"}

          </p>

        </ResumeSection>


        {/* EXPERIENCE - OPTIONAL */}

        {(
          experience.role ||
          experience.company ||
          experience.duration ||
          experience.description
        ) && (

          <ResumeSection
            title="Experience"
            color={color}
          >

            {experience.role && (

              <h3 className="
                font-bold
              ">
                {experience.role}
              </h3>

            )}


            {experience.company && (

              <p>
                {experience.company}
              </p>

            )}


            {experience.duration && (

              <p>
                {experience.duration}
              </p>

            )}


            {experience.description && (

              <p className="mt-2">
                {experience.description}
              </p>

            )}

          </ResumeSection>

        )}


        {/* PROJECTS */}

        <ResumeSection
          title="Projects"
          color={color}
        >

          <h3 className="
            font-bold
            text-lg
          ">

            {project.title || "-"}

          </h3>


          <p className="mt-2">

            {project.description || "-"}

          </p>


          <p className="mt-2">

            Technology:
            {project.technologies || "-"}

          </p>


          {project.github && (

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className={`
                ${color.text}
                underline
                block
                mt-2
              `}
            >

              View Github

            </a>

          )}

        </ResumeSection>


      </main>


    </div>

  );

}


/* RESUME SECTION */

function ResumeSection({ title, color, children }) {

  return (

    <section className="mb-8">

      <h2 className={`
        text-2xl
        font-bold
        ${color.text}
        border-b-2
        ${color.border}
        pb-2
      `}>

        {title}

      </h2>


      <div className="
        mt-4
        text-gray-700
      ">

        {children}

      </div>

    </section>

  );

}


export default ResumeTemplate2;