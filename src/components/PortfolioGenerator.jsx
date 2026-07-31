import { useState } from "react";


function PortfolioGenerator({ resumeData }) {


  const [showPortfolio, setShowPortfolio] = useState(false);

  const [theme, setTheme] = useState("modern");



  const downloadPortfolio = () => {


    const skills =
      resumeData.skills?.length
      ?
      resumeData.skills.map(skill =>
        `<span class="skill">${skill}</span>`
      ).join("")
      :
      "No skills added";



    const html = `

<!DOCTYPE html>

<html>

<head>

<title>${resumeData.fullName || "Portfolio"}</title>


<style>

body{

font-family:Arial;
padding:40px;
background:#f3f4f6;

}


.container{

max-width:900px;
margin:auto;
background:white;
padding:40px;
border-radius:20px;

}


h1{

color:#2563eb;

}


.skill{

display:inline-block;
background:#2563eb;
color:white;
padding:8px 15px;
border-radius:20px;
margin:5px;

}


</style>


</head>


<body>


<div class="container">


<h1>
${resumeData.fullName || "Your Name"}
</h1>



<p>
${resumeData.objective || "Professional Portfolio"}
</p>



<h2>
Skills
</h2>


${skills}




<h2>
Projects
</h2>


<h3>
${resumeData.project?.title || "Project"}
</h3>


<p>
${resumeData.project?.description || ""}
</p>




<h2>
Education
</h2>


<p>
${resumeData.education?.degree || ""}
</p>



</div>


</body>

</html>

`;



    const blob = new Blob(
      [html],
      {
        type:"text/html"
      }
    );


    const url = URL.createObjectURL(blob);


    const link = document.createElement("a");


    link.href=url;


    link.download =
    `${resumeData.fullName || "Portfolio"}_Portfolio.html`;


    link.click();


  };






  return (


<div className="bg-white rounded-3xl shadow-xl p-8 mt-10">


<h2 className="text-3xl font-bold text-purple-700">

🌐 Portfolio Website Generator

</h2>


<p className="text-gray-500 mt-2">

Convert your resume into a personal portfolio.

</p>




<div className="flex gap-3 mt-6 flex-wrap">


<button

onClick={()=>setTheme("modern")}

className="bg-blue-600 text-white px-5 py-2 rounded-lg"

>

🔵 Modern

</button>



<button

onClick={()=>setTheme("dark")}

className="bg-black text-white px-5 py-2 rounded-lg"

>

⚫ Dark

</button>



<button

onClick={()=>setTheme("minimal")}

className="bg-green-600 text-white px-5 py-2 rounded-lg"

>

🟢 Minimal

</button>


</div>





<button

onClick={()=>setShowPortfolio(true)}

className="mt-6 bg-purple-600 text-white px-6 py-3 rounded-xl font-bold"

>

🚀 Generate Portfolio

</button>







{
showPortfolio &&


<div

className={`mt-8 p-8 rounded-2xl shadow-lg


${
theme==="dark"
?
"bg-gray-900 text-white"
:
theme==="minimal"
?
"bg-gray-100 text-black"
:
"bg-blue-50 text-black"

}


`}


>


<h1 className="text-4xl font-bold">

{resumeData.fullName || "Your Name"}

</h1>



<p className="mt-4">

{resumeData.objective || 
"Add your career objective"}

</p>




<h2 className="text-2xl font-bold mt-8">

💻 Skills

</h2>



<div className="flex flex-wrap">


{

resumeData.skills?.length

?

resumeData.skills.map((skill,index)=>(

<span

key={index}

className="bg-blue-600 text-white px-4 py-2 rounded-full m-2"

>

{skill}

</span>


))


:

<p>No skills added</p>

}


</div>





<h2 className="text-2xl font-bold mt-8">

🚀 Project

</h2>



<h3 className="font-bold">

{
resumeData.project?.title ||
"No Project"
}

</h3>



<p>

{
resumeData.project?.description ||
"Add project description"
}

</p>





<button

onClick={downloadPortfolio}

className="mt-8 bg-green-600 text-white px-6 py-3 rounded-xl font-bold"

>

⬇ Download Portfolio HTML

</button>



</div>

}



</div>


  );

}


export default PortfolioGenerator;