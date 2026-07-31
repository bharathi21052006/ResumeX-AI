function ResumeTemplate8({ resumeData, theme }) {

  const colors = {

    blue:{
      header:"from-blue-600 to-cyan-500",
      title:"text-blue-700",
      badge:"bg-blue-600",
    },

    green:{
      header:"from-green-600 to-emerald-500",
      title:"text-green-700",
      badge:"bg-green-600",
    },

    purple:{
      header:"from-purple-600 to-pink-500",
      title:"text-purple-700",
      badge:"bg-purple-600",
    },

    red:{
      header:"from-red-600 to-orange-500",
      title:"text-red-700",
      badge:"bg-red-600",
    },

    black:{
      header:"from-gray-900 to-gray-700",
      title:"text-black",
      badge:"bg-black",
    }

  };

  const currentTheme =
    colors[theme] || colors.blue;

  return (

<div className="max-w-6xl mx-auto bg-white shadow-2xl rounded-3xl overflow-hidden">

{/* HEADER */}

<div className={`bg-gradient-to-r ${currentTheme.header} p-10 text-white`}>

<div className="flex justify-between items-center flex-wrap gap-6">

<div>

<h1 className="text-5xl font-extrabold">

{resumeData.fullName || "Your Name"}

</h1>

<p className="mt-4 text-lg">

{resumeData.objective || "Career Objective"}

</p>

<div className="mt-6 flex flex-wrap gap-5 text-sm">

<p>📧 {resumeData.email || "-"}</p>

<p>📱 {resumeData.phone || "-"}</p>

<p>📍 {resumeData.location || "-"}</p>

</div>

</div>

{

resumeData.photo &&

<img

src={resumeData.photo}

alt="Profile"

className="w-40 h-40 rounded-full border-4 border-white object-cover shadow-xl"

/>

}

</div>

</div>

<div className="grid lg:grid-cols-2 gap-10 p-10">

<div>
    {/* EDUCATION */}

<section className="mb-8">

<h2 className={`text-2xl font-bold ${currentTheme.title}`}>

Education

</h2>

<div className="mt-4 bg-gray-50 rounded-2xl p-6 shadow">

<h3 className="font-bold text-xl">

{resumeData.education?.degree || "-"}

</h3>

<p>{resumeData.education?.college || "-"}</p>

<p>{resumeData.education?.university || "-"}</p>

<p>

{resumeData.education?.startYear || "-"} - {resumeData.education?.endYear || "-"}

</p>

<p>

CGPA : {resumeData.education?.cgpa || "-"}

</p>

</div>

</section>

{/* SKILLS */}

<section className="mb-8">

<h2 className={`text-2xl font-bold ${currentTheme.title}`}>

Skills

</h2>

<div className="flex flex-wrap gap-3 mt-4">

{

Array.isArray(resumeData.skills)

?

resumeData.skills.map((skill,index)=>(

<span

key={index}

className={`${currentTheme.badge} text-white px-4 py-2 rounded-full`}

>

{skill}

</span>

))

:

<p>No Skills Added</p>

}

</div>

</section>

</div>

<div>

{/* EXPERIENCE */}

<section className="mb-8">

<h2 className={`text-2xl font-bold ${currentTheme.title}`}>

Experience

</h2>

<div className="bg-gray-50 rounded-2xl shadow p-6 mt-4">

<h3 className="font-bold text-xl">

{resumeData.experience?.role || "-"}

</h3>

<p>{resumeData.experience?.company || "-"}</p>

<p>{resumeData.experience?.duration || "-"}</p>

<p className="mt-3">

{resumeData.experience?.description || "-"}

</p>

</div>

</section>

{/* PROJECT */}

<section className="mb-8">

<h2 className={`text-2xl font-bold ${currentTheme.title}`}>

Projects

</h2>

<div className="bg-gray-50 rounded-2xl shadow p-6 mt-4">

<h3 className="font-bold text-xl">

{resumeData.project?.title || "-"}

</h3>

<p className="mt-3">

{resumeData.project?.description || "-"}

</p>

<p className="mt-3">

<strong>Technologies :</strong>

{" "}

{resumeData.project?.technologies || "-"}

</p>

{

resumeData.project?.github && (

<p className="mt-3 break-all">

<strong>GitHub :</strong>

<br/>

<a

href={resumeData.project.github}

target="_blank"

rel="noreferrer"

className="text-blue-600 underline"

>

{resumeData.project.github}

</a>

</p>

)

}

</div>

</section>

{/* CERTIFICATIONS */}

<section className="mb-8">

<h2 className={`text-2xl font-bold ${currentTheme.title}`}>

Certifications

</h2>

<div className="space-y-3 mt-4">

{

resumeData.certifications?.length

?

resumeData.certifications.map((cert,index)=>(

<div

key={index}

className="bg-gray-50 shadow rounded-xl px-5 py-4"

>

🏅 {cert}

</div>

))

:

<p>No Certifications</p>

}

</div>

</section>

{/* LANGUAGES */}

<section>

<h2 className={`text-2xl font-bold ${currentTheme.title}`}>

Languages

</h2>

<div className="flex flex-wrap gap-3 mt-4">

{

resumeData.languages?.length

?

resumeData.languages.map((lang,index)=>(

<span

key={index}

className="border px-4 py-2 rounded-full"

>

🌍 {lang}

</span>

))

:

<p>No Languages</p>

}

</div>

</section>

</div>

</div>

</div>

);

}

export default ResumeTemplate8;