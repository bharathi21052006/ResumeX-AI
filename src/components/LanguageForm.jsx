function LanguageForm({ resumeData, setResumeData }) {
  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold mb-6">
        🌍 Languages
      </h2>

      <textarea
        placeholder="Example: Tamil, English, Hindi"
        value={resumeData.languages}
        onChange={(e) =>
          setResumeData({
            ...resumeData,
            languages: e.target.value,
          })
        }
        className="border rounded-xl p-3 h-24 w-full"
      />
    </div>
  );
}

export default LanguageForm;