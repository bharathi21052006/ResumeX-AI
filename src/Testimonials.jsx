function Testimonials() {
  const reviews = [
    {
      name: "Rahul",
      role: "Software Engineer",
      review:
        "This AI Resume Builder helped me create a professional resume in minutes.",
    },
    {
      name: "Priya",
      role: "Final Year Student",
      review:
        "The ATS score feature is amazing. My resume looks much better now.",
    },
    {
      name: "Arun",
      role: "Frontend Developer",
      review:
        "Beautiful templates and very easy to use. Highly recommended!",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center">
          What Our Users Say
        </h2>

        <p className="text-center text-gray-500 mt-4 mb-14">
          Thousands of students trust ResumeAI.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((item, index) => (
            <div
              key={index}
              className="bg-slate-100 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition"
            >
              <div className="text-yellow-500 text-2xl mb-4">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="text-gray-700 italic">
                "{item.review}"
              </p>

              <div className="mt-6">
                <h3 className="font-bold text-xl">
                  {item.name}
                </h3>
                <p className="text-gray-500">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Testimonials;