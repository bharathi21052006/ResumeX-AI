export function analyzeJobMatch(resumeData, jobDescription) {


  const resumeText =
    JSON.stringify(resumeData)
      .toLowerCase();



  const jobText =
    jobDescription
      .toLowerCase();



  const skills = [

    "react",
    "javascript",
    "python",
    "java",
    "html",
    "css",
    "node",
    "mongodb",
    "sql",
    "git",
    "aws",
    "firebase",
    "tailwind",
    "express"

  ];



  let matched = [];

  let missing = [];



  skills.forEach(skill => {


    if(jobText.includes(skill)){


      if(resumeText.includes(skill)){

        matched.push(skill);

      }

      else{

        missing.push(skill);

      }


    }


  });





  let score = 0;


  if(matched.length + missing.length > 0){


    score = Math.round(

      (
        matched.length /
        (matched.length + missing.length)

      ) * 100

    );


  }




  return `

Match Score: ${score}%


ATS Score: ${Math.min(score + 10,100)}


Strengths:

${
matched.length
?
matched.map(
skill => "- " + skill
).join("\n")
:
"- Add more relevant skills"
}



Missing Keywords:

${
missing.length
?
missing.map(
skill => "- " + skill
).join("\n")
:
"- No major missing keywords"
}



Suggestions:

- Add missing job keywords
- Improve project descriptions
- Mention measurable achievements
- Highlight technical skills


`;

}