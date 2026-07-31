function ResumeTemplate6({ resumeData, theme }) {

  const colors = {

    blue:{
      header:"bg-blue-800",
      title:"text-blue-700",
      border:"border-blue-700",
    },

    green:{
      header:"bg-green-800",
      title:"text-green-700",
      border:"border-green-700",
    },

    purple:{
      header:"bg-purple-800",
      title:"text-purple-700",
      border:"border-purple-700",
    },

    red:{
      header:"bg-red-800",
      title:"text-red-700",
      border:"border-red-700",
    },

    black:{
      header:"bg-black",
      title:"text-black",
      border:"border-black",
    }

  };

  const currentTheme =
  colors[theme] || colors.blue;

  return(

<div className="max-w-6xl mx-auto bg-white shadow-2xl">

{/* HEADER */}

<div className={`${currentTheme.header} text-white p-10`}>

<div className="flex justify-between items-center">

<div>

<h1 className="text-5xl font-bold">

{resumeData.fullName || "Your Name"}

</h1>

<p className="mt-3 text-lg">

{resumeData.objective || "Career Objective"}

</p>

</div>

{

resumeData.photo &&

<img

src={resumeData.photo}

alt="Profile"

className="w-36 h-36 rounded-full border-4 border-white object-cover"

/>

}

</div>

<div className="flex gap-8 mt-8 flex-wrap text-sm">

<p>📧 {resumeData.email}</p>

<p>📱 {resumeData.phone}</p>

<p>📍 {resumeData.location}</p>

</div>

</div>

<div className="p-10">
    {/* EDUCATION */}

<section className="mb-8">

<h2 className={`text-2xl font-bold ${currentTheme.title} border-b-2 ${currentTheme.border} pb-2`}>

Education

</h2>

<div className="mt-4">

<h3 className="font-bold text-lg">

{resumeData.education?.degree || "-"}

</h3>

<p>{resumeData.education?.college || "-"}</p>

<p>{resumeData.education?.university || "-"}</p>

<p>

{resumeData.education?.startYear || "-"} -

{" "}

{resumeData.education?.endYear || "-"}

</p>

<p>

CGPA : {resumeData.education?.cgpa || "-"}

</p>

</div>

</section>

{/* SKILLS */}

<section className="mb-8">

<h2 className={`text-2xl font-bold ${currentTheme.title} border-b-2 ${currentTheme.border} pb-2`}>

Skills

</h2>

<div className="flex flex-wrap gap-3 mt-4">

{

Array.isArray(resumeData.skills)

?

resumeData.skills.map((skill,index)=>(

<span

key={index}

className={`${currentTheme.header} text-white px-4 py-2 rounded-full`}

>

{skill}

</span>

))

:

<p>No Skills</p>

}

</div>

</section>

{/* EXPERIENCE */}

<section className="mb-8">

<h2 className={`text-2xl font-bold ${currentTheme.title} border-b-2 ${currentTheme.border} pb-2`}>

Experience

</h2>

<div className="mt-4">

<h3 className="font-bold text-lg">

{resumeData.experience?.role || "-"}

</h3>

<p>{resumeData.experience?.company || "-"}</p>

<p>{resumeData.experience?.duration || "-"}</p>

<p className="mt-2">

{resumeData.experience?.description || "-"}

</p>

</div>

</section>

{/* PROJECTS */}

<section className="mb-8">

<h2 className={`text-2xl font-bold ${currentTheme.title} border-b-2 ${currentTheme.border} pb-2`}>

Projects

</h2>

<div className="mt-4">

<h3 className="font-bold text-lg">

{resumeData.project?.title || "-"}

</h3>

<p className="mt-2">

{resumeData.project?.description || "-"}

</p>

<p className="mt-2">

<strong>Technologies :</strong>

{" "}

{resumeData.project?.technologies || "-"}

</p>

{

resumeData.project?.github &&

<p className="mt-2 break-all">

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

}

</div>

</section>

{/* CERTIFICATIONS */}

<section className="mb-8">

<h2 className={`text-2xl font-bold ${currentTheme.title} border-b-2 ${currentTheme.border} pb-2`}>

Certifications

</h2>

<div className="mt-4">

{

resumeData.certifications?.length

?

resumeData.certifications.map((cert,index)=>(

<p key={index}>

• {cert}

</p>

))

:

<p>No Certifications</p>

}

</div>

</section>

{/* LANGUAGES */}

<section>

<h2 className={`text-2xl font-bold ${currentTheme.title} border-b-2 ${currentTheme.border} pb-2`}>

Languages

</h2>

<div className="flex flex-wrap gap-3 mt-4">

{

resumeData.languages?.length

?

resumeData.languages.map((lang,index)=>(

<span

key={index}

className="border border-gray-400 px-4 py-2 rounded-full"

>

{lang}

</span>

))

:

<p>No Languages</p>

}

</div>

</section>

</div>

</div>

);

}

export default ResumeTemplate6;