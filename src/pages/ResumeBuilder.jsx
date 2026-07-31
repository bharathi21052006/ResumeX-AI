import { useState, useEffect } from "react";

import ResumeForm from "../components/ResumeForm";
import ResumePreview from "../components/ResumePreview";
import TemplateSelector from "../components/TemplateSelector";

import ATSChecker from "../components/ATSChecker";
import ResumeAnalytics from "../components/ResumeAnalytics";
import ResumeHistory from "../components/ResumeHistory";
import PublicResume from "../components/PublicResume";
import JobMatchAnalyzer from "../components/JobMatchAnalyzer";
import AIInterview from "../components/AIInterview";

import { saveResume } from "../services/ResumeService";
import PortfolioGenerator from "../components/PortfolioGenerator";
const initialResumeData = {

  fullName:"",
  email:"",
  phone:"",
  location:"",
  objective:"",

  linkedin:"",
  github:"",
  portfolio:"",
  
  education:{
    degree:"",
    college:"",
    university:"",
    startYear:"",
    endYear:"",
    cgpa:"",
  },


  skills:[],


  experience:{
    company:"",
    role:"",
    duration:"",
    description:"",
  },


  project:{
    title:"",
    technologies:"",
    description:"",
    github:"",
  },


  certifications:[],
  languages:[],
  photo:"",

};




function ResumeBuilder(){


const [template,setTemplate] = useState("1");

const [theme,setTheme] = useState("blue");

const [darkMode,setDarkMode] = useState(false);


const [resumeData,setResumeData] = useState(initialResumeData);





// LOAD DATA

useEffect(()=>{


const savedResume =
localStorage.getItem("resumeData");


const savedTemplate =
localStorage.getItem("template");


const savedTheme =
localStorage.getItem("theme");


const savedDark =
localStorage.getItem("darkMode");



if(savedResume){

setResumeData({

...initialResumeData,

...JSON.parse(savedResume)

});

}



if(savedTemplate)
setTemplate(savedTemplate);



if(savedTheme)
setTheme(savedTheme);



if(savedDark)
setDarkMode(JSON.parse(savedDark));



},[]);







// AUTO SAVE RESUME


useEffect(()=>{

localStorage.setItem(
"resumeData",
JSON.stringify(resumeData)
);


},[resumeData]);






useEffect(()=>{

localStorage.setItem(
"template",
template
);


},[template]);







useEffect(()=>{

localStorage.setItem(
"theme",
theme
);


},[theme]);







useEffect(()=>{

localStorage.setItem(
"darkMode",
JSON.stringify(darkMode)
);


},[darkMode]);








// SAVE BUTTON


const handleSaveResume = async()=>{


try{


await saveResume(resumeData);


alert(
"✅ Resume Saved Successfully!"
);


}

catch(error){


console.log(error);

alert(error.message);


}


};








// CLEAR


const clearResume = ()=>{


const confirmClear =
window.confirm(
"Are you sure you want to clear resume?"
);



if(!confirmClear)
return;



localStorage.removeItem(
"resumeData"
);



setResumeData(initialResumeData);


setTemplate("1");


setTheme("blue");


setDarkMode(false);



};










return(



<div
className={`
min-h-screen
transition-all
duration-500

${
darkMode
?
"bg-slate-900 text-white"
:
"bg-slate-100 text-black"
}

`}
>



<div className="
max-w-7xl
mx-auto
px-5
py-6
">






<h1 className="
text-5xl
font-extrabold
text-center
text-blue-600
mb-2
">

ResumeX AI 🚀

</h1>




<p className="
text-center
text-gray-500
mb-8
">

Build ATS Friendly Resume with AI

</p>








{/* TEMPLATE + THEME */}



<div className="
bg-white
rounded-2xl
shadow-lg
p-6
mb-8
">


<TemplateSelector

template={template}

setTemplate={setTemplate}

theme={theme}

setTheme={setTheme}

/>





<div className="
flex
justify-center
gap-4
mt-6
flex-wrap
">



<button

onClick={()=>setDarkMode(!darkMode)}

className={`
px-5
py-2
rounded-lg
font-bold

${
darkMode
?
"bg-gray-800 text-white"
:
"bg-yellow-400 text-black"
}

`}

>


{
darkMode
?
"🌙 Dark"
:
"☀ Light"
}


</button>





<button

onClick={handleSaveResume}

className="
bg-green-600
hover:bg-green-700
text-white
px-5
py-2
rounded-lg
"

>

💾 Save Resume

</button>






<button

onClick={clearResume}

className="
bg-red-600
hover:bg-red-700
text-white
px-5
py-2
rounded-lg
"

>

🗑 Clear

</button>




</div>



</div>









{/* FORM + PREVIEW */}



<div className="
grid
xl:grid-cols-2
gap-6
">



<ResumeForm

resumeData={resumeData}

setResumeData={setResumeData}

darkMode={darkMode}

/>





<ResumePreview

resumeData={resumeData}

template={template}

theme={theme}

darkMode={darkMode}

/>



</div>









{/* ATS */}


<div className="
mt-6
bg-white
rounded-2xl
shadow-lg
p-6
">


<h2 className="
text-2xl
font-bold
text-blue-600
mb-4
">

📊 ATS Checker

</h2>



<ATSChecker

resumeData={resumeData}

darkMode={darkMode}

/>



</div>









{/* ANALYTICS */}



<div className="
mt-6
bg-white
rounded-2xl
shadow-lg
p-6
">


<h2 className="
text-2xl
font-bold
text-blue-600
mb-4
">

📈 Resume Analytics

</h2>



<ResumeAnalytics

resumeData={resumeData}

darkMode={darkMode}

/>



</div>










{/* JOB MATCH */}


<div className="
mt-6
bg-white
rounded-2xl
shadow-lg
p-6
">


<h2 className="
text-2xl
font-bold
text-blue-600
mb-4
">

💼 AI Job Match Analyzer

</h2>



<JobMatchAnalyzer

resumeData={resumeData}

/>


</div>









{/* AI INTERVIEW */}



<div className="
mt-6
bg-white
rounded-2xl
shadow-lg
p-6
">


<h2 className="
text-2xl
font-bold
text-blue-600
mb-4
">

🎤 AI Interview

</h2>



<AIInterview

resumeData={resumeData}

/>


</div>









{/* HISTORY */}



<div className="
mt-6
bg-white
rounded-2xl
shadow-lg
p-6
">


<h2 className="
text-2xl
font-bold
text-blue-600
mb-4
">

🕒 Resume History

</h2>



<ResumeHistory

resumeData={resumeData}

setResumeData={setResumeData}

/>



</div>









{/* PUBLIC RESUME */}



<div className="
mt-6
bg-white
rounded-2xl
shadow-lg
p-6
">


<h2 className="
text-2xl
font-bold
text-blue-600
mb-4
">

🌐 Public Resume

</h2>



<PublicResume

resumeData={resumeData}

/>



</div>

{/* PORTFOLIO GENERATOR */}


<div className="
mt-6
bg-white
rounded-2xl
shadow-lg
p-6
">


<h2 className="
text-2xl
font-bold
text-blue-600
mb-4
">

🌐 Portfolio Website Generator

</h2>



<PortfolioGenerator

resumeData={resumeData}

/>


</div>







</div>


</div>



);


}



export default ResumeBuilder;