export function generateCoverLetter(data) {


  const name =
    data.fullName || "Candidate";


  const role =
    data.jobRole || "Software Developer";


  const skills =
    data.skills?.length
      ? data.skills.join(", ")
      : "technical skills";



  const coverLetter = `

Dear Hiring Manager,


I am ${name}, and I am interested in the ${role} position in your organization.


I have knowledge in ${skills}. I have developed technical skills through academic projects and practical learning experiences.


My projects and skills have helped me improve my problem-solving abilities, teamwork, and software development knowledge.


I believe my dedication and willingness to learn will allow me to contribute effectively to your team.


Thank you for considering my application. I look forward to the opportunity to discuss my skills and qualifications.


Sincerely,

${name}

`;


  return coverLetter;

}