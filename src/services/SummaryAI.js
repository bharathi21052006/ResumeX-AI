export function generateSummary(resumeData) {


  const name =
    resumeData.fullName || "Candidate";


  const skills =
    resumeData.skills?.length
      ? resumeData.skills.join(", ")
      : "technical skills";


  return `

Motivated ${name} with knowledge in ${skills}.
Strong problem-solving abilities with experience in academic projects.
Passionate about learning new technologies and contributing effectively
to a professional environment.

`;

}