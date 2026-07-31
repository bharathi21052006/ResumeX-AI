// =====================================
// ResumeX AI - AI Content Generator
// =====================================



// Generate Career Objective

export async function generateObjective(data) {


  const degree =
    data.education?.degree || "graduate";


  const skills = Array.isArray(data.skills)
    ? data.skills.join(", ")
    : data.skills || "technical skills";



  return `Motivated and enthusiastic ${degree} seeking an opportunity to contribute to an organization. Skilled in ${skills}. Quick learner with strong problem-solving abilities and committed to continuous learning and professional growth.`;

}







// Generate Skills

export async function generateSkills(data) {


  const degree =
    (data.education?.degree || "")
    .toLowerCase();



  if(
    degree.includes("computer") ||
    degree.includes("it")
  ){

    return [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Git",
      "REST API",
      "Tailwind CSS"
    ];

  }




  if(degree.includes("ece")){


    return [

      "C",
      "C++",
      "Embedded Systems",
      "Arduino",
      "PCB Design",
      "MATLAB",
      "IoT",
      "Microcontrollers"

    ];

  }






  if(degree.includes("mechanical")){


    return [

      "AutoCAD",
      "SolidWorks",
      "CAD",
      "CAM",
      "CNC",
      "Problem Solving",
      "Quality Control"

    ];

  }





  return [

    "Communication",
    "Leadership",
    "Teamwork",
    "MS Office",
    "Problem Solving",
    "Time Management"

  ];

}









// Generate Project Description


export async function generateProjectDescription(data){


  const title =
    data.project?.title || "Web Application";


  const tech =
    data.project?.technologies || "React";



  return `

• Developed ${title} using ${tech}.

• Designed a responsive and user-friendly interface.

• Implemented core features with clean and maintainable code.

• Improved performance and delivered a professional solution.

`;

}









// Generate AI Interview Questions


export async function generateInterviewQuestions(data){



const skills = Array.isArray(data.skills)

?
data.skills.join(", ")

:

data.skills || "technical skills";




const project =
data.project?.title || "projects";






return [

`Explain your knowledge in ${skills}.`,



`Describe your project ${project}.`,



"What challenges did you face while developing your project?",



"Explain the technologies used in your project.",



"How do you debug errors in your application?",



"Explain REST API and its usage.",



"How do you optimize application performance?",



"Explain frontend and backend concepts.",



"How do you learn new technologies?",



"Why should we hire you?"



];


}