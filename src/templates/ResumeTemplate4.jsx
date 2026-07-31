function ResumeTemplate4({ resumeData, theme }) {
  const colors = {
    blue: {
      bg: "bg-blue-700",
      text: "text-blue-700",
      border: "border-blue-700",
      light: "bg-blue-50",
    },
    green: {
      bg: "bg-green-700",
      text: "text-green-700",
      border: "border-green-700",
      light: "bg-green-50",
    },
    purple: {
      bg: "bg-purple-700",
      text: "text-purple-700",
      border: "border-purple-700",
      light: "bg-purple-50",
    },
    red: {
      bg: "bg-red-700",
      text: "text-red-700",
      border: "border-red-700",
      light: "bg-red-50",
    },
    black: {
      bg: "bg-black",
      text: "text-black",
      border: "border-black",
      light: "bg-gray-100",
    },
  };

  const currentTheme = colors[theme] || colors.blue;

  return (
    <div className="max-w-6xl mx-auto bg-white shadow-2xl rounded-xl overflow-hidden">

      {/* HEADER */}
      <div
        className={`${currentTheme.bg} text-white p-8 flex justify-between items-center`}
      >
        <div>
          <h1 className="text-5xl font-bold">
            {resumeData.fullName || "Your Name"}
          </h1>

          <p className="mt-3 text-lg opacity-90">
            {resumeData.objective || "Career Objective"}
          </p>
        </div>

        {resumeData.photo ? (
          <img
            src={resumeData.photo}
            alt="Profile"
            className="w-36 h-36 rounded-full border-4 border-white object-cover shadow-lg"
          />
        ) : (
          <div className="w-36 h-36 rounded-full bg-white text-gray-500 flex items-center justify-center border-4 border-gray-300">
            Photo
          </div>
        )}
      </div>

      <div className="grid grid-cols-3">

        {/* LEFT SIDEBAR */}
        <div className={`${currentTheme.light} p-6`}>

          <Section title="Contact" color={currentTheme}>
            <p>📧 {resumeData.email || "-"}</p>
            <p>📱 {resumeData.phone || "-"}</p>
            <p>📍 {resumeData.location || "-"}</p>

            {resumeData.linkedin && (
              <p className="break-all mt-2">
                💼 {resumeData.linkedin}
              </p>
            )}

            {resumeData.github && (
              <p className="break-all">
                💻 {resumeData.github}
              </p>
            )}

            {resumeData.portfolio && (
              <p className="break-all">
                🌐 {resumeData.portfolio}
              </p>
            )}
          </Section>

          <Section title="Skills" color={currentTheme}>
            <div className="flex flex-wrap gap-2">
              {Array.isArray(resumeData.skills) &&
              resumeData.skills.length > 0 ? (
                resumeData.skills.map((skill, index) => (
                  <span
                    key={index}
                    className={`${currentTheme.bg} text-white px-3 py-1 rounded-full text-sm`}
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p>-</p>
              )}
            </div>
          </Section>

          <Section title="Languages" color={currentTheme}>
            {resumeData.languages?.length ? (
              resumeData.languages.map((lang, index) => (
                <p key={index}>• {lang}</p>
              ))
            ) : (
              <p>-</p>
            )}
          </Section>

          <Section title="Certifications" color={currentTheme}>
            {resumeData.certifications?.length ? (
              resumeData.certifications.map((cert, index) => (
                <p key={index}>• {cert}</p>
              ))
            ) : (
              <p>-</p>
            )}
          </Section>

        </div>

        {/* RIGHT CONTENT */}
        <div className="col-span-2 p-8">
                  {/* EDUCATION */}
          <Section title="Education" color={currentTheme}>
            <h3 className="text-xl font-bold">
              {resumeData.education?.degree || "-"}
            </h3>

            <p className="mt-2">
              {resumeData.education?.college || "-"}
            </p>

            <p>
              {resumeData.education?.university || "-"}
            </p>

            <p className="mt-2">
              {resumeData.education?.startYear || "-"} -
              {" "}
              {resumeData.education?.endYear || "-"}
            </p>

            <p>
              CGPA : {resumeData.education?.cgpa || "-"}
            </p>
          </Section>

          {/* EXPERIENCE */}
          <Section title="Experience" color={currentTheme}>
            <h3 className="text-xl font-bold">
              {resumeData.experience?.role || "-"}
            </h3>

            <p className="mt-1">
              {resumeData.experience?.company || "-"}
            </p>

            <p className="text-gray-500">
              {resumeData.experience?.duration || "-"}
            </p>

            <p className="mt-3 leading-7">
              {resumeData.experience?.description || "-"}
            </p>
          </Section>

          {/* PROJECT */}
          <Section title="Projects" color={currentTheme}>
            <h3 className="text-xl font-bold">
              {resumeData.project?.title || "-"}
            </h3>

            <p className="mt-3 leading-7">
              {resumeData.project?.description || "-"}
            </p>

            <p className="mt-3">
              <strong>Technologies :</strong>{" "}
              {resumeData.project?.technologies || "-"}
            </p>

            {resumeData.project?.github && (
              <p className="mt-2 break-all text-blue-700">
                🔗 {resumeData.project.github}
              </p>
            )}
          </Section>

        </div>
      </div>
    </div>
  );
}

function Section({ title, color, children }) {
  return (
    <section className="mb-8">
      <h2
        className={`text-2xl font-bold border-b-2 pb-2 mb-4 ${color.text} ${color.border}`}
      >
        {title}
      </h2>

      <div className="space-y-2">
        {children}
      </div>
    </section>
  );
}

export default ResumeTemplate4;