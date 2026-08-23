function ResumeTemplate1({ resumeData, theme }) {

  const colors = {

    blue: {
      bg: "bg-blue-700",
      text: "text-blue-700",
      border: "border-blue-700",
      image: "border-blue-300"
    },

    green: {
      bg: "bg-green-700",
      text: "text-green-700",
      border: "border-green-700",
      image: "border-green-300"
    },

    purple: {
      bg: "bg-purple-700",
      text: "text-purple-700",
      border: "border-purple-700",
      image: "border-purple-300"
    },

    red: {
      bg: "bg-red-700",
      text: "text-red-700",
      border: "border-red-700",
      image: "border-red-300"
    },

    black: {
      bg: "bg-black",
      text: "text-black",
      border: "border-black",
      image: "border-gray-500"
    }

  };

  const currentTheme = colors[theme] || colors.blue;

  return (

    <div className="
      max-w-4xl
      mx-auto
      bg-white
      shadow-xl
      text-gray-800
    ">

      {/* HEADER */}

      <div className={`
        ${currentTheme.bg}
        text-white
        p-8
        rounded-t-lg
      `}>

        <div className="
          flex
          items-center
          gap-6
        ">

          {/* PROFILE PHOTO */}

          <div>

            {resumeData.photo ? (

              <img
                src={resumeData.photo}
                alt="Profile"
                className={`
                  w-32
                  h-32
                  rounded-full
                  object-cover
                  border-4
                  ${currentTheme.image}
                  bg-white
                `}
              />

            ) : (

              <div className="
                w-32
                h-32
                rounded-full
                bg-white
                text-gray-500
                flex
                items-center
                justify-center
                border-4
                border-gray-300
                font-semibold
              ">
                Photo
              </div>

            )}

          </div>

          {/* NAME */}

          <div>

            <h1 className="
              text-4xl
              font-bold
            ">
              {resumeData.fullName || "Your Name"}
            </h1>

            <p className="
              mt-3
              text-sm
              leading-relaxed
            ">
              {resumeData.objective || "Career Objective"}
            </p>

          </div>

        </div>

        {/* CONTACT */}

        <div className="
          flex
          flex-wrap
          gap-5
          mt-6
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

        </div>

        {/* SOCIAL LINKS */}

        <div className="mt-4 space-y-2 text-sm">

          {resumeData.linkedin && (

            <p>

              💼 LinkedIn :

              <a
                href={resumeData.linkedin}
                target="_blank"
                rel="noreferrer"
                className="underline ml-2"
              >
                {resumeData.linkedin}
              </a>

            </p>

          )}

          {resumeData.github && (

            <p>

              💻 GitHub :

              <a
                href={resumeData.github}
                target="_blank"
                rel="noreferrer"
                className="underline ml-2"
              >
                {resumeData.github}
              </a>

            </p>

          )}

          {resumeData.portfolio && (

            <p>

              🌐 Portfolio :

              <a
                href={resumeData.portfolio}
                target="_blank"
                rel="noreferrer"
                className="underline ml-2"
              >
                {resumeData.portfolio}
              </a>

            </p>

          )}

        </div>

      </div>

      <div className="p-8">

        {/* EDUCATION */}

        <section className="mb-6">

          <h2 className={`
            text-xl
            font-bold
            uppercase
            ${currentTheme.text}
            border-b-2
            ${currentTheme.border}
            pb-2
          `}>
            Education
          </h2>

          <div className="mt-3">

            <h3 className="font-semibold">
              {resumeData.education?.degree || "-"}
            </h3>

            <p>
              {resumeData.education?.college || "-"}
            </p>

            <p>
              {resumeData.education?.university || "-"}
            </p>

            <p>
              CGPA: {resumeData.education?.cgpa || "-"}
            </p>

          </div>

        </section>

        {/* SKILLS */}

        <section className="mb-6">

          <h2 className={`
            text-xl
            font-bold
            uppercase
            ${currentTheme.text}
            border-b-2
            ${currentTheme.border}
            pb-2
          `}>
            Skills
          </h2>

          <div className="
            flex
            flex-wrap
            gap-2
            mt-3
          ">

            {Array.isArray(resumeData.skills) ? (

              resumeData.skills.map((skill, index) => (

                <span
                  key={index}
                  className="
                    bg-gray-100
                    px-3
                    py-1
                    rounded-full
                  "
                >
                  {skill}
                </span>

              ))

            ) : (

              <p>
                {resumeData.skills || "-"}
              </p>

            )}

          </div>

        </section>

        {/* EXPERIENCE - OPTIONAL */}

        {(
          resumeData.experience?.role ||
          resumeData.experience?.company ||
          resumeData.experience?.duration ||
          resumeData.experience?.description
        ) && (

          <section className="mb-6">

            <h2 className={`
              text-xl
              font-bold
              uppercase
              ${currentTheme.text}
              border-b-2
              ${currentTheme.border}
              pb-2
            `}>
              Experience
            </h2>

            <div className="mt-3">

              {resumeData.experience?.role && (
                <h3 className="font-semibold">
                  {resumeData.experience.role}
                </h3>
              )}

              {resumeData.experience?.company && (
                <p>
                  {resumeData.experience.company}
                </p>
              )}

              {resumeData.experience?.duration && (
                <p>
                  {resumeData.experience.duration}
                </p>
              )}

              {resumeData.experience?.description && (
                <p className="mt-2">
                  {resumeData.experience.description}
                </p>
              )}

            </div>

          </section>

        )}

        {/* PROJECT */}

        <section className="mb-6">

          <h2 className={`
            text-xl
            font-bold
            uppercase
            ${currentTheme.text}
            border-b-2
            ${currentTheme.border}
            pb-2
          `}>
            Projects
          </h2>

          <h3 className="font-semibold mt-3">
            {resumeData.project?.title || "-"}
          </h3>

          <p>
            {resumeData.project?.description || "-"}
          </p>

          <p className="mt-2">
            Technology: {resumeData.project?.technologies || "-"}
          </p>

        </section>

        {/* CERTIFICATIONS */}

        <section className="mb-6">

          <h2 className={`
            text-xl
            font-bold
            uppercase
            ${currentTheme.text}
            border-b-2
            ${currentTheme.border}
            pb-2
          `}>
            Certifications
          </h2>

          <ul className="list-disc ml-5 mt-3">

            {resumeData.certifications?.map((cert, index) => (

              <li key={index}>
                {cert}
              </li>

            ))}

          </ul>

        </section>

        {/* LANGUAGES */}

        <section>

          <h2 className={`
            text-xl
            font-bold
            uppercase
            ${currentTheme.text}
            border-b-2
            ${currentTheme.border}
            pb-2
          `}>
            Languages
          </h2>

          <div className="
            flex
            gap-3
            mt-3
          ">

            {resumeData.languages?.map((lang, index) => (

              <span
                key={index}
                className="
                  border
                  px-3
                  py-1
                  rounded
                "
              >
                {lang}
              </span>

            ))}

          </div>

        </section>

      </div>

    </div>

  );

}

export default ResumeTemplate1;