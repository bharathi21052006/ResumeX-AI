const interviewQuestions = [

  {
    question: "Tell me about yourself.",
    answerHint:
      "Explain your education, skills, projects and career goals."
  },

  {
    question: "Why should we hire you?",
    answerHint:
      "Mention your skills, strengths and how you can contribute."
  },

  {
    question: "Explain your project.",
    answerHint:
      "Explain project idea, technologies used and your contribution."
  },

  {
    question: "What are your technical skills?",
    answerHint:
      "Mention programming languages, tools and frameworks."
  },

  {
    question: "What are your strengths?",
    answerHint:
      "Explain your positive qualities with examples."
  },

  {
    question: "Where do you see yourself in 5 years?",
    answerHint:
      "Describe your career growth and learning goals."
  }

];



export function generateInterviewQuestions(){

  return interviewQuestions;

}



export function evaluateAnswer(answer){


  if(!answer || answer.length < 20){

    return {

      score: 40,

      feedback:
      "Try giving a detailed answer with examples."

    };

  }



  if(answer.length > 100){

    return {

      score: 90,

      feedback:
      "Good explanation with enough details."

    };

  }



  return {

    score: 70,

    feedback:
    "Good answer. Add more technical details."

  };


}