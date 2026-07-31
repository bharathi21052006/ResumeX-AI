export function analyzeJobMatch(resume, jobDescription) {


  const resumeText =
    JSON.stringify(resume)
      .toLowerCase();


  const jobText =
    jobDescription
      .toLowerCase();



  const keywords =
    jobText
      .split(/\W+/)
      .filter(word => word.length > 3);



  const matchedKeywords =
    keywords.filter(
      word =>
        resumeText.includes(word)
    );



  const missingKeywords =
    keywords.filter(
      word =>
        !resumeText.includes(word)
    );



  const matchScore =
    keywords.length > 0
      ?
      Math.round(
        (matchedKeywords.length /
        keywords.length) * 100
      )
      :
      0;



  const atsScore =
    Math.min(
      100,
      matchScore + 10
    );



  return `

Match Score: ${matchScore}%


ATS Score: ${atsScore}


Strengths:

- Resume matches ${matchedKeywords.length} important keywords.
- Relevant skills detected from resume.


Missing Keywords:

${
missingKeywords
.slice(0,10)
.map(item=>"- "+item)
.join("\n")
}


Suggestions:

- Add missing job related keywords.
- Improve project descriptions.
- Highlight technical skills clearly.

`;

}