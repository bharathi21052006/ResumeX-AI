function PhotoUpload({ resumeData, setResumeData }) {
  const handlePhoto = (e) => {
    const file = e.target.files[0];

    if (file) {
      const imageUrl = URL.createObjectURL(file);

      setResumeData({
        ...resumeData,
        photo: imageUrl,
      });
    }
  };

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold mb-6">
        📷 Profile Photo
      </h2>

      <input
        type="file"
        accept="image/*"
        onChange={handlePhoto}
        className="border rounded-xl p-3 w-full"
      />
    </div>
  );
}

export default PhotoUpload;