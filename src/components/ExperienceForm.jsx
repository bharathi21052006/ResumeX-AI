function ExperienceForm({ resumeData, setResumeData }) {
  return (
    <div className="mt-10">

      <h2 className="text-2xl font-bold mb-6">
        💼 Experience
      </h2>

      <div className="flex flex-col gap-5">

        <input
          type="text"
          placeholder="Company Name"
          value={resumeData.experience.company}
          onChange={(e) =>
            setResumeData({
              ...resumeData,
              experience: {
                ...resumeData.experience,
                company: e.target.value,
              },
            })
          }
          className="border rounded-xl p-3"
        />

        <input
          type="text"
          placeholder="Job Role"
          value={resumeData.experience.role}
          onChange={(e) =>
            setResumeData({
              ...resumeData,
              experience: {
                ...resumeData.experience,
                role: e.target.value,
              },
            })
          }
          className="border rounded-xl p-3"
        />

        <input
          type="text"
          placeholder="Duration (Example: Jan 2025 - Mar 2025)"
          value={resumeData.experience.duration}
          onChange={(e) =>
            setResumeData({
              ...resumeData,
              experience: {
                ...resumeData.experience,
                duration: e.target.value,
              },
            })
          }
          className="border rounded-xl p-3"
        />

        <textarea
          placeholder="Job Description"
          value={resumeData.experience.description}
          onChange={(e) =>
            setResumeData({
              ...resumeData,
              experience: {
                ...resumeData.experience,
                description: e.target.value,
              },
            })
          }
          className="border rounded-xl p-3 h-32"
        />

      </div>

    </div>
  );
}

export default ExperienceForm;