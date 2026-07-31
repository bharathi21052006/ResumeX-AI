function ResumeTemplate7({ resumeData, theme }) {

  const colors = {

    blue:{
      primary:"text-cyan-400",
      border:"border-cyan-400",
      badge:"bg-cyan-500",
    },

    green:{
      primary:"text-green-400",
      border:"border-green-400",
      badge:"bg-green-500",
    },

    purple:{
      primary:"text-purple-400",
      border:"border-purple-400",
      badge:"bg-purple-500",
    },

    red:{
      primary:"text-red-400",
      border:"border-red-400",
      badge:"bg-red-500",
    },

    black:{
      primary:"text-white",
      border:"border-white",
      badge:"bg-gray-700",
    }

  };

  const currentTheme =
    colors[theme] || colors.blue;

  return (

<div className="max-w-6xl mx-auto bg-gray-900 text-white shadow-2xl rounded-xl overflow-hidden">

{/* HEADER */}

<div className="p-10 border-b border-gray-700">

<div className="flex items-center justify-between">

<div>

<h1 className={`text-5xl font-bold ${currentTheme.primary}`}>

{resumeData.fullName || "Your Name"}

</h1>

<p className="mt-4 text-gray-300">

{resumeData.objective || "Career Objective"}

</p>

</div>

{

resumeData.photo &&

<img

src={resumeData.photo}

alt="Profile"

className="w-36 h-36 rounded-full object-cover border-4 border-cyan-400"

/>

}

</div>

<div className="mt-8 flex flex-wrap gap-6 text-gray-300">

<p>📧 {resumeData.email || "-"}</p>

<p>📱 {resumeData.phone || "-"}</p>

<p>📍 {resumeData.location || "-"}</p>

</div>

</div>

<div className="grid grid-cols-3">

{/* LEFT SIDEBAR */}

<div className="bg-gray-800 p-8">

<h2 className={`text-2xl font-bold ${currentTheme.primary}`}>

Skills

</h2>

<div className="mt-5 flex flex-wrap gap-2">

{

Array.isArray(resumeData.skills)

?

resumeData.skills.map((skill,index)=>(

<span

key={index}

className={`${currentTheme.badge} px-3 py-2 rounded-full text-sm`}

>

{skill}

</span>

))

:

<p>No Skills</p>

}

</div>

<h2 className={`text-2xl font-bold ${currentTheme.primary} mt-10`}>

Languages

</h2>

<div className="mt-4 space-y-2">

{

resumeData.languages?.length

?

resumeData.languages.map((lang,index)=>(

<p key={index}>

• {lang}

</p>

))

:

<p>No Languages</p>

}

</div>

</div>

{/* RIGHT CONTENT */}

<div className="col-span-2 p-8">
    {/* EDUCATION */}

<section className="mb-8">

<h2 className={`text-2xl font-bold ${currentTheme.primary} border-b ${currentTheme.border} pb-2`}>

Education

</h2>

<div className="mt-4">

<h3 className="text-xl font-bold">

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

{/* EXPERIENCE */}

<section className="mb-8">

<h2 className={`text-2xl font-bold ${currentTheme.primary} border-b ${currentTheme.border} pb-2`}>

Experience

</h2>

<div className="mt-4 bg-gray-800 p-5 rounded-xl">

<h3 className="text-xl font-bold">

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

<h2 className={`text-2xl font-bold ${currentTheme.primary} border-b ${currentTheme.border} pb-2`}>

Projects

</h2>

<div className="mt-4 bg-gray-800 rounded-xl p-6">

<h3 className="text-xl font-bold">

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

className="text-cyan-400 underline"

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

<h2 className={`text-2xl font-bold ${currentTheme.primary} border-b ${currentTheme.border} pb-2`}>

Certifications

</h2>

<div className="mt-4">

{

resumeData.certifications?.length

?

resumeData.certifications.map((cert,index)=>(

<div

key={index}

className="bg-gray-800 rounded-lg px-4 py-3 mb-3"

>

🏆 {cert}

</div>

))

:

<p>No Certifications</p>

}

</div>

</section>

</div>

</div>

</div>

);

}

export default ResumeTemplate7;