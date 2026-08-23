function ResumeTemplate3({ resumeData, theme }) {

  const colors = {

    blue: {
      text: "text-blue-700",
      border: "border-blue-700",
      image: "border-blue-500",
      link: "text-blue-600"
    },

    green: {
      text: "text-green-700",
      border: "border-green-700",
      image: "border-green-500",
      link: "text-green-600"
    },

    purple: {
      text: "text-purple-700",
      border: "border-purple-700",
      image: "border-purple-500",
      link: "text-purple-600"
    },

    red: {
      text: "text-red-700",
      border: "border-red-700",
      image: "border-red-500",
      link: "text-red-600"
    },

    black: {
      text: "text-black",
      border: "border-black",
      image: "border-black",
      link: "text-black"
    }

  };


  const color = colors[theme] || colors.blue;


  const education = resumeData.education || {};
  const experience = resumeData.experience || {};
  const project = resumeData.project || {};


  const skills = Array.isArray(resumeData.skills)
    ? resumeData.skills
    : resumeData.skills?.split(",") || [];


  const certifications = Array.isArray(resumeData.certifications)
    ? resumeData.certifications
    : resumeData.certifications?.split(",") || [];


  const languages = Array.isArray(resumeData.languages)
    ? resumeData.languages
    : resumeData.languages?.split(",") || [];


  return (

    <div className="
      bg-white
      shadow-lg
      p-10
      max-w-4xl
      mx-auto
      text-gray-900
    ">


      {/* HEADER */}

      <header className={`
        border-b-2
        ${color.border}
        pb-6
        mb-8
        flex
        items-center
        gap-6
      `}>


        {/* PROFILE PHOTO */}

        {resumeData.photo ? (

          <img
            src={resumeData.photo}
            alt="profile"
            className={`
              w-28
              h-28
              rounded-full
              object-cover
              border-4
              ${color.image}
            `}
          />

        ) : (

          <div className="
            w-28
            h-28
            rounded-full
            bg-gray-200
            flex
            items-center
            justify-center
            text-gray-500
          ">
            Photo
          </div>

        )}


        {/* NAME + CONTACT */}

        <div>

          <h1 className={`
            text-4xl
            font-bold
            ${color.text}
          `}>

            {resumeData.fullName || "Your Name"}

          </h1>


          <div className="
            mt-3
            text-gray-700
            space-y-1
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

        </div>

      </header>


      {/* CAREER OBJECTIVE */}

      <Section
        title="Career Objective"
        color={color}
      >

        <p>
          {resumeData.objective || "-"}
        </p>

      </Section>


      {/* EDUCATION */}

      <Section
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

      </Section>


      {/* TECHNICAL SKILLS */}

      <Section
        title="Technical Skills"
        color={color}
      >

        <div className="
          flex
          flex-wrap
          gap-2
        ">


          {skills.length ? (

            skills.map((skill, index) => (

              <span
                key={index}
                className="
                  bg-gray-100
                  px-3
                  py-1
                  rounded-full
                  text-sm
                "
              >

                {skill.trim()}

              </span>

            ))

          ) : (

            <p>-</p>

          )}

        </div>

      </Section>


      {/* EXPERIENCE - OPTIONAL */}

      {(
        experience.role ||
        experience.company ||
        experience.duration ||
        experience.description
      ) && (

        <Section
          title="Experience"
          color={color}
        >

          {experience.role && (

            <h3 className="font-bold">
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

            <p className="mt-3">
              {experience.description}
            </p>

          )}

        </Section>

      )}


      {/* PROJECTS */}

      <Section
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
              ${color.link}
              underline
              block
              mt-2
            `}
          >

            View Github

          </a>

        )}

      </Section>


      {/* CERTIFICATIONS */}

      <Section
        title="Certifications"
        color={color}
      >

        <ul className="
          list-disc
          ml-5
        ">

          {certifications.map((cert, index) => (

            <li key={index}>
              {cert}
            </li>

          ))}

        </ul>

      </Section>


      {/* LANGUAGES */}

      <Section
        title="Languages"
        color={color}
      >

        <ul className="
          list-disc
          ml-5
        ">

          {languages.map((lang, index) => (

            <li key={index}>
              {lang}
            </li>

          ))}

        </ul>

      </Section>


    </div>

  );

}


/* SECTION COMPONENT */

function Section({ title, color, children }) {

  return (

    <section className="mb-8">

      <h2 className={`
        text-xl
        font-bold
        border-b-2
        ${color.border}
        pb-2
        mb-4
        ${color.text}
      `}>

        {title}

      </h2>


      <div className="
        text-gray-700
      ">

        {children}

      </div>

    </section>

  );

}


export default ResumeTemplate3;