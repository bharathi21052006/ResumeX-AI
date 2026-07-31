function CertificationForm({ resumeData, setResumeData }) {
  return (
    <div className="mt-10">

      <h2 className="text-2xl font-bold mb-6">
        🏆 Certifications
      </h2>

      <textarea
        placeholder="Enter certifications separated by commas"
        value={resumeData.certifications}
        onChange={(e) =>
          setResumeData({
            ...resumeData,
            certifications: e.target.value,
          })
        }
        className="border rounded-xl p-3 h-28 w-full"
      />

    </div>
  );
}

export default CertificationForm;